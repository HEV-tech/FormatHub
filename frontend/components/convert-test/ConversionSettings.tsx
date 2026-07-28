'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import classes from './ConversionSettings.module.css';
import ArrowRightIcon from '../../public/icons/convert/ArrowRight';
import SearchIcon from '../../public/icons/common/Search';

interface ConversionSettingsProps {
    selectedFile: { name: string; size: number; type: string } | null;
    selectedFormat: string;
    onFormatChange: (fmt: string) => void;
    onProceed?: () => void;
    disabled?: boolean;
}

function formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function getExtension(name: string): string {
    return name.split('.').pop()?.toLowerCase() || '';
}

/* Маппинг расширения → CSS-переменная градиента */
const formatGradientMap: Record<string, string> = {
    // Documents
    txt: 'gradient-documents', log: 'gradient-documents',
    doc: 'gradient-documents', docx: 'gradient-documents',
    odt: 'gradient-documents', rtf: 'gradient-documents',
    wpd: 'gradient-documents', wps: 'gradient-documents',
    // Spreadsheets
    csv: 'gradient-spreadsheets', tsv: 'gradient-spreadsheets',
    xlsx: 'gradient-spreadsheets', xls: 'gradient-spreadsheets',
    ods: 'gradient-spreadsheets',
    xlsm: 'gradient-spreadsheets', xltx: 'gradient-spreadsheets',
    xltm: 'gradient-spreadsheets',
    // Slides
    pptx: 'gradient-slides', ppt: 'gradient-slides',
    ppsx: 'gradient-slides', pps: 'gradient-slides',
    odp: 'gradient-slides', key: 'gradient-slides',
    otp: 'gradient-slides', sxi: 'gradient-slides',
    // PDF
    pdf: 'gradient-pdf',
    // Images
    jpg: 'gradient-images', jpeg: 'gradient-images',
    png: 'gradient-images', webp: 'gradient-images',
    gif: 'gradient-images', bmp: 'gradient-images',
    tiff: 'gradient-images', tif: 'gradient-images',
    avif: 'gradient-images', heic: 'gradient-images',
    raw: 'gradient-images', ico: 'gradient-images',
    heif: 'gradient-images',
    // Vector
    svg: 'gradient-vector', ai: 'gradient-vector',
    eps: 'gradient-vector', cdr: 'gradient-vector',
    emf: 'gradient-vector', wmf: 'gradient-vector',
    cgm: 'gradient-vector', hpgl: 'gradient-vector',
    // 3D
    stl: 'gradient-3d', obj: 'gradient-3d',
    fbx: 'gradient-3d', glb: 'gradient-3d',
    '3mf': 'gradient-3d', blend: 'gradient-3d',
    gcode: 'gradient-3d',
    // CAD
    dwg: 'gradient-cad', dxf: 'gradient-cad',
    step: 'gradient-cad', iges: 'gradient-cad',
    stp: 'gradient-cad', igs: 'gradient-cad',
    sldprt: 'gradient-cad', sldasm: 'gradient-cad',
    // Audio
    mp3: 'gradient-audio', wav: 'gradient-audio',
    ogg: 'gradient-audio', flac: 'gradient-audio',
    aac: 'gradient-audio', m4a: 'gradient-audio',
    wma: 'gradient-audio', opus: 'gradient-audio',
    aiff: 'gradient-audio', pcm: 'gradient-audio',
    // Video
    mp4: 'gradient-video', mov: 'gradient-video',
    avi: 'gradient-video', mkv: 'gradient-video',
    webm: 'gradient-video', wmv: 'gradient-video',
    flv: 'gradient-video', '3gp': 'gradient-video',
    // Archives
    zip: 'gradient-archives', rar: 'gradient-archives',
    '7z': 'gradient-archives', tar: 'gradient-archives',
    gz: 'gradient-archives', bz2: 'gradient-archives',
    xz: 'gradient-archives', z: 'gradient-archives',
    // Disk
    iso: 'gradient-disk', img: 'gradient-disk',
    dmg: 'gradient-disk', bin: 'gradient-disk',
    cue: 'gradient-disk', nrg: 'gradient-disk',
    mds: 'gradient-disk', mdf: 'gradient-disk',
    // EBooks
    epub: 'gradient-ebooks', mobi: 'gradient-ebooks',
    azw3: 'gradient-ebooks', fb2: 'gradient-ebooks',
    azw: 'gradient-ebooks', prc: 'gradient-ebooks',
    snb: 'gradient-ebooks', oeb: 'gradient-ebooks',
    // Subtitles
    srt: 'gradient-subtitles', vtt: 'gradient-subtitles',
    ass: 'gradient-subtitles', ssa: 'gradient-subtitles',
    ttml: 'gradient-subtitles', dfxp: 'gradient-subtitles',
    scc: 'gradient-subtitles',
    // JSON
    json: 'gradient-json', json5: 'gradient-json',
    topojson: 'gradient-json',
    // Markdown
    md: 'gradient-markdown',
    // HTML
    html: 'gradient-html', htm: 'gradient-html',
    xhtml: 'gradient-html', shtml: 'gradient-html',
    xht: 'gradient-html',
    // CSS
    css: 'gradient-css', scss: 'gradient-css',
    less: 'gradient-css', sass: 'gradient-css',
    styl: 'gradient-css',
    // JS/TS/React
    js: 'gradient-js', mjs: 'gradient-js',
    cjs: 'gradient-js', ts: 'gradient-js',
    tsx: 'gradient-react', jsx: 'gradient-react',
    // Config
    xml: 'gradient-documents', yaml: 'gradient-documents',
    yml: 'gradient-documents', ini: 'gradient-documents',
    toml: 'gradient-documents', cfg: 'gradient-documents',
    conf: 'gradient-documents', env: 'gradient-documents',
    // Database
    sql: 'gradient-database',
    // Source code
    py: 'gradient-documents', rb: 'gradient-documents',
    go: 'gradient-documents', rs: 'gradient-documents',
    java: 'gradient-documents', scala: 'gradient-documents',
    kt: 'gradient-documents', swift: 'gradient-documents',
    php: 'gradient-documents', pl: 'gradient-documents',
    lua: 'gradient-documents', r: 'gradient-documents',
    cpp: 'gradient-documents', c: 'gradient-documents',
    h: 'gradient-documents', hpp: 'gradient-documents',
    // Shell
    sh: 'gradient-documents', bash: 'gradient-documents',
    zsh: 'gradient-documents', ps1: 'gradient-documents',
    bat: 'gradient-documents',
    // LaTeX
    tex: 'gradient-latex', latex: 'gradient-latex',
};

