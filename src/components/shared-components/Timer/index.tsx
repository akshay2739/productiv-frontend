'use client';

import { Score } from '@/components/ui/Typography';
import { useTimer } from '@/hooks/useTimer';
import { TimerProps } from './types';

export function Timer({ startTime, className }: TimerProps) {
  const { hours, minutes, seconds } = useTimer(startTime);

  const formatted = [
    String(hours).padStart(2, '0'),
    String(minutes).padStart(2, '0'),
    String(seconds).padStart(2, '0'),
  ].join(':');

  return (
    <Score className={className}>
      {formatted}
    </Score>
  );
}
