import { readFile, writeFile } from 'fs/promises';

export class PptxParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const buf = await readFile(input);
        const ext = to.toLowerCase();
        if (ext === 'txt') {
            const text = await PptxParser.extractText(buf);
            return writeFile(output, text, 'utf-8');
        }
        if (ext === 'json') {
            const text = await PptxParser.extractText(buf);
            return writeFile(output, JSON.stringify({ format: 'pptx', text }, null, 2), 'utf-8');
        }
        await writeFile(output, buf);
    }

    static async extractText(buf: Buffer): Promise<string> {
        const { default: JSZip } = await import('jszip');
        const zip = await JSZip.loadAsync(buf);
        const texts: string[] = [];
        for (const filename of Object.keys(zip.files)) {
            if (filename.startsWith('ppt/slides/slide') && filename.endsWith('.xml')) {
                const xml = await zip.files[filename].async('text');
                const matches = xml.match(/<a:t>([^<]*)<\/a:t>/g) || [];
                const slideText = matches.map((m: string) => m.replace(/<\/?a:t>/g, '')).join(' ').trim();
                if (slideText) texts.push(slideText);
            }
        }
        return texts.join('\n\n');
    }
}
