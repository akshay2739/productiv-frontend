'use client';

import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Heading, Subheading, Body, Caption, Score } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { PillarCard } from '@/components/shared-components/PillarCard';
import { useDashboard } from '@/hooks/useDashboard';
import { MESSAGES } from '@/constants/messages';
import { PILLAR_CONFIGS } from '@/constants/pillars';
import { DashboardViewProps } from './types';

export function DashboardView({ className }: DashboardViewProps) {
  const router = useRouter();
  const { data, isLoading, error } = useDashboard();

  if (isLoading) {
    return (
      <Container className={className}>
        <Body>{MESSAGES.COMMON.LOADING}</Body>
      </Container>
    );
  }

  if (error || !data) {
    return (
      <Container className={className}>
        <Body>{MESSAGES.COMMON.ERROR}</Body>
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

      <Card className="items-center py-[var(--spacing-xl)]">
        <Caption>{MESSAGES.DASHBOARD.DISCIPLINE_SCORE}</Caption>
        <Score>{data.discipline_score}</Score>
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
