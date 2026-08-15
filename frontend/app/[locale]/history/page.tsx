'use client';

import { useEffect, useState, useMemo, useCallback } from 'react';
import classes from '../page.module.css';
import localClasses from './page.module.css';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import HistoryControls from '../../../components/history/HistoryControls';
import HistoryTable from '../../../components/history/HistoryTable';
import HistoryPagination from '../../../components/history/HistoryPagination';
import type { HistoryItem } from '../../../types/history';
import { apiClient } from '../../../lib/api';

const ITEMS_PER_PAGE = 8;

// H2: map backend record (size: number bytes, date: ISO) → HistoryItem shape.
function formatBytes(bytes: number): string {
    if (!bytes || bytes < 0) return '—';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`;
}

function mapRecord(rec: any): HistoryItem {
    return {
        id: String(rec.id),
        fileName: rec.fileName,
        sourceFormat: rec.sourceFormat,
        targetFormat: rec.targetFormat,
        size: typeof rec.size === 'number' ? formatBytes(rec.size) : String(rec.size ?? '—'),
        date: rec.date ? new Date(rec.date).toLocaleString() : '',
        status: rec.status === 'error' ? 'error' : 'success',
        errorMessage: rec.errorMessage,
    };
}

export default function HistoryPage() {
    const [items, setItems] = useState<HistoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const loadHistory = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await apiClient.getHistory();
            const data = res.data as any[];
            setItems(Array.isArray(data) ? data.map(mapRecord) : []);
        } catch (err: any) {
            // H2: do not fall back to mock data — show real (empty) state instead.
            setError(err?.message || 'Failed to load history');
            setItems([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadHistory();
    }, [loadHistory]);

    const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));
    const safePage = Math.min(currentPage, totalPages);
    const pageItems = useMemo(
        () => items.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE),
        [items, safePage],
    );

    const {
        historyContent,
        canvas,
        titleSection,
        title,
        subtitle,
        tableWrap,
    } = localClasses;

    return (
        <div className={classes.homeBlack}>
            <Header />
            <div className={historyContent}>
                <div className={canvas}>
                    <div className={titleSection}>
                        <h1 className={title}>Conversion History</h1>
                        <p className={subtitle}>
                            Your recent file conversions.
                        </p>
                    </div>

                    <HistoryControls />

                    <div className={tableWrap}>
                        {loading ? (
                            <p className={localClasses.loadingText || ''}>Loading history…</p>
                        ) : error ? (
                            <p className={localClasses.errorText || ''}>{error}</p>
                        ) : (
                            <HistoryTable items={pageItems} />
                        )}
                    </div>

                    {!loading && !error && items.length > 0 && (
                        <HistoryPagination
                            currentPage={safePage}
                            totalPages={totalPages}
                            totalItems={items.length}
                            itemsPerPage={ITEMS_PER_PAGE}
                            onPageChange={setCurrentPage}
                        />
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
}
