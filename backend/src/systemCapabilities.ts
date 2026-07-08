import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';

const execAsync = promisify(exec);

export interface SystemCapabilities {
  ffmpeg: boolean;
  libreoffice: boolean;
  ghostscript: boolean;
  pandoc: boolean;
  calibre: boolean;
  tesseract: boolean;
  imagemagick: boolean;
  libvips: boolean;
}

export class SystemCapabilitiesChecker {
  async checkAll(): Promise<SystemCapabilities> {
    const [ffmpeg, libreoffice, ghostscript, pandoc, calibre, tesseract, imagemagick, libvips] =
      await Promise.all([
        this.checkFFmpeg(),
        this.checkLibreOffice(),
        this.checkGhostscript(),
        this.checkPandoc(),
        this.checkCalibre(),
        this.checkTesseract(),
        this.checkImageMagick(),
        this.checkLibVips(),
      ]);

    return {
      ffmpeg,
      libreoffice,
      ghostscript,
      pandoc,
      calibre,
      tesseract,
      imagemagick,
      libvips,
    };
  }

  private async checkCommand(command: string): Promise<boolean> {
    try {
      const checkCmd = process.platform === 'win32' ? `where ${command}` : `which ${command}`;
      await execAsync(checkCmd);
      return true;
    } catch {
      return false;
    }
  }

  private async checkFFmpeg(): Promise<boolean> {
    return this.checkCommand('ffmpeg');
  }

  private async checkLibreOffice(): Promise<boolean> {
    return this.checkCommand('soffice');
  }

  private async checkGhostscript(): Promise<boolean> {
    return this.checkCommand('gs');
  }

  private async checkPandoc(): Promise<boolean> {
    return this.checkCommand('pandoc');
  }

  private async checkCalibre(): Promise<boolean> {
    return this.checkCommand('ebook-convert');
  }

  private async checkTesseract(): Promise<boolean> {
    return this.checkCommand('tesseract');
  }

  private async checkImageMagick(): Promise<boolean> {
    return this.checkCommand('convert');
  }

  private async checkLibVips(): Promise<boolean> {
    return this.checkCommand('vips');
  }
}

export const capabilitiesChecker = new SystemCapabilitiesChecker();
