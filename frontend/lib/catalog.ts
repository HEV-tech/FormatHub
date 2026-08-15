// M2: real format catalog. Previously an empty stub. Mirrors the converters that
// actually exist in backend/src/parsers (see parsers/index.ts) so the UI and the
// engine stay in sync.

export interface FormatInfo {
    ext: string;
    label: string;
    convertible: boolean; // does the backend have a real converter?
}

export interface CategoryInfo {
    id: string;
    label: string;
    formats: FormatInfo[];
}

export const formatCatalog: CategoryInfo[] = [
    {
        id: 'documents',
        label: 'Documents',
        formats: [
            { ext: 'docx', label: 'Word (DOCX)', convertible: true },
            { ext: 'doc', label: 'Word (DOC)', convertible: true },
            { ext: 'odt', label: 'OpenDocument Text', convertible: true },
            { ext: 'rtf', label: 'Rich Text Format', convertible: true },
            { ext: 'txt', label: 'Plain Text', convertible: true },
            { ext: 'pdf', label: 'PDF', convertible: true },
            { ext: 'md', label: 'Markdown', convertible: true },
        ],
    },
    {
        id: 'spreadsheets',
        label: 'Spreadsheets',
        formats: [
            { ext: 'csv', label: 'CSV', convertible: true },
            { ext: 'tsv', label: 'TSV', convertible: true },
            { ext: 'xlsx', label: 'Excel (XLSX)', convertible: true },
            { ext: 'xls', label: 'Excel (XLS)', convertible: true },
            { ext: 'ods', label: 'OpenDocument Sheet', convertible: true },
        ],
    },
    {
        id: 'slides',
        label: 'Slides',
        formats: [
            { ext: 'pptx', label: 'PowerPoint (PPTX)', convertible: true },
            { ext: 'ppt', label: 'PowerPoint (PPT)', convertible: true },
            { ext: 'ppsx', label: 'PowerPoint Show', convertible: true },
        ],
    },
    {
        id: 'images',
        label: 'Images',
        formats: [
            { ext: 'jpg', label: 'JPEG', convertible: true },
            { ext: 'png', label: 'PNG', convertible: true },
            { ext: 'webp', label: 'WebP', convertible: true },
            { ext: 'gif', label: 'GIF', convertible: true },
            { ext: 'tiff', label: 'TIFF', convertible: true },
            { ext: 'avif', label: 'AVIF', convertible: true },
            { ext: 'heic', label: 'HEIC', convertible: true },
            { ext: 'bmp', label: 'BMP', convertible: true },
            { ext: 'svg', label: 'SVG', convertible: true },
        ],
    },
    {
        id: 'audio',
        label: 'Audio',
        formats: [
            { ext: 'mp3', label: 'MP3', convertible: true },
            { ext: 'wav', label: 'WAV', convertible: true },
            { ext: 'ogg', label: 'OGG', convertible: true },
            { ext: 'flac', label: 'FLAC', convertible: true },
            { ext: 'aac', label: 'AAC', convertible: true },
            { ext: 'm4a', label: 'M4A', convertible: true },
            { ext: 'wma', label: 'WMA', convertible: true },
            { ext: 'aiff', label: 'AIFF', convertible: true },
        ],
    },
    {
        id: 'video',
        label: 'Video',
        formats: [
            { ext: 'mp4', label: 'MP4', convertible: true },
            { ext: 'avi', label: 'AVI', convertible: true },
            { ext: 'mov', label: 'MOV', convertible: true },
            { ext: 'mkv', label: 'MKV', convertible: true },
            { ext: 'webm', label: 'WebM', convertible: true },
            { ext: 'wmv', label: 'WMV', convertible: true },
            { ext: 'flv', label: 'FLV', convertible: true },
            { ext: '3gp', label: '3GP', convertible: true },
        ],
    },
    {
        id: 'data',
        label: 'Data & Config',
        formats: [
            { ext: 'json', label: 'JSON', convertible: true },
            { ext: 'xml', label: 'XML', convertible: true },
            { ext: 'yaml', label: 'YAML', convertible: true },
            { ext: 'ini', label: 'INI', convertible: true },
            { ext: 'toml', label: 'TOML', convertible: true },
            { ext: 'sql', label: 'SQL', convertible: true },
        ],
    },
    {
        id: 'archives',
        label: 'Archives',
        formats: [
            { ext: 'zip', label: 'ZIP', convertible: true },
            { ext: 'tar', label: 'TAR', convertible: true },
            { ext: 'gz', label: 'GZIP', convertible: true },
            { ext: 'epub', label: 'EPUB', convertible: true },
        ],
    },
];

export function findFormat(ext: string): FormatInfo | undefined {
    const lower = ext.toLowerCase();
    for (const cat of formatCatalog) {
        const f = cat.formats.find((x) => x.ext === lower);
        if (f) return f;
    }
    return undefined;
}
