import { readFile, writeFile } from 'fs/promises';
import JSZip from 'jszip';

export class RtfParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const buf = await readFile(input, 'utf-8');
        const ext = to.toLowerCase();
        const text = RtfParser.stripRtf(buf);
        if (ext === 'txt') {
            return writeFile(output, text, 'utf-8');
        }
        if (ext === 'html') {
            return writeFile(output, '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>RTF</title></head><body><pre>' + esc(text) + '</pre></body></html>', 'utf-8');
        }
        if (ext === 'json') {
            return writeFile(output, JSON.stringify({ text, format: 'rtf' }, null, 2), 'utf-8');
        }
        if (ext === 'docx') {
            return RtfParser.createDocx(text, output);
        }
        if (ext === 'odt') {
            return RtfParser.createOdt(text, output);
        }
        await writeFile(output, buf);
    }

    static stripRtf(rtf: string): string {
        return rtf
            .replace(/\{\\fonttbl[^}]*\}/g, '')
            .replace(/\{\\colortbl[^}]*\}/g, '')
            .replace(/\{\\stylesheet[^}]*\}/g, '')
            .replace(/\{\\pict[^}]*\}/g, '[image]')
            .replace(/\{\*\\[a-z]+\d*[^}]*\}/g, '')
            .replace(/\\[a-z]+\d*\s?/g, '')
            .replace(/[{}]/g, '')
            .replace(/\\\\/g, '\\')
            .replace(/\\{/g, '{')
            .replace(/\\}/g, '}')
            .replace(/\\'/g, "'")
            .replace(/\n{3,}/g, '\n\n')
            .trim();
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

    static async createOdt(text: string, output: string): Promise<void> {
        const zip = new JSZip();
        zip.file('mimetype', 'application/vnd.oasis.opendocument.text', { compression: 'STORE' });
        zip.file('META-INF/manifest.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">\n  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.text"/>\n  <manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>\n</manifest:manifest>');
        const escapedText = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '</text:p><text:p>');
        zip.file('content.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" office:version="1.2">\n  <office:body>\n    <office:text>\n      <text:p>' + escapedText + '</text:p>\n    </office:text>\n  </office:body>\n</office:document-content>');
        const outBuf = await zip.generateAsync({ type: 'nodebuffer', mimeType: 'application/vnd.oasis.opendocument.text' });
        await writeFile(output, outBuf);
    }
}

function esc(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
