'use client';

import { useState, useCallback, useEffect } from 'react';
import { GymStats, WorkoutType } from '@/types/api';
import { apiGet, apiPost } from '@/utils/api';
import { API_ROUTES } from '@/constants/api';

interface LogWorkoutRequest {
  workout_type: WorkoutType;
  duration_min?: number;
  energy_level?: number;
}

export function useGym() {
  const [stats, setStats] = useState<GymStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiGet<GymStats>(API_ROUTES.GYM.STATS);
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

  const logWorkout = useCallback(async (req: LogWorkoutRequest) => {
    setError(null);
    try {
      await apiPost(API_ROUTES.GYM.LOG, req);
      await refetch();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      throw err;
    }
  }, [refetch]);

  return { stats, isLoading, error, logWorkout, refetch };
}
