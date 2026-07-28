import { readFile, writeFile } from 'fs/promises';
import { gzip, gunzip } from 'zlib';
import { promisify } from 'util';

const gzipAsync = promisify(gzip);
const gunzipAsync = promisify(gunzip);

const MAX_DECOMPRESSED_SIZE = 200 * 1024 * 1024; // 200 MB decompression bomb limit

/**
 * GzParser — GZip compress / decompress via Node.js built-in zlib.
 */
export class GzParser {
    static async convert(input: string, output: string, from: string, to: string): Promise<void> {
        const buf = await readFile(input);

        if (from === 'gz') {
            const decompressed = await gunzipAsync(buf);
            if (decompressed.length > MAX_DECOMPRESSED_SIZE) {
                throw new Error(`Decompressed file too large (${Math.round(decompressed.length / 1024 / 1024)} MB). Possible decompression bomb.`);
            }
            await writeFile(output, decompressed);
            return;
        }

        if (to === 'gz') {
            const compressed = await gzipAsync(buf);
            await writeFile(output, compressed);
            return;
        }

        await writeFile(output, buf);
    }
}
