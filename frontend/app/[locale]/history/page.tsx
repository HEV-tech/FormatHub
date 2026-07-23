'use client';

import { useState } from 'react';
import classes from '../page.module.css';
import localClasses from './page.module.css';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import HistoryControls from '../../../components/history/HistoryControls';
import HistoryTable from '../../../components/history/HistoryTable';
import HistoryPagination from '../../../components/history/HistoryPagination';
import type { HistoryItem } from '../../../types/history';

const allHistory: HistoryItem[] = [
    {
        id: '1',
        fileName: 'annual_report_2023_final_v2.docx',
        sourceFormat: 'DOCX',
        targetFormat: 'PDF',
        size: '2.4 MB',
        date: 'Oct 24, 14:32',
        status: 'success',
    },
    {
        id: '2',
        fileName: 'presentation_q4.pptx',
        sourceFormat: 'PPTX',
        targetFormat: 'PDF',
        size: '8.1 MB',
        date: 'Oct 24, 13:15',
        status: 'success',
    },
    {
        id: '3',
        fileName: 'hero_banner.png',
        sourceFormat: 'PNG',
        targetFormat: 'WEBP',
        size: '1.8 MB',
        date: 'Oct 24, 12:47',
        status: 'success',
    },
    {
        id: '4',
        fileName: 'corrupted_file.pdf',
        sourceFormat: 'PDF',
        targetFormat: 'DOCX',
        size: '3.6 MB',
        date: 'Oct 24, 11:58',
        status: 'error',
        errorMessage: 'Conversion failed',
    },
    {
        id: '5',
        fileName: 'product_catalog.xlsx',
        sourceFormat: 'XLSX',
        targetFormat: 'CSV',
        size: '524 KB',
        date: 'Oct 24, 10:03',
        status: 'success',
    },
    {
        id: '6',
        fileName: 'promo_video.mp4',
        sourceFormat: 'MP4',
        targetFormat: 'MOV',
        size: '142 MB',
        date: 'Oct 23, 18:22',
        status: 'success',
    },
    {
        id: '7',
        fileName: 'podcast_episode_04.mp3',
        sourceFormat: 'MP3',
        targetFormat: 'WAV',
        size: '48.3 MB',
        date: 'Oct 23, 15:41',
        status: 'error',
        errorMessage: 'Invalid audio codec',
    },
    {
        id: '8',
        fileName: 'design_mockup_final.sketch',
        sourceFormat: 'SKETCH',
        targetFormat: 'PNG',
        size: '6.7 MB',
        date: 'Oct 23, 14:10',
        status: 'success',
    },
];

const ITEMS_PER_PAGE = 4;

export default function HistoryPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(allHistory.length / ITEMS_PER_PAGE);

    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentItems = allHistory.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    return (
        <div className={classes.homeBlack}>
            <Header />
            <div className={localClasses.historyContent}>
                <HistoryControls />
                <HistoryTable items={currentItems} />
                <HistoryPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={allHistory.length}
                    itemsPerPage={ITEMS_PER_PAGE}
                    onPageChange={setCurrentPage}
                />
            </div>
            <Footer />
        </div>
    );
}
