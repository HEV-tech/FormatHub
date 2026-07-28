import { readFile, writeFile } from 'fs/promises';
import sharp from 'sharp';

export class SharpParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const ext = to.toLowerCase();
        const buf = await readFile(input);
        if (ext === 'txt') {
            const { data, info } = await sharp(buf).greyscale().resize({ width: 80 }).raw().toBuffer({ resolveWithObject: true });
            const chars = ' .:-=+*#%@';
            const lines: string[] = [];
            for (let y = 0; y < info.height; y++) {
                let row = '';
                for (let x = 0; x < info.width; x++) {
                    const v = data[y * info.width + x] / 255;
                    row += chars[Math.floor(v * (chars.length - 1))];
                }
                lines.push(row);
            }
            return writeFile(output, lines.join('\n'), 'utf-8');
        }
        if (ext === 'json') {
            const meta = await sharp(input).metadata();
            return writeFile(output, JSON.stringify({ width: meta.width, height: meta.height, format: meta.format, channels: meta.channels }, null, 2), 'utf-8');
        }
        if (ext === 'pdf') {
            const { createImagePdf } = await import('../pdf-helper.js');
            const fmt = _from === 'png' ? 'png' : 'jpg';
            return createImagePdf(buf, fmt, output);
        }
        const pipeline = sharp(buf);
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
    }
}
