import { readFile, writeFile } from 'fs/promises';
import { createWriteStream } from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const archiver = require('archiver');

export class ZipParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const ext = to.toLowerCase();
        if (ext === 'zip') {
            const data = await readFile(input);
            const fileName = input.split(/[\\/]/).pop() || 'file';
            return new Promise<void>((resolve, reject) => {
                const archive = archiver('zip', { zlib: { level: 9 } });
                const ws = createWriteStream(output);
                archive.pipe(ws);
                archive.append(data, { name: fileName });
                archive.finalize();
                ws.on('close', resolve);
                ws.on('error', reject);
                archive.on('error', reject);
            });
        }
        const data = await readFile(input);
        await writeFile(output, data);
    }
}
