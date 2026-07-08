// Format detection and validation
// Maps extensions to formats and handles conversion compatibility

export interface FormatInfo {
  name: string;
  extensions: string[];
  mimeTypes: string[];
  category: string;
  description?: string;
  convertibleTo?: string[];
}

export const FORMATS: Record<string, FormatInfo> = {
  // Images
  'JPEG': {
    name: 'JPEG',
    extensions: ['.jpg', '.jpeg'],
    mimeTypes: ['image/jpeg'],
    category: 'image',
    description: 'Joint Photographic Experts Group',
    convertibleTo: ['PNG', 'WebP', 'BMP', 'TIFF', 'GIF'],
  },
  'PNG': {
    name: 'PNG',
    extensions: ['.png'],
    mimeTypes: ['image/png'],
    category: 'image',
    description: 'Portable Network Graphics',
    convertibleTo: ['JPEG', 'WebP', 'BMP', 'TIFF', 'GIF'],
  },
  'WebP': {
    name: 'WebP',
    extensions: ['.webp'],
    mimeTypes: ['image/webp'],
    category: 'image',
    description: 'WebP format for web',
    convertibleTo: ['JPEG', 'PNG', 'BMP', 'TIFF', 'GIF'],
  },
  'GIF': {
    name: 'GIF',
    extensions: ['.gif'],
    mimeTypes: ['image/gif'],
    category: 'image',
    description: 'Graphics Interchange Format',
    convertibleTo: ['JPEG', 'PNG', 'WebP', 'BMP', 'TIFF'],
  },
  'BMP': {
    name: 'BMP',
    extensions: ['.bmp'],
    mimeTypes: ['image/bmp'],
    category: 'image',
    description: 'Bitmap image',
    convertibleTo: ['JPEG', 'PNG', 'WebP', 'TIFF', 'GIF'],
  },
  'TIFF': {
    name: 'TIFF',
    extensions: ['.tiff', '.tif'],
    mimeTypes: ['image/tiff'],
    category: 'image',
    description: 'Tagged Image File Format',
    convertibleTo: ['JPEG', 'PNG', 'WebP', 'BMP', 'GIF'],
  },
  'HEIC': {
    name: 'HEIC',
    extensions: ['.heic'],
    mimeTypes: ['image/heic'],
    category: 'image',
    description: 'High Efficiency Image Container',
    convertibleTo: ['JPEG', 'PNG', 'WebP', 'BMP'],
  },
  'RAW': {
    name: 'RAW',
    extensions: ['.raw', '.cr2', '.nef', '.arw', '.dng'],
    mimeTypes: ['image/raw', 'image/x-raw'],
    category: 'image',
    description: 'Raw image format (camera RAW)',
    convertibleTo: ['JPEG', 'PNG', 'TIFF'],
  },

  // Video
  'MP4': {
    name: 'MP4',
    extensions: ['.mp4'],
    mimeTypes: ['video/mp4'],
    category: 'video',
    description: 'MPEG-4 video',
    convertibleTo: ['AVI', 'MOV', 'MKV', 'WebM', 'FLV'],
  },
  'AVI': {
    name: 'AVI',
    extensions: ['.avi'],
    mimeTypes: ['video/avi', 'video/x-msvideo'],
    category: 'video',
    description: 'Audio Video Interleave',
    convertibleTo: ['MP4', 'MOV', 'MKV', 'WebM'],
  },
  'MOV': {
    name: 'MOV',
    extensions: ['.mov'],
    mimeTypes: ['video/quicktime'],
    category: 'video',
    description: 'QuickTime video',
    convertibleTo: ['MP4', 'AVI', 'MKV', 'WebM'],
  },
  'MKV': {
    name: 'MKV',
    extensions: ['.mkv'],
    mimeTypes: ['video/x-matroska'],
    category: 'video',
    description: 'Matroska video',
    convertibleTo: ['MP4', 'AVI', 'MOV', 'WebM'],
  },
  'WebM': {
    name: 'WebM',
    extensions: ['.webm'],
    mimeTypes: ['video/webm'],
    category: 'video',
    description: 'WebM video format',
    convertibleTo: ['MP4', 'AVI', 'MOV', 'MKV'],
  },

  // Audio
  'MP3': {
    name: 'MP3',
    extensions: ['.mp3'],
    mimeTypes: ['audio/mpeg'],
    category: 'audio',
    description: 'MPEG Audio Layer III',
    convertibleTo: ['WAV', 'FLAC', 'AAC', 'OGG', 'M4A'],
  },
  'WAV': {
    name: 'WAV',
    extensions: ['.wav'],
    mimeTypes: ['audio/wav', 'audio/x-wav'],
    category: 'audio',
    description: 'Waveform Audio File',
    convertibleTo: ['MP3', 'FLAC', 'AAC', 'OGG', 'M4A'],
  },
  'FLAC': {
    name: 'FLAC',
    extensions: ['.flac'],
    mimeTypes: ['audio/flac'],
    category: 'audio',
    description: 'Free Lossless Audio Codec',
    convertibleTo: ['MP3', 'WAV', 'AAC', 'OGG', 'M4A'],
  },
  'AAC': {
    name: 'AAC',
    extensions: ['.aac'],
    mimeTypes: ['audio/aac'],
    category: 'audio',
    description: 'Advanced Audio Coding',
    convertibleTo: ['MP3', 'WAV', 'FLAC', 'OGG', 'M4A'],
  },
  'OGG': {
    name: 'OGG',
    extensions: ['.ogg'],
    mimeTypes: ['audio/ogg'],
    category: 'audio',
    description: 'Ogg Vorbis audio',
    convertibleTo: ['MP3', 'WAV', 'FLAC', 'AAC', 'M4A'],
  },

  // Documents
  'PDF': {
    name: 'PDF',
    extensions: ['.pdf'],
    mimeTypes: ['application/pdf'],
    category: 'document',
    description: 'Portable Document Format',
    convertibleTo: [],
  },
  'DOCX': {
    name: 'DOCX',
    extensions: ['.docx'],
    mimeTypes: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    category: 'document',
    description: 'Microsoft Word (modern)',
    convertibleTo: ['PDF', 'ODT', 'TXT'],
  },
  'TXT': {
    name: 'TXT',
    extensions: ['.txt'],
    mimeTypes: ['text/plain'],
    category: 'document',
    description: 'Plain text',
    convertibleTo: ['PDF'],
  },

  // Archives
  'ZIP': {
    name: 'ZIP',
    extensions: ['.zip'],
    mimeTypes: ['application/zip'],
    category: 'archive',
    description: 'ZIP archive',
    convertibleTo: ['7Z', 'TAR', 'RAR'],
  },
  'RAR': {
    name: 'RAR',
    extensions: ['.rar'],
    mimeTypes: ['application/x-rar-compressed'],
    category: 'archive',
    description: 'RAR archive',
    convertibleTo: ['ZIP', '7Z'],
  },
  '7Z': {
    name: '7Z',
    extensions: ['.7z'],
    mimeTypes: ['application/x-7z-compressed'],
    category: 'archive',
    description: '7-Zip archive',
    convertibleTo: ['ZIP', 'RAR'],
  },
};

export class FormatDetector {
  static getFormatByExtension(ext: string): FormatInfo | null {
    const normalized = ext.toLowerCase().startsWith('.') ? ext : `.${ext}`;
    
    for (const [, format] of Object.entries(FORMATS)) {
      if (format.extensions.includes(normalized)) {
        return format;
      }
    }
    
    return null;
  }

  static getFormatByMimetype(mimetype: string): FormatInfo | null {
    for (const [, format] of Object.entries(FORMATS)) {
      if (format.mimeTypes.includes(mimetype)) {
        return format;
      }
    }
    
    return null;
  }

  static canConvert(fromFormat: string, toFormat: string): boolean {
    const from = this.getFormatByExtension(fromFormat) || this.getFormatByMimetype(fromFormat);
    if (!from) return false;

    return from.convertibleTo?.includes(toFormat.toUpperCase()) || false;
  }

  static getAvailableFormats(category: string): FormatInfo[] {
    return Object.values(FORMATS).filter((f) => f.category === category);
  }
}

export default FormatDetector;
