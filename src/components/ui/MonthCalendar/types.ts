export interface MonthCalendarDay {
  date: string;
  has_activity: boolean;
  is_today: boolean;
  label?: string;
}

export interface MonthCalendarProps {
  days: MonthCalendarDay[];
  pillarColor: string;
  className?: string;
}
