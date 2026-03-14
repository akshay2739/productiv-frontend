'use client';

import { useState, useCallback, useEffect } from 'react';
import { MeditationStats } from '@/types/api';
import { apiGet, apiPost } from '@/utils/api';
import { API_ROUTES } from '@/constants/api';

interface StartSessionRequest {
  target_minutes: number;
  mood_before?: number;
}

interface EndSessionRequest {
  mood_after?: number;
}

export function useMeditation() {
  const [stats, setStats] = useState<MeditationStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiGet<MeditationStats>(API_ROUTES.MEDITATION.STATS);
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

  const startSession = useCallback(async (req: StartSessionRequest) => {
    setError(null);
    try {
      await apiPost(API_ROUTES.MEDITATION.START, req);
      await refetch();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      throw err;
    }
  }, [refetch]);

  const endSession = useCallback(async (req?: EndSessionRequest) => {
    setError(null);
    try {
      await apiPost(API_ROUTES.MEDITATION.END, req);
      await refetch();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      throw err;
    }
  }, [refetch]);

  return { stats, isLoading, error, startSession, endSession, refetch };
}
