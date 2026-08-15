import { readFile, writeFile } from 'fs/promises';
import { LIMITS } from '../index.js';

/**
 * TextParser — конвертирует между текстовыми форматами.
 * txt ↔ csv ↔ json ↔ html ↔ md ↔ xml ↔ yaml ↔ js ↔ ts ↔ css ↔ py и т.д.
 */
export class TxtParser {
    static async convert(input: string, output: string, from: string, to: string): Promise<void> {
        let src: string;
        try {
            src = await readFile(input, 'utf-8');
        } catch {
            // Fallback: read as buffer then decode
            const buf = await readFile(input);
            src = buf.toString('utf-8');
        }
        console.log(`[TextParser] Read ${src.length} chars from ${input}`);

        // ReDoS guard: regex-based transforms below are O(n) per call but can blow
        // up on pathological inputs (nested tags, huge lists). Reject oversized
        // inputs before running them through the regex pipeline.
        if (src.length > LIMITS.MAX_REGEX_INPUT_CHARS) {
            throw new Error(
                `Input too large for text conversion (${(src.length / 1024 / 1024).toFixed(1)} MB exceeds limit)`,
            );
        }

        const ext = to.toLowerCase();
        let result: string;

        switch (ext) {
            case 'json':  result = to_json(src, from); break;
            case 'csv':   result = to_csv(src, from); break;
            case 'html':  result = to_html(src, from); break;
            case 'md':    result = to_markdown(src, from); break;
            case 'txt':
            case 'text':  result = stripTags(src); break;
            case 'yaml':
            case 'yml':   result = to_yaml(src, from); break;
            case 'xml':   result = to_xml(src, from); break;
            default:      result = src; break;
        }

        // Guard against runaway output (e.g. a small input expanding massively).
        if (result.length > LIMITS.MAX_TEXT_OUTPUT_CHARS) {
            throw new Error(
                `Output too large for text conversion (${(result.length / 1024 / 1024).toFixed(1)} MB exceeds limit)`,
            );
        }

        console.log(`[TextParser] Output ${result.length} chars → ${output}`);
        if (ext === 'pdf') {
            const { createTextPdf } = await import('../pdf-helper.js');
            return createTextPdf(result, output);
        }
        await writeFile(output, result, 'utf-8');
    }
}

/* ---- helpers ---- */

