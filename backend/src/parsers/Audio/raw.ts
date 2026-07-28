import { PcmParser } from './pcm.js';

/**
 * RawParser — delegates to PcmParser for raw PCM data.
 */
export class RawParser {
    static async convert(input: string, output: string, from: string, to: string): Promise<void> {
        return PcmParser.convert(input, output, from, to);
    }
}
