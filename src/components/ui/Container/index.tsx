'use client';

import type { ContainerProps } from './types';

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div
      className={`animate-fade-in-up mx-auto flex min-h-screen w-full max-w-[var(--max-width-app)] flex-col gap-[var(--spacing-lg)] bg-bg-primary px-[var(--spacing-md)] pb-[calc(var(--tab-bar-height)+var(--spacing-lg))] pt-[var(--spacing-lg)] ${className}`}
    >
      {children}
    </div>
  );
}
