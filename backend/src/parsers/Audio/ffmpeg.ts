import { exec } from 'child_process';
import { promisify } from 'util';
const execAsync = promisify(exec);

export class FfmpegAudioParser {
    static async convert(input: string, output: string, _from: string, to: string): Promise<void> {
        const ffmpegPath = (await import('ffmpeg-static')).default;
        if (!ffmpegPath) throw new Error('ffmpeg-static not available');
        const ext = to.toLowerCase();
        const args = FfmpegAudioParser.getArgs(ext);
        const cmd = `"${ffmpegPath}" -y -i "${input}" ${args} "${output}"`;
        try { await execAsync(cmd, { timeout: 60000 }); }
        catch (err: any) { throw new Error(`Audio conversion failed: ${err.message}`); }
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
