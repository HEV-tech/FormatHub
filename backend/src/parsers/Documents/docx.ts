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
        if (ext === 'odt') {
            const { value: text } = await mammoth.extractRawText({ buffer: buf });
            return DocxParser.createOdt(text, output);
        }
        if (ext === 'rtf') {
            const { value: text } = await mammoth.extractRawText({ buffer: buf });
            return DocxParser.createRtf(text, output);
        }
        await writeFile(output, buf);
    }

    static async createOdt(text: string, output: string): Promise<void> {
        const { default: JSZip } = await import('jszip');
        const zip = new JSZip();
        zip.file('mimetype', 'application/vnd.oasis.opendocument.text', { compression: 'STORE' });
        const manifestXml = `<?xml version="1.0" encoding="UTF-8"?>
<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.text"/>
  <manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>
</manifest:manifest>`;
        zip.file('META-INF/manifest.xml', manifestXml);
        const escapedText = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '</text:p><text:p>');
        const contentXml = `<?xml version="1.0" encoding="UTF-8"?>
<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" office:version="1.2">
  <office:body>
    <office:text>
      <text:p>${escapedText}</text:p>
    </office:text>
  </office:body>
</office:document-content>`;
        zip.file('content.xml', contentXml);
        const outBuf = await zip.generateAsync({ type: 'nodebuffer', mimeType: 'application/vnd.oasis.opendocument.text' });
        await writeFile(output, outBuf);
    }

    static async createRtf(text: string, output: string): Promise<void> {
        const escaped = text.replace(/\\/g, '\\\\').replace(/{/g, '\\{').replace(/}/g, '\\}').replace(/\n/g, '\\par\n');
        const rtf = `{\rtf1\ansi\deff0{\fonttbl{\f0\fnil\fcharset0 Courier New;}}\n\f0\fs24\n${escaped}\n}`;
        await writeFile(output, rtf, 'utf-8');
    }
}
