import { readFile, writeFile } from 'fs/promises';

/**
 * IniParser — INI ↔ JSON ↔ TXT
 * Supports [sections], key=value, key:value, ;comments, #comments.
 */
export class IniParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const src = await readFile(input, 'utf-8');
        const ext = to.toLowerCase();

        switch (ext) {
            case 'json': return writeFile(output, iniToJson(src), 'utf-8');
            case 'html': return writeFile(output, iniToHtml(src), 'utf-8');
            case 'txt':  return writeFile(output, iniToTxt(src), 'utf-8');
            default:     return writeFile(output, src, 'utf-8');
        }
    }
}

/* ——— INI parser ——— */

function parseIni(src: string): Record<string, any> {
    const result: Record<string, any> = {};
    let section = result;
    let currentSection = '';

    const lines = src.split(/\r?\n/);
    for (const raw of lines) {
        const line = raw.trim();
        // Skip empty and comments
        if (!line || line.startsWith(';') || line.startsWith('#')) continue;

        // Section header: [section] or [section "sub"]
        const sectionMatch = line.match(/^\[([^\]]+)\]/);
        if (sectionMatch) {
            currentSection = sectionMatch[1];
            if (!result[currentSection]) result[currentSection] = {};
            section = result[currentSection];
            continue;
        }

        // Key = value or Key : value
        const kvMatch = line.match(/^([^=:]+?)\s*[=:]\s*(.*)$/);
        if (kvMatch) {
            const key = kvMatch[1].trim();
            const val = kvMatch[2].trim()
                .replace(/^["']|["']$/g, '')  // strip surrounding quotes
                .replace(/\\(.)/g, '$1');       // unescape
            section[key] = val;
        }
    }

    return result;
}

/* ——— INI → other formats ——— */

function iniToJson(src: string): string {
    const data = parseIni(src);
    return JSON.stringify(data, null, 2);
}

function iniToHtml(src: string): string {
    const data = parseIni(src);
    const text = JSON.stringify(data, null, 2);
    return `<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><title>INI</title></head><body><pre>${esc(text)}</pre></body></html>`;
}

function iniToTxt(src: string): string {
    const data = parseIni(src);
    const lines: string[] = [];
    for (const [section, values] of Object.entries(data)) {
        if (typeof values === 'object' && values !== null) {
            lines.push(`[${section}]`);
            for (const [k, v] of Object.entries(values)) {
                lines.push(`${k}=${v}`);
            }
            lines.push('');
        } else {
            lines.push(`${section}=${values}`);
        }
    }
    return lines.join('\n');
}

function esc(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
