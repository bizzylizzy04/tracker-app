import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Habit, HabitStore } from '@/types/habit';

const calculateStreak = (completedDates: string[]): number => {
  if (completedDates.length === 0) return 0;

  const sortedDates = [...completedDates].sort().reverse();
  const today = new Date();
  let streak = 0;

  for (let i = 0; i < sortedDates.length; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    const checkDateString = checkDate.toISOString().split('T')[0];

    if (sortedDates.includes(checkDateString)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
};

export const useHabitStore = create<HabitStore>()(
  persist(
    (set) => ({
      habits: [],

      addHabit: (habitData) =>
        set((state) => {
          const newHabit: Habit = {
            ...habitData,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            streak: 0,
            completedDates: [],
          };
          return { habits: [...state.habits, newHabit] };
        }),

      updateHabit: (id, updates) =>
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === id ? { ...habit, ...updates } : habit
          ),
        })),

      deleteHabit: (id) =>
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
        })),

      toggleHabitCompletion: (id, date) =>
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id !== id) return habit;

            const isCompleted = habit.completedDates.includes(date);
            const completedDates = isCompleted
              ? habit.completedDates.filter((d) => d !== date)
              : [...habit.completedDates, date];

            return {
              ...habit,
              completedDates,
              streak: calculateStreak(completedDates),
            };
          }),
        })),
    }),
    { name: 'habit-tracker-storage' }
  )
);
