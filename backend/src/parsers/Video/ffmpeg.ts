import { execFile, type ChildProcess } from 'child_process';
import { runWithTimeout, LIMITS } from '../index.js';

export class FfmpegVideoParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const ffmpegPath = (await import('ffmpeg-static')).default as unknown as string;
        if (!ffmpegPath) throw new Error('ffmpeg-static not available');
        const ext = to.toLowerCase();

        const runFfmpeg = (argv: string[]): Promise<void> => {
            const childRef: { p?: ChildProcess } = {};
            const promise = new Promise<void>((resolve, reject) => {
                const child = execFile(ffmpegPath, argv, {}, (err: any) => {
                    if (err) reject(new Error(`Video conversion failed: ${err.message}`));
                    else resolve();
                });
                childRef.p = child;
            });
            return runWithTimeout(promise, LIMITS.MAX_CONVERSION_MS, () => {
                childRef.p?.kill('SIGKILL');
            });
        };

        // Frame extraction to image
        if (ext === 'png' || ext === 'jpg' || ext === 'jpeg') {
            const codec = ext === 'png' ? 'png' : 'mjpeg';
            // SECURITY (C1): argv array, no shell — crafted paths cannot break out.
            const argv = ['-y', '-i', input, '-vframes', '1', '-codec:v', codec, output];
            await runFfmpeg(argv);
            return;
        }
        const args = FfmpegVideoParser.getArgs(ext);
        // SECURITY (C1): argv array, no shell interpolation of input/output paths.
        const argv = ['-y', '-i', input, ...args.split(' '), output];
        await runFfmpeg(argv);
    }
    static getArgs(ext: string): string {
        switch (ext) {
            case 'mp4': return '-codec:v libx264 -preset medium -crf 23 -codec:a aac -b:a 128k';
            case 'avi': return '-codec:v mpeg4 -q:v 5 -codec:a mp3 -q:a 2';
            case 'mov': return '-codec:v libx264 -preset medium -crf 23 -codec:a aac';
            case 'mkv': return '-codec:v libx264 -preset medium -crf 23 -codec:a aac';
            case 'webm': return '-codec:v libvpx-vp9 -crf 30 -codec:a libopus -b:a 128k';
            case 'wmv': return '-codec:v wmv1 -q:v 5 -codec:a wmav2 -b:a 192k';
            case 'flv': return '-codec:v libx264 -preset medium -crf 23 -codec:a aac';
            case '3gp': return '-codec:v libx264 -preset baseline -crf 28 -codec:a aac -b:a 64k -s 320x240';
            case 'gif': return '-vf "fps=10,scale=480:-1" -loop 0';
            case 'mp3': return '-vn -codec:a libmp3lame -q:a 2';
            default: return '-codec copy';
        }
    }
}
