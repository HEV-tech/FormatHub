import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
  timeout: 300000, // 5 minutes
});

export const apiClient = {
  // Upload
  upload: (file: File, onProgress?: (progress: number) => void) =>
    api.post('/upload', { file }, {
      onUploadProgress: (event) => {
        if (event.total && onProgress) {
          onProgress(Math.round((event.loaded / event.total) * 100));
        }
      },
    }),

  // Convert
  convert: (fileId: string, targetFormat: string) =>
    api.post('/convert', { fileId, targetFormat }),

  // Compress
  compress: (fileId: string, options: any) =>
    api.post('/compress', { fileId, ...options }),

  // Get history
  getHistory: () =>
    api.get('/history'),

  // Get formats
  getFormats: () =>
    api.get('/formats'),

  // Health check
  health: () =>
    api.get('/health'),
};

export default api;