function getFormatGradientVar(fmt: string): string | null {
    const key = fmt.toLowerCase();
    const gradient = formatGradientMap[key];
    return gradient ? `var(--${gradient})` : null;
}

/* Маппинг: формат-источник → доступные форматы назначения (от популярных к менее) */
const conversionMap: Record<string, string[]> = {
    // Изображения
    jpg:  ['PNG', 'WEBP', 'AVIF', 'HEIC', 'GIF', 'BMP', 'TIFF', 'SVG'],
    jpeg: ['PNG', 'WEBP', 'AVIF', 'HEIC', 'GIF', 'BMP', 'TIFF', 'SVG'],
    png:  ['JPG', 'WEBP', 'AVIF', 'HEIC', 'GIF', 'BMP', 'TIFF', 'SVG'],
    webp: ['JPG', 'PNG', 'AVIF', 'HEIC', 'GIF', 'BMP', 'TIFF', 'PDF'],
    gif:  ['JPG', 'PNG', 'WEBP', 'AVIF', 'BMP', 'TIFF', 'SVG', 'PDF'],
    bmp:  ['JPG', 'PNG', 'WEBP', 'AVIF', 'HEIC', 'GIF', 'TIFF', 'SVG'],
    tiff: ['JPG', 'PNG', 'WEBP', 'AVIF', 'HEIC', 'GIF', 'BMP', 'PDF'],
    tif:  ['JPG', 'PNG', 'WEBP', 'AVIF', 'HEIC', 'GIF', 'BMP', 'PDF'],
    svg:  ['PNG', 'JPG', 'WEBP', 'AVIF', 'GIF', 'BMP', 'TIFF', 'PDF'],
    ico:  ['PNG', 'JPG', 'WEBP', 'GIF', 'BMP', 'TIFF', 'SVG', 'PDF'],
    // Видео
    mp4:  ['MOV', 'AVI', 'MKV', 'WEBM', 'WMV', 'FLV', 'GIF', 'MP3'],
    mov:  ['MP4', 'AVI', 'MKV', 'WEBM', 'WMV', 'FLV', 'GIF', 'MP3'],
    avi:  ['MP4', 'MOV', 'MKV', 'WEBM', 'WMV', 'FLV', 'GIF', 'MP3'],
    mkv:  ['MP4', 'MOV', 'AVI', 'WEBM', 'WMV', 'FLV', 'GIF', 'MP3'],
    webm: ['MP4', 'MOV', 'AVI', 'MKV', 'WMV', 'FLV', 'GIF', 'MP3'],
    wmv:  ['MP4', 'MOV', 'AVI', 'MKV', 'WEBM', 'FLV', 'GIF', 'MP3'],
    flv:  ['MP4', 'MOV', 'AVI', 'MKV', 'WEBM', 'WMV', 'GIF', 'MP3'],
    // Аудио
    mp3:  ['WAV', 'OGG', 'FLAC', 'AAC', 'M4A', 'WMA', 'OPUS', 'AIFF'],
    wav:  ['MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WMA', 'OPUS', 'AIFF'],
    ogg:  ['MP3', 'WAV', 'FLAC', 'AAC', 'M4A', 'WMA', 'OPUS', 'AIFF'],
    flac: ['MP3', 'WAV', 'OGG', 'AAC', 'M4A', 'WMA', 'OPUS', 'AIFF'],
    aac:  ['MP3', 'WAV', 'OGG', 'FLAC', 'M4A', 'WMA', 'OPUS', 'AIFF'],
    m4a:  ['MP3', 'WAV', 'OGG', 'FLAC', 'AAC', 'WMA', 'OPUS', 'AIFF'],
    wma:  ['MP3', 'WAV', 'OGG', 'FLAC', 'AAC', 'M4A', 'OPUS', 'AIFF'],
    opus: ['MP3', 'WAV', 'OGG', 'FLAC', 'AAC', 'M4A', 'WMA', 'AIFF'],
    aiff: ['MP3', 'WAV', 'OGG', 'FLAC', 'AAC', 'M4A', 'WMA', 'OPUS'],
    // Документы
    pdf:  ['DOCX', 'TXT', 'JPG', 'PNG', 'HTML', 'MD', 'RTF', 'CSV'],
    doc:  ['PDF', 'DOCX', 'TXT', 'HTML', 'RTF', 'MD', 'JPG', 'PNG'],
    docx: ['PDF', 'TXT', 'HTML', 'RTF', 'MD', 'JPG', 'PNG', 'CSV'],
    txt:  ['PDF', 'DOCX', 'HTML', 'MD', 'RTF', 'CSV', 'JSON', 'XML'],
    md:   ['PDF', 'HTML', 'TXT', 'DOCX', 'RTF', 'JPG', 'PNG', 'CSV'],
    html: ['PDF', 'TXT', 'MD', 'DOCX', 'RTF', 'JPG', 'PNG', 'CSV'],
    rtf:  ['PDF', 'DOCX', 'TXT', 'HTML', 'MD', 'JPG', 'PNG', 'CSV'],
    odt:  ['PDF', 'TXT', 'HTML', 'DOCX', 'RTF', 'MD', 'CSV', 'JSON'],
    ods:  ['CSV', 'PDF', 'JSON', 'XML', 'TXT', 'HTML', 'XLSX', 'DOCX'],
    xlsm: ['CSV', 'PDF', 'JSON', 'XML', 'TXT', 'HTML', 'XLSX', 'DOCX'],
    xltx: ['CSV', 'PDF', 'JSON', 'XML', 'TXT', 'HTML', 'XLSX', 'DOCX'],
    xltm: ['CSV', 'PDF', 'JSON', 'XML', 'TXT', 'HTML', 'XLSX', 'DOCX'],
    odp:  ['PPTX', 'PDF', 'TXT', 'HTML', 'PNG', 'JPG', 'CSV', 'JSON'],
    ppt:  ['PPTX', 'PDF', 'TXT', 'HTML', 'PNG', 'JPG', 'CSV', 'JSON'],
    ppsx: ['PPTX', 'PDF', 'TXT', 'HTML', 'PNG', 'JPG', 'CSV', 'JSON'],
    pps:  ['PPTX', 'PDF', 'TXT', 'HTML', 'PNG', 'JPG', 'CSV', 'JSON'],
    // Таблицы
    xlsx: ['CSV', 'PDF', 'JSON', 'XML', 'TXT', 'HTML', 'DOCX', 'ODS'],
    xls:  ['CSV', 'PDF', 'JSON', 'XLSX', 'XML', 'TXT', 'HTML', 'DOCX'],
    csv:  ['XLSX', 'PDF', 'JSON', 'XML', 'TXT', 'HTML', 'DOCX', 'XLS'],
    json: ['CSV', 'XLSX', 'PDF', 'TXT', 'XML', 'HTML', 'DOCX', 'YAML'],
    yaml: ['JSON', 'CSV', 'TXT', 'XML', 'HTML', 'MD', 'INI', 'YML'],
    yml:  ['JSON', 'CSV', 'TXT', 'XML', 'HTML', 'MD', 'INI', 'YAML'],
    ini:  ['JSON', 'TXT', 'HTML', 'CSV', 'XML', 'YAML', 'INI', 'TOML'],
    // Архивы
    zip:  ['TAR', '7Z', 'RAR', 'GZ', 'BZ2', 'XZ', 'TGZ', 'TAR.ZST'],
    rar:  ['ZIP', 'TAR', '7Z', 'GZ', 'BZ2', 'XZ', 'TGZ', 'TAR.ZST'],
    '7z': ['ZIP', 'TAR', 'RAR', 'GZ', 'BZ2', 'XZ', 'TGZ', 'TAR.ZST'],
    tar:  ['ZIP', '7Z', 'RAR', 'GZ', 'BZ2', 'XZ', 'TGZ', 'TAR.ZST'],
};

