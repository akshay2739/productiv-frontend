'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Heading, Subheading, Body, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { PillSelector } from '@/components/ui/PillSelector';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { StatCard } from '@/components/ui/StatCard';
import { MonthCalendar } from '@/components/ui/MonthCalendar';
import { SkeletonView } from '@/components/ui/Skeleton';
import { ToastContainer } from '@/components/ui/Toast';
import { Timer } from '@/components/shared-components/Timer';
import { useFasting } from '@/hooks/useFasting';
import { useToast } from '@/hooks/useToast';
import { MESSAGES } from '@/constants/messages';
import { FASTING_PROTOCOL_LABELS, PILLAR_COLORS } from '@/constants/pillars';
import { FastingViewProps } from './types';

export function FastingView({ className }: FastingViewProps) {
  const { stats, isLoading, error, startFast, endFast, refetch } = useFasting();
  const { toasts, showToast, dismissToast } = useToast();
  const [selectedProtocol, setSelectedProtocol] = useState('16:8');
  const [isStarting, setIsStarting] = useState(false);
  const [isEnding, setIsEnding] = useState(false);

  if (isLoading) {
    return (
      <Container className={className}>
        <SkeletonView variant="pillar" />
      </Container>
    );
  }

  if (error || !stats) {
    return (
      <Container className={`${className} items-center justify-center min-h-[60vh]`}>
        <span className="text-5xl">⚠️</span>
        <Heading>Something went wrong</Heading>
        <Body className="text-center">Could not load fasting data. Please try again.</Body>
        <Button onClick={() => refetch()}>{MESSAGES.COMMON.RETRY}</Button>
      </Container>
    );
  }

  const protocolOptions = Object.entries(FASTING_PROTOCOL_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  const activeSession = stats.active_session;
  const hasActiveSession = !!activeSession;

  const elapsedHours = hasActiveSession
    ? (Date.now() - new Date(activeSession.start_time).getTime()) / (1000 * 60 * 60)
    : 0;
  const progress = hasActiveSession
    ? Math.min((elapsedHours / activeSession.target_hours) * 100, 100)
    : 0;

  const handleStartFast = async () => {
    setIsStarting(true);
    try {
      await startFast(selectedProtocol);
      showToast('Fast started! Stay strong.');
    } catch {
      showToast('Failed to start fast. Please try again.', 'error');
    } finally {
      setIsStarting(false);
    }
  };

  const handleEndFast = async () => {
    setIsEnding(true);
    try {
      await endFast();
      showToast('Fast completed! Well done.');
    } catch {
      showToast('Failed to end fast. Please try again.', 'error');
    } finally {
      setIsEnding(false);
    }
  };

  const isEmpty = stats.total_fasts === 0 && !hasActiveSession;

  return (
    <Container className={className}>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <Heading>{MESSAGES.FASTING.HEADING}</Heading>

      {hasActiveSession ? (
        <div className="flex flex-col items-center gap-[var(--spacing-md)]">
          <Subheading>{MESSAGES.FASTING.CURRENT_FAST}</Subheading>
          <ProgressRing progress={progress} size={200} color={PILLAR_COLORS.fasting}>
            <Timer startTime={activeSession.start_time} />
          </ProgressRing>
          <Caption>
            {MESSAGES.FASTING.TARGET_HOURS}: {activeSession.target_hours}h
          </Caption>
          <Button
            pillarColor={PILLAR_COLORS.fasting}
            onClick={handleEndFast}
            isLoading={isEnding}
          >
            {MESSAGES.FASTING.END_BUTTON}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-[var(--spacing-md)]">
          {isEmpty && (
            <Body className="text-center">{MESSAGES.FASTING.EMPTY_STATE}</Body>
          )}
          <Subheading>{MESSAGES.FASTING.SELECT_PROTOCOL}</Subheading>
          <PillSelector
            options={protocolOptions}
            selectedValue={selectedProtocol}
            onChange={setSelectedProtocol}
            pillarColor={PILLAR_COLORS.fasting}
          />
          <Button
            pillarColor={PILLAR_COLORS.fasting}
            onClick={handleStartFast}
            isLoading={isStarting}
            disabled={!selectedProtocol}
          >
            {MESSAGES.FASTING.START_BUTTON}
          </Button>
        </div>
      )}

      <Subheading>{MESSAGES.FASTING.STATS_HEADING}</Subheading>
      <div className="grid grid-cols-2 gap-[var(--spacing-md)]">
        <StatCard label={MESSAGES.FASTING.CURRENT_STREAK} value={stats.current_streak} />
        <StatCard label={MESSAGES.FASTING.AVERAGE_DURATION} value={`${stats.average_duration_hours.toFixed(1)}h`} />
        <StatCard label={MESSAGES.FASTING.LONGEST_STREAK} value={stats.longest_streak} />
        <StatCard label={MESSAGES.FASTING.TOTAL_FASTS} value={stats.total_fasts} />
      </div>

      <MonthCalendar
        days={stats.calendar_days.map((day) => ({
          ...day,
          label: day.duration_hours ? `${Math.round(day.duration_hours)}h` : undefined,
        }))}
        pillarColor={PILLAR_COLORS.fasting}
      />
    </Container>
  );
}
