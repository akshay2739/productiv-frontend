'use client';

import type { CardProps, PillarName } from './types';

const tintClasses: Record<PillarName, string> = {
  fasting: 'bg-pillar-fasting-tint border-pillar-fasting/20',
  gym: 'bg-pillar-gym-tint border-pillar-gym/20',
  meditation: 'bg-pillar-meditation-tint border-pillar-meditation/20',
  retention: 'bg-pillar-retention-tint border-pillar-retention/20',
  reading: 'bg-pillar-reading-tint border-pillar-reading/20',
};

export function Card({ children, className = '', onClick, pillarTint }: CardProps) {
  const bgClass = pillarTint ? tintClasses[pillarTint] : 'bg-surface border-border';
  const interactiveClasses = onClick
    ? 'cursor-pointer hover:brightness-125 active:scale-[0.98]'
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
      className={`flex flex-col gap-[var(--spacing-xs)] rounded-[var(--radius-lg)] border p-[var(--spacing-md)] transition-all duration-[var(--transition-fast)] ${bgClass} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  );
}
