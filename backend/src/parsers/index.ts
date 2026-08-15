/** Parser index — dispatcher by extension */
export { TxtParser } from './Documents/txt.js';
export { CsvParser } from './Spreadsheets/csv.js';
export { MdParser } from './Markdown/md.js';
export { TarParser } from './Archives/tar.js';
export { ZipParser } from './Archives/zip.js';
export { BmpParser } from './Images/bmp.js';
export { PpmParser } from './Images/ppm.js';
export { PgmParser } from './Images/pgm.js';
export { PbmParser } from './Images/pbm.js';
export { SharpParser } from './Images/sharp.js';
export { WavParser } from './Audio/wav.js';
export { PcmParser } from './Audio/pcm.js';
export { RawParser } from './Audio/raw.js';
export { FfmpegAudioParser } from './Audio/ffmpeg.js';
export { FfmpegVideoParser } from './Video/ffmpeg.js';
export { JsonParser } from './JSON/json.js';
export { XmlParser } from './Web/xml.js';
export { YamlParser } from './Config/yaml.js';
export { IniParser } from './Config/ini.js';
export { GzParser } from './Archives/gz.js';
export { PdfParser } from './PDF/pdf.js';
export { DocxParser } from './Documents/docx.js';
export { OdtParser } from './Documents/odt.js';
export { RtfParser } from './Documents/rtf.js';
export { XlsxParser } from './Spreadsheets/xlsx.js';
export { PptxParser } from './Slides/pptx.js';

import { TxtParser } from './Documents/txt.js';
import { CsvParser } from './Spreadsheets/csv.js';
import { MdParser } from './Markdown/md.js';
import { TarParser } from './Archives/tar.js';
import { ZipParser } from './Archives/zip.js';
import { BmpParser } from './Images/bmp.js';
import { PpmParser } from './Images/ppm.js';
import { PgmParser } from './Images/pgm.js';
import { PbmParser } from './Images/pbm.js';
import { SharpParser } from './Images/sharp.js';
import { WavParser } from './Audio/wav.js';
import { PcmParser } from './Audio/pcm.js';
import { RawParser } from './Audio/raw.js';
import { FfmpegAudioParser } from './Audio/ffmpeg.js';
import { FfmpegVideoParser } from './Video/ffmpeg.js';
import { JsonParser } from './JSON/json.js';
import { XmlParser } from './Web/xml.js';
import { YamlParser } from './Config/yaml.js';
import { IniParser } from './Config/ini.js';
import { GzParser } from './Archives/gz.js';
import { PdfParser } from './PDF/pdf.js';
import { DocxParser } from './Documents/docx.js';
import { OdtParser } from './Documents/odt.js';
import { RtfParser } from './Documents/rtf.js';
import { XlsxParser } from './Spreadsheets/xlsx.js';
import { PptxParser } from './Slides/pptx.js';
import { unlink, stat } from 'fs/promises';

// SECURITY (C2): only map formats we can ACTUALLY convert. Previously dozens of
// binary formats (iso, bin, stl, obj, dxf, epub, srt, ...) were dispatched to
// TxtParser, which reads the file as UTF-8 and writes it back — silently
// CORRUPTING binary data while reporting success. Now binary/unsupported formats
// have NO parser entry and the dispatcher throws a clear error instead of
// mangling the file. Text-based formats legitimately handled by TxtParser are kept.
const parsers: Record<string, any> = {
    // Documents (real converters)
    docx: DocxParser, doc: DocxParser, odt: OdtParser, rtf: RtfParser,
    // Spreadsheets (real converters)
    csv: CsvParser, tsv: CsvParser, xlsx: XlsxParser, xls: XlsxParser,
    ods: XlsxParser, xlsm: XlsxParser, xltx: XlsxParser, xltm: XlsxParser,
    // Slides (real converters)
    pptx: PptxParser, ppt: PptxParser, ppsx: PptxParser, pps: PptxParser,
    // PDF (real converter)
    pdf: PdfParser,
    // Images (real converters)
    jpeg: SharpParser, jpg: SharpParser, png: SharpParser, webp: SharpParser,
    gif: SharpParser, tiff: SharpParser, tif: SharpParser,
    avif: SharpParser, heic: SharpParser, heif: SharpParser,
    bmp: BmpParser, ppm: PpmParser, pgm: PgmParser, pbm: PbmParser,
    raw: RawParser,
    // Audio (real converters)
    mp3: FfmpegAudioParser, ogg: FfmpegAudioParser, flac: FfmpegAudioParser,
    aac: FfmpegAudioParser, m4a: FfmpegAudioParser, wma: FfmpegAudioParser,
    aiff: FfmpegAudioParser, wav: WavParser, pcm: PcmParser,
    // Video (real converters)
    mp4: FfmpegVideoParser, avi: FfmpegVideoParser, mov: FfmpegVideoParser,
    mkv: FfmpegVideoParser, webm: FfmpegVideoParser, wmv: FfmpegVideoParser,
    flv: FfmpegVideoParser, '3gp': FfmpegVideoParser,
    // Archives (real converters)
    tar: TarParser, gz: GzParser, zip: ZipParser,
    // EBooks (epub is a ZIP container — handled by ZipParser)
    epub: ZipParser,
    // ---- Text-only formats: TxtParser reads/writes UTF-8, safe for these ----
    txt: TxtParser, log: TxtParser,
    md: MdParser,
    json: JsonParser, json5: JsonParser, topojson: JsonParser,
    xml: XmlParser, yaml: YamlParser, yml: YamlParser,
    ini: IniParser, cfg: IniParser, conf: IniParser,
    html: TxtParser, htm: TxtParser, xhtml: TxtParser, shtml: TxtParser, xht: TxtParser,
    css: TxtParser, scss: TxtParser, less: TxtParser, sass: TxtParser, styl: TxtParser,
    js: TxtParser, mjs: TxtParser, cjs: TxtParser,
    ts: TxtParser, tsx: TxtParser, jsx: TxtParser,
    py: TxtParser, rb: TxtParser, go: TxtParser, rs: TxtParser,
    java: TxtParser, cpp: TxtParser, c: TxtParser, h: TxtParser, hpp: TxtParser,
    php: TxtParser, pl: TxtParser, lua: TxtParser, r: TxtParser,
    sh: TxtParser, bash: TxtParser, zsh: TxtParser,
    sql: TxtParser, tex: TxtParser, latex: TxtParser, env: TxtParser,
    toml: TxtParser,
    srt: TxtParser, vtt: TxtParser, ass: TxtParser, ssa: TxtParser,
    ttml: TxtParser, dfxp: TxtParser, scc: TxtParser,
    svg: TxtParser,
};

