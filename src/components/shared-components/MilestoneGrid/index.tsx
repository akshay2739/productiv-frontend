import { Badge } from '@/components/ui/Badge';
import { MESSAGES } from '@/constants/messages';
import { MilestoneGridProps } from './types';

export function MilestoneGrid({ milestones, className }: MilestoneGridProps) {
  return (
    <div className={`grid grid-cols-2 gap-[var(--spacing-sm)] ${className ?? ''}`}>
      {milestones.map((milestone) => (
        <Badge
          key={milestone.days}
          achieved={milestone.achieved}
          label={`${milestone.days} ${milestone.days === 1 ? MESSAGES.COMMON.DAY : MESSAGES.COMMON.DAYS}`}
        />
      ))}
    </div>
  );
}
