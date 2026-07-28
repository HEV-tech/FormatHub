import { readFile, writeFile } from 'fs/promises';

export class WavParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const { samples, sampleRate } = await WavParser.readWav(input);
        const ext = to.toLowerCase();
        switch (ext) {
            case 'raw':
            case 'pcm':  return writeFile(output, Buffer.from(samples.buffer));
            case 'txt':  return writeFile(output, WavParser.toText(samples, sampleRate), 'utf-8');
            case 'json': return writeFile(output, JSON.stringify({ sampleRate, samples: samples.length }), 'utf-8');
            default:     return writeFile(output, Buffer.from(samples.buffer));
        }
    }

    static async readWav(path: string) {
        const buf = await readFile(path);
        const sampleRate = buf.readUInt32LE(24);
        const bitsPerSample = buf.readUInt16LE(34);
        const dataSize = buf.readUInt32LE(40);
        const bytesPerSample = bitsPerSample / 8;
        const count = Math.floor(dataSize / bytesPerSample);
        const samples = new Int16Array(count);
        for (let i = 0; i < count; i++) {
            const off = 44 + i * bytesPerSample;
            samples[i] = bitsPerSample === 16 ? buf.readInt16LE(off)
                : bitsPerSample === 8 ? (buf[off] - 128) << 8
                : buf.readInt16LE(off);
        }
        return { samples, sampleRate };
    }

    static createWav(samples: Int16Array, sampleRate = 44100): Buffer {
        const header = Buffer.alloc(44);
        header.write('RIFF', 0);
        header.writeUInt32LE(36 + samples.length * 2, 4);
        header.write('WAVE', 8);
        header.write('fmt ', 12);
        header.writeUInt32LE(16, 16);
        header.writeUInt16LE(1, 20); header.writeUInt16LE(1, 22);
        header.writeUInt32LE(sampleRate, 24);
        header.writeUInt32LE(sampleRate * 2, 28);
        header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34);
        header.write('data', 36);
        header.writeUInt32LE(samples.length * 2, 40);
        return Buffer.concat([header, Buffer.from(samples.buffer, samples.byteOffset, samples.byteLength)]);
    }

    static toText(samples: Int16Array, sampleRate: number): string {
        const lines: string[] = [`Sample Rate: ${sampleRate}`, `Samples: ${samples.length}`, ''];
        const step = Math.max(1, Math.floor(samples.length / 200));
        for (let i = 0; i < samples.length; i += step) {
            lines.push('|' + '#'.repeat(Math.round(Math.abs(samples[i]) / 32768 * 50)).padEnd(50) + '|');
        }
        return lines.join('\n');
    }
}
