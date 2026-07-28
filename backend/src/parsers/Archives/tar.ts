import { readFile, writeFile } from 'fs/promises';

/**
 * TarParser — TAR ↔ TAR.GZ ↔ архивы
 * Минимальная реализация TAR-формата (POSIX ustar).
 */
export class TarParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const ext = to.toLowerCase();
        if (ext === 'gz') {
            const { gzip } = await import('zlib');
            const data = await readFile(input);
            const compressed = await new Promise<Buffer>((ok, fail) =>
                gzip(data, (e, r) => (e ? fail(e) : ok(r))));
            return writeFile(output, compressed);
        }
        const buf = await readFile(input);
        const files = TarParser.extract(buf);
        const ext2 = to.toLowerCase();
        if (ext2 === 'tar') {
            const result = TarParser.createTar(files);
            return writeFile(output, result);
        }
        // extract first file as text or copy
        if (files.length > 0) {
            return writeFile(output, files[0].data);
        }
        await writeFile(output, buf);
    }

    /* TAR helpers */

    static extract(buf: Buffer): { name: string; data: Buffer }[] {
        const files: { name: string; data: Buffer }[] = [];
        let offset = 0;
        while (offset + 512 <= buf.length) {
            const header = buf.slice(offset, offset + 512);
            const name = header.subarray(0, 100).toString('utf-8').replace(/\0/g, '');
            if (!name) break;
            // Skip path traversal entries and absolute paths
            if (name.includes('..') || name.startsWith('/')) {
                const sizeHex = header.subarray(124, 136).toString('utf-8').trim().replace(/\0/g, '');
                offset += 512 + Math.ceil((parseInt(sizeHex, 8) || 0) / 512) * 512;
                continue;
            }
            const sizeHex = header.subarray(124, 136).toString('utf-8').trim().replace(/\0/g, '');
            const size = parseInt(sizeHex, 8) || 0;
            const data = buf.slice(offset + 512, offset + 512 + size);
            files.push({ name, data });
            offset += 512 + Math.ceil(size / 512) * 512;
        }
        return files;
    }

    static createTar(files: { name: string; data: Buffer }[]): Buffer {
        const blocks: Buffer[] = [];
        for (const file of files) {
            const header = Buffer.alloc(512);
            header.write(file.name, 0, 100, 'utf-8');
            const sizeStr = (file.data.length >>> 0).toString(8).padStart(11, '0') + '\0';
            header.write(sizeStr, 124, 12, 'utf-8');
            header.write('0000644\0', 100, 8, 'utf-8');
            header.write('0000000\0', 108, 8, 'utf-8');
            header.write('0000000\0', 116, 8, 'utf-8');
            // checksum placeholder
            for (let i = 148; i < 156; i++) header[i] = 32;
            let checksum = 0;
            for (let i = 0; i < 512; i++) checksum += header[i];
            header.write(checksum.toString(8).padStart(6, '0') + '\0 ', 148, 8, 'utf-8');
            blocks.push(header);
            blocks.push(file.data);
            const pad = 512 - (file.data.length % 512);
            if (pad < 512) blocks.push(Buffer.alloc(pad));
        }
        blocks.push(Buffer.alloc(1024)); // end marker
        return Buffer.concat(blocks);
    }
}
