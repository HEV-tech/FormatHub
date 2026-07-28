'use client';

import { useState, useEffect } from 'react';
import classes from '../page.module.css';
import localClasses from './page.module.css';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import HistoryTable from '../../../components/history/HistoryTable';
import HistoryPagination from '../../../components/history/HistoryPagination';
import type { HistoryItem } from '../../../types/history';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

function formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string): string {
    return new Date(iso).toLocaleString('en', {
        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
    });
}

export default function HistoryTestPage() {
    const [allItems, setAllItems] = useState<HistoryItem[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const ITEMS_PER_PAGE = 4;

    const fetchHistory = async () => {
        try {
            const resp = await fetch(`${API}/history`);
            if (!resp.ok) throw new Error(`History fetch failed (${resp.status})`);
            const data = await resp.json();
            if (!Array.isArray(data)) throw new Error('Invalid history data');
            const items: HistoryItem[] = data.map((r: any) => ({
                id: r.id,
                fileName: r.fileName,
                sourceFormat: r.sourceFormat,
                targetFormat: r.targetFormat,
                size: formatSize(r.size),
                date: formatDate(r.date),
                status: r.status,
                errorMessage: r.errorMessage,
            }));
            setAllItems(items);
        } catch (err) {
            console.error('Failed to fetch history:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
        const interval = setInterval(fetchHistory, 3000);
        return () => clearInterval(interval);
    }, []);

    const totalPages = Math.ceil(allItems.length / ITEMS_PER_PAGE);
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentItems = allItems.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    const { historyContent } = localClasses;

    return (
        <div className={classes.homeBlack}>
            <Header />
            <div className={historyContent}>
                <HistoryTable items={loading ? [] : currentItems} />
                {allItems.length > 0 && (
                    <HistoryPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalItems={allItems.length}
                        itemsPerPage={ITEMS_PER_PAGE}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
            <Footer />
        </div>
    );
}
