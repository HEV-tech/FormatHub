import { readFile, writeFile } from 'fs/promises';
import { BmpParser } from './bmp.js';

export class PpmParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const { pixels, width, height } = PpmParser.readPpm(await readFile(input));
        const ext = to.toLowerCase();
        switch (ext) {
            case 'txt':  return writeFile(output, BmpParser.toAscii(pixels, width, height, 3), 'utf-8');
            case 'pgm':  return writeFile(output, BmpParser.writePgm(pixels, width, height), 'utf-8');
            case 'pbm':  return writeFile(output, BmpParser.writePbm(pixels, width, height), 'utf-8');
            case 'bmp':  return writeFile(output, BmpParser.writePpm(pixels, width, height), 'utf-8');
            case 'json': return writeFile(output, JSON.stringify({ width, height, channels: 3, size: pixels.length }), 'utf-8');
            default:     return writeFile(output, Buffer.from(pixels));
        }
    }

    static readPpm(buf: Buffer) {
        const str = buf.toString('utf-8');
        const t = str.split(/\s+/);
        let i = 0;
        if (t[i] === 'P3') i++; else if (t[i].startsWith('P')) i++;
        const w = parseInt(t[i++]), h = parseInt(t[i++]);
        const max = parseInt(t[i++]) || 255;
        const pxs: number[] = [];
        for (; i < t.length && pxs.length < w * h * 3; i++) {
            pxs.push(Math.min(255, Math.max(0, Math.round((parseInt(t[i]) / max) * 255))));
        }
        return { pixels: pxs, width: w, height: h };
    }
}
