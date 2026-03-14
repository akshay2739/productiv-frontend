'use client';

import { useState, useCallback, useEffect } from 'react';
import { FastingStats } from '@/types/api';
import { apiGet, apiPost } from '@/utils/api';
import { API_ROUTES } from '@/constants/api';

export function useFasting() {
  const [stats, setStats] = useState<FastingStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiGet<FastingStats>(API_ROUTES.FASTING.STATS);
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

  const startFast = useCallback(async (protocol: string) => {
    setError(null);
    try {
      await apiPost(API_ROUTES.FASTING.START, { protocol });
      await refetch();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      throw err;
    }
  }, [refetch]);

  const endFast = useCallback(async () => {
    setError(null);
    try {
      await apiPost(API_ROUTES.FASTING.END);
      await refetch();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      throw err;
    }
  }, [refetch]);

  return { stats, isLoading, error, startFast, endFast, refetch };
}
