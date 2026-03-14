'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Heading, Subheading, Body, Score } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { PillSelector } from '@/components/ui/PillSelector';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { StatCard } from '@/components/ui/StatCard';
import { CalendarStrip } from '@/components/ui/CalendarStrip';
import { useGym } from '@/hooks/useGym';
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
  const { stats, isLoading, error, logWorkout } = useGym();
  const [selectedWorkoutType, setSelectedWorkoutType] = useState('strength');
  const [selectedDuration, setSelectedDuration] = useState('60');
  const [selectedEnergyLevel, setSelectedEnergyLevel] = useState('3');
  const [isLogging, setIsLogging] = useState(false);

  if (isLoading) {
    return (
      <Container className={className}>
        <Body>{MESSAGES.COMMON.LOADING}</Body>
      </Container>
    );
  }

  if (error || !stats) {
    return (
      <Container className={className}>
        <Body>{MESSAGES.COMMON.ERROR}</Body>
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
    await logWorkout({
      workout_type: selectedWorkoutType as WorkoutType,
      duration_min: selectedDuration ? Number(selectedDuration) : undefined,
      energy_level: selectedEnergyLevel ? Number(selectedEnergyLevel) : undefined,
    });
    setIsLogging(false);
  };

  return (
    <Container className={className}>
      <Heading>{MESSAGES.GYM.HEADING}</Heading>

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
        disabled={stats.logged_today || !selectedWorkoutType}
      >
        {stats.logged_today ? MESSAGES.GYM.LOGGED_TODAY : MESSAGES.GYM.LOG_BUTTON}
      </Button>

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
