import express from 'express';
import type { Express, Request, Response } from 'express';
import WebSocket, { WebSocketServer } from 'ws';
import { createServer } from 'http';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { readdir, unlink, mkdir, stat } from 'fs/promises';
import { statfs } from 'fs/promises';
import rateLimit from 'express-rate-limit';
import { convert } from './parsers/index.js';

dotenv.config({ path: '.env.local' });

// --- Conversion reliability limits (single source of truth) ---
// These are consumed by parsers/index.ts (LIMITS). Setting them here keeps all
// tunables in one place; values already set in the environment take precedence.
const DEFAULT_LIMITS: Record<string, string> = {
    MAX_CONVERSION_MS: '120000',        // per-job wall-clock cap
    MAX_INPUT_BYTES: String(2 * 1024 * 1024 * 1024),   // 2 GB
    MAX_OUTPUT_BYTES: String(2 * 1024 * 1024 * 1024),  // 2 GB (anti-bomb)
    MAX_TEXT_OUTPUT_CHARS: String(50 * 1024 * 1024),    // 50 MB
    MAX_REGEX_INPUT_CHARS: String(5 * 1024 * 1024),     // 5 MB
};
for (const [key, val] of Object.entries(DEFAULT_LIMITS)) {
    if (process.env[key] === undefined) process.env[key] = val;
}

const app: Express = express();
const PORT = process.env.PORT || 3001;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = process.env.UPLOAD_DIR || path.join(__dirname, '../uploads');
const outputDir = process.env.OUTPUT_DIR || path.join(__dirname, '../outputs');

// --- Resource limits (H4) ---
const MAX_CONCURRENT_JOBS = Number(process.env.MAX_CONCURRENT_JOBS || 2);
const MIN_FREE_DISK_SPACE_BYTES = Number(process.env.MIN_FREE_DISK_SPACE_BYTES || 500 * 1024 * 1024);
const RATE_LIMIT_WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000);
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX || 60);
// In-flight conversion counter — caps CPU/disk pressure from heavy ffmpeg/sharp jobs.
let activeConversions = 0;

async function hasEnoughDiskSpace(dir: string): Promise<boolean> {
    try {
        const { bavail, bsize } = await statfs(dir);
        return bavail * bsize >= MIN_FREE_DISK_SPACE_BYTES;
    } catch {
        // If we can't stat the filesystem, don't block the operation.
        return true;
    }
}

// Rate limiting on upload/convert to mitigate local DoS (H4).
const conversionLimiter = rateLimit({
    windowMs: RATE_LIMIT_WINDOW_MS,
    max: RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests, please slow down' },
});

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST', 'DELETE'],
}));
app.use(express.json({ limit: '50mb', type: ['application/json', 'text/json'] }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Decode UTF-8 filenames in JSON bodies (Windows fix)
app.use((req: any, _res: any, next: any) => {
    if (req.body?.originalFilename) {
        try {
            req.body.originalFilename = Buffer.from(
                encodeURIComponent(req.body.originalFilename)
                    .replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode(parseInt(p1, 16)))
            ).toString('utf8');
        } catch { /* keep original */ }
    }
    next();
});

// Ensure directories exist
(async () => {
    try { await mkdir(uploadDir, { recursive: true }); } catch { /* ok */ }
    try { await mkdir(outputDir, { recursive: true }); } catch { /* ok */ }
})();

// --- Storage ---
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
        // Sanitize filename — keep only the extension, use UUID for the rest
        const ext = path.extname(file.originalname) || '.bin';
        cb(null, `${Date.now()}-${Math.random().toString(36).slice(2, 10)}${ext}`);
    },
});
const upload = multer({ storage, limits: { fileSize: 2 * 1024 * 1024 * 1024 } });

// --- Job registry ---
interface Job {
    id: string;
    fileId: string;
    fileName: string;
    targetFormat: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    progress: number;
    error?: string;
    outputPath?: string;
    createdAt: number;
}
const jobs = new Map<string, Job>();
const MAX_JOBS = 1000;
// --- History registry ---
interface HistoryRecord {
    id: string;
    fileName: string;
    sourceFormat: string;
    targetFormat: string;
    size: number;
    date: string;
    status: 'success' | 'error';
    errorMessage?: string;
    downloadUrl?: string;
}
const historyRecords: HistoryRecord[] = [];
const wsClients = new Map<string, Set<WebSocket>>();

function broadcast(jobId: string) {
    const job = jobs.get(jobId);
    if (!job) return;
    const clients = wsClients.get(jobId);
    if (clients) {
        const msg = JSON.stringify({ jobId, status: job.status, progress: job.progress, error: job.error });
        for (const ws of clients) {
            if (ws.readyState === WebSocket.OPEN) ws.send(msg);
        }
    }
}

