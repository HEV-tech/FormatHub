import { readFile, writeFile } from 'fs/promises';

/**
 * JsonParser — JSON ↔ CSV ↔ XML ↔ YAML ↔ TXT
 */
export class JsonParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const src = await readFile(input, 'utf-8');
        const ext = to.toLowerCase();

        switch (ext) {
            case 'csv':
            case 'tsv': {
                const arr = parseJson(src);
                return writeFile(output, arrToCsv(arr, ext === 'tsv' ? '\t' : ','), 'utf-8');
            }
            case 'xml':  return writeFile(output, jsonToXml(src), 'utf-8');
            case 'yaml':
            case 'yml':  return writeFile(output, jsonToYaml(src), 'utf-8');
            case 'txt':  return writeFile(output, jsonToTxt(src), 'utf-8');
            case 'html': return writeFile(output, jsonToHtml(src), 'utf-8');
            case 'pdf': {
                const { createTextPdf } = await import('../pdf-helper.js');
                const text = JSON.stringify(parseJsonOrThrow(src), null, 2);
                return createTextPdf(text, output);
            }
            default:     return writeFile(output, src, 'utf-8');
        }
    }
}

function parseJson(src: string): Record<string, any>[] {
    try {
        const data = JSON.parse(src);
        return Array.isArray(data) ? data : [data];
    } catch {
        return [];
    }
}

// M3: parse JSON with a clear, user-facing error instead of a raw SyntaxError.
function parseJsonOrThrow(src: string): any {
    try {
        return JSON.parse(src);
    } catch {
        throw new Error('Invalid JSON input: could not parse source file');
    }
}

function arrToCsv(arr: Record<string, any>[], sep = ','): string {
    if (arr.length === 0) return '';
    const headers = [...new Set(arr.flatMap((r) => Object.keys(r)))];
    const rows = arr.map((r) => headers.map((h) => csvEsc(String(r[h] ?? ''))).join(sep));
    return [headers.join(sep), ...rows].join('\n');
}

function csvEsc(s: string): string {
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
        return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
}

function jsonToXml(src: string): string {
    const data = parseJsonOrThrow(src);
    return `<?xml version="1.0" encoding="UTF-8"?>\n${objToXml(data, 'root')}`;
}

function objToXml(obj: any, tag: string, indent = 0): string {
    const pad = '  '.repeat(indent);
    if (obj === null || obj === undefined) return `${pad}<${tag}/>\n`;
    if (typeof obj !== 'object') return `${pad}<${tag}>${escXml(String(obj))}</${tag}>\n`;
    if (Array.isArray(obj)) return obj.map((v) => objToXml(v, tag, indent)).join('');
    const children = Object.entries(obj).map(([k, v]) => objToXml(v, k, indent + 1)).join('');
    return `${pad}<${tag}>\n${children}${pad}</${tag}>\n`;
}

function jsonToYaml(src: string): string {
    const data = parseJsonOrThrow(src);
    return typeof data === 'object' ? objToYaml(data) : String(data);
}

function objToYaml(obj: any, depth = 0): string {
    const pad = '  '.repeat(depth);
    if (obj === null || obj === undefined) return 'null';
    if (typeof obj !== 'object') return String(obj);
    if (Array.isArray(obj)) {
        return obj.map((v) => {
            if (typeof v !== 'object' || v === null) return `${pad}- ${v}`;
            return `${pad}-\n${objToYaml(v, depth + 1)}`;
        }).join('\n');
    }
    return Object.entries(obj).map(([k, v]) => {
        if (typeof v !== 'object' || v === null) return `${pad}${k}: ${v}`;
        return `${pad}${k}:\n${objToYaml(v, depth + 1)}`;
    }).join('\n');
}

function jsonToTxt(src: string): string {
    const data = parseJsonOrThrow(src);
    if (Array.isArray(data)) {
        return data.map((r) => typeof r === 'object' ? Object.values(r).join('\t') : String(r)).join('\n');
    }
    return JSON.stringify(data, null, 2);
}

function jsonToHtml(src: string): string {
    const data = parseJsonOrThrow(src);
    const text = Array.isArray(data)
        ? data.map((r) => typeof r === 'object' ? Object.entries(r).map(([k, v]) => `<b>${escHtml(k)}:</b> ${escHtml(String(v))}`).join(' &middot; ') : escHtml(String(r))).join('<br>\n')
        : JSON.stringify(data, null, 2);
    return `<!DOCTYPE html>\n<html><head><meta charset="UTF-8"><title>JSON</title></head>\n<body><pre>${escHtml(text)}</pre></body></html>`;
}

function escXml(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escHtml(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
