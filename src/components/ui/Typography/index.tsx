'use client';

import type { TypographyProps } from './types';

export function Title({ children, className = '' }: TypographyProps) {
  return (
    <h1 className={`text-[length:var(--text-3xl)] font-bold text-text-primary ${className}`}>
      {children}
    </h1>
  );
}

export function Heading({ children, className = '' }: TypographyProps) {
  return (
    <h2 className={`text-[length:var(--text-2xl)] font-semibold text-text-primary ${className}`}>
      {children}
    </h2>
  );
}

export function Subheading({ children, className = '' }: TypographyProps) {
  return (
    <h3 className={`text-[length:var(--text-lg)] font-medium text-text-secondary ${className}`}>
      {children}
    </h3>
  );
}

export function Body({ children, className = '' }: TypographyProps) {
  return (
    <p className={`text-[length:var(--text-base)] text-text-secondary ${className}`}>
      {children}
    </p>
  );
}

export function Caption({ children, className = '' }: TypographyProps) {
  return (
    <span className={`text-[length:var(--text-xs)] text-text-tertiary ${className}`}>
      {children}
    </span>
  );
}

export function Score({ children, className = '' }: TypographyProps) {
  return (
    <span
      className={`text-[length:var(--text-4xl)] font-bold tabular-nums tracking-tight text-text-primary ${className}`}
    >
      {children}
    </span>
  );
}
