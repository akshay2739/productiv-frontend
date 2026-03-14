export type PillarType = 'fasting' | 'gym' | 'meditation' | 'retention' | 'reading';

export type WorkoutType = 'strength' | 'cardio' | 'hiit' | 'yoga' | 'sports' | 'swimming';

export interface CalendarDay {
  date: string;
  has_activity: boolean;
  is_today: boolean;
}

export interface PillarSummary {
  type: PillarType;
  name: string;
  icon: string;
  color: string;
  current_streak: number;
  has_activity_today: boolean;
}

export interface DashboardData {
  discipline_score: number;
  pillars: PillarSummary[];
  todays_focus: string;
}

export interface FastingProtocol {
  name: string;
  label: string;
  fasting_hours: number;
  eating_hours: number;
}

export interface FastingSession {
  id: number;
  user_id: number;
  protocol: string;
  target_hours: number;
  start_time: string;
  end_time?: string;
  actual_duration_hours?: number;
  target_reached: boolean;
  created_at: string;
}

export interface FastingCalendarDay {
  date: string;
  has_activity: boolean;
  is_today: boolean;
  duration_hours?: number;
}

export interface FastingStats {
  current_streak: number;
  longest_streak: number;
  average_duration_hours: number;
  total_fasts: number;
  calendar_days: FastingCalendarDay[];
  active_session?: FastingSession;
}

export interface GymSession {
  id: number;
  user_id: number;
  workout_type: WorkoutType;
  duration_min?: number;
  energy_level?: number;
  logged_at: string;
  created_at: string;
}

export interface GymStats {
  current_streak: number;
  longest_streak: number;
  workouts_this_week: number;
  workouts_this_month: number;
  weekly_goal: number;
  calendar_days: CalendarDay[];
  logged_today: boolean;
}

export interface MeditationSession {
  id: number;
  user_id: number;
  target_minutes: number;
  start_time: string;
  end_time?: string;
  actual_duration_minutes?: number;
  mood_before?: number;
  mood_after?: number;
  created_at: string;
}

export interface MeditationStats {
  current_streak: number;
  longest_streak: number;
  total_minutes: number;
  total_sessions: number;
  average_session_minutes: number;
  calendar_days: CalendarDay[];
  active_session?: MeditationSession;
}

export interface RetentionStreak {
  id: number;
  user_id: number;
  start_date: string;
  end_date?: string;
  days_count: number;
  reason?: string;
  created_at: string;
}

export interface Milestone {
  days: number;
  achieved: boolean;
}

export interface RetentionStats {
  current_day_count: number;
  best_streak: number;
  next_milestone?: number;
  milestones: Milestone[];
  active_streak?: RetentionStreak;
  past_streaks: RetentionStreak[];
}

export interface ReadingSession {
  id: number;
  user_id: number;
  book_name: string;
  pages: number;
  logged_at: string;
  created_at: string;
}

export interface BookSummary {
  book_name: string;
  total_pages: number;
  sessions: number;
}

export interface ReadingStats {
  current_streak: number;
  longest_streak: number;
  total_pages: number;
  total_sessions: number;
  books_read: BookSummary[];
  calendar_days: CalendarDay[];
  logged_today: boolean;
}

export interface ErrorResponse {
  error: string;
  message: string;
}
