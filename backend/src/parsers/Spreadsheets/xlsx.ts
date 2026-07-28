import { readFile, writeFile } from 'fs/promises';
import * as XLSX from 'xlsx';

export class XlsxParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const buf = await readFile(input);
        const ext = to.toLowerCase();
        const wb = XLSX.read(buf, { type: 'buffer' });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        if (ext === 'csv' || ext === 'tsv') {
            const csv = XLSX.utils.sheet_to_csv(sheet, { FS: ext === 'tsv' ? '\t' : ',' });
            return writeFile(output, csv, 'utf-8');
        }
        if (ext === 'json') {
            const json = XLSX.utils.sheet_to_json(sheet);
            return writeFile(output, JSON.stringify(json, null, 2), 'utf-8');
        }
        if (ext === 'html') {
            const html = XLSX.utils.sheet_to_html(sheet);
            return writeFile(output, html, 'utf-8');
        }
        if (ext === 'txt') {
            const csv = XLSX.utils.sheet_to_csv(sheet, { FS: '\t' });
            return writeFile(output, csv, 'utf-8');
        }
        if (ext === 'xml') {
            const json = XLSX.utils.sheet_to_json(sheet);
            const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<root>\n${json.map((row: any) => {
                const keys = Object.keys(row);
                return `  <row>\n${keys.map(k => `    <${k}>${escXml(String(row[k] ?? ''))}</${k}>`).join('\n')}\n  </row>`;
            }).join('\n')}\n</root>`;
            return writeFile(output, xml, 'utf-8');
        }
        if (ext === 'xlsx' || ext === 'xls') {
            const newWb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(newWb, sheet, wb.SheetNames[0]);
            XLSX.writeFile(newWb, output);
            return;
        }
        await writeFile(output, buf);
    }
}

function escXml(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
