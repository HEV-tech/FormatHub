import { execFile, type ChildProcess } from 'child_process';
import { runWithTimeout, LIMITS } from '../index.js';

export class FfmpegAudioParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const ffmpegPath = (await import('ffmpeg-static')).default as unknown as string;
        if (!ffmpegPath) throw new Error('ffmpeg-static not available');
        const ext = to.toLowerCase();
        const args = FfmpegAudioParser.getArgs(ext);
        // SECURITY (C1): pass arguments as an argv array — never interpolate paths
        // into a shell string. `execFile` does not spawn a shell, so a crafted
        // filename containing quotes/semicolons/$() cannot break out.
        const argv = ['-y', '-i', input, ...args.split(' '), output];

        // Reliability: run under runWithTimeout, which SIGKILLs the child process
        // on timeout so a hung ffmpeg cannot leak or pin the CPU.
        const childRef: { p?: ChildProcess } = {};
        const promise = new Promise<void>((resolve, reject) => {
            const child = execFile(ffmpegPath, argv, {}, (err: any) => {
                if (err) reject(new Error(`Audio conversion failed: ${err.message}`));
                else resolve();
            });
            childRef.p = child;
        });

        await runWithTimeout(promise, LIMITS.MAX_CONVERSION_MS, () => {
            childRef.p?.kill('SIGKILL');
        });
    }
    static getArgs(ext: string): string {
        switch (ext) {
            case 'mp3': return '-codec:a libmp3lame -q:a 2';
            case 'wav': return '-codec:a pcm_s16le';
            case 'ogg': return '-codec:a libvorbis -q:a 4';
            case 'flac': return '-codec:a flac';
            case 'aac': case 'm4a': return '-codec:a aac -b:a 192k';
            case 'wma': return '-codec:a wmav2 -b:a 192k';
            case 'aiff': return '-codec:a pcm_s16be';
            case 'opus': return '-codec:a libopus -b:a 128k';
            default: return '-codec:a copy';
        }
    }
}
