import express from 'express';
import type { Express, Request, Response } from 'express';
import WebSocket, { WebSocketServer } from 'ws';
import { createServer } from 'http';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { readdir, unlink } from 'fs/promises';
import { convert } from './parsers/index.js';

dotenv.config({ path: '.env.local' });

const app: Express = express();
const PORT = process.env.PORT || 3001;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = process.env.UPLOAD_DIR || path.join(__dirname, '../uploads');
const outputDir = process.env.OUTPUT_DIR || path.join(__dirname, '../outputs');

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Fix: ensure JSON bodies are parsed with UTF-8
app.use(express.json({ limit: '50mb', type: ['application/json', 'text/json'] }));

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
import { mkdir } from 'fs/promises';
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
}
const jobs = new Map<string, Job>();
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
    res.json({ status: 'ok', parsers: 'text csv json xml markdown tar image audio' });
});

app.post('/upload', upload.single('file'), (req: Request, res: Response) => {
    if (!req.file) { res.status(400).json({ error: 'No file uploaded' }); return; }
    res.json({ success: true, fileId: req.file.filename, filename: req.file.originalname, size: req.file.size });
});

app.post('/convert', async (req: Request, res: Response) => {
    const { fileId, targetFormat, originalFilename } = req.body;
    if (!fileId || !targetFormat) { res.status(400).json({ error: 'fileId and targetFormat required' }); return; }

    const jobId = `job-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const inputPath = path.join(uploadDir, fileId);
    const ext = fileId.split('.').pop() || '';

    // Use original filename if available, but sanitize non-ASCII
    const rawBase = originalFilename
        ? originalFilename.replace(/\.[^.]+$/, '')
        : fileId.replace(/\.[^.]+$/, '');
    // If baseName contains non-ASCII chars, fall back to fileId
    const hasAscii = /^[\x20-\x7E]+$/.test(rawBase);
    const baseName = hasAscii ? rawBase : fileId.replace(/\.[^.]+$/, '');
    const outName = `${baseName}.${targetFormat}`;
    const outputPath = path.join(outputDir, outName);

    console.log(`[convert] jobId=${jobId} input=${inputPath} output=${outputPath}`);

    const job: Job = { id: jobId, fileId, fileName: outName, targetFormat, status: 'pending', progress: 0 };
    jobs.set(jobId, job);

    // Run async
    (async () => {
        try {
            const fs = await import('fs/promises');

            // Stage 1: validate input
            job.status = 'processing';
            job.progress = 5;
            scheduleBroadcast(jobId);
            console.log(`[convert:${jobId}] Stage 1/4 - Validate input`);

            let inputStats;
            try {
                inputStats = await fs.stat(inputPath);
                console.log(`[convert:${jobId}] Input OK: ${inputStats.size} bytes`);
            } catch {
                throw new Error(`Input file not found: ${inputPath}`);
            }

            // Stage 2: parse/convert
            job.progress = 20;
            scheduleBroadcast(jobId);
            console.log(`[convert:${jobId}] Stage 2/4 - Convert ${ext} → ${targetFormat}`);

            try {
                await convert(inputPath, outputPath, ext, targetFormat);
                console.log(`[convert:${jobId}] Conversion done`);
            } catch (err: any) {
                console.error(`[convert:${jobId}] Parser error:`, err.message);
                throw new Error(`Conversion failed (${ext}→${targetFormat}): ${err.message}`);
            }

            // Stage 3: verify output
            job.progress = 80;
            scheduleBroadcast(jobId);
            console.log(`[convert:${jobId}] Stage 3/4 - Verify output`);

            let outputStats;
            try {
                outputStats = await fs.stat(outputPath);
            } catch {
                throw new Error(`Output file not created: ${outputPath}`);
            }

            if (outputStats.size === 0) {
                console.warn(`[convert:${jobId}] Output file is EMPTY (0 bytes)`);
                throw new Error('Conversion produced empty output file');
            }
            console.log(`[convert:${jobId}] Output OK: ${outputStats.size} bytes`);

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
    const filePath = path.resolve(outputDir, job.outputPath);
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
    res.json({ formats: ['txt','csv','json','xml','yaml','md','html','htm','js','ts','css','py','rb','go','rs','java','cpp','c','h','svg','sql','sh','toml','ini','cfg','log','tsv'] });
});

// --- History ---
app.get('/history', (_req: Request, res: Response) => {
    res.json(historyRecords);
});

app.post('/history', (req: Request, res: Response) => {
    const { fileName, sourceFormat, targetFormat, size, status, errorMessage, downloadUrl } = req.body;
    const record: HistoryRecord = {
        id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fileName: fileName || 'unknown',
        sourceFormat: sourceFormat || '',
        targetFormat: targetFormat || '',
        size: size || 0,
        date: new Date().toISOString(),
        status: status || 'success',
        errorMessage,
        downloadUrl,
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
const wss = new WebSocketServer({ server });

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
        for (const [, clients] of wsClients) clients.delete(ws);
    });
});

// --- Cleanup old files (every 30 min) ---
setInterval(async () => {
    const cutoff = Date.now() - 30 * 60 * 1000;
    for (const [id, job] of jobs) {
        if (job.status === 'completed' || job.status === 'failed') {
            if (job.outputPath) {
                try { await unlink(path.join(outputDir, job.outputPath)); } catch { /* */ }
            }
            jobs.delete(id);
        }
    }
    // Also clean uploads
    try {
        const files = await readdir(uploadDir);
        for (const f of files) {
            const fp = path.join(uploadDir, f);
            const st = await import('fs/promises').then((m) => m.stat(fp));
            if (st.mtimeMs < cutoff) await unlink(fp).catch(() => {});
        }
    } catch { /* */ }
}, 30 * 60 * 1000);

server.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`);
    console.log(`✓ WebSocket available on ws://localhost:${PORT}`);
});

export default app;
