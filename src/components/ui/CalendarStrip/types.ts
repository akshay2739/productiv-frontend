export interface CalendarDay {
  date: string;
  has_activity: boolean;
  is_today: boolean;
}

export interface CalendarStripProps {
  days: CalendarDay[];
  pillarColor: string;
  className?: string;
}
