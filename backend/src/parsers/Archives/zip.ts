import { readFile, writeFile } from 'fs/promises';
import { createWriteStream } from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const archiver = require('archiver');

export class ZipParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const data = await readFile(input);
        const ext = to.toLowerCase();

        if (ext === 'zip' && _from !== 'zip') {
            // Create a ZIP archive containing the input file
            const fileName = input.split(/[\/]/).pop() || 'file';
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

        if (ext === 'zip' && _from === 'zip') {
            // ZIP to ZIP: pass through
            await writeFile(output, data);
            return;
        }

        // Extraction: output first file content, or manifest as JSON/txt
        const { default: JSZip } = await import('jszip');
        const zip = await JSZip.loadAsync(data);
        const files = Object.keys(zip.files).filter(name => !zip.files[name].dir);

        if (ext === 'json') {
            const manifest = await Promise.all(files.map(async (name) => {
                const file = zip.files[name];
                const content = await file.async('nodebuffer');
                return { name, size: content.length };
            }));
            return writeFile(output, JSON.stringify(manifest, null, 2), 'utf-8');
        }

        if (ext === 'txt') {
            // Extract the first text file content
            for (const name of files) {
                const content = await zip.files[name].async('text');
                if (content.trim().length > 0) {
                    return writeFile(output, content, 'utf-8');
                }
            }
            return writeFile(output, '# ZIP Archive\n\n' + files.map(f => '- ' + f).join('\n'), 'utf-8');
        }

        // Extract first file by default (copy as-is)
        if (files.length > 0) {
            const content = await zip.files[files[0]].async('nodebuffer');
            await writeFile(output, content);
            return;
        }

        await writeFile(output, data);
    }
}
