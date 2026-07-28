import { readFile, writeFile } from 'fs/promises';

/**
 * YamlParser — YAML ↔ JSON ↔ XML ↔ CSV ↔ TXT
 * Minimal YAML subset: indentation-based, arrays, nested objects, booleans/null/numbers.
 */
export class YamlParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const src = await readFile(input, 'utf-8');
        const ext = to.toLowerCase();

        switch (ext) {
            case 'json': return writeFile(output, yamlToJson(src), 'utf-8');
            case 'csv':
            case 'tsv':  return writeFile(output, yamlToCsv(src, ext === 'tsv' ? '\t' : ','), 'utf-8');
            case 'xml':  return writeFile(output, yamlToXml(src), 'utf-8');
            case 'html': return writeFile(output, yamlToHtml(src), 'utf-8');
            case 'txt':  return writeFile(output, yamlToTxt(src), 'utf-8');
            default:     return writeFile(output, src, 'utf-8');
        }
    }
}

/* ——— YAML parser ——— */

function parseYaml(src: string): any {
    const lines = src.split(/\r?\n/);
    const root: any = {};
    const stack: { indent: number; obj: any; key?: string }[] = [{ indent: -1, obj: root }];
    let i = 0;

    while (i < lines.length) {
        const raw = lines[i];
        const trimmed = raw.trimEnd();

        // Skip empty lines and comments
        if (!trimmed || /^\s*#/.test(trimmed)) { i++; continue; }

        const indent = raw.length - raw.trimStart().length;

        // Pop stack back to correct indent level
        while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
            stack.pop();
        }

        const parent = stack[stack.length - 1].obj;

        // Array item: "- value"
        const arrayMatch = trimmed.match(/^-\s+(.*)$/);
        if (arrayMatch) {
            const ctx = stack[stack.length - 1];
            if (!Array.isArray(ctx.obj)) {
                const arr: any[] = [];
                if (ctx.key && stack.length > 1) {
                    const grandparent = stack[stack.length - 2].obj;
                    if (grandparent) grandparent[ctx.key] = arr;
                }
                ctx.obj = arr;
            }
            const val = parseScalar(arrayMatch[1]);
            ctx.obj.push(val);
            // Check if next line is nested under this array item
            const nextLine = lines[i + 1];
            if (nextLine && !/^\s*$/.test(nextLine) && !/^\s*#/.test(nextLine)) {
                const nextIndent = nextLine.length - nextLine.trimStart().length;
                if (nextIndent > indent) {
                    const idx = ctx.obj.length - 1;
                    ctx.obj[idx] = {};
                    stack.push({ indent: indent + 1, obj: ctx.obj[idx] });
                }
            }
            i++;
            continue;
        }

        // Key: value or Key:
        const kvMatch = trimmed.match(/^([a-zA-Z_][\w.-]*?)\s*:\s*(.*)$/);
        if (kvMatch) {
            const key = kvMatch[1];
            const valStr = kvMatch[2].trim();

            if (valStr === '|' || valStr === '>') {
                // Block scalar — capture content as string
                parent[key] = '';
                stack.push({ indent, obj: '' });
                i++;
                continue;
            }

            if (valStr === '') {
                // Nested object
                const newObj: any = {};
                parent[key] = newObj;
                stack.push({ indent, obj: newObj });
                i++;
                continue;
            }

            if (valStr === '[]' || valStr === '[ ]') {
                parent[key] = [];
                i++;
                continue;
            }

            parent[key] = parseScalar(valStr);
            i++;
            continue;
        }

        // Plain text line (part of a block scalar)
        if (stack.length > 1) {
            const current = stack[stack.length - 1];
            if (typeof current.obj === 'string') {
                current.obj += '\n' + trimmed;
                i++;
                continue;
            }
        }

        i++;
    }

    return stack[0].obj;
}

function parseScalar(val: string): any {
    val = val.trim();
    if (val === 'null' || val === '~') return null;
    if (val === 'true' || val === 'yes' || val === 'on') return true;
    if (val === 'false' || val === 'no' || val === 'off') return false;
    if (/^-?\d+$/.test(val)) return parseInt(val, 10);
    if (/^-?\d+\.\d*$/.test(val) || /^-?\.\d+$/.test(val)) return parseFloat(val);
    // Remove surrounding quotes
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        return val.slice(1, -1);
    }
    return val;
}

/* ——— YAML → other formats ——— */

function yamlToJson(src: string): string {
    const data = parseYaml(src);
    return JSON.stringify(data, null, 2);
}

function yamlToCsv(src: string, sep: string): string {
    const data = parseYaml(src);
    const rows = Array.isArray(data) ? data : [data];
    if (rows.length === 0) return '';
    const headers = [...new Set(rows.flatMap((r: any) => typeof r === 'object' && r ? Object.keys(r) : []))];
    if (headers.length === 0) return rows.map((r: any) => String(r)).join('\n');
    const csv = rows.map((r: any) => headers.map((h) => String(r?.[h] ?? '')).join(sep));
    return [headers.join(sep), ...csv].join('\n');
}

function yamlToXml(src: string): string {
    const data = parseYaml(src);
    const toXml = (obj: any, tag: string, indent = 0): string => {
        const pad = '  '.repeat(indent);
        if (obj === null || obj === undefined) return `${pad}<${tag}/>\n`;
        if (typeof obj !== 'object') return `${pad}<${tag}>${esc(obj)}</${tag}>\n`;
        if (Array.isArray(obj)) return obj.map((v) => toXml(v, tag, indent)).join('');
        const children = Object.entries(obj).map(([k, v]) => toXml(v, k, indent + 1)).join('');
        return `${pad}<${tag}>\n${children}${pad}</${tag}>\n`;
    };
    return `<?xml version="1.0" encoding="UTF-8"?>\n${toXml(data, 'root')}`;
}

function yamlToHtml(src: string): string {
    const data = parseYaml(src);
    const text = JSON.stringify(data, null, 2);
    return `<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><title>YAML</title></head><body><pre>${esc(text)}</pre></body></html>`;
}

function yamlToTxt(src: string): string {
    const data = parseYaml(src);
    return JSON.stringify(data, null, 2);
}

function esc(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
