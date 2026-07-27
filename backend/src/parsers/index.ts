/**
 * Parser index — диспетчер по расширениям.
 */

export { TextParser } from './text.js';
export { CsvParser } from './csv.js';
export { MarkdownParser } from './markdown.js';
export { TarParser } from './tar.js';
import { ImageParser } from './image.js';
export { ImageParser } from './image.js';
export { AudioParser } from './audio.js';
export { JsonParser } from './json.js';
export { XmlParser } from './xml.js';

import { TextParser } from './text.js';
import { MarkdownParser } from './markdown.js';
import { TarParser } from './tar.js';
import { AudioParser } from './audio.js';
import { JsonParser } from './json.js';
import { XmlParser } from './xml.js';

const parsers: Record<string, any> = {
    txt: TextParser, csv: TextParser, json: JsonParser, xml: XmlParser,
    md: MarkdownParser, html: TextParser, htm: TextParser, css: TextParser, js: TextParser, ts: TextParser,
    tar: TarParser,
    bmp: ImageParser, ppm: ImageParser, pgm: ImageParser, pbm: ImageParser,
    wav: AudioParser, pcm: AudioParser, raw: AudioParser,
};

export async function convert(inputPath: string, outputPath: string, from: string, to: string): Promise<void> {
    const ext = from.toLowerCase();
    const Parser = parsers[ext] || TextParser;
    await Parser.convert(inputPath, outputPath, from, to);
}