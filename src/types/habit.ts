export type HabitCategory = 'Health' | 'Fitness' | 'Mindfulness' | 'Nutrition' | 'Sleep';

export interface Habit {
  id: string;
  title: string;
  description: string;
  category: HabitCategory;
  targetDays: number;
  completedDays: boolean[]; // [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
}

export const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

export const CATEGORIES: HabitCategory[] = [
  'Health',
  'Fitness',
  'Mindfulness',
  'Nutrition',
  'Sleep',
];