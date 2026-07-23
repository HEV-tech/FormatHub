import type { FC, SVGProps } from 'react';
import type { HistoryItem } from '../../types/history';
import { getCategoryByExtension } from '../../lib/formatCategories';

import DocumentsIcon from '../../public/icons/formats/Documents';
import ImagesIcon from '../../public/icons/formats/Images';
import VideoIcon from '../../public/icons/formats/Video';
import AudioIcon from '../../public/icons/formats/Audio';
import ArchivesIcon from '../../public/icons/formats/Archives';
import PdfIcon from '../../public/icons/formats/Pdf';
import SpreadsheetsIcon from '../../public/icons/formats/Spreadsheets';
import SlidesIcon from '../../public/icons/formats/Slides';
import EBooksIcon from '../../public/icons/formats/EBooks';
import VectorIcon from '../../public/icons/formats/Vector';
import Code3DIcon from '../../public/icons/formats/3D';
import CadIcon from '../../public/icons/formats/Cad';
import DatabaseIcon from '../../public/icons/formats/Database';
import FontsIcon from '../../public/icons/formats/Fonts';
import ErrorIcon from '../../public/icons/common/Error';

import classes from './HistoryRow.module.css';

const iconRegistry: Record<string, FC<SVGProps<SVGSVGElement>>> = {
    Documents: DocumentsIcon,
    Spreadsheets: SpreadsheetsIcon,
    Slides: SlidesIcon,
    PDF: PdfIcon,
    Images: ImagesIcon,
    Video: VideoIcon,
    Audio: AudioIcon,
    Archives: ArchivesIcon,
    EBooks: EBooksIcon,
    Vector: VectorIcon,
    Database: DatabaseIcon,
    Fonts: FontsIcon,
    '3D': Code3DIcon,
    CAD: CadIcon,
};

function resolveIcon(fileName: string): FC<SVGProps<SVGSVGElement>> {
    const ext = fileName.split('.').pop()?.toLowerCase() || '';
    const category = getCategoryByExtension(ext);
    if (category && iconRegistry[category]) {
        return iconRegistry[category];
    }
    return DocumentsIcon;
}

export default function HistoryRow({ item }: { item: HistoryItem }) {
    const isError = item.status === 'error';
    const IconComponent = isError ? ErrorIcon : resolveIcon(item.fileName);

    const {
        row,
        colFileName,
        iconWrapper,
        iconWrapperError,
        fileNameWrapper,
        fileName,
        errorMessage,
        colOperation,
        formatTag,
        formatTagDim,
        separator,
        colSize,
        colDate,
        colActions,
    } = classes;

    return (
        <div className={row}>
            {/* FILE NAME */}
            <div className={colFileName}>
                <div className={`${iconWrapper} ${isError ? iconWrapperError : ''}`}>
                    <IconComponent />
                </div>
                <div className={fileNameWrapper}>
                    <span className={fileName}>{item.fileName}</span>
                    {isError && item.errorMessage && (
                        <span className={errorMessage}>{item.errorMessage}</span>
                    )}
                </div>
            </div>

            {/* OPERATION */}
            <div className={colOperation}>
                <span className={`${formatTag} ${isError ? formatTagDim : ''}`}>
                    {item.sourceFormat}
                </span>
                <span className={separator}>→</span>
                <span className={`${formatTag} ${isError ? formatTagDim : ''}`}>
                    {item.targetFormat}
                </span>
            </div>

            {/* SIZE */}
            <div className={colSize}>{item.size}</div>

            {/* DATE */}
            <div className={colDate}>{item.date}</div>

            {/* ACTIONS (зарезервировано) */}
            <div className={colActions} />
        </div>
    );
}
