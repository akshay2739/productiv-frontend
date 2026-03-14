'use client';

import { useState, useCallback, useEffect } from 'react';
import { ReadingStats } from '@/types/api';
import { apiGet, apiPost } from '@/utils/api';
import { API_ROUTES } from '@/constants/api';

interface LogReadingRequest {
  book_name: string;
  pages: number;
}

export function useReading() {
  const [stats, setStats] = useState<ReadingStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiGet<ReadingStats>(API_ROUTES.READING.STATS);
      setStats(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const logReading = useCallback(async (req: LogReadingRequest) => {
    setError(null);
    try {
      await apiPost(API_ROUTES.READING.LOG, req);
      await refetch();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      throw err;
    }
  }, [refetch]);

  return { stats, isLoading, error, logReading, refetch };
}
