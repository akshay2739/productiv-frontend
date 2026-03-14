'use client';

import React from 'react';
import type { ButtonProps } from './types';

const variantClasses: Record<string, string> = {
  primary: 'text-white font-semibold',
  secondary:
    'bg-surface border border-border-strong text-text-secondary hover:bg-surface-hover',
  danger: 'bg-error text-white font-semibold shadow-lg hover:opacity-90',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      pillarColor,
      fullWidth = true,
      isLoading = false,
      disabled = false,
      className = '',
      style,
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    const baseClasses =
      'inline-flex items-center justify-center rounded-[var(--radius-lg)] min-h-[var(--min-tap-target)] px-[var(--spacing-lg)] py-[var(--spacing-sm)] font-medium transition-all duration-[var(--transition-base)] active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none';

    const widthClass = fullWidth ? 'w-full' : '';

    const inlineStyle: React.CSSProperties =
      variant === 'primary' && pillarColor
        ? {
            ...style,
            backgroundColor: pillarColor,
            boxShadow: `0 4px 14px ${pillarColor}40, 0 1px 3px rgba(0,0,0,0.3)`,
          }
        : variant === 'primary'
          ? {
              ...style,
              backgroundColor: 'rgba(255,255,255,0.15)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
            }
          : style ?? {};

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={`${baseClasses} ${variantClasses[variant]} ${widthClass} ${className}`}
        style={inlineStyle}
        {...rest}
      >
        {isLoading ? (
          <span className="animate-pulse tracking-widest">...</span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
