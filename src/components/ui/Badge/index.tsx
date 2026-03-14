'use client';

import type { BadgeProps } from './types';

export function Badge({ label, achieved, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-[var(--spacing-xs)] rounded-[var(--radius-full)] border px-[var(--spacing-sm)] py-[var(--spacing-xs)] text-[length:var(--text-xs)] font-medium ${
        achieved
          ? 'border-success/30 bg-pillar-retention-tint text-success'
          : 'border-border bg-surface text-text-disabled'
      } ${className}`}
    >
      <span>{achieved ? '\u2713' : '\u25CB'}</span>
      {label}
    </span>
  );
}
