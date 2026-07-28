import { readFile, writeFile } from 'fs/promises';

/**
 * CsvParser — CSV ↔ JSON ↔ TXT ↔ HTML ↔ Markdown
 */
export class CsvParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const src = await readFile(input, 'utf-8');
        const ext = to.toLowerCase();

        switch (ext) {
            case 'json':  return writeFile(output, csvToJson(src), 'utf-8');
            case 'txt':   return writeFile(output, csvToTxt(src), 'utf-8');
            case 'html':  return writeFile(output, csvToHtml(src), 'utf-8');
            case 'md':    return writeFile(output, csvToMd(src), 'utf-8');
            case 'tsv':   return writeFile(output, csvToTsv(src), 'utf-8');
            case 'pdf': {
                const { createTextPdf } = await import('../pdf-helper.js');
                return createTextPdf(src, output);
            }
            default:      return writeFile(output, src, 'utf-8');
        }
    }
}

function parseCsv(text: string, sep = ','): string[][] {
    const lines = text.split(/\r?\n/).filter((l) => l.trim());
    return lines.map((line) => {
        const row: string[] = [];
        let cur = '';
        let inQ = false;
        for (const ch of line) {
            if (ch === '"') inQ = !inQ;
            else if (ch === sep && !inQ) { row.push(cur.trim()); cur = ''; }
            else cur += ch;
        }
        row.push(cur.trim());
        return row;
    });
}

function csvToJson(src: string): string {
    const rows = parseCsv(src);
    if (rows.length < 2) return JSON.stringify(rows.length ? [Object.fromEntries(rows[0].map((h) => [h, '']))] : [], null, 2);
    const headers = rows[0];
    const data = rows.slice(1).map((row) => {
        const obj: Record<string, string> = {};
        headers.forEach((h, i) => { obj[h] = row[i] ?? ''; });
        return obj;
    });
    return JSON.stringify(data, null, 2);
}

function csvToTxt(src: string): string {
    return parseCsv(src).map((row) => row.join('\t')).join('\n');
}

function csvToTsv(src: string): string {
    return parseCsv(src).map((row) => row.join('\t')).join('\n');
}

function csvToHtml(src: string): string {
    const rows = parseCsv(src);
    if (rows.length === 0) return '<table></table>';
    const headers = rows[0];
    const body = rows.slice(1).map((row) =>
        `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`,
    ).join('\n');
    return `<!DOCTYPE html>\n<html><head><meta charset="UTF-8"><title>CSV</title></head>\n<body>\n<table>\n<tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>\n${body}\n</table>\n</body></html>`;
}

function csvToMd(src: string): string {
    const rows = parseCsv(src);
    if (rows.length < 2) return src;
    const headers = rows[0];
    const sep = headers.map(() => '---');
    const body = rows.slice(1).map((r) => `| ${r.join(' | ')} |`);
    return `| ${headers.join(' | ')} |\n|${sep.join('|')}|\n${body.join('\n')}`;
}

function esc(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