/* ---------------- Reliability limits (env-tunable) ---------------- */
const envNum = (k: string, d: number) => {
    const v = Number(process.env[k]);
    return Number.isFinite(v) && v > 0 ? v : d;
};

export const LIMITS = {
    MAX_CONVERSION_MS: envNum('MAX_CONVERSION_MS', 120_000),
    MAX_INPUT_BYTES: envNum('MAX_INPUT_BYTES', 2 * 1024 * 1024 * 1024), // 2 GB
    MAX_OUTPUT_BYTES: envNum('MAX_OUTPUT_BYTES', 2 * 1024 * 1024 * 1024), // 2 GB
    MAX_TEXT_OUTPUT_CHARS: envNum('MAX_TEXT_OUTPUT_CHARS', 50 * 1024 * 1024), // 50 MB
    MAX_REGEX_INPUT_CHARS: envNum('MAX_REGEX_INPUT_CHARS', 5 * 1024 * 1024), // 5 MB
};

/* ---------------- Error normalization ---------------- */
export class ConversionError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ConversionError';
    }
}

/* ---------------- Timeout helper with cleanup ---------------- */
// runWithTimeout races a promise against a timer. On timeout it rejects with a
// ConversionError AND invokes `cleanup` (e.g. to SIGKILL a child process) so a
// hung subprocess cannot leak. Returns the original promise's result on success.
export function runWithTimeout<T>(
    promise: Promise<T>,
    ms: number = LIMITS.MAX_CONVERSION_MS,
    cleanup?: () => void,
): Promise<T> {
    return new Promise<T>((resolve, reject) => {
        const timer = setTimeout(() => {
            if (cleanup) {
                try { cleanup(); } catch { /* ignore cleanup errors */ }
            }
            reject(new ConversionError(`Conversion timed out after ${Math.round(ms / 1000)}s`));
        }, ms);

        promise
            .then((v) => { clearTimeout(timer); resolve(v); })
            .catch((e) => { clearTimeout(timer); reject(e); });
    });
}

/* ---------------- Source->target compatibility matrix ----------------
 * Goal: prevent obviously-incompatible requests (e.g. png -> docx) from ever
 * reaching a parser that would just crash. We only BLOCK cross-category pairs;
 * intra-category / text targets are left to the parser itself (which returns a
 * clear error), so we never reject a conversion the engine actually supports.
 */
const TEXT_TARGETS = new Set([
    'txt', 'log', 'md', 'json', 'json5', 'topojson', 'xml', 'yaml', 'yml',
    'ini', 'cfg', 'conf', 'html', 'htm', 'xhtml', 'shtml', 'xht',
    'css', 'scss', 'less', 'sass', 'styl', 'js', 'mjs', 'cjs',
    'ts', 'tsx', 'jsx', 'py', 'rb', 'go', 'rs', 'java', 'cpp', 'c', 'h', 'hpp',
    'php', 'pl', 'lua', 'r', 'sh', 'bash', 'zsh', 'sql', 'tex', 'latex', 'env',
    'toml', 'srt', 'vtt', 'ass', 'ssa', 'ttml', 'dfxp', 'scc', 'svg', 'csv', 'tsv',
]);
const IMAGE_TARGETS = new Set(['jpeg', 'jpg', 'png', 'webp', 'gif', 'tiff', 'tif', 'avif', 'heic', 'heif', 'bmp']);
const AUDIO_TARGETS = new Set(['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a', 'wma', 'aiff']);
const VIDEO_TARGETS = new Set(['mp4', 'avi', 'mov', 'mkv', 'webm', 'wmv', 'flv', '3gp']);
const ARCHIVE_TARGETS = new Set(['zip', 'tar', 'gz']);