/* Все возможные форматы (для поиска) */
const allKnownFormats: string[] = [
    '3GP', '3MF', '7Z', 'AAC', 'AI', 'AIFF', 'APK', 'ASS', 'AVI', 'AVIF',
    'AZW', 'AZW3',
    'BAT', 'BIN', 'BLEND', 'BMP', 'BSON', 'BZ2',
    'C', 'CAD', 'CDR', 'CFG', 'CGM', 'CJS', 'CONF', 'CPP', 'CSS', 'CSV', 'CUE',
    'DFXP', 'DICOM', 'DIVX', 'DJVU', 'DMG', 'DOC', 'DOCX',
    'DWG', 'DXF',
    'EMAIL', 'EMF', 'ENV', 'EPS', 'EPUB', 'EXE',
    'FB2', 'FBX', 'FLAC', 'FLV',
    'GCODE', 'GIF', 'GLB', 'GO', 'GZ',
    'H', 'HPP', 'HEIC', 'HEIF', 'HPGL', 'HTM', 'HTML',
    'ICO', 'IGES', 'IGS', 'IMG', 'INI', 'ISO',
    'JAR', 'JPEG', 'JPG', 'JS', 'JSON', 'JSON5', 'JSX',
    'KEY', 'KML', 'KT',
    'LATEX', 'LESS', 'LOG', 'LUA', 'M4A', 'MDF', 'MDS', 'MD', 'MHT',
    'MJS', 'MKV', 'MOBI', 'MOV', 'MP3', 'MP4', 'MPEG',
    'NRG',
    'OBJ', 'ODP', 'ODS', 'ODT', 'OEB', 'OGG', 'OPUS', 'OTP', 'P7B',
    'PBM', 'PCM', 'PDF', 'PFX', 'PGM', 'PHP', 'PL', 'PNG', 'PPM',
    'PPT', 'PPTX', 'PPS', 'PPSX', 'PRC', 'PS1', 'PY',
    'R', 'RAR', 'RAW', 'RB', 'RS', 'RTF',
    'SASS', 'SCC', 'SCALA', 'SCSS', 'SH', 'SHTML', 'SHX', 'SLDASM',
    'SLDPRT', 'SNB', 'SQL', 'SQLITE', 'SRT', 'SSA', 'STL', 'STEP',
    'STP', 'STYL', 'SVG', 'SWIFT',
    'TAR', 'TEX', 'TGZ', 'TIFF', 'TOML', 'TOPOJSON', 'TS', 'TSV', 'TSX',
    'TTML', 'TXT',
    'VCF', 'VTT',
    'WAV', 'WEBM', 'WEBP', 'WMA', 'WMF', 'WMV', 'WPD', 'WPS',
    'XHT', 'XHTML', 'XLS', 'XLSM', 'XLSX', 'XLTX', 'XLTM', 'XML', 'XZ',
    'YAML', 'YML', 'YUV',
    'Z', 'ZIP', 'ZSH',
];

