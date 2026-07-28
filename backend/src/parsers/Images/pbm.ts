import { readFile, writeFile } from 'fs/promises';

export class PbmParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const { pixels, width, height } = PbmParser.readPbm(await readFile(input));
        const ext = to.toLowerCase();
        switch (ext) {
            case 'txt':  return writeFile(output, PbmParser.toAscii(pixels, width, height), 'utf-8');
            case 'json': return writeFile(output, JSON.stringify({ width, height, channels: 1, size: pixels.length }), 'utf-8');
            default:     return writeFile(output, Buffer.from(pixels));
        }
    }

    static readPbm(buf: Buffer) {
        const str = buf.toString('utf-8');
        const t = str.split(/\s+/);
        let i = 0;
        if (t[i] === 'P1') i++; else if (t[i].startsWith('P')) i++;
        const w = parseInt(t[i++]), h = parseInt(t[i++]);
        const pxs: number[] = [];
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                const v = parseInt(t[i++]) || 0;
                pxs.push(v * 255, v * 255, v * 255);
            }
        }
        return { pixels: pxs, width: w, height: h };
    }

    static toAscii(pixels: number[], width: number, height: number): string {
        const chars = ' .:-=+*#%@';
        const step = Math.max(1, Math.floor(height / 40));
        const lines: string[] = [];
        for (let y = 0; y < height; y += step) {
            let row = '';
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 3;
                const grey = pixels[idx] * 0.299 + pixels[idx + 1] * 0.587 + pixels[idx + 2] * 0.114;
                row += chars[Math.floor((grey / 255) * (chars.length - 1))];
            }
            lines.push(row);
        }
        return lines.join('\n');
    }
}