// For each source extension we know the *restricted* parsers (image/audio/video/
// archive/pdf/slides) — these only accept targets from their own category.
// Text-capable parsers (txt/json/xml/yaml/ini/md/docx/xlsx/csv) are intentionally
// NOT listed here, so they fall through to the parser (never blocked by us).
const ALLOWED_TARGETS: Record<string, Set<string>> = {};
for (const ext of ['jpeg', 'jpg', 'png', 'webp', 'gif', 'tiff', 'tif', 'avif', 'heic', 'heif', 'bmp', 'ppm', 'pgm', 'pbm', 'raw']) {
    ALLOWED_TARGETS[ext] = IMAGE_TARGETS;
}
for (const ext of ['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a', 'wma', 'aiff', 'pcm']) {
    ALLOWED_TARGETS[ext] = AUDIO_TARGETS;
}
for (const ext of ['mp4', 'avi', 'mov', 'mkv', 'webm', 'wmv', 'flv', '3gp']) {
    ALLOWED_TARGETS[ext] = VIDEO_TARGETS;
}
for (const ext of ['zip', 'tar', 'gz', 'epub']) {
    ALLOWED_TARGETS[ext] = ARCHIVE_TARGETS;
}
// PDF can only realistically be produced as pdf or extracted to text.
for (const ext of ['pdf']) {
    ALLOWED_TARGETS[ext] = new Set(['pdf', ...TEXT_TARGETS]);
}
// Slides: produce slide or extract to pdf/text.
for (const ext of ['pptx', 'ppt', 'ppsx', 'pps']) {
    ALLOWED_TARGETS[ext] = new Set(['pptx', 'ppt', 'ppsx', 'pps', 'pdf', ...TEXT_TARGETS]);
}

export function canConvert(from: string, to: string): boolean {
    const f = from.toLowerCase();
    const t = to.toLowerCase();
    const allowed = ALLOWED_TARGETS[f];
    if (!allowed) return true; // parser decides (text-capable / unknown)
    return allowed.has(t);
}

/* ---------------- Central convert wrapper ---------------- */
export async function convert(inputPath: string, outputPath: string, from: string, to: string): Promise<void> {
    const ext = from.toLowerCase();
    const Parser = parsers[ext];
    if (!Parser) {
        // C2: do NOT fall back to TxtParser for unknown/binary formats — that
        // would silently corrupt the file. Fail loudly and clearly instead.
        throw new ConversionError(`Unsupported conversion: no parser for source format ".${ext}"`);
    }

    if (!canConvert(ext, to)) {
        throw new ConversionError(
            `Unsupported conversion: ".${ext}" cannot be converted to ".${to.toLowerCase()}"`,
        );
    }

    // Guard: reject oversized inputs before spawning any work.
    try {
        const inStats = await stat(inputPath);
        if (inStats.size > LIMITS.MAX_INPUT_BYTES) {
            throw new ConversionError(
                `Input file too large (${(inStats.size / 1024 / 1024).toFixed(1)} MB exceeds limit)`,
            );
        }
    } catch (e: any) {
        if (e instanceof ConversionError) throw e;
        throw new ConversionError(`Cannot read input file: ${e.message}`);
    }

    try {
        await runWithTimeout(
            Parser.convert(inputPath, outputPath, from, to),
            LIMITS.MAX_CONVERSION_MS,
        );
    } catch (e: any) {
        // Normalize any error to a clear message (no raw stack to the client).
        if (e instanceof ConversionError) throw e;
        throw new ConversionError(`Conversion failed: ${e?.message || 'unknown error'}`);
    }

    // Validate the output actually exists and is non-empty.
    let outStats;
    try {
        outStats = await stat(outputPath);
    } catch {
        throw new ConversionError('Conversion failed: output file was not created');
    }
    if (outStats.size === 0) {
        await unlink(outputPath).catch(() => {});
        throw new ConversionError('Conversion failed: output file is empty');
    }

    // Guard: reject runaway output (e.g. decompression bomb in reverse).
    if (outStats.size > LIMITS.MAX_OUTPUT_BYTES) {
        await unlink(outputPath).catch(() => {});
        throw new ConversionError(
            `Output too large (${(outStats.size / 1024 / 1024).toFixed(1)} MB exceeds limit)`,
        );
    }
}
