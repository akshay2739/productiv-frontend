import { PillarConfig } from '@/types/pillars';
import { PillarType, WorkoutType } from '@/types/api';
import { APP_ROUTES } from './routes';

export const PILLAR_COLORS: Record<PillarType, string> = {
  fasting: '#fbbf24',
  gym: '#f87171',
  meditation: '#c084fc',
  retention: '#fb923c',
};

export const PILLAR_CONFIGS: PillarConfig[] = [
  {
    type: 'fasting',
    name: 'Fasting',
    icon: 'clock',
    color: 'text-amber-400',
    route: APP_ROUTES.FASTING,
    label: 'Intermittent Fasting',
  },
  {
    type: 'gym',
    name: 'Gym',
    icon: 'dumbbell',
    color: 'text-red-400',
    route: APP_ROUTES.GYM,
    label: 'Gym & Training',
  },
  {
    type: 'meditation',
    name: 'Meditation',
    icon: 'brain',
    color: 'text-purple-400',
    route: APP_ROUTES.MEDITATION,
    label: 'Meditation & Mindfulness',
  },
  {
    type: 'retention',
    name: 'Retention',
    icon: 'flame',
    color: 'text-orange-400',
    route: APP_ROUTES.RETENTION,
    label: 'Semen Retention',
  },
];

export const WORKOUT_TYPES: { value: WorkoutType; label: string }[] = [
  { value: 'strength', label: 'Strength Training' },
  { value: 'cardio', label: 'Cardio' },
  { value: 'hiit', label: 'HIIT' },
  { value: 'yoga', label: 'Yoga' },
  { value: 'sports', label: 'Sports' },
  { value: 'swimming', label: 'Swimming' },
];

export const FASTING_PROTOCOL_LABELS: Record<string, string> = {
  '16:8': '16:8 Lean Gains',
  '18:6': '18:6 Extended',
  '20:4': '20:4 Warrior',
  'OMAD': 'OMAD (One Meal a Day)',
  '36h': '36 Hour Fast',
};

export const MEDITATION_DURATIONS: { value: number; label: string }[] = [
  { value: 5, label: '5 minutes' },
  { value: 10, label: '10 minutes' },
  { value: 15, label: '15 minutes' },
  { value: 20, label: '20 minutes' },
  { value: 30, label: '30 minutes' },
  { value: 45, label: '45 minutes' },
  { value: 60, label: '60 minutes' },
];

export const RETENTION_MILESTONES: number[] = [
  7, 14, 21, 30, 60, 90, 120, 180, 365,
];
