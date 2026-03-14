'use client';

import React from 'react';
import type { ButtonProps } from './types';

const variantClasses: Record<string, string> = {
  primary: 'text-white',
  secondary: 'bg-surface text-text-secondary hover:bg-surface-hover',
  danger: 'bg-error text-white hover:opacity-90',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      pillarColor,
      fullWidth = false,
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
      'inline-flex items-center justify-center rounded-[var(--radius-lg)] min-h-[var(--min-tap-target)] px-[var(--spacing-lg)] py-[var(--spacing-sm)] font-medium transition-all duration-[var(--transition-fast)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none';

    const widthClass = fullWidth ? 'w-full' : '';

    const inlineStyle =
      variant === 'primary' && pillarColor
        ? { ...style, backgroundColor: pillarColor }
        : style;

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