function scheduleBroadcast(jobId: string) {
    broadcast(jobId);
}

// --- Routes ---
app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', parsers: 'txt csv json xml md yaml ini pdf docx xlsx pptx zip tar gz bmp ppm pgm pbm jpeg png webp gif tiff heic avif raw wav mp3 ogg flac mp4 avi mov mkv rtf odt srt vtt ass scc epub mobi fb2 iso img dmg svg ai eps dwg dxf stl obj fbx glb' });
});

app.post('/upload', conversionLimiter, upload.single('file'), (req: Request, res: Response) => {
    if (!req.file) { res.status(400).json({ error: 'No file uploaded' }); return; }
    if (req.file.size === 0) {
        // Remove the empty file immediately
        unlink(req.file!.path).catch(() => {});
        res.status(400).json({ error: 'Uploaded file is empty (0 bytes)' });
        return;
    }
    res.json({ success: true, fileId: req.file.filename, filename: req.file.originalname, size: req.file.size });
});

app.post('/convert', conversionLimiter, async (req: Request, res: Response) => {
    const { fileId, targetFormat, originalFilename } = req.body;
    console.log(`[convert] Request: fileId=${fileId} targetFormat=${targetFormat} originalFilename=${originalFilename}`);
    if (!fileId || !targetFormat) { res.status(400).json({ error: 'fileId and targetFormat required' }); return; }

    // H4: cap in-flight heavy conversions to protect CPU/disk.
    if (activeConversions >= MAX_CONCURRENT_JOBS) {
        res.status(429).json({ error: 'Server is busy, please try again shortly' });
        return;
    }
    // H4: refuse to start if the output volume is nearly full.
    if (!(await hasEnoughDiskSpace(outputDir))) {
        res.status(507).json({ error: 'Not enough free disk space to process this file' });
        return;
    }

    // C1: prevent path traversal
    const resolvedInput = path.resolve(uploadDir, path.basename(fileId));
    if (!resolvedInput.startsWith(path.resolve(uploadDir))) {
        res.status(400).json({ error: 'Invalid fileId' });
        return;
    }
    const inputPath = resolvedInput;
    const jobId = `job-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const ext = path.basename(fileId).split('.').pop() || '';

    // C2: strip path separators from originalFilename to prevent path traversal
    const safeOrigName = originalFilename
        ? originalFilename.replace(/[/\\]/g, '_').replace(/\.\./g, '')
        : '';
    const rawBase = safeOrigName
        ? safeOrigName.replace(/\.[^.]+$/, '')
        : path.basename(fileId).replace(/\.[^.]+$/, '');
    const hasAscii = /^[\x20-\x7E]+$/.test(rawBase);
    const baseName = hasAscii ? rawBase : path.basename(fileId).replace(/\.[^.]+$/, '');
    const outName = `${baseName}.${targetFormat}`.toLowerCase();
    const resolvedOutput = path.resolve(outputDir, outName);
    if (!resolvedOutput.startsWith(path.resolve(outputDir))) {
        res.status(400).json({ error: 'Invalid target filename' });
        return;
    }
    const outputPath = resolvedOutput;

    // Validate targetFormat against known formats
    const knownFormats = ['txt','csv','json','xml','yaml','yml','md','html','htm','xhtml','shtml','xht','js','mjs','cjs','ts','tsx','jsx','css','scss','less','sass','styl','py','rb','go','rs','java','cpp','c','h','hpp','svg','sql','sh','bash','zsh','php','pl','lua','r','toml','ini','cfg','conf','log','env','tex','latex','tar','gz','zip','rar','7z','bz2','xz','z','bmp','ppm','pgm','pbm','wav','pcm','raw','mp3','ogg','flac','aac','m4a','wma','aiff','mp4','avi','mov','mkv','webm','wmv','flv','3gp','jpg','jpeg','png','webp','gif','tiff','tif','avif','heic','heif','pdf','doc','docx','odt','rtf','wpd','wps','tsv','xlsx','xls','ods','xlsm','xltx','xltm','pptx','ppt','ppsx','pps','odp','key','otp','sxi','ai','eps','cdr','emf','wmf','cgm','hpgl','stl','obj','fbx','glb','3mf','blend','gcode','dwg','dxf','step','iges','stp','igs','sldprt','sldasm','iso','img','dmg','bin','cue','nrg','mds','mdf','epub','mobi','azw3','fb2','azw','prc','snb','oeb','srt','vtt','ass','ssa','ttml','dfxp','scc','json5','topojson'];
    if (!knownFormats.includes(targetFormat.toLowerCase())) {
        res.status(400).json({ error: 'Unsupported target format' });
        return;
    }

    console.log(`[convert] jobId=${jobId} fileId=${fileId} targetFormat=${targetFormat}`);

    if (jobs.size >= MAX_JOBS) {
        res.status(429).json({ error: 'Too many active jobs' });
        return;
    }
    const job: Job = { id: jobId, fileId, fileName: outName, targetFormat, status: 'pending', progress: 0, createdAt: Date.now() };
    jobs.set(jobId, job);

    // Run async
    (async () => {
        activeConversions++;
        try {
            // Stage 1: validate input
            job.status = 'processing';
            job.progress = 5;
            scheduleBroadcast(jobId);
            console.log(`[convert:${jobId}] Stage 1/4 - Validate input`);

            let inputStats;
            try {
                inputStats = await stat(inputPath);
                if (inputStats.size === 0) throw new Error('Source file is empty (0 bytes)');
                console.log(`[convert:${jobId}] Input OK: ${inputStats.size} bytes`);
            } catch (e: any) {
                // H7: don't leak server paths to client
                const msg = (e as Error).message === 'Source file is empty (0 bytes)'
                    ? 'Source file is empty (0 bytes)'
                    : 'Source file not found';
                console.error(`[convert:${jobId}] Input error:`, (e as Error).message, `path=${inputPath}`);
                throw new Error(msg);
            }

            // Stage 2: parse/convert
            job.progress = 20;
            scheduleBroadcast(jobId);
            console.log(`[convert:${jobId}] Stage 2/4 - Convert ${ext} → ${targetFormat}`);

            try {
                console.log(`[convert:${jobId}] Input path: "${inputPath}"`);
                console.log(`[convert:${jobId}] Output path: "${outputPath}"`);
                await convert(inputPath, outputPath, ext, targetFormat);
                console.log(`[convert:${jobId}] Conversion done`);
            } catch (err: any) {
                // The convert() wrapper already normalizes errors into a safe,
                // user-facing message (no raw stack/paths). Propagate it as-is.
                console.error(`[convert:${jobId}] Parser error:`, err?.message || err);
                throw new Error(err?.message || `Conversion failed (${ext}→${targetFormat})`);
            }

            // NOTE: output existence/non-empty/size checks now live inside the
            // convert() wrapper (parsers/index.ts), so they are not duplicated here.
            job.progress = 80;
            scheduleBroadcast(jobId);
            console.log(`[convert:${jobId}] Output verified by wrapper`);

            // Stage 4: done
            job.progress = 100;
            job.status = 'completed';
            job.outputPath = outName;
            console.log(`[convert:${jobId}] Stage 4/4 - Complete`);
            scheduleBroadcast(jobId);
        } catch (err: any) {
            console.error(`[convert:${jobId}] FAILED:`, err.message);
            job.status = 'failed';
            job.error = err.message;
            scheduleBroadcast(jobId);
        } finally {
            // H4: release the in-flight slot regardless of success/failure.
            activeConversions = Math.max(0, activeConversions - 1);
        }
    })();

    res.json({ success: true, jobId });
});

app.get('/job/:jobId', (req: Request, res: Response) => {
    const job = jobs.get(req.params.jobId);
    if (!job) { res.status(404).json({ error: 'Job not found' }); return; }
    res.json(job);
});

app.get('/download/:jobId', (req: Request, res: Response) => {
    const job = jobs.get(req.params.jobId);
    if (!job || job.status !== 'completed' || !job.outputPath) {
        res.status(404).json({ error: 'File not ready' }); return;
    }
    // C2: validate download path stays within outputDir
    const filePath = path.resolve(outputDir, job.outputPath);
    if (!filePath.startsWith(path.resolve(outputDir))) {
        res.status(403).json({ error: 'Access denied' }); return;
    }
    const downloadName = job.fileName || path.basename(job.outputPath);
    console.log(`[download] jobId=${req.params.jobId} path=${filePath} name=${downloadName}`);
    // Use only filename*=UTF-8 for non-ASCII names, filename= for ASCII fallback
    const asciiName = downloadName.replace(/[^\x20-\x7E]/g, '_');
    res.setHeader('Content-Disposition',
        `attachment; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(downloadName)}`);
    res.sendFile(filePath, (err) => {
        if (err) {
            console.error(`[download] sendFile error:`, err.message);
            if (!res.headersSent) {
                res.status(500).json({ error: 'Failed to send file' });
            }
        }
    });
});

app.get('/formats', (_req: Request, res: Response) => {
    res.json({ formats: ['txt','csv','json','xml','yaml','yml','md','html','htm','xhtml','shtml','xht','js','mjs','cjs','ts','tsx','jsx','css','scss','less','sass','styl','py','rb','go','rs','java','cpp','c','h','hpp','svg','sql','sh','bash','zsh','php','pl','lua','r','toml','ini','cfg','conf','log','env','tex','latex','tar','gz','zip','rar','7z','bz2','xz','z','bmp','ppm','pgm','pbm','wav','pcm','raw','mp3','ogg','flac','aac','m4a','wma','aiff','mp4','avi','mov','mkv','webm','wmv','flv','3gp','jpg','jpeg','png','webp','gif','tiff','tif','avif','heic','heif','pdf','doc','docx','odt','rtf','wpd','wps','tsv','xlsx','xls','ods','xlsm','xltx','xltm','pptx','ppt','ppsx','pps','odp','key','otp','sxi','ai','eps','cdr','emf','wmf','cgm','hpgl','stl','obj','fbx','glb','3mf','blend','gcode','dwg','dxf','step','iges','stp','igs','sldprt','sldasm','iso','img','dmg','bin','cue','nrg','mds','mdf','epub','mobi','azw3','fb2','azw','prc','snb','oeb','srt','vtt','ass','ssa','ttml','dfxp','scc','json5','topojson'] });
});

// --- History ---
app.get('/history', (_req: Request, res: Response) => {
    res.json(historyRecords);
});

app.post('/history', (req: Request, res: Response) => {
    const { fileName, sourceFormat, targetFormat, size, status, errorMessage, downloadUrl } = req.body;
    // Validate required fields
    if (!fileName || !targetFormat || typeof size !== 'number') {
        res.status(400).json({ error: 'fileName, targetFormat, and numeric size are required' });
        return;
    }
    // Validate status is one of allowed values
    const validStatuses = ['success', 'error'];
    const safeStatus = validStatuses.includes(status) ? status : 'success';
    // Sanitize — strip path separators from fileName
    const safeFileName = String(fileName).replace(/[/\\]/g, '_').slice(0, 255);
    const record: HistoryRecord = {
        id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fileName: safeFileName,
        sourceFormat: String(sourceFormat).slice(0, 16),
        targetFormat: String(targetFormat).slice(0, 16),
        size: Math.max(0, Math.min(size, 10 * 1024 * 1024 * 1024)),
        date: new Date().toISOString(),
        status: safeStatus as 'success' | 'error',
        errorMessage: errorMessage ? String(errorMessage).slice(0, 1000) : undefined,
        downloadUrl: downloadUrl ? String(downloadUrl).slice(0, 500) : undefined,
    };
    historyRecords.unshift(record); // newest first
    if (historyRecords.length > 100) historyRecords.pop(); // limit to 100
    res.json({ success: true, record });
});

app.delete('/history', (_req: Request, res: Response) => {
    historyRecords.length = 0;
    res.json({ success: true });
});

// --- WebSocket ---
const server = createServer(app);
const wss = new WebSocketServer({
    server,
    verifyClient: (info, cb) => {
        const origin = info.origin || info.req.headers.origin || '';
        const allowed = process.env.CORS_ORIGIN || 'http://localhost:3000';
        // Exact origin match to prevent bypass like http://localhost:3000.evil.com
        if (!origin || origin === allowed) {
            cb(true);
        } else {
            cb(false, 403, 'Forbidden');
        }
    },
});

wss.on('connection', (ws: WebSocket) => {
    ws.on('message', (data: string) => {
        try {
            const msg = JSON.parse(data);
            if (msg.type === 'subscribe' && msg.jobId) {
                if (!wsClients.has(msg.jobId)) wsClients.set(msg.jobId, new Set());
                wsClients.get(msg.jobId)!.add(ws);
                // Send current state immediately
                const job = jobs.get(msg.jobId);
                if (job) {
                    ws.send(JSON.stringify({ jobId: msg.jobId, status: job.status, progress: job.progress, error: job.error }));
                }
            }
        } catch { /* ignore */ }
    });

    ws.on('close', () => {
        for (const [jobId, clients] of wsClients) {
            clients.delete(ws);
            if (clients.size === 0) wsClients.delete(jobId);
        }
    });
});

// --- Cleanup old files and jobs (every 30 min) ---
setInterval(async () => {
    const cutoff = Date.now() - 30 * 60 * 1000;
    for (const [id, job] of jobs) {
        if ((job.status === 'completed' || job.status === 'failed') && job.createdAt < cutoff) {
            if (job.outputPath) {
                try { await unlink(path.join(outputDir, job.outputPath)); } catch { /* */ }
            }
            jobs.delete(id);
        }
    }
    // Clean old uploads
    try {
        const files = await readdir(uploadDir);
        for (const f of files) {
            const fp = path.join(uploadDir, f);
            const st = await stat(fp);
            if (st.mtimeMs < cutoff) await unlink(fp).catch(() => {});
        }
    } catch { /* */ }
}, 30 * 60 * 1000);

server.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`);
    console.log(`✓ WebSocket available on ws://localhost:${PORT}`);
});

export default app;
