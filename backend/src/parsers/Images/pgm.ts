import { readFile, writeFile } from 'fs/promises';
import { BmpParser } from './bmp.js';

export class PgmParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const { pixels, width, height } = PgmParser.readPgm(await readFile(input));
        const ext = to.toLowerCase();
        switch (ext) {
            case 'ppm':  return writeFile(output, BmpParser.writePpm(pixels, width, height), 'utf-8');
            case 'pbm':  return writeFile(output, BmpParser.writePbm(pixels, width, height), 'utf-8');
            case 'txt':  return writeFile(output, BmpParser.toAscii(pixels, width, height, 1), 'utf-8');
            case 'json': return writeFile(output, JSON.stringify({ width, height, channels: 1, size: pixels.length }), 'utf-8');
            default:     return writeFile(output, Buffer.from(pixels));
        }
    }

    static readPgm(buf: Buffer) {
        const str = buf.toString('utf-8');
        const t = str.split(/\s+/);
        let i = 0;
        if (t[i] === 'P2') i++; else if (t[i].startsWith('P')) i++;
        const w = parseInt(t[i++]), h = parseInt(t[i++]);
        const max = parseInt(t[i++]) || 255;
        const pxs: number[] = [];
        for (; i < t.length && pxs.length < w * h * 3; i++) {
            pxs.push(Math.min(255, Math.max(0, Math.round((parseInt(t[i]) / max) * 255))));
        }
        return { pixels: pxs, width: w, height: h };
    }
}
