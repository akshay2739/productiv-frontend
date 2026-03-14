'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Heading, Subheading, Body } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { PillSelector } from '@/components/ui/PillSelector';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { StatCard } from '@/components/ui/StatCard';
import { CalendarStrip } from '@/components/ui/CalendarStrip';
import { SkeletonView } from '@/components/ui/Skeleton';
import { ToastContainer } from '@/components/ui/Toast';
import { Timer } from '@/components/shared-components/Timer';
import { useMeditation } from '@/hooks/useMeditation';
import { useToast } from '@/hooks/useToast';
import { MESSAGES } from '@/constants/messages';
import { MEDITATION_DURATIONS, PILLAR_COLORS } from '@/constants/pillars';
import { MeditationViewProps } from './types';

const MOOD_OPTIONS = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
];

export function MeditationView({ className }: MeditationViewProps) {
  const { stats, isLoading, error, startSession, endSession, refetch } = useMeditation();
  const { toasts, showToast, dismissToast } = useToast();
  const [selectedDuration, setSelectedDuration] = useState('10');
  const [selectedMoodBefore, setSelectedMoodBefore] = useState('3');
  const [selectedMoodAfter, setSelectedMoodAfter] = useState('');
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
        <Body className="text-center">Could not load meditation data. Please try again.</Body>
        <Button onClick={() => refetch()}>{MESSAGES.COMMON.RETRY}</Button>
      </Container>
    );
  }

  const durationOptions = MEDITATION_DURATIONS.map((d) => ({
    value: String(d.value),
    label: d.label,
  }));

  const activeSession = stats.active_session;
  const hasActiveSession = !!activeSession;

  const elapsedMinutes = hasActiveSession
    ? (Date.now() - new Date(activeSession.start_time).getTime()) / (1000 * 60)
    : 0;
  const progress = hasActiveSession
    ? Math.min((elapsedMinutes / activeSession.target_minutes) * 100, 100)
    : 0;

  const handleStartSession = async () => {
    setIsStarting(true);
    try {
      await startSession({
        target_minutes: Number(selectedDuration),
        mood_before: selectedMoodBefore ? Number(selectedMoodBefore) : undefined,
      });
      showToast('Session started. Find your calm.');
    } catch {
      showToast('Failed to start session. Please try again.', 'error');
    } finally {
      setIsStarting(false);
    }
  };

  const handleEndSession = async () => {
    setIsEnding(true);
    try {
      await endSession(
        selectedMoodAfter ? { mood_after: Number(selectedMoodAfter) } : undefined,
      );
      showToast('Session complete. Namaste.');
    } catch {
      showToast('Failed to end session. Please try again.', 'error');
    } finally {
      setIsEnding(false);
    }
  };

  const isEmpty = stats.total_sessions === 0 && !hasActiveSession;

  return (
    <Container className={className}>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <Heading>{MESSAGES.MEDITATION.HEADING}</Heading>

      {hasActiveSession ? (
        <div className="flex flex-col items-center gap-[var(--spacing-md)]">
          <ProgressRing progress={progress} size={200} color={PILLAR_COLORS.meditation}>
            <Timer startTime={activeSession.start_time} />
          </ProgressRing>

          <Subheading>{MESSAGES.MEDITATION.MOOD_AFTER}</Subheading>
          <PillSelector
            options={MOOD_OPTIONS}
            selectedValue={selectedMoodAfter}
            onChange={setSelectedMoodAfter}
            pillarColor={PILLAR_COLORS.meditation}
          />

          <Button
            pillarColor={PILLAR_COLORS.meditation}
            onClick={handleEndSession}
            isLoading={isEnding}
          >
            {MESSAGES.MEDITATION.END_BUTTON}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-[var(--spacing-md)]">
          {isEmpty && (
            <Body className="text-center">{MESSAGES.MEDITATION.EMPTY_STATE}</Body>
          )}

          <Subheading>{MESSAGES.MEDITATION.SELECT_DURATION}</Subheading>
          <PillSelector
            options={durationOptions}
            selectedValue={selectedDuration}
            onChange={setSelectedDuration}
            pillarColor={PILLAR_COLORS.meditation}
          />

          <Subheading>{MESSAGES.MEDITATION.MOOD_BEFORE}</Subheading>
          <PillSelector
            options={MOOD_OPTIONS}
            selectedValue={selectedMoodBefore}
            onChange={setSelectedMoodBefore}
            pillarColor={PILLAR_COLORS.meditation}
          />

          <Button
            pillarColor={PILLAR_COLORS.meditation}
            onClick={handleStartSession}
            isLoading={isStarting}
            disabled={!selectedDuration}
          >
            {MESSAGES.MEDITATION.START_BUTTON}
          </Button>
        </div>
      )}

      <Subheading>{MESSAGES.MEDITATION.STATS_HEADING}</Subheading>
      <div className="grid grid-cols-2 gap-[var(--spacing-md)]">
        <StatCard label={MESSAGES.MEDITATION.CURRENT_STREAK} value={stats.current_streak} />
        <StatCard label={MESSAGES.MEDITATION.TOTAL_MINUTES} value={stats.total_minutes} />
        <StatCard label={MESSAGES.MEDITATION.TOTAL_SESSIONS} value={stats.total_sessions} />
        <StatCard label={MESSAGES.MEDITATION.AVG_SESSION} value={`${stats.average_session_minutes}m`} />
      </div>

      <Subheading>{MESSAGES.COMMON.CALENDAR}</Subheading>
      <CalendarStrip days={stats.calendar_days} pillarColor={PILLAR_COLORS.meditation} />
    </Container>
  );
}
