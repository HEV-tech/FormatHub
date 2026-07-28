import { useState, useCallback } from 'react';

export function useConversion() {
  const [progress, setProgress] = useState(0);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const convert = useCallback(async (_fileId: string, _targetFormat: string) => {
    setIsConverting(true);
    setError(null);
    setProgress(0);

    // WebSocket connection will be implemented here
    try {
      // Conversion logic
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed');
    } finally {
      setIsConverting(false);
    }
  }, []);

  return { convert, progress, isConverting, error };
}
