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

const parsers: Record<string, any> = {
    // Documents
    txt: TxtParser, log: TxtParser, docx: DocxParser, doc: DocxParser,
    odt: OdtParser, rtf: RtfParser, wpd: TxtParser, wps: TxtParser,
    // Spreadsheets
    csv: CsvParser, tsv: CsvParser, xlsx: XlsxParser, xls: XlsxParser,
    ods: XlsxParser, xlsm: XlsxParser, xltx: XlsxParser, xltm: XlsxParser,
    // Slides
    pptx: PptxParser, ppt: PptxParser, ppsx: PptxParser, pps: PptxParser,
    odp: TxtParser, key: TxtParser, otp: TxtParser, sxi: TxtParser,
    // PDF
    pdf: PdfParser,
    // Images
    jpeg: SharpParser, jpg: SharpParser, png: SharpParser, webp: SharpParser,
    gif: SharpParser, tiff: SharpParser, tif: SharpParser,
    avif: SharpParser, heic: SharpParser,
    bmp: BmpParser, ppm: PpmParser, pgm: PgmParser, pbm: PbmParser,
    raw: RawParser, heif: SharpParser,
    // Vector
    svg: TxtParser, ai: TxtParser, eps: TxtParser, cdr: TxtParser,
    emf: TxtParser, wmf: TxtParser, cgm: TxtParser, hpgl: TxtParser,
    // 3D
    stl: TxtParser, obj: TxtParser, fbx: TxtParser, glb: TxtParser,
    '3mf': TxtParser, blend: TxtParser, gcode: TxtParser,
    // CAD
    dwg: TxtParser, dxf: TxtParser, step: TxtParser, iges: TxtParser,
    stp: TxtParser, igs: TxtParser, sldprt: TxtParser, sldasm: TxtParser,
    // Audio
    mp3: FfmpegAudioParser, ogg: FfmpegAudioParser, flac: FfmpegAudioParser,
    aac: FfmpegAudioParser, m4a: FfmpegAudioParser, wma: FfmpegAudioParser,
    aiff: FfmpegAudioParser,
    wav: WavParser, pcm: PcmParser,
    // Video
    mp4: FfmpegVideoParser, avi: FfmpegVideoParser, mov: FfmpegVideoParser,
    mkv: FfmpegVideoParser, webm: FfmpegVideoParser, wmv: FfmpegVideoParser,
    flv: FfmpegVideoParser, '3gp': FfmpegVideoParser,
    // Archives
    tar: TarParser, gz: GzParser, zip: ZipParser,
    rar: TxtParser, '7z': TxtParser, bz2: TxtParser, xz: TxtParser, z: TxtParser,
    // Disk
    iso: TxtParser, img: TxtParser, dmg: TxtParser, bin: TxtParser,
    cue: TxtParser, nrg: TxtParser, mds: TxtParser, mdf: TxtParser,
    // EBooks
    epub: ZipParser, mobi: TxtParser, azw3: TxtParser, fb2: TxtParser,
    azw: TxtParser, prc: TxtParser, snb: TxtParser, oeb: TxtParser,
    // Subtitles
    srt: TxtParser, vtt: TxtParser, ass: TxtParser, ssa: TxtParser,
    ttml: TxtParser, dfxp: TxtParser, scc: TxtParser,
    // JSON
    json: JsonParser, json5: JsonParser, topojson: JsonParser,
    // Markdown
    md: MdParser,
    // HTML
    html: TxtParser, htm: TxtParser, xhtml: TxtParser,
    shtml: TxtParser, xht: TxtParser,
    // CSS
    css: TxtParser, scss: TxtParser, less: TxtParser, sass: TxtParser, styl: TxtParser,
    // JS/TS/React
    js: TxtParser, mjs: TxtParser, cjs: TxtParser,
    ts: TxtParser, tsx: TxtParser, jsx: TxtParser,
    // Config
    xml: XmlParser, yaml: YamlParser, yml: YamlParser,
    ini: IniParser, cfg: IniParser, conf: IniParser, toml: TxtParser,
    // Database
    sql: TxtParser,
    // Source code
    py: TxtParser, rb: TxtParser, go: TxtParser, rs: TxtParser,
    java: TxtParser, cpp: TxtParser, c: TxtParser, h: TxtParser, hpp: TxtParser,
    php: TxtParser, pl: TxtParser, lua: TxtParser, r: TxtParser,
    sh: TxtParser, bash: TxtParser, zsh: TxtParser,
    tex: TxtParser, latex: TxtParser, env: TxtParser,
};

export async function convert(inputPath: string, outputPath: string, from: string, to: string): Promise<void> {
    const ext = from.toLowerCase();
    const Parser = parsers[ext] || TxtParser;
    await Parser.convert(inputPath, outputPath, from, to);
}
