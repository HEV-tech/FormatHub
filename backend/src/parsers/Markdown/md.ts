import { readFile, writeFile } from 'fs/promises';

/**
 * MarkdownParser — MD ↔ HTML ↔ TXT
 */
export class MdParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const src = await readFile(input, 'utf-8');
        const ext = to.toLowerCase();

        switch (ext) {
            case 'html':
            case 'htm':  return writeFile(output, mdToHtml(src), 'utf-8');
            case 'txt':  return writeFile(output, stripMd(src), 'utf-8');
            case 'json': return writeFile(output, JSON.stringify({ markdown: src }, null, 2), 'utf-8');
            case 'pdf': {
                const { createTextPdf } = await import('../pdf-helper.js');
                return createTextPdf(src, output);
            }
            default:     return writeFile(output, src, 'utf-8');
        }
    }
}

function mdToHtml(md: string): string {
    let html = md
        .replace(/^```([\s\S]*?)```/gm, '<pre><code>$1</code></pre>')
        .replace(/^### (.+)$/gm, '<h3>$1</h3>')
        .replace(/^## (.+)$/gm, '<h2>$1</h2>')
        .replace(/^# (.+)$/gm, '<h1>$1</h1>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`(.+?)`/g, '<code>$1</code>')
        .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
        .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
        .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
        .replace(/<\/ul>\n<ul>/g, '\n')
        .replace(/\n\n+/g, '</p><p>')
        .replace(/\n/g, '<br>\n');
    return `<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><title>Document</title></head><body>\n<p>${html}</p>\n</body></html>`;
}

function stripMd(md: string): string {
    return md
        .replace(/^```[\s\S]*?```/gm, '')
        .replace(/^#{1,6}\s*/gm, '')
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .replace(/\*(.+?)\*/g, '$1')
        .replace(/`(.+?)`/g, '$1')
        .replace(/^[-*]\s/gm, '')
        .replace(/^\d+\.\s/gm, '')
        .trim();
}
