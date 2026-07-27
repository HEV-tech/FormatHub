'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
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
    // Изображения
    jpg: 'gradient-images', jpeg: 'gradient-images',
    png: 'gradient-images', webp: 'gradient-images',
    gif: 'gradient-images', bmp: 'gradient-images',
    tiff: 'gradient-images', tif: 'gradient-images',
    ico: 'gradient-images', avif: 'gradient-images',
    heic: 'gradient-images', svg: 'gradient-vector',
    // Видео
    mp4: 'gradient-video', mov: 'gradient-video',
    avi: 'gradient-video', mkv: 'gradient-video',
    webm: 'gradient-video', wmv: 'gradient-video',
    flv: 'gradient-video',
    // Аудио
    mp3: 'gradient-audio', wav: 'gradient-audio',
    ogg: 'gradient-audio', flac: 'gradient-audio',
    aac: 'gradient-audio', m4a: 'gradient-audio',
    wma: 'gradient-audio', opus: 'gradient-audio',
    aiff: 'gradient-audio',
    // Документы
    pdf: 'gradient-pdf',
    doc: 'gradient-documents',
    docx: 'gradient-documents',
    txt: 'gradient-documents',
    md: 'gradient-markdown',
    html: 'gradient-html',
    rtf: 'gradient-documents',
    csv: 'gradient-spreadsheets',
    xlsx: 'gradient-spreadsheets',
    xls: 'gradient-spreadsheets',
    ods: 'gradient-spreadsheets',
    json: 'gradient-json',
    xml: 'gradient-documents',
    yaml: 'gradient-documents',
    zip: 'gradient-archives',
    rar: 'gradient-archives',
    '7z': 'gradient-archives',
    tar: 'gradient-archives',
    gz: 'gradient-archives',
    bz2: 'gradient-archives',
    xz: 'gradient-archives',
    tgz: 'gradient-archives',
};

function getFormatGradientVar(fmt: string): string | null {
    const key = fmt.toLowerCase();
    return formatGradientMap[key] || null;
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
    // Таблицы
    xlsx: ['CSV', 'PDF', 'JSON', 'XML', 'TXT', 'HTML', 'DOCX', 'ODS'],
    xls:  ['CSV', 'PDF', 'JSON', 'XLSX', 'XML', 'TXT', 'HTML', 'DOCX'],
    csv:  ['XLSX', 'PDF', 'JSON', 'XML', 'TXT', 'HTML', 'DOCX', 'XLS'],
    json: ['CSV', 'XLSX', 'PDF', 'TXT', 'XML', 'HTML', 'DOCX', 'YAML'],
    // Архивы
    zip:  ['TAR', '7Z', 'RAR', 'GZ', 'BZ2', 'XZ', 'TGZ', 'TAR.ZST'],
    rar:  ['ZIP', 'TAR', '7Z', 'GZ', 'BZ2', 'XZ', 'TGZ', 'TAR.ZST'],
    '7z': ['ZIP', 'TAR', 'RAR', 'GZ', 'BZ2', 'XZ', 'TGZ', 'TAR.ZST'],
    tar:  ['ZIP', '7Z', 'RAR', 'GZ', 'BZ2', 'XZ', 'TGZ', 'TAR.ZST'],
};

/* Все возможные форматы (для поиска) */
const allKnownFormats: string[] = [
    '3GP', '7Z', 'AAC', 'AIFF', 'APK', 'AVI', 'AVIF',
    'BMP', 'BZ2',
    'CAD', 'CSV',
    'DICOM', 'DIVX', 'DJVU', 'DOC', 'DOCX',
    'EMAIL',
    'EPS', 'EPUB', 'EXE',
    'FB2', 'FLAC', 'FLV',
    'GIF', 'GZ',
    'HEIC', 'HTML',
    'ICO', 'IMG',
    'ISO',
    'JAR', 'JPEG', 'JPG', 'JSON',
    'KEY', 'KML',
    'LATEX',
    'M4A', 'MD', 'MHT', 'MKV', 'MOV', 'MP3', 'MP4', 'MPEG',
    'ODP', 'ODS', 'ODT', 'OGG', 'OPUS',
    'P7B', 'PDF', 'PFX', 'PNG',
    'PPT', 'PPTX',
    'RAR',
    'RAW', 'RTF',
    'SHP', 'SQL', 'SQLITE', 'SRT', 'SVG',
    'TAR', 'TGZ', 'TIFF', 'TXT',
    'VCF',
    'WAV', 'WEBM', 'WEBP', 'WMA', 'WMV',
    'XLS', 'XLSX', 'XML', 'XZ',
    'YAML', 'YUV',
    '7Z', 'ZIP',
];

const defaultFormats = ['PDF', 'JPG', 'PNG', 'DOCX', 'TXT', 'HTML', 'CSV', 'XML'];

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
    const targetFormats = ext ? (conversionMap[ext] || defaultFormats) : defaultFormats;

    /* Все форматы для dropdown: без файла — все существующие, с файлом — только совместимые */
    const allFormatsSorted = selectedFile
        ? [...new Set([...targetFormats, ...defaultFormats])].sort()
        : allKnownFormats;

    /* Fuzzy search: includes + Levenshtein distance ≤ 1 */
    function levenshtein(a: string, b: string): number {
        const m = a.length, n = b.length;
        const dp: number[][] = [];
        for (let i = 0; i <= m; i++) {
            dp[i] = [i];
        }
        for (let j = 0; j <= n; j++) {
            dp[0][j] = j;
        }
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                dp[i][j] = a[i - 1] === b[j - 1]
                    ? dp[i - 1][j - 1]
                    : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
            }
        }
        return dp[m][n];
    }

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
                    />
                </div>

                {/* Dropdown при фокусе */}
                {dropdownOpen && (
                    <div className={formatDropdown}>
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
                            background: `var(--${(getFormatGradientVar(selectedFormat) || '').replace('--', '')})`,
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
