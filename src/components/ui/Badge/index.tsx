'use client';

import type { BadgeProps } from './types';

export function Badge({ label, achieved, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[var(--radius-full)] px-[var(--spacing-sm)] py-[var(--spacing-xs)] text-[length:var(--text-xs)] font-medium ${
        achieved
          ? 'bg-pillar-retention text-white'
          : 'bg-surface text-text-disabled'
      } ${className}`}
    >
      {label}
    </span>
  );
}
