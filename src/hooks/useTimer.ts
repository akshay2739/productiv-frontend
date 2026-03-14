'use client';

import { useState, useEffect } from 'react';
import { getElapsedTime } from '@/utils/date';

interface TimerState {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

export function useTimer(startTime: string | undefined): TimerState {
  const [timer, setTimer] = useState<TimerState>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalSeconds: 0,
  });

  useEffect(() => {
    if (!startTime) {
      setTimer({ hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 });
      return;
    }

    const update = () => {
      const { hours, minutes, seconds } = getElapsedTime(startTime);
      const totalSeconds = hours * 3600 + minutes * 60 + seconds;
      setTimer({ hours, minutes, seconds, totalSeconds });
    };

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  return timer;
}
