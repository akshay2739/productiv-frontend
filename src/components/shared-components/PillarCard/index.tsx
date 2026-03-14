'use client';

import { Card } from '@/components/ui/Card';
import { Subheading, Caption } from '@/components/ui/Typography';
import { MESSAGES } from '@/constants/messages';
import { PillarCardProps } from './types';

export function PillarCard({ pillarSummary, onClick }: PillarCardProps) {
  const { type, name, icon, current_streak, has_activity_today } = pillarSummary;

  return (
    <Card pillarTint={type} onClick={onClick}>
      <span className="text-2xl">{icon}</span>
      <Subheading>{name}</Subheading>
      <Caption>
        {current_streak} {current_streak === 1 ? MESSAGES.COMMON.DAY : MESSAGES.COMMON.DAYS}
      </Caption>
      <Caption className={has_activity_today ? '' : 'opacity-50'}>
        {has_activity_today ? MESSAGES.DASHBOARD.ACTIVE_LABEL : MESSAGES.DASHBOARD.INACTIVE_LABEL}
      </Caption>
    </Card>
  );
}
