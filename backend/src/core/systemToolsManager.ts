// System tools management - handles detection and execution of external tools
// FFmpeg, LibreOffice, Ghostscript, pandoc, calibre, tesseract, etc.

export interface ToolConfig {
  command: string;
  name: string;
  version?: string;
  isAvailable: boolean;
}

export class SystemToolsManager {
  private tools: Map<string, ToolConfig> = new Map();

  constructor() {
    this.initializeTools();
  }

  private initializeTools() {
    this.tools.set('ffmpeg', {
      command: 'ffmpeg',
      name: 'FFmpeg',
      isAvailable: false,
    });

    this.tools.set('libreoffice', {
      command: process.platform === 'win32' ? 'soffice' : 'libreoffice',
      name: 'LibreOffice',
      isAvailable: false,
    });

    this.tools.set('ghostscript', {
      command: process.platform === 'win32' ? 'gswin64c' : 'gs',
      name: 'Ghostscript',
      isAvailable: false,
    });

    this.tools.set('pandoc', {
      command: 'pandoc',
      name: 'Pandoc',
      isAvailable: false,
    });

    this.tools.set('tesseract', {
      command: 'tesseract',
      name: 'Tesseract',
      isAvailable: false,
    });
  }

  async checkTools(): Promise<Record<string, boolean>> {
    const results: Record<string, boolean> = {};
    
    for (const [key, tool] of this.tools) {
      const available = await this.checkTool(tool.command);
      results[key] = available;
      tool.isAvailable = available;
    }

    return results;
  }

  private async checkTool(command: string): Promise<boolean> {
    try {
      const { exec } = require('child_process');
      const { promisify } = require('util');
      const execAsync = promisify(exec);

      await execAsync(
        process.platform === 'win32' ? `where ${command}` : `which ${command}`
      );
      
      return true;
    } catch {
      return false;
    }
  }

  getTool(toolName: string): ToolConfig | undefined {
    return this.tools.get(toolName);
  }

  isToolAvailable(toolName: string): boolean {
    return this.tools.get(toolName)?.isAvailable ?? false;
  }

  getAllTools(): Record<string, ToolConfig> {
    const result: Record<string, ToolConfig> = {};
    
    for (const [key, tool] of this.tools) {
      result[key] = tool;
    }

    return result;
  }
}

export const systemToolsManager = new SystemToolsManager();
export default SystemToolsManager;
