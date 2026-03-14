'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Heading, Subheading, Body, Caption, Score } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PillarCard } from '@/components/shared-components/PillarCard';
import { SkeletonView } from '@/components/ui/Skeleton';
import { useDashboard } from '@/hooks/useDashboard';
import { MESSAGES } from '@/constants/messages';
import { PILLAR_CONFIGS } from '@/constants/pillars';
import { DashboardViewProps } from './types';

export function DashboardView({ className }: DashboardViewProps) {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useDashboard();
  const [showTooltip, setShowTooltip] = useState(false);

  if (isLoading) {
    return (
      <Container className={className}>
        <SkeletonView variant="dashboard" />
      </Container>
    );
  }

  if (error || !data) {
    return (
      <Container className={`${className} items-center justify-center min-h-[60vh]`}>
        <span className="text-5xl">⚠️</span>
        <Heading>We&apos;ll be right back</Heading>
        <Body className="text-center">
          Our servers are taking a quick break. Please try again in a moment.
        </Body>
        <Button onClick={() => refetch()}>{MESSAGES.COMMON.RETRY}</Button>
      </Container>
    );
  }

  const handlePillarClick = (pillarType: string) => {
    const config = PILLAR_CONFIGS.find((p) => p.type === pillarType);
    if (config) {
      router.push(config.route);
    }
  };

  return (
    <Container className={className}>
      <Heading>{MESSAGES.DASHBOARD.HEADING}</Heading>

      <Card className="items-center py-[var(--spacing-xl)] relative">
        <div className="flex items-center gap-[var(--spacing-xs)]">
          <Caption>{MESSAGES.DASHBOARD.DISCIPLINE_SCORE}</Caption>
          <button
            onClick={() => setShowTooltip(!showTooltip)}
            className="w-5 h-5 rounded-full border border-border-strong text-text-tertiary text-[length:var(--text-xs)] flex items-center justify-center hover:text-text-primary transition-colors"
          >
            ?
          </button>
        </div>
        {showTooltip && (
          <div className="absolute top-full mt-2 left-4 right-4 z-10 rounded-xl border border-border-strong bg-bg-secondary p-[var(--spacing-md)] shadow-lg">
            <Body className="text-[length:var(--text-sm)]">
              Your Discipline Score is the sum of your current streaks across all active pillars. Each day you complete a pillar activity, that pillar&apos;s streak increases by 1. Missing a day resets that streak. Stay consistent across all pillars to maximize your score.
            </Body>
            <button
              onClick={() => setShowTooltip(false)}
              className="mt-2 text-[length:var(--text-xs)] text-text-tertiary hover:text-text-primary"
            >
              Got it
            </button>
          </div>
        )}
        <div className="flex items-baseline gap-1">
          <Score>{data.discipline_score}</Score>
          <span className="text-[length:var(--text-lg)] font-medium text-text-tertiary">
            / 100
          </span>
        </div>
        <Caption>Sum of current streaks across all pillars</Caption>
      </Card>

      <Subheading>{MESSAGES.DASHBOARD.PILLARS_HEADING}</Subheading>

      <div className="grid grid-cols-2 gap-[var(--spacing-md)]">
        {data.pillars.map((pillar) => (
          <PillarCard
            key={pillar.type}
            pillarSummary={pillar}
            onClick={() => handlePillarClick(pillar.type)}
          />
        ))}
      </div>

      <Card>
        <Caption>{MESSAGES.DASHBOARD.TODAYS_FOCUS}</Caption>
        <Body>{data.todays_focus}</Body>
      </Card>
    </Container>
  );
}
