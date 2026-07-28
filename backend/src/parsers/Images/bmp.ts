import { readFile, writeFile } from 'fs/promises';
import sharp from 'sharp';

export class BmpParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const ext = to.toLowerCase();
        // For sharp-supported formats (use sharp to convert raw pixel data)
        if (['png', 'jpg', 'jpeg', 'tiff', 'tif', 'gif', 'webp', 'avif', 'heic'].includes(ext)) {
            const { pixels, width, height } = await BmpParser.readBmp(input);
            const rawBuf = Buffer.from(pixels);
            const pipeline = sharp(rawBuf, { raw: { width, height, channels: 3 } });
            switch (ext) {
                case 'jpg': case 'jpeg': pipeline.jpeg({ quality: 90 }); break;
                case 'png': pipeline.png(); break;
                case 'webp': pipeline.webp({ quality: 90 }); break;
                case 'gif': pipeline.gif(); break;
                case 'tiff': case 'tif': pipeline.tiff(); break;
                case 'avif': pipeline.avif({ quality: 70 }); break;
                default: pipeline.png(); break;
            }
            await writeFile(output, await pipeline.toBuffer());
            return;
        }
        const { pixels, width, height, channels } = await BmpParser.readBmp(input);
        switch (ext) {
            case 'ppm': return writeFile(output, BmpParser.writePpm(pixels, width, height), 'utf-8');
            case 'pgm': return writeFile(output, BmpParser.writePgm(pixels, width, height), 'utf-8');
            case 'pbm': return writeFile(output, BmpParser.writePbm(pixels, width, height), 'utf-8');
            case 'txt': return writeFile(output, BmpParser.toAscii(pixels, width, height, channels), 'utf-8');
            case 'json': return writeFile(output, JSON.stringify({ width, height, channels, size: pixels.length }), 'utf-8');
            default:    return writeFile(output, new Uint8Array(pixels));
        }
    }

    static async readBmp(path: string) {
        const buf = await readFile(path);
        const off = buf.readUInt32LE(10);
        const width = buf.readInt32LE(18);
        const height = Math.abs(buf.readInt32LE(22));
        const bpp = buf.readUInt16LE(28);
        const channels = bpp / 8;
        const rowStride = Math.ceil((width * bpp) / 32) * 4;
        const pixels: number[] = [];
        for (let y = height - 1; y >= 0; y--) {
            for (let x = 0; x < width; x++) {
                const p = off + y * rowStride + x * channels;
                if (channels >= 3) { pixels.push(buf[p], buf[p + 1], buf[p + 2]); }
                else { const v = buf[p]; pixels.push(v, v, v); }
            }
        }
        return { pixels, width, height, channels };
    }

    static writePpm(pixels: number[], width: number, height: number): string {
        return `P3\n${width} ${height}\n255\n${pixels.map(String).join(' ')}`;
    }

    static writePgm(pixels: number[], width: number, height: number): string {
        return `P2\n${width} ${height}\n255\n${pixels.filter((_, i) => i % 3 === 0).map(String).join(' ')}`;
    }

    static writePbm(pixels: number[], width: number, height: number): string {
        const lines: string[] = [`P1\n${width} ${height}`];
        for (let y = 0; y < height; y++) {
            let row = '';
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 3;
                const grey = (pixels[idx] + pixels[idx + 1] + pixels[idx + 2]) / 3;
                row += grey > 127 ? '1 ' : '0 ';
            }
            lines.push(row.trim());
        }
        return lines.join('\n');
    }

    static toAscii(pixels: number[], width: number, height: number, channels: number): string {
        const chars = ' .:-=+*#%@';
        const step = Math.max(1, Math.floor(height / 40));
        const lines: string[] = [];
        for (let y = 0; y < height; y += step) {
            let row = '';
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * channels;
                const grey = channels >= 3
                    ? (pixels[idx] * 0.299 + pixels[idx + 1] * 0.587 + pixels[idx + 2] * 0.114)
                    : pixels[idx];
                const ci = Math.floor((grey / 255) * (chars.length - 1));
                row += chars[Math.min(ci, chars.length - 1)];
            }
            lines.push(row);
        }
        return lines.join('\n');
    }
}
