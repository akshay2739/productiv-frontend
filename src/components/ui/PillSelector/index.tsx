'use client';

import type { PillSelectorProps } from './types';

export function PillSelector({
  options,
  selectedValue,
  onChange,
  pillarColor,
  className = '',
}: PillSelectorProps) {
  return (
    <div className={`flex flex-wrap gap-[var(--spacing-sm)] ${className}`}>
      {options.map((option) => {
        const isSelected = option.value === selectedValue;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-[var(--radius-full)] px-[var(--spacing-md)] py-[var(--spacing-xs)] text-[length:var(--text-sm)] font-medium transition-colors duration-[var(--transition-fast)] ${
              isSelected
                ? 'text-white'
                : 'bg-surface text-text-secondary hover:bg-surface-hover'
            }`}
            style={isSelected && pillarColor ? { backgroundColor: pillarColor } : undefined}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
