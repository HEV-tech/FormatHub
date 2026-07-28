import { readFile, writeFile } from 'fs/promises';
import mammoth from 'mammoth';

export class DocxParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const buf = await readFile(input);
        const ext = to.toLowerCase();
        if (ext === 'html') {
            const { value } = await mammoth.convertToHtml({ buffer: buf });
            const html = `<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><title>DOCX</title></head><body>\n${value}\n</body></html>`;
            return writeFile(output, html, 'utf-8');
        }
        if (ext === 'txt' || ext === 'md') {
            const { value } = await mammoth.extractRawText({ buffer: buf });
            return writeFile(output, value, 'utf-8');
        }
        if (ext === 'json') {
            const { value } = await mammoth.extractRawText({ buffer: buf });
            return writeFile(output, JSON.stringify({ text: value, format: 'docx' }, null, 2), 'utf-8');
        }
        await writeFile(output, buf);
    }
}
