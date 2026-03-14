'use client';

import type { CalendarStripProps } from './types';

export function CalendarStrip({ days, pillarColor, className = '' }: CalendarStripProps) {
  // Take up to 14 days
  const displayDays = days.slice(0, 14);

  return (
    <div className={`grid grid-cols-7 gap-[var(--spacing-xs)] ${className}`}>
      {displayDays.map((day) => {
        const dayNumber = new Date(day.date).getDate();

        return (
          <div
            key={day.date}
            className="flex items-center justify-center"
          >
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-[length:var(--text-xs)] font-medium transition-colors duration-[var(--transition-fast)] ${
                day.has_activity ? 'text-white' : 'text-text-disabled'
              } ${day.is_today && !day.has_activity ? 'ring-1.5' : ''}`}
              style={{
                backgroundColor: day.has_activity ? pillarColor : 'transparent',
                ...(day.is_today && !day.has_activity
                  ? { boxShadow: `inset 0 0 0 1.5px ${pillarColor}`, color: pillarColor }
                  : {}),
              }}
            >
              {dayNumber}
            </div>
          </div>
        );
      })}
    </div>
  );
}
