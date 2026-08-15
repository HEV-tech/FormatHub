import { useState, useCallback } from 'react';
import { apiClient } from '../lib/api';

export interface BatchFile {
    file: File;
    targetFormat: string;
}

export interface BatchResult {
    name: string;
    status: 'success' | 'error';
    downloadUrl?: string;
    error?: string;
}

// L1: real batch implementation — uploads + converts each file sequentially
// and reports aggregate progress. (Previously an empty stub.)
export function useBatch() {
    const [batchProgress, setBatchProgress] = useState(0);
    const [isBatchProcessing, setIsBatchProcessing] = useState(false);
    const [results, setResults] = useState<BatchResult[]>([]);

    const processBatch = useCallback(async (items: BatchFile[]) => {
        if (items.length === 0) return;
        setIsBatchProcessing(true);
        setBatchProgress(0);
        setResults([]);

        const collected: BatchResult[] = [];

        try {
            for (let i = 0; i < items.length; i++) {
                const { file, targetFormat } = items[i];
                try {
                    const uploadRes = await apiClient.upload(file);
                    const { fileId, filename } = uploadRes.data;
                    const convRes = await apiClient.convert(fileId, targetFormat);
                    const jobId = convRes.data.jobId;
                    collected.push({
                        name: filename || file.name,
                        status: 'success',
                        downloadUrl: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/download/${jobId}`,
                    });
                } catch (err: any) {
                    collected.push({
                        name: file.name,
                        status: 'error',
                        error: err?.message || 'Conversion failed',
                    });
                }
                setBatchProgress(Math.round(((i + 1) / items.length) * 100));
                setResults([...collected]);
            }
        } finally {
            setIsBatchProcessing(false);
        }

        return collected;
    }, []);

    return { processBatch, batchProgress, isBatchProcessing, results };
}
