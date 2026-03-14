'use client';

import type { MonthCalendarProps } from './types';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function MonthCalendar({ days, pillarColor, className = '' }: MonthCalendarProps) {
  if (days.length === 0) return null;

  const firstDate = new Date(days[0].date + 'T00:00:00');
  const monthName = MONTH_NAMES[firstDate.getMonth()];
  const year = firstDate.getFullYear();
  const startDayOfWeek = firstDate.getDay();

  const activitySet = new Set(
    days.filter((d) => d.has_activity).map((d) => d.date)
  );

  const getAdjacentDayStr = (dateStr: string, offset: number) => {
    const d = new Date(dateStr + 'T00:00:00');
    d.setDate(d.getDate() + offset);
    return d.toISOString().split('T')[0];
  };

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div
      className={`rounded-[var(--radius-lg)] border border-border bg-surface px-[var(--spacing-sm)] py-[var(--spacing-md)] ${className}`}
    >
      <div className="mb-[var(--spacing-sm)] text-center text-[length:var(--text-sm)] font-semibold text-text-primary">
        {monthName} {year}
      </div>

      <div className="mb-[var(--spacing-xs)] grid grid-cols-7">
        {DAY_LABELS.map((label) => (
          <div
            key={label}
            className="flex items-center justify-center py-1 text-[length:var(--text-xs)] font-medium text-text-disabled"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {Array.from({ length: startDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="h-11" />
        ))}

        {days.map((day) => {
          const dayNumber = new Date(day.date + 'T00:00:00').getDate();
          const dayOfWeek = new Date(day.date + 'T00:00:00').getDay();
          const isPast = day.date < todayStr;

          const prevHasActivity = activitySet.has(getAdjacentDayStr(day.date, -1));
          const nextHasActivity = activitySet.has(getAdjacentDayStr(day.date, 1));
          const connectLeft = day.has_activity && prevHasActivity && dayOfWeek !== 0;
          const connectRight = day.has_activity && nextHasActivity && dayOfWeek !== 6;

          // Past days with activity: show hours only. Otherwise show date number.
          const showHoursOnly = isPast && day.has_activity && day.label;

          return (
            <div
              key={day.date}
              className="relative flex h-11 items-center justify-center"
            >
              {connectLeft && (
                <div
                  className="absolute top-1/2 left-0 h-9 w-1/2 -translate-y-1/2 rounded-l-full"
                  style={{ backgroundColor: `${pillarColor}20` }}
                />
              )}
              {connectRight && (
                <div
                  className="absolute top-1/2 right-0 h-9 w-1/2 -translate-y-1/2 rounded-r-full"
                  style={{ backgroundColor: `${pillarColor}20` }}
                />
              )}

              <div
                className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full text-[length:var(--text-xs)] transition-colors duration-[var(--transition-fast)] ${
                  day.has_activity
                    ? 'font-bold text-white'
                    : day.is_today
                      ? 'font-semibold'
                      : isPast && !day.has_activity
                        ? 'text-text-disabled'
                        : 'text-text-tertiary'
                }`}
                style={{
                  backgroundColor: day.has_activity ? pillarColor : undefined,
                  ...(day.is_today && !day.has_activity
                    ? {
                        boxShadow: `inset 0 0 0 2px ${pillarColor}`,
                        color: pillarColor,
                      }
                    : {}),
                }}
              >
                {showHoursOnly ? (
                  <span className="text-[10px]">{day.label}</span>
                ) : (
                  <span>{dayNumber}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
