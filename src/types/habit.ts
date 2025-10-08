export type HabitColor =
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger';

export interface Habit {
  id: string;
  name: string;
  description?: string;
  color: string;   // was string; now a constrained union (optional but nicer)
  icon: string;        // emoji string
  createdAt: string;   // ISO datetime
  streak: number;
  completedDates: string[]; // ISO date strings: 'YYYY-MM-DD'
}

export interface HabitStore {
  habits: Habit[];
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'streak' | 'completedDates'>) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  toggleHabitCompletion: (id: string, date: string) => void;
}