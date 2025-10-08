import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Habit } from '@/types/habit';
import { Calendar, TrendingUp, CheckCircle2, Target, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { startOfMonth, endOfMonth, eachDayOfInterval, format, isSameMonth } from 'date-fns';
import { cn } from '@/lib/utils';

interface HabitStatsDialogProps {
  habit: Habit | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggleDate: (date: string) => void;
}

export function HabitStatsDialog({ habit, open, onOpenChange, onToggleDate }: HabitStatsDialogProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [dateToToggle, setDateToToggle] = useState<string | null>(null);

  if (!habit) return null;

  const today = new Date();
  const monthStart = startOfMonth(selectedDate);
  const monthEnd = endOfMonth(selectedDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const completedDatesSet = new Set(habit.completedDates);
  const completedThisMonth = habit.completedDates.filter(date => 
    isSameMonth(new Date(date), selectedDate)
  ).length;

  const completionRate = Math.round((completedThisMonth / daysInMonth.length) * 100);
  const totalCompletions = habit.completedDates.length;

  const handleDayClick = (dateStr: string) => {
    const isCompleted = completedDatesSet.has(dateStr);
    
    if (isCompleted) {
      // If removing a completion, show confirmation
      setDateToToggle(dateStr);
      setConfirmDialogOpen(true);
    } else {
      // If adding a completion, do it directly
      onToggleDate(dateStr);
    }
  };

  const handleConfirmUnselect = () => {
    if (dateToToggle) {
      onToggleDate(dateToToggle);
      setDateToToggle(null);
    }
    setConfirmDialogOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl">
            <span className="text-3xl">{habit.icon}</span>
            {habit.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-4 rounded-xl bg-gradient-lavender border border-lavender/20 shadow-sm"
            >
              <div className="flex items-center gap-2 text-lavender mb-1">
                <Target className="h-4 w-4" />
                <p className="text-xs font-medium">Current Streak</p>
              </div>
              <p className="text-2xl font-bold font-heading">{habit.streak}</p>
              <p className="text-xs text-muted-foreground">days</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-4 rounded-xl bg-gradient-peach border border-peach/20 shadow-sm"
            >
              <div className="flex items-center gap-2 text-peach mb-1">
                <CheckCircle2 className="h-4 w-4" />
                <p className="text-xs font-medium">This Month</p>
              </div>
              <p className="text-2xl font-bold font-heading">{completedThisMonth}</p>
              <p className="text-xs text-muted-foreground">days</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-4 rounded-xl bg-gradient-sky border border-sky/20 shadow-sm"
            >
              <div className="flex items-center gap-2 text-sky mb-1">
                <TrendingUp className="h-4 w-4" />
                <p className="text-xs font-medium">Completion</p>
              </div>
              <p className="text-2xl font-bold font-heading">{completionRate}%</p>
              <p className="text-xs text-muted-foreground">rate</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-4 rounded-xl bg-gradient-mint border border-mint/20 shadow-sm"
            >
              <div className="flex items-center gap-2 text-mint mb-1">
                <Calendar className="h-4 w-4" />
                <p className="text-xs font-medium">All Time</p>
              </div>
              <p className="text-2xl font-bold font-heading">{totalCompletions}</p>
              <p className="text-xs text-muted-foreground">days</p>
            </motion.div>
          </div>

          {/* Monthly Calendar */}
          <div>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className={cn(
                    "mb-3 p-2 h-auto hover:bg-muted/50 w-full justify-start focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2"
                  )}
                >
                  <h3 className="text-lg font-semibold font-heading flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    {format(selectedDate, 'MMMM yyyy')}
                    <ChevronDown className="h-4 w-4 ml-1 opacity-50" />
                  </h3>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
            
            <div className="grid grid-cols-7 gap-2">
              {/* Day headers */}
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-xs font-medium text-muted-foreground pb-2">
                  {day}
                </div>
              ))}
              
              {/* Empty cells for days before month starts */}
              {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              
              {/* Day cells */}
              {daysInMonth.map(day => {
                const dateStr = format(day, 'yyyy-MM-dd');
                const todayStr = format(new Date(), 'yyyy-MM-dd');
                const isToday = dateStr === todayStr;
                const isFuture = dateStr > todayStr;
                const isCompleted = completedDatesSet.has(dateStr) && !isFuture;
                
                return (
                  <motion.button
                    key={dateStr}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: day.getDate() * 0.01 }}
                    onClick={() => !isFuture && handleDayClick(dateStr)}
                    disabled={isFuture}
                    whileHover={!isFuture ? { scale: 1.05 } : {}}
                    whileTap={!isFuture ? { scale: 0.95 } : {}}
                    className={`
                      aspect-square rounded-xl flex items-center justify-center text-sm font-medium
                      transition-all duration-200
                      ${isFuture
                        ? 'bg-muted/20 text-muted-foreground/40 cursor-not-allowed'
                        : isCompleted 
                          ? 'bg-gradient-to-br from-mint to-success text-foreground shadow-md hover:shadow-lg font-semibold cursor-pointer focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2' 
                          : 'bg-muted/40 text-foreground hover:bg-muted/60 cursor-pointer focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2'
                      }
                      ${isToday ? 'ring-2 ring-lavender ring-offset-2 ring-offset-background' : ''}
                    `}
                  >
                    {day.getDate()}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {habit.description && (
            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground">{habit.description}</p>
            </div>
          )}
        </div>
      </DialogContent>

      <AlertDialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Unmark this day?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove {dateToToggle && format(new Date(dateToToggle), 'MMMM d, yyyy')} from your completed days and may affect your streak.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmUnselect}>Unmark</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Dialog>
  );
}
