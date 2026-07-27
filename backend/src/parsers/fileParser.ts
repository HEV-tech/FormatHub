// Core parsing logic for different file formats
// All file parsing and format detection happens here

export interface ParsedFile {
  filename: string;
  mimetype: string;
  size: number;
  extension: string;
  category: 'image' | 'video' | 'audio' | 'document' | 'spreadsheet' | 'presentation' | 'archive' | 'ebook' | 'vector' | '3d' | 'cad' | 'code' | 'data' | 'database' | 'disk' | 'app';
}

export class FileParser {
  /**
   * Detect file category based on extension and MIME type
   */
  static detectCategory(filename: string, _mimetype: string): ParsedFile['category'] {
    const ext = filename.split('.').pop()?.toLowerCase() || '';
    
    const categories: Record<string, ParsedFile['category']> = {
      // Images
      'jpg': 'image', 'jpeg': 'image', 'png': 'image', 'gif': 'image', 'webp': 'image',
      'bmp': 'image', 'tiff': 'image', 'heic': 'image', 'heif': 'image', 'raw': 'image',
      'cr2': 'image', 'nef': 'image', 'arw': 'image', 'dng': 'image',
      
      // Video
      'mp4': 'video', 'avi': 'video', 'mov': 'video', 'mkv': 'video', 'webm': 'video',
      'flv': 'video', 'wmv': 'video', 'f4v': 'video',
      
      // Audio
      'mp3': 'audio', 'wav': 'audio', 'flac': 'audio', 'aac': 'audio', 'ogg': 'audio',
      'm4a': 'audio', 'wma': 'audio', 'opus': 'audio',
      
      // Documents
      'pdf': 'document', 'docx': 'document', 'doc': 'document', 'docm': 'document',
      'odt': 'document', 'rtf': 'document', 'txt': 'document',
      
      // Spreadsheets
      'xlsx': 'spreadsheet', 'xls': 'spreadsheet', 'csv': 'spreadsheet', 'ods': 'spreadsheet',
      'tsv': 'spreadsheet',
      
      // Presentations
      'pptx': 'presentation', 'ppt': 'presentation', 'odp': 'presentation', 'pptm': 'presentation',
      
      // Archives
      'zip': 'archive', 'rar': 'archive', '7z': 'archive', 'tar': 'archive', 'gz': 'archive',
      'bz2': 'archive', 'xz': 'archive',
      
      // E-books
      'epub': 'ebook', 'mobi': 'ebook', 'azw3': 'ebook', 'fb2': 'ebook',
      
      // Vector
      'svg': 'vector', 'ai': 'vector', 'eps': 'vector', 'cdr': 'vector', 'emf': 'vector',
      
      // 3D
      'stl': '3d', 'obj': '3d', 'gltf': '3d', 'glb': '3d', 'blend': '3d', '3ds': '3d',
      'ply': '3d', 'fbx': '3d',
      
      // CAD
      'dwg': 'cad', 'dxf': 'cad', 'step': 'cad', 'stp': 'cad', 'iges': 'cad', 'igs': 'cad',
      
      // Code
      'js': 'code', 'ts': 'code', 'jsx': 'code', 'tsx': 'code', 'py': 'code', 'java': 'code',
      'cpp': 'code', 'c': 'code', 'h': 'code', 'cs': 'code', 'php': 'code', 'rb': 'code',
      'go': 'code', 'rs': 'code', 'swift': 'code', 'kt': 'code', 'scala': 'code',
      'html': 'code', 'css': 'code', 'scss': 'code', 'less': 'code',
      
      // Data
      'json': 'data', 'xml': 'data', 'yaml': 'data', 'yml': 'data', 'toml': 'data',
      'md': 'data', 'markdown': 'data',
      
      // Database
      'sql': 'database', 'sqlite': 'database', 'db': 'database', 'mdb': 'database',
      
      // Disk
      'iso': 'disk', 'img': 'disk', 'dmg': 'disk',
      
      // Apps
      'apk': 'app', 'deb': 'app', 'rpm': 'app', 'msi': 'app',
    };
    
    return categories[ext] || 'data';
  }

  /**
   * Parse file and extract metadata
   */
  static parse(filename: string, mimetype: string, size: number): ParsedFile {
    const ext = filename.split('.').pop()?.toLowerCase() || '';
    
    return {
      filename,
      mimetype,
      size,
      extension: ext,
      category: this.detectCategory(filename, mimetype),
    };
  }
}

export default FileParser;
