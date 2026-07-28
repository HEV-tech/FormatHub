import { readFile, writeFile } from 'fs/promises';
import JSZip from 'jszip';

export class OdtParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const buf = await readFile(input);
        const ext = to.toLowerCase();
        if (ext === 'txt') {
            const text = await OdtParser.extractText(buf);
            return writeFile(output, text, 'utf-8');
        }
        if (ext === 'html') {
            const text = await OdtParser.extractText(buf);
            return writeFile(output, `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>ODT</title></head><body><pre>${esc(text)}</pre></body></html>`, 'utf-8');
        }
        if (ext === 'json') {
            const text = await OdtParser.extractText(buf);
            return writeFile(output, JSON.stringify({ text, format: 'odt' }, null, 2), 'utf-8');
        }
        await writeFile(output, buf);
    }
    static async extractText(buf: Buffer): Promise<string> {
        const zip = await JSZip.loadAsync(buf);
        const content = await zip.files['content.xml']?.async('text');
        if (!content) return '';
        const matches = content.match(/<text:p[^>]*>([^<]*(?:<[^/][^>]*>[^<]*)*?)<\/text:p>/g) || [];
        return matches.map((m: string) => m.replace(/<[^>]+>/g, '').trim()).filter(Boolean).join('\n');
    }
}

function esc(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
