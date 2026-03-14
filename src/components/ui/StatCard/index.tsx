'use client';

import type { StatCardProps } from './types';

export function StatCard({ label, value, className = '' }: StatCardProps) {
  return (
    <div
      className={`flex flex-col items-center gap-[var(--spacing-xs)] rounded-[var(--radius-md)] bg-surface p-[var(--spacing-sm)] ${className}`}
    >
      <span className="text-[length:var(--text-xl)] font-bold tabular-nums text-text-primary">
        {value}
      </span>
      <span className="text-[length:var(--text-xs)] text-text-tertiary">{label}</span>
    </div>
  );
}
