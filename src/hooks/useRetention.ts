'use client';

import { useState, useCallback, useEffect } from 'react';
import { RetentionStats } from '@/types/api';
import { apiGet, apiPost } from '@/utils/api';
import { API_ROUTES } from '@/constants/api';

export function useRetention() {
  const [stats, setStats] = useState<RetentionStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiGet<RetentionStats>(API_ROUTES.RETENTION.STATS);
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

  const startTracking = useCallback(async () => {
    setError(null);
    try {
      await apiPost(API_ROUTES.RETENTION.START);
      await refetch();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      throw err;
    }
  }, [refetch]);

  const resetCounter = useCallback(async (reason?: string) => {
    setError(null);
    try {
      await apiPost(API_ROUTES.RETENTION.RESET, reason ? { reason } : undefined);
      await refetch();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      throw err;
    }
  }, [refetch]);

  return { stats, isLoading, error, startTracking, resetCounter, refetch };
}