function stripTags(html: string): string {
    return html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n\n')
        .replace(/<\/div>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

function to_json(src: string, from: string): string {
    if (from === 'csv' || from === 'tsv') {
        return JSON.stringify(csvToArray(src, from === 'tsv' ? '\t' : ','), null, 2);
    }
    if (from === 'html' || from === 'htm') {
        return JSON.stringify({ text: stripTags(src) }, null, 2);
    }
    if (from === 'md' || from === 'markdown') {
        return JSON.stringify({ markdown: src }, null, 2);
    }
    // txt, js, ts, css, py, etc — lines to array
    const lines = src.split('\n').filter((l) => l.trim());
    return JSON.stringify(lines, null, 2);
}

function to_csv(src: string, from: string): string {
    if (from === 'json') {
        try {
            const data = JSON.parse(src);
            return arrayToCsv(Array.isArray(data) ? data : [data]);
        } catch { return src; }
    }
    return src;
}

function csvToArray(text: string, sep = ','): Record<string, string>[] {
    const lines = text.split('\n').filter((l) => l.trim());
    if (lines.length < 2) return [];
    const headers = parseCsvLine(lines[0], sep);
    return lines.slice(1).map((line) => {
        const values = parseCsvLine(line, sep);
        const row: Record<string, string> = {};
        headers.forEach((h, i) => { row[h] = values[i] || ''; });
        return row;
    });
}

function parseCsvLine(line: string, sep: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;
    for (const ch of line) {
        if (ch === '"') { inQuotes = !inQuotes; }
        else if (ch === sep && !inQuotes) { result.push(current.trim()); current = ''; }
        else { current += ch; }
    }
    result.push(current.trim());
    return result;
}

function arrayToCsv(data: Record<string, any>[]): string {
    if (data.length === 0) return '';
    const headers = Object.keys(data[0]);
    const rows = data.map((row) => headers.map((h) => String(row[h] ?? '')).join(','));
    return [headers.join(','), ...rows].join('\n');
}

function to_html(src: string, from: string): string {
    if (from === 'md' || from === 'markdown') {
        return markdownToHtml(src);
    }
    if (from === 'json') {
        try {
            const data = JSON.parse(src);
            const text = Array.isArray(data)
                ? data.map((r) => Object.values(r).join(' — ')).join('\n')
                : JSON.stringify(data, null, 2);
            return `<pre>${escHtml(text)}</pre>`;
        } catch { return `<pre>${escHtml(src)}</pre>`; }
    }
    const lines = src.split('\n').map((l) => `<p>${escHtml(l)}</p>`).join('\n');
    return `<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><title>Converted</title></head><body>\n${lines}\n</body></html>`;
}

function to_markdown(src: string, from: string): string {
    if (from === 'html' || from === 'htm') {
        return htmlToMarkdown(src);
    }
    if (from === 'json') {
        try {
            const data = JSON.parse(src);
            const arr = Array.isArray(data) ? data : [data];
            return arr.map((r) => Object.entries(r).map(([k, v]) => `**${k}**: ${v}`).join(' | ')).join('\n\n');
        } catch { return src; }
    }
    return src;
}

function to_yaml(src: string, from: string): string {
    if (from === 'json') {
        try {
            const data = JSON.parse(src);
            return objToYaml(data);
        } catch { return src; }
    }
    if (from === 'csv' || from === 'tsv') {
        const arr = csvToArray(src, from === 'tsv' ? '\t' : ',');
        return arr.map((r) => Object.entries(r).map(([k, v]) => `${k}: ${v}`).join('\n')).join('\n---\n');
    }
    return src;
}

function objToYaml(obj: any, indent = 0): string {
    if (obj === null || obj === undefined) return 'null';
    if (typeof obj !== 'object') return String(obj);
    const pad = '  '.repeat(indent);
    if (Array.isArray(obj)) {
        return obj.map((v) => `${pad}- ${typeof v === 'object' ? '\n' + objToYaml(v, indent + 1) : v}`).join('\n');
    }
    return Object.entries(obj)
        .map(([k, v]) => `${pad}${k}: ${typeof v === 'object' ? '\n' + objToYaml(v, indent + 1) : v}`)
        .join('\n');
}

function to_xml(src: string, from: string): string {
    if (from === 'json') {
        try {
            const data = JSON.parse(src);
            return `<?xml version="1.0" encoding="UTF-8"?>\n${objToXml(data, 'root')}`;
        } catch { return `<root>${escHtml(src)}</root>`; }
    }
    return `<?xml version="1.0" encoding="UTF-8"?>\n<root>\n${escHtml(src)}\n</root>`;
}

function objToXml(obj: any, tag: string): string {
    if (obj === null || obj === undefined) return `<${tag}/>\n`;
    if (typeof obj !== 'object') return `<${tag}>${escHtml(String(obj))}</${tag}>\n`;
    if (Array.isArray(obj)) {
        return obj.map((v) => objToXml(v, tag)).join('');
    }
    const children = Object.entries(obj).map(([k, v]) => objToXml(v, k)).join('');
    return `<${tag}>\n${children}</${tag}>\n`;
}

function markdownToHtml(md: string): string {
    let html = md
        .replace(/^### (.+)$/gm, '<h3>$1</h3>')
        .replace(/^## (.+)$/gm, '<h2>$1</h2>')
        .replace(/^# (.+)$/gm, '<h1>$1</h1>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`(.+?)`/g, '<code>$1</code>')
        .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
        .replace(/<\/ul>\n<ul>/g, '\n')
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>\n');
    return `<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><title>Converted</title></head><body>\n<p>${html}</p>\n</body></html>`;
}

function htmlToMarkdown(html: string): string {
    return html
        .replace(/<h1[^>]*>(.+?)<\/h1>/gi, '# $1')
        .replace(/<h2[^>]*>(.+?)<\/h2>/gi, '## $1')
        .replace(/<h3[^>]*>(.+?)<\/h3>/gi, '### $1')
        .replace(/<strong[^>]*>(.+?)<\/strong>/gi, '**$1**')
        .replace(/<b[^>]*>(.+?)<\/b>/gi, '**$1**')
        .replace(/<em[^>]*>(.+?)<\/em>/gi, '*$1*')
        .replace(/<i[^>]*>(.+?)<\/i>/gi, '*$1*')
        .replace(/<code[^>]*>(.+?)<\/code>/gi, '`$1`')
        .replace(/<li[^>]*>(.+?)<\/li>/gi, '- $1')
        .replace(/<\/?(ul|ol|div|span|p|body|html|head)[^>]*>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .trim();
}

function escHtml(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
