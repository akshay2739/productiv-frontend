'use client';

import { Card } from '@/components/ui/Card';
import { Subheading, Caption } from '@/components/ui/Typography';
import { MESSAGES } from '@/constants/messages';
import { PillarCardProps } from './types';

export function PillarCard({ pillarSummary, onClick }: PillarCardProps) {
  const { type, name, icon, current_streak, has_activity_today } = pillarSummary;

  return (
    <Card pillarTint={type} onClick={onClick} className="items-center text-center">
      <span className="text-3xl">{icon}</span>
      <Subheading>{name}</Subheading>
      <Caption>
        {current_streak} {current_streak === 1 ? MESSAGES.COMMON.DAY : MESSAGES.COMMON.DAYS}
      </Caption>
      <span
        className={`inline-flex items-center gap-1 text-[length:var(--text-xs)] font-medium ${
          has_activity_today ? 'text-success' : 'text-text-disabled'
        }`}
      >
        <span
          className={`inline-block h-1.5 w-1.5 rounded-full ${
            has_activity_today ? 'bg-success' : 'bg-text-disabled'
          }`}
        />
        {has_activity_today ? MESSAGES.DASHBOARD.ACTIVE_LABEL : MESSAGES.DASHBOARD.INACTIVE_LABEL}
      </span>
    </Card>
  );
}