const defaultFormats = ['PDF', 'JPG', 'PNG', 'DOCX', 'TXT', 'HTML', 'CSV', 'XML'];

/* M9: hoisted outside component to avoid recreation on every render */
function levenshtein(a: string, b: string): number {
    const m = a.length, n = b.length;
    const dp: number[][] = [];
    for (let i = 0; i <= m; i++) dp[i] = [i];
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            dp[i][j] = a[i - 1] === b[j - 1]
                ? dp[i - 1][j - 1]
                : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
    }
    return dp[m][n];
}

export default function ConversionSettings({
    selectedFile,
    selectedFormat,
    onFormatChange,
    onProceed,
    disabled = false,
}: ConversionSettingsProps) {
    const {
        settingsPanel,
        sourceCard,
        sourceHeader,
        sourceLabel,
        sourceInput,
        targetCard,
        targetHeader,
        targetLabel,
        searchWrapper,
        searchIcon,
        searchInput,
        formatChips,
        formatChip,
        formatChipActive,
        formatDropdown,
        formatDropdownItem,
        formatDropdownItemActive,
        proceedWrapper,
        proceedGlow,
        proceedBtn,
        proceedLabel,
        proceedArrow,
    } = classes;

    const [searchQuery, setSearchQuery] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const ext = selectedFile ? getExtension(selectedFile.name) : '';
    const targetFormats = useMemo(() => ext ? (conversionMap[ext] || defaultFormats) : defaultFormats, [ext]);

    /* Все форматы для dropdown: без файла — все существующие, с файлом — только совместимые */
    const allFormatsSorted = selectedFile
        ? [...new Set([...targetFormats, ...defaultFormats])].sort()
        : allKnownFormats;

    const filteredDropdown = searchQuery
        ? allFormatsSorted.filter((f) => {
              const q = searchQuery.toLowerCase();
              const fmt = f.toLowerCase();
              return fmt.includes(q) || levenshtein(fmt, q) <= 1;
          })
        : allFormatsSorted;

    /* Закрытие dropdown при клике снаружи */
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
                setDropdownOpen(false);
                setSearchQuery('');
            }
        }
        if (dropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [dropdownOpen]);

    /* Авто-выбор первого варианта при смене файла */
    useEffect(() => {
        if (selectedFile && targetFormats.length > 0) {
            if (!targetFormats.includes(selectedFormat)) {
                onFormatChange(targetFormats[0]);
            }
        }
    }, [selectedFile, targetFormats, selectedFormat, onFormatChange]);

    const handleSearchFocus = useCallback(() => {
        setDropdownOpen(true);
    }, []);

    const handleDropdownSelect = useCallback(
        (fmt: string) => {
            onFormatChange(fmt);
            setDropdownOpen(false);
            setSearchQuery('');
        },
        [onFormatChange],
    );

    const sourceDisplay = selectedFile
        ? `${selectedFile.name} (${formatSize(selectedFile.size)})`
        : 'No file selected';

    const quickFormats = targetFormats.slice(0, 7);
    const isOtherSelected = !!selectedFormat && !quickFormats.includes(selectedFormat);

    return (
        <div className={settingsPanel}>
            {/* Source Card */}
            <div className={sourceCard}>
                <div className={sourceHeader}>
                    <p className={sourceLabel}>SOURCE</p>
                </div>
                <div className={sourceInput}>{sourceDisplay}</div>
            </div>

            {/* Target Card */}
            <div className={targetCard} ref={wrapperRef} style={{ position: 'relative' }}>
                <div className={targetHeader}>
                    <p className={targetLabel}>TARGET FORMAT</p>
                </div>

                {/* Search input */}
                <div className={searchWrapper}>
                    <SearchIcon className={searchIcon} />
                    <input
                        className={`${searchInput} ${
                            dropdownOpen ? classes.searchInputOpen : ''
                        }`}
                        type="text"
                        placeholder="Search formats..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={handleSearchFocus}
                        aria-label="Search formats"
                    />
                </div>

                {/* Dropdown при фокусе */}
                {dropdownOpen && (
                    <div className={formatDropdown} role="listbox" aria-label="Available formats">
                        {filteredDropdown.length > 0 ? (
                            filteredDropdown.map((fmt) => (
                                <button
                                    key={fmt}
                                    className={`${formatDropdownItem} ${
                                        selectedFormat === fmt
                                            ? formatDropdownItemActive
                                            : ''
                                    }`}
                                    onClick={() => handleDropdownSelect(fmt)}
                                    type="button"
                                >
                                    {fmt}
                                </button>
                            ))
                        ) : (
                            <div className={formatDropdownItem} style={{ opacity: 0.4 }}>
                                No formats found
                            </div>
                        )}
                    </div>
                )}

                {/* Быстрые чипы (8 самых популярных) */}
                <div className={formatChips}>
                    {quickFormats.map((fmt) => (
                        <button
                            key={fmt}
                            className={`${formatChip} ${
                                selectedFormat === fmt ? formatChipActive : ''
                            }`}
                            onClick={() => onFormatChange(fmt)}
                            type="button"
                        >
                            {fmt}
                        </button>
                    ))}
                    <button
                        className={`${formatChip} ${isOtherSelected ? formatChipActive : ''}`}
                        onClick={handleSearchFocus}
                        type="button"
                    >
                        ...
                    </button>
                </div>
            </div>

            {/* Proceed Button */}
            <div className={proceedWrapper}>
                {selectedFormat && (
                    <div
                        className={proceedGlow}
                        style={{
                            background: getFormatGradientVar(selectedFormat) ?? 'var(--gradient-documents)',
                        }}
                    />
                )}
                <button className={proceedBtn} type="button" onClick={onProceed} disabled={disabled}>
                    <span className={proceedLabel}>Proceed to Conversion</span>
                    <ArrowRightIcon className={proceedArrow} />
                </button>
            </div>
        </div>
    );
}
