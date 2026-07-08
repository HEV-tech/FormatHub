import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HISTORY_FILE = path.join(__dirname, '../history.json');

export interface HistoryEntry {
  id: string;
  timestamp: string;
  operation: 'convert' | 'compress' | 'edit';
  inputFile: string;
  outputFile: string;
  format?: string;
  status: 'success' | 'failed';
  duration: number;
  error?: string;
}

export class HistoryManager {
  private history: HistoryEntry[] = [];

  constructor() {
    this.loadHistory();
  }

  private loadHistory() {
    try {
      if (fs.existsSync(HISTORY_FILE)) {
        const data = fs.readFileSync(HISTORY_FILE, 'utf-8');
        this.history = JSON.parse(data);
      }
    } catch (error) {
      console.error('Error loading history:', error);
      this.history = [];
    }
  }

  private saveHistory() {
    try {
      fs.writeFileSync(HISTORY_FILE, JSON.stringify(this.history, null, 2));
    } catch (error) {
      console.error('Error saving history:', error);
    }
  }

  addEntry(entry: HistoryEntry) {
    this.history.unshift(entry);
    // Keep only last 1000 entries
    this.history = this.history.slice(0, 1000);
    this.saveHistory();
  }

  getHistory(limit: number = 100): HistoryEntry[] {
    return this.history.slice(0, limit);
  }

  clearHistory() {
    this.history = [];
    this.saveHistory();
  }

  getStatistics() {
    const total = this.history.length;
    const successful = this.history.filter((e) => e.status === 'success').length;
    const failed = this.history.filter((e) => e.status === 'failed').length;

    return {
      total,
      successful,
      failed,
      successRate: total > 0 ? (successful / total) * 100 : 0,
    };
  }
}

export const historyManager = new HistoryManager();
