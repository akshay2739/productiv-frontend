'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Heading, Subheading, Body, Caption, Score } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { SkeletonView } from '@/components/ui/Skeleton';
import { ToastContainer } from '@/components/ui/Toast';
import { MilestoneGrid } from '@/components/shared-components/MilestoneGrid';
import { useRetention } from '@/hooks/useRetention';
import { useToast } from '@/hooks/useToast';
import { MESSAGES } from '@/constants/messages';
import { PILLAR_COLORS } from '@/constants/pillars';
import { formatDate } from '@/utils/format';
import { RetentionViewProps } from './types';

export function RetentionView({ className }: RetentionViewProps) {
  const { stats, isLoading, error, startTracking, resetCounter, refetch } = useRetention();
  const { toasts, showToast, dismissToast } = useToast();
  const [isStarting, setIsStarting] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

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
        <Body className="text-center">Could not load retention data. Please try again.</Body>
        <Button onClick={() => refetch()}>{MESSAGES.COMMON.RETRY}</Button>
      </Container>
    );
  }

  const hasActiveStreak = !!stats.active_streak;
  const nextMilestone = stats.next_milestone ?? 0;
  const progress = nextMilestone > 0
    ? Math.min((stats.current_day_count / nextMilestone) * 100, 100)
    : 0;

  const handleStartTracking = async () => {
    setIsStarting(true);
    try {
      await startTracking();
      showToast('Tracking started. Stay disciplined.');
    } catch {
      showToast('Failed to start tracking. Please try again.', 'error');
    } finally {
      setIsStarting(false);
    }
  };

  const handleResetCounter = async () => {
    setIsResetting(true);
    try {
      await resetCounter();
      showToast('Counter reset. Every day is a fresh start.', 'error');
    } catch {
      showToast('Failed to reset. Please try again.', 'error');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <Container className={className}>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <Heading>{MESSAGES.RETENTION.HEADING}</Heading>

      <ProgressRing progress={progress} color={PILLAR_COLORS.retention}>
        <Score>{stats.current_day_count}</Score>
        <Caption>{MESSAGES.COMMON.DAYS}</Caption>
      </ProgressRing>

      {nextMilestone > 0 && (
        <Caption className="text-center">
          {MESSAGES.RETENTION.NEXT_MILESTONE}: {nextMilestone} {MESSAGES.COMMON.DAYS}
        </Caption>
      )}

      {hasActiveStreak ? (
        <div className="flex flex-col gap-[var(--spacing-md)]">
          <Subheading>{MESSAGES.RETENTION.MILESTONES_HEADING}</Subheading>
          <MilestoneGrid milestones={stats.milestones} />

          <Button
            variant="danger"
            onClick={handleResetCounter}
            isLoading={isResetting}
          >
            {MESSAGES.RETENTION.RESET_BUTTON}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-[var(--spacing-md)]">
          <Body className="text-center">{MESSAGES.RETENTION.EMPTY_STATE}</Body>
          <Button
            pillarColor={PILLAR_COLORS.retention}
            onClick={handleStartTracking}
            isLoading={isStarting}
          >
            {MESSAGES.RETENTION.START_BUTTON}
          </Button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-[var(--spacing-md)]">
        <StatCard label={MESSAGES.RETENTION.CURRENT_DAY} value={stats.current_day_count} />
        <StatCard label={MESSAGES.RETENTION.BEST_STREAK} value={stats.best_streak} />
      </div>

      {stats.past_streaks.length > 0 && (
        <div className="flex flex-col gap-[var(--spacing-sm)]">
          <Subheading>{MESSAGES.RETENTION.PAST_STREAKS}</Subheading>
          {stats.past_streaks.map((streak) => (
            <Card key={streak.id} pillarTint="retention">
              <Body>
                {streak.days_count} {streak.days_count === 1 ? MESSAGES.COMMON.DAY : MESSAGES.COMMON.DAYS}
              </Body>
              <Caption>Started {formatDate(streak.start_date)}</Caption>
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
}
