import { readFile, writeFile } from 'fs/promises';
import { PDFDocument } from 'pdf-lib';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');
export class PdfParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const buf = await readFile(input);
        const ext = to.toLowerCase();
        if (ext === 'txt') {
            const text = await PdfParser.extractText(buf);
            return writeFile(output, text, 'utf-8');
        }
        if (ext === 'html') {
            const text = await PdfParser.extractText(buf);
            const html = '<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><title>PDF</title></head><body>\n<pre>' + esc(text) + '</pre>\n</body></html>';
            return writeFile(output, html, 'utf-8');
        }
        if (ext === 'json') {
            const doc = await PDFDocument.load(buf);
            const text = await PdfParser.extractText(buf);
            const data = { title: doc.getTitle() || 'Untitled', pages: doc.getPageCount(), text };
            return writeFile(output, JSON.stringify(data, null, 2), 'utf-8');
        }
        if (ext === 'md') {
            const text = await PdfParser.extractText(buf);
            return writeFile(output, '# PDF Export\n\n' + text + '\n', 'utf-8');
        }
        await writeFile(output, buf);
    }
    static async extractText(buf: Buffer): Promise<string> {
        const data = await pdfParse(buf);
        return data.text.replace(/\n{3,}/g, '\n\n').trim();
    }
}
function esc(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
