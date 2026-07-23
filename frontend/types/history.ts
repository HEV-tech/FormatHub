export interface HistoryItem {
    id: string;
    fileName: string;
    sourceFormat: string;
    targetFormat: string;
    size: string;
    date: string;
    status: 'success' | 'error';
    errorMessage?: string;
}
