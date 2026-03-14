'use client';

import type { CardProps, PillarName } from './types';

const tintClasses: Record<PillarName, string> = {
  fasting: 'bg-pillar-fasting-tint',
  gym: 'bg-pillar-gym-tint',
  meditation: 'bg-pillar-meditation-tint',
  retention: 'bg-pillar-retention-tint',
};

export function Card({ children, className = '', onClick, pillarTint }: CardProps) {
  const bgClass = pillarTint ? tintClasses[pillarTint] : 'bg-surface';
  const interactiveClasses = onClick
    ? 'cursor-pointer hover:bg-surface-hover active:bg-surface-active'
    : '';

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`flex flex-col gap-[var(--spacing-xs)] rounded-[var(--radius-lg)] border border-border p-[var(--spacing-md)] transition-colors duration-[var(--transition-fast)] ${bgClass} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  );
}
