// Progress tracking utilities
export function calculateProgress(current: number, total: number): number {
  return Math.round((current / total) * 100);
}

export function parseFFmpegProgress(stderr: string): number {
  // Parse FFmpeg stderr for progress
  const match = stderr.match(/frame=\s*(\d+)/);
  return match ? parseInt(match[1]) : 0;
}
