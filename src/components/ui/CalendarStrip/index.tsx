'use client';

import type { CalendarStripProps } from './types';

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function CalendarStrip({ days, pillarColor, className = '' }: CalendarStripProps) {
  const displayDays = days.slice(0, 14);

  return (
    <div
      className={`rounded-[var(--radius-lg)] border border-border bg-surface p-[var(--spacing-md)] ${className}`}
    >
      <div className="mb-[var(--spacing-sm)] grid grid-cols-7 gap-[var(--spacing-xs)]">
        {DAY_LABELS.map((label, i) => (
          <div
            key={`label-${i}`}
            className="flex items-center justify-center text-[length:var(--text-xs)] font-medium text-text-disabled"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-[var(--spacing-xs)]">
        {displayDays.map((day) => {
          const dayNumber = new Date(day.date).getDate();

          return (
            <div key={day.date} className="flex items-center justify-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[length:var(--text-xs)] font-medium transition-colors duration-[var(--transition-fast)] ${
                  day.has_activity
                    ? 'text-white'
                    : day.is_today
                      ? ''
                      : 'bg-surface-hover text-text-tertiary'
                }`}
                style={{
                  backgroundColor: day.has_activity ? pillarColor : undefined,
                  ...(day.is_today && !day.has_activity
                    ? {
                        boxShadow: `inset 0 0 0 1.5px ${pillarColor}`,
                        color: pillarColor,
                      }
                    : {}),
                }}
              >
                {dayNumber}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
