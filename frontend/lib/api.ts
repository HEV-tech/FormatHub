import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
  timeout: 300000, // 5 minutes
});

export const apiClient = {
  // Upload — H3: must send multipart/form-data, NOT a JSON body, otherwise the
  // backend multer middleware receives nothing.
  upload: (file: File, onProgress?: (progress: number) => void) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/upload', formData, {
      onUploadProgress: (event) => {
        if (event.total && onProgress) {
          onProgress(Math.round((event.loaded / event.total) * 100));
        }
      },
    });
  },

  // Convert
  convert: (fileId: string, targetFormat: string) =>
    api.post('/convert', { fileId, targetFormat }),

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
