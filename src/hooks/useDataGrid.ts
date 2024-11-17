import { useState, useCallback } from 'react';

interface UseDataGridProps<T> {
  fetchData: () => Promise<T[]>;
  onError?: (error: Error) => void;
}

export function useDataGrid<T>({ fetchData, onError }: UseDataGridProps<T>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    if (loading) return; // Éviter les appels multiples pendant le chargement
    
    setLoading(true);
    try {
      const result = await fetchData();
      setData(result);
      setError(null);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('An error occurred');
      setError(error);
      onError?.(error);
    } finally {
      setLoading(false);
    }
  }, [fetchData, onError]);

  return {
    data,
    loading,
    error,
    load,
    setData,
  };
}