import { readFile, writeFile } from 'fs/promises';

/**
 * AudioParser — WAV ↔ RAW ↔ PCM ↔ текст (спектрограмма/ASCII)
 */
export class AudioParser {
    static async convert(input: string, output: string, from: string, to: string): Promise<void> {
        const ext = from.toLowerCase();
        if (ext === 'wav') {
            const { samples, sampleRate, channels, bitsPerSample } = await AudioParser.readWav(input);
            const toExt = to.toLowerCase();
            switch (toExt) {
                case 'raw':
                case 'pcm':  return writeFile(output, Buffer.from(samples.buffer));
                case 'txt':  return writeFile(output, AudioParser.toText(samples, sampleRate), 'utf-8');
                case 'json': return writeFile(output, JSON.stringify({ sampleRate, channels, bitsPerSample, samples: samples.length }, null, 2), 'utf-8');
                default:     return writeFile(output, Buffer.from(samples.buffer));
            }
        }
        if (ext === 'raw' || ext === 'pcm') {
            const data = await readFile(input);
            const samples = new Int16Array(data.buffer, data.byteOffset, data.length / 2);
            const toExt = to.toLowerCase();
            if (toExt === 'wav') return writeFile(output, AudioParser.createWav(samples));
            if (toExt === 'txt') return writeFile(output, AudioParser.toText(samples, 44100), 'utf-8');
            return writeFile(output, data);
        }
        const data = await readFile(input);
        return writeFile(output, data);
    }

    static async readWav(path: string) {
        const buf = await readFile(path);
        const channels = buf.readUInt16LE(22);
        const sampleRate = buf.readUInt32LE(24);
        const bitsPerSample = buf.readUInt16LE(34);
        const dataSize = buf.readUInt32LE(40);
        const dataStart = 44;
        const bytesPerSample = bitsPerSample / 8;
        const count = Math.floor(dataSize / bytesPerSample);
        const samples = new Int16Array(count);
        for (let i = 0; i < count; i++) {
            const byteOffset = dataStart + i * bytesPerSample;
            if (bitsPerSample === 16) samples[i] = buf.readInt16LE(byteOffset);
            else if (bitsPerSample === 8) samples[i] = (buf[byteOffset] - 128) << 8;
            else samples[i] = buf.readInt16LE(byteOffset);
        }
        return { samples, sampleRate, channels, bitsPerSample };
    }

    static createWav(samples: Int16Array, sampleRate = 44100, channels = 1): Buffer {
        const dataSize = samples.length * 2;
        const header = Buffer.alloc(44);
        header.write('RIFF', 0);
        header.writeUInt32LE(36 + dataSize, 4);
        header.write('WAVE', 8);
        header.write('fmt ', 12);
        header.writeUInt32LE(16, 16);
        header.writeUInt16LE(1, 20);
        header.writeUInt16LE(channels, 22);
        header.writeUInt32LE(sampleRate, 24);
        header.writeUInt32LE(sampleRate * channels * 2, 28);
        header.writeUInt16LE(channels * 2, 32);
        header.writeUInt16LE(16, 34);
        header.write('data', 36);
        header.writeUInt32LE(dataSize, 40);
        return Buffer.concat([header, Buffer.from(samples.buffer)]);
    }

    static toText(samples: Int16Array, sampleRate: number): string {
        const lines: string[] = [`Sample Rate: ${sampleRate}`, `Samples: ${samples.length}`, ''];
        const step = Math.max(1, Math.floor(samples.length / 200));
        for (let i = 0; i < samples.length; i += step) {
            const bar = Math.abs(samples[i]) / 32768;
            lines.push('|' + '#'.repeat(Math.round(bar * 50)).padEnd(50) + '|');
        }
        return lines.join('\n');
    }
}
