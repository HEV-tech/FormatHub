import { readFile, writeFile } from 'fs/promises';

/**
 * ImageParser — BMP/PPM/PGM/PBM ↔ другие текстовые форматы.
 * Без внешних библиотек возможна работа только с простыми форматами.
 */
export class ImageParser {
    static async convert(input: string, output: string, from: string, to: string): Promise<void> {
        const ext = from.toLowerCase();
        if (ext === 'bmp') {
            const { pixels, width, height, channels } = await ImageParser.readBmp(input);
            const toExt = to.toLowerCase();
            switch (toExt) {
                case 'ppm': return writeFile(output, ImageParser.writePpm(pixels, width, height), 'utf-8');
                case 'pgm': return writeFile(output, ImageParser.writePgm(pixels, width, height), 'utf-8');
                case 'pbm': return writeFile(output, ImageParser.writePbm(pixels, width, height), 'utf-8');
                case 'txt': return writeFile(output, ImageParser.toAscii(pixels, width, height, channels), 'utf-8');
                case 'json': return writeFile(output, JSON.stringify({ width, height, channels, size: pixels.length }), 'utf-8');
                default:    return writeFile(output, new Uint8Array(pixels)); // copy raw
            }
        }
        if (from === 'ppm') {
            const { pixels, width, height } = ImageParser.readPpm(await readFile(input));
            const toExt = to.toLowerCase();
            if (toExt === 'txt') return writeFile(output, ImageParser.toAscii(pixels, width, height, 3), 'utf-8');
            if (toExt === 'pgm') return writeFile(output, ImageParser.writePgm(pixels, width, height), 'utf-8');
            if (toExt === 'json') return writeFile(output, JSON.stringify({ width, height, channels: 3, size: pixels.length }), 'utf-8');
            return writeFile(output, Buffer.from(pixels));
        }
        // fallback — copy
        const data = await readFile(input);
        return writeFile(output, data);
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
                if (channels >= 3) {
                    pixels.push(buf[p], buf[p + 1], buf[p + 2]);
                } else {
                    const v = buf[p];
                    pixels.push(v, v, v);
                }
            }
        }
        return { pixels, width, height, channels };
    }

    static readPpm(buf: Buffer) {
        const str = buf.toString('utf-8');
        const lines = str.split(/\s+/);
        let idx = 0;
        if (lines[idx] === 'P3') idx++;
        else if (lines[idx].startsWith('P')) idx++;
        const width = parseInt(lines[idx++]);
        const height = parseInt(lines[idx++]);
        const maxVal = parseInt(lines[idx++]) || 255;
        const pixels: number[] = [];
        for (let i = idx; i < lines.length && pixels.length < width * height * 3; i++) {
            const v = Math.round((parseInt(lines[i]) / maxVal) * 255);
            pixels.push(Math.min(255, Math.max(0, v)));
        }
        return { pixels, width, height };
    }

    static writePpm(pixels: number[], width: number, height: number): string {
        const vals = pixels.map(String).join(' ');
        return `P3\n${width} ${height}\n255\n${vals}`;
    }

    static writePgm(pixels: number[], width: number, height: number): string {
        const greys = pixels.filter((_, i) => i % 3 === 0).map(String).join(' ');
        return `P2\n${width} ${height}\n255\n${greys}`;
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
        const lines: string[] = [];
        const step = Math.max(1, Math.floor(height / 40));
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
