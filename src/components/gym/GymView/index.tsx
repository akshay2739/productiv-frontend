'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Heading, Subheading, Body, Score, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PillSelector } from '@/components/ui/PillSelector';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { StatCard } from '@/components/ui/StatCard';
import { CalendarStrip } from '@/components/ui/CalendarStrip';
import { SkeletonView } from '@/components/ui/Skeleton';
import { ToastContainer } from '@/components/ui/Toast';
import { useGym } from '@/hooks/useGym';
import { useToast } from '@/hooks/useToast';
import { MESSAGES } from '@/constants/messages';
import { WORKOUT_TYPES, PILLAR_COLORS } from '@/constants/pillars';
import type { WorkoutType } from '@/types/api';
import { GymViewProps } from './types';

const ENERGY_LEVELS = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
];

const DURATION_OPTIONS = [
  { value: '30', label: '30m' },
  { value: '45', label: '45m' },
  { value: '60', label: '60m' },
  { value: '90', label: '90m' },
  { value: '120', label: '120m' },
];

export function GymView({ className }: GymViewProps) {
  const { stats, isLoading, error, logWorkout, refetch } = useGym();
  const { toasts, showToast, dismissToast } = useToast();
  const [selectedWorkoutType, setSelectedWorkoutType] = useState('strength');
  const [selectedDuration, setSelectedDuration] = useState('60');
  const [selectedEnergyLevel, setSelectedEnergyLevel] = useState('3');
  const [isLogging, setIsLogging] = useState(false);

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
        <Body className="text-center">Could not load gym data. Please try again.</Body>
        <Button onClick={() => refetch()}>{MESSAGES.COMMON.RETRY}</Button>
      </Container>
    );
  }

  const workoutOptions = WORKOUT_TYPES.map((w) => ({
    value: w.value,
    label: w.label,
  }));

  const weeklyProgress = stats.weekly_goal > 0
    ? Math.min((stats.workouts_this_week / stats.weekly_goal) * 100, 100)
    : 0;

  const handleLogWorkout = async () => {
    setIsLogging(true);
    try {
      await logWorkout({
        workout_type: selectedWorkoutType as WorkoutType,
        duration_min: selectedDuration ? Number(selectedDuration) : undefined,
        energy_level: selectedEnergyLevel ? Number(selectedEnergyLevel) : undefined,
      });
      showToast('Workout logged! Great effort.');
    } catch {
      showToast('Failed to log workout. Please try again.', 'error');
    } finally {
      setIsLogging(false);
    }
  };

  const isEmpty = stats.workouts_this_month === 0 && !stats.logged_today;

  return (
    <Container className={className}>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <Heading>{MESSAGES.GYM.HEADING}</Heading>

      {stats.logged_today ? (
        <Card className="items-center py-[var(--spacing-xl)]" pillarTint="gym">
          <span className="text-4xl">&#10003;</span>
          <Subheading>{MESSAGES.GYM.LOGGED_TODAY}</Subheading>
          <Body>Come back tomorrow for your next session</Body>
        </Card>
      ) : (
        <div className="flex flex-col gap-[var(--spacing-md)]">
          {isEmpty && (
            <Body className="text-center">{MESSAGES.GYM.EMPTY_STATE}</Body>
          )}

          <Subheading>{MESSAGES.GYM.SELECT_TYPE}</Subheading>
          <PillSelector
            options={workoutOptions}
            selectedValue={selectedWorkoutType}
            onChange={setSelectedWorkoutType}
            pillarColor={PILLAR_COLORS.gym}
          />

          <Subheading>{MESSAGES.GYM.DURATION_LABEL}</Subheading>
          <PillSelector
            options={DURATION_OPTIONS}
            selectedValue={selectedDuration}
            onChange={setSelectedDuration}
            pillarColor={PILLAR_COLORS.gym}
          />

          <Subheading>{MESSAGES.GYM.ENERGY_LABEL}</Subheading>
          <PillSelector
            options={ENERGY_LEVELS}
            selectedValue={selectedEnergyLevel}
            onChange={setSelectedEnergyLevel}
            pillarColor={PILLAR_COLORS.gym}
          />

          <Button
            pillarColor={PILLAR_COLORS.gym}
            onClick={handleLogWorkout}
            isLoading={isLogging}
            disabled={!selectedWorkoutType}
          >
            {MESSAGES.GYM.LOG_BUTTON}
          </Button>
        </div>
      )}

      <Subheading>{MESSAGES.GYM.WEEKLY_GOAL}</Subheading>
      <ProgressRing progress={weeklyProgress} color={PILLAR_COLORS.gym}>
        <Score>
          {stats.workouts_this_week}/{stats.weekly_goal}
        </Score>
      </ProgressRing>

      <Subheading>{MESSAGES.GYM.STATS_HEADING}</Subheading>
      <div className="grid grid-cols-2 gap-[var(--spacing-md)]">
        <StatCard label={MESSAGES.GYM.CURRENT_STREAK} value={stats.current_streak} />
        <StatCard label={MESSAGES.GYM.LONGEST_STREAK} value={stats.longest_streak} />
        <StatCard label={MESSAGES.GYM.THIS_WEEK} value={stats.workouts_this_week} />
        <StatCard label={MESSAGES.GYM.THIS_MONTH} value={stats.workouts_this_month} />
      </div>

      <Subheading>{MESSAGES.COMMON.CALENDAR}</Subheading>
      <CalendarStrip days={stats.calendar_days} pillarColor={PILLAR_COLORS.gym} />
    </Container>
  );
}
