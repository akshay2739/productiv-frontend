'use client';

import type { SkeletonProps, SkeletonCardProps, SkeletonViewProps } from './types';

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-[var(--radius-md)] bg-surface-hover ${className}`}
    />
  );
}

export function SkeletonCard({ className = '' }: SkeletonCardProps) {
  return (
    <div
      className={`flex flex-col gap-[var(--spacing-sm)] rounded-[var(--radius-lg)] border border-border bg-surface p-[var(--spacing-md)] ${className}`}
    >
      <Skeleton className="h-3 w-1/3" />
      <Skeleton className="h-6 w-1/2" />
    </div>
  );
}

export function SkeletonView({ variant, className = '' }: SkeletonViewProps) {
  if (variant === 'dashboard') {
    return (
      <div className={`flex flex-col gap-[var(--spacing-lg)] ${className}`}>
        <Skeleton className="h-7 w-2/5" />
        <div className="flex flex-col items-center gap-[var(--spacing-sm)] rounded-[var(--radius-lg)] border border-border bg-surface py-[var(--spacing-xl)] px-[var(--spacing-md)]">
          <Skeleton className="h-3 w-1/3" />
          <Skeleton className="h-10 w-16" />
        </div>
        <Skeleton className="h-5 w-1/3" />
        <div className="grid grid-cols-2 gap-[var(--spacing-md)]">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-[var(--spacing-lg)] ${className}`}>
      <Skeleton className="h-7 w-3/5" />
      <div className="flex flex-col gap-[var(--spacing-md)]">
        <Skeleton className="h-5 w-2/5" />
        <div className="flex gap-[var(--spacing-sm)]">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-20 rounded-full" />
        </div>
      </div>
      <Skeleton className="h-11 w-full rounded-[var(--radius-lg)]" />
      <Skeleton className="h-5 w-1/3" />
      <div className="grid grid-cols-2 gap-[var(--spacing-md)]">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <Skeleton className="h-5 w-2/5" />
      <SkeletonCard className="h-24" />
    </div>
  );
}
