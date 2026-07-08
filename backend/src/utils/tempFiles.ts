import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { promisify } from 'util';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rmdir = promisify(fs.rm);
const mkdir = promisify(fs.mkdir);

export class TempFileManager {
  private tempDir: string;

  constructor(uploadDir: string = path.join(__dirname, '../../uploads')) {
    this.tempDir = uploadDir;
  }

  async createTempDir(prefix: string = 'tmp'): Promise<string> {
    const tempPath = path.join(this.tempDir, `${prefix}-${Date.now()}`);
    await mkdir(tempPath, { recursive: true });
    return tempPath;
  }

  async cleanupTempDir(dirPath: string): Promise<void> {
    try {
      await rmdir(dirPath, { recursive: true, force: true });
    } catch (error) {
      console.error(`Error cleaning up temp directory: ${dirPath}`, error);
    }
  }

  async cleanupOldFiles(maxAgeDays: number = 7): Promise<void> {
    const now = Date.now();
    const maxAge = maxAgeDays * 24 * 60 * 60 * 1000;

    try {
      const files = fs.readdirSync(this.tempDir);
      for (const file of files) {
        const filePath = path.join(this.tempDir, file);
        const stat = fs.statSync(filePath);
        if (now - stat.mtimeMs > maxAge) {
          await rmdir(filePath, { recursive: true, force: true });
        }
      }
    } catch (error) {
      console.error('Error cleaning up old files:', error);
    }
  }
}

export const tempFileManager = new TempFileManager();
