import { readFile, writeFile } from 'fs/promises';
import JSZip from 'jszip';

export class OdtParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const buf = await readFile(input);
        const ext = to.toLowerCase();
        const text = await OdtParser.extractText(buf);
        if (ext === 'txt') {
            return writeFile(output, text, 'utf-8');
        }
        if (ext === 'html') {
            return writeFile(output, '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>ODT</title></head><body><pre>' + esc(text) + '</pre></body></html>', 'utf-8');
        }
        if (ext === 'json') {
            return writeFile(output, JSON.stringify({ text, format: 'odt' }, null, 2), 'utf-8');
        }
        if (ext === 'docx') {
            return OdtParser.createDocx(text, output);
        }
        if (ext === 'rtf') {
            const escaped = text.replace(/\\/g, '\\\\').replace(/{/g, '\\{').replace(/}/g, '\\}').replace(/\n/g, '\\par\n');
            return writeFile(output, '{\rtf1\ansi\deff0{\fonttbl{\f0\fnil\fcharset0 Courier New;}}\n\f0\fs24\n' + escaped + '\n}', 'utf-8');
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

    static async createDocx(text: string, output: string): Promise<void> {
        const zip = new JSZip();
        zip.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n  <Default Extension="xml" ContentType="application/xml"/>\n  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>\n</Types>');
        zip.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>\n</Relationships>');
        zip.file('word/_rels/document.xml.rels', '<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>\n');
        const escapedText = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const paragraphs = escapedText.split('\n').filter(p => p.trim()).map(p => '<w:p><w:r><w:t>' + p + '</w:t></w:r></w:p>').join('\n');
        zip.file('word/document.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">\n  <w:body>\n    ' + paragraphs + '\n  </w:body>\n</w:document>');
        const outBuf = await zip.generateAsync({ type: 'nodebuffer' });
        await writeFile(output, outBuf);
    }
}

function esc(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
