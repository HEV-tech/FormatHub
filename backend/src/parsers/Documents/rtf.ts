import { readFile, writeFile } from 'fs/promises';

export class RtfParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const buf = await readFile(input, 'utf-8');
        const ext = to.toLowerCase();
        if (ext === 'txt') {
            return writeFile(output, RtfParser.stripRtf(buf), 'utf-8');
        }
        if (ext === 'html') {
            const text = RtfParser.stripRtf(buf);
            return writeFile(output, `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>RTF</title></head><body><pre>${esc(text)}</pre></body></html>`, 'utf-8');
        }
        if (ext === 'json') {
            const text = RtfParser.stripRtf(buf);
            return writeFile(output, JSON.stringify({ text, format: 'rtf' }, null, 2), 'utf-8');
        }
        await writeFile(output, buf);
    }
    static stripRtf(rtf: string): string {
        return rtf.replace(/\{\\fonttbl[^}]*\}/g, '').replace(/\{\\colortbl[^}]*\}/g, '').replace(/\{\\stylesheet[^}]*\}/g, '').replace(/\{\\pict[^}]*\}/g, '[image]').replace(/\{\*\\[a-z]+\d*[^}]*\}/g, '').replace(/\\[a-z]+\d*\s?/g, '').replace(/[{}]/g, '').replace(/\\\\/g, '\\').replace(/\\\{/g, '{').replace(/\\\}/g, '}').replace(/\\'/g, "'").replace(/\n{3,}/g, '\n\n').trim();
    }
}

function esc(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
