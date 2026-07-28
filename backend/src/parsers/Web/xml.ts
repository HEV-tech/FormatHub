import { readFile, writeFile } from 'fs/promises';

/**
 * XmlParser — XML ↔ JSON ↔ CSV ↔ TXT ↔ HTML
 */
export class XmlParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const src = await readFile(input, 'utf-8');
        const ext = to.toLowerCase();

        switch (ext) {
            case 'json': return writeFile(output, xmlToJson(src), 'utf-8');
            case 'csv':
            case 'tsv': {
                const arr = xmlToArray(src);
                return writeFile(output, arrToCsv(arr, ext === 'tsv' ? '\t' : ','), 'utf-8');
            }
            case 'txt':  return writeFile(output, xmlToTxt(src), 'utf-8');
            case 'html': return writeFile(output, xmlToHtml(src), 'utf-8');
            case 'pdf': {
                const { createTextPdf } = await import('../pdf-helper.js');
                const text = src.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                return createTextPdf(text, output);
            }
            default:     return writeFile(output, src, 'utf-8');
        }
    }
}

/* Simple SAX-ish XML parser → JS object */
function xmlToObj(xml: string): any {
    const stripped = xml.replace(/<\?[^?]*\?>/g, '').replace(/<!--[\s\S]*?-->/g, '');
    const nodeMatch = stripped.match(/^[\s\S]*<(\w+)[^>]*>([\s\S]*)<\/\1>$/);
    if (!nodeMatch) return { root: stripped.trim() };
    const [, tag, inner] = nodeMatch;
    return { [tag]: parseInner(inner.trim()) };
}

function parseInner(s: string): any {
    if (!s) return null;
    if (/^[\s\S]*<\/\w+>$/.test(s)) {
        const childTags = extractTopLevel(s);
        if (childTags.length > 1 || childTags[0]?.tag) {
            const result: any = {};
            for (const c of childTags) {
                const val = parseInner(c.content);
                if (result[c.tag]) {
                    if (!Array.isArray(result[c.tag])) result[c.tag] = [result[c.tag]];
                    result[c.tag].push(val);
                } else result[c.tag] = val;
            }
            return result;
        }
    }
    return s.replace(/<[^>]+>/g, '').trim();
}

function extractTopLevel(s: string): { tag: string; content: string }[] {
    const results: { tag: string; content: string }[] = [];
    let depth = 0;
    let currentTag = '';
    let content = '';
    let inTag = false;
    let tagStr = '';

    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === '<') {
            if (s[i + 1] === '/') {
                if (depth === 1 && currentTag) {
                    results.push({ tag: currentTag, content });
                    currentTag = '';
                    content = '';
                }
                depth--;
                inTag = false;
            } else if (s[i + 1] === '!') {
                // comment
            } else {
                if (depth === 0) { inTag = true; tagStr = ''; }
                depth++;
            }
        } else if (ch === '>' && inTag) {
            inTag = false;
            if (depth === 1) {
                const match = tagStr.match(/^(\w+)/);
                if (match) currentTag = match[1];
            }
        } else if (inTag) {
            tagStr += ch;
        } else if (depth >= 1) {
            content += ch;
        }
    }
    return results;
}

function xmlToJson(src: string): string {
    const obj = xmlToObj(src);
    return JSON.stringify(obj, null, 2);
}

function xmlToArray(src: string): Record<string, string>[] {
    const obj = xmlToObj(src);
    const firstKey = Object.keys(obj)[0];
    const children = obj[firstKey];
    if (!children) return [];
    if (typeof children !== 'object') return [{ value: children }];
    return Object.entries(children).map(([k, v]) => {
        if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
            return Object.fromEntries(Object.entries(v).map(([kk, vv]) => [kk, String(vv)]));
        }
        return { [k]: String(v) };
    });
}

function xmlToTxt(src: string): string {
    return src.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/> </g, '><').replace(/>\s+</g, ' ').trim();
}

function xmlToHtml(src: string): string {
    return `<!DOCTYPE html>\n<html><head><meta charset="UTF-8"><title>XML</title></head>\n<body><pre>${escHtml(src)}</pre></body></html>`;
}

function arrToCsv(arr: Record<string, any>[], sep: string): string {
    if (arr.length === 0) return '';
    const headers = [...new Set(arr.flatMap((r) => Object.keys(r)))];
    const rows = arr.map((r) => headers.map((h) => String(r[h] ?? '')).join(sep));
    return [headers.join(sep), ...rows].join('\n');
}

function escHtml(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
