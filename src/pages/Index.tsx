import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHabitStore } from '@/store/habitStore';
import { HabitCard } from '@/components/HabitCard';
import { AddHabitDialog } from '@/components/AddHabitDialog';
import { EditHabitDialog } from '@/components/EditHabitDialog';
import { ThemeToggle } from '@/components/ThemeToggle';
import { HabitStatsDialog } from '@/components/HabitStatsDialog';
import { ConfettiEffect, triggerConfetti } from '@/components/ConfettiEffect';
import { ProgressCard } from '@/components/ProgressCard';
import { Habit } from '@/types/habit';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Calendar, CheckCircle2, XCircle } from 'lucide-react';

type FilterView = 'all' | 'completed' | 'missed';

const Index = () => {
  // Removed: demoMode, setDemoMode, loadDemoData
  const { habits, addHabit, updateHabit, deleteHabit, toggleHabitCompletion } = useHabitStore();
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [deletingHabitId, setDeletingHabitId] = useState<string | null>(null);
  const [confettiTrigger, setConfettiTrigger] = useState(false);
  const [filterView, setFilterView] = useState<FilterView>('all');
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);

  const today = new Date().toISOString().split('T')[0];
  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const todayHabits = habits.map(habit => ({
    ...habit,
    isCompletedToday: habit.completedDates.includes(today),
  }));

  const filteredHabits = todayHabits.filter(habit => {
    if (filterView === 'completed') return habit.isCompletedToday;
    if (filterView === 'missed') return !habit.isCompletedToday;
    return true;
  });

  const completedToday = todayHabits.filter(h => h.isCompletedToday).length;
  const totalHabits = habits.length;
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

  const handleToggleCompletion = (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    const wasCompleted = habit?.completedDates.includes(today);

    toggleHabitCompletion(habitId, today);

    if (!wasCompleted) {
      triggerConfetti();
      setConfettiTrigger(prev => !prev);

      const updatedCompletedCount =
        todayHabits.filter(h => h.id === habitId || h.isCompletedToday).length + 1;

      if (updatedCompletedCount === totalHabits && totalHabits > 0) {
        setTimeout(() => {
          triggerConfetti();
          setTimeout(() => triggerConfetti(), 200);
        }, 300);
      }
    }
  };

  const handleToggleDate = (habitId: string, date: string) => {
    const habit = habits.find(h => h.id === habitId);
    const wasCompleted = habit?.completedDates.includes(date);

    toggleHabitCompletion(habitId, date);

    if (!wasCompleted) {
      triggerConfetti();
      setConfettiTrigger(prev => !prev);
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingHabitId) {
      deleteHabit(deletingHabitId);
      setDeletingHabitId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <ConfettiEffect trigger={confettiTrigger} />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10"
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="text-3xl sm:text-4xl font-bold bg-gradient-title bg-clip-text text-transparent"
              >
                Habit Tracker
              </motion.h1>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 text-sm text-muted-foreground"
              >
                <Calendar className="h-3.5 w-3.5" />
                {todayFormatted}
              </motion.div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              {/* DemoModeToggle removed */}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Stats Section */}
        {totalHabits > 0 && (
          <div className="mb-8">
            <ProgressCard
              completedToday={completedToday}
              totalHabits={totalHabits}
              completionRate={completionRate}
            />
            {completionRate === 100 && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mt-4 text-lg font-medium bg-gradient-title bg-clip-text text-transparent"
              >
                Amazing! All habits complete today! 🎉
              </motion.p>
            )}
          </div>
        )}

        {/* Habits List */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-semibold">
              {totalHabits === 0 ? 'Get Started' : 'Your Habits'}
            </h2>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {totalHabits > 0 && (
                <ToggleGroup
                  type="single"
                  value={filterView}
                  onValueChange={(value) => value && setFilterView(value as FilterView)}
                  className="bg-muted/60 rounded-xl p-1 border border-border/50"
                >
                  <ToggleGroupItem
                    value="all"
                    aria-label="Show all habits"
                    className="data-[state=on]:bg-background data-[state=on]:shadow-sm rounded-lg font-medium transition-all"
                  >
                    All
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="completed"
                    aria-label="Show completed habits"
                    className="data-[state=on]:bg-background data-[state=on]:shadow-sm rounded-lg font-medium transition-all"
                  >
                    <CheckCircle2 className="h-4 w-4 mr-1" />
                    Done
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="missed"
                    aria-label="Show missed habits"
                    className="data-[state=on]:bg-background data-[state=on]:shadow-sm rounded-lg font-medium transition-all"
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Missed
                  </ToggleGroupItem>
                </ToggleGroup>
              )}
              <AddHabitDialog onAdd={(...args) => addHabit(...args)} />
            </div>
          </div>

          {totalHabits === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative text-center py-20 px-4"
            >
              {/* Decorative background accents */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                <div className="text-[200px] opacity-[0.03] select-none">⭐️</div>
                <div className="absolute top-10 left-1/4 text-5xl opacity-[0.05]">🐾</div>
                <div className="absolute bottom-10 right-1/4 text-5xl opacity-[0.05]">🌙</div>
              </div>

              <div className="relative">
                <div className="text-7xl mb-6">💫</div>
                <h3 className="text-3xl font-bold font-heading mb-3 bg-gradient-title bg-clip-text text-transparent">
                  Let's build something beautiful
                </h3>
                <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                  One small win at a time 💫
                </p>
                <div className="flex items-center justify-center gap-3">
                  <AddHabitDialog onAdd={(...args) => addHabit(...args)} />
                </div>
              </div>
            </motion.div>
          ) : filteredHabits.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12 px-4"
            >
              <div className="text-4xl mb-3">
                {filterView === 'completed' ? '🎯' : '📝'}
              </div>
              <p className="text-muted-foreground">
                {filterView === 'completed'
                  ? 'No habits completed today yet!'
                  : 'No missed habits - great job!'}
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredHabits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  isCompletedToday={habit.isCompletedToday}
                  onToggle={() => handleToggleCompletion(habit.id)}
                  onToggleDate={(date) => handleToggleDate(habit.id, date)}
                  onEdit={() => setEditingHabit(habit)}
                  onDelete={() => setDeletingHabitId(habit.id)}
                  onSelect={() => setSelectedHabit(habit)}
                />
              ))}
            </AnimatePresence>
          )}
        </div>
      </main>

      {/* Edit Dialog */}
      <EditHabitDialog
        habit={editingHabit}
        open={!!editingHabit}
        onOpenChange={(open) => !open && setEditingHabit(null)}
        onUpdate={updateHabit}
      />

      {/* Stats Dialog */}
      <HabitStatsDialog
        habit={selectedHabit}
        open={!!selectedHabit}
        onOpenChange={(open) => !open && setSelectedHabit(null)}
        onToggleDate={(date) => selectedHabit && handleToggleDate(selectedHabit.id, date)}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingHabitId} onOpenChange={(open) => !open && setDeletingHabitId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Habit?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this habit and all its progress data. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Index;
