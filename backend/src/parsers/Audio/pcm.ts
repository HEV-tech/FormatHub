import { readFile, writeFile } from 'fs/promises';
import { WavParser } from './wav.js';

export class PcmParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const data = await readFile(input);
        const samples = new Int16Array(data.buffer, data.byteOffset, data.length / 2);
        const ext = to.toLowerCase();
        switch (ext) {
            case 'wav':  return writeFile(output, WavParser.createWav(samples));
            case 'txt':  return writeFile(output, WavParser.toText(samples, 44100), 'utf-8');
            default:     return writeFile(output, data);
        }
    }
}
