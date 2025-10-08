import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Edit2, Trash2, Calendar } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { StreakBadge } from '@/components/StreakBadge';
import { Habit } from '@/types/habit';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface HabitCardProps {
  habit: Habit;
  isCompletedToday: boolean;
  onToggle: () => void;
  onToggleDate: (date: string) => void;
  onEdit: () => void;
  onDelete: () => void;
  onSelect?: () => void;
}

const colorClasses: Record<string, { card: string; watermark: string }> = {
  primary: { 
    card: 'bg-gradient-lavender border-lavender/20 hover:border-lavender/40',
    watermark: '⭐️'
  },
  secondary: { 
    card: 'bg-gradient-peach border-peach/20 hover:border-peach/40',
    watermark: '🌙'
  },
  accent: { 
    card: 'bg-gradient-sky border-sky/20 hover:border-sky/40',
    watermark: '🐾'
  },
  success: { 
    card: 'bg-gradient-mint border-mint/20 hover:border-mint/40',
    watermark: '💫'
  },
};

export function HabitCard({ habit, isCompletedToday, onToggle, onToggleDate, onEdit, onDelete, onSelect }: HabitCardProps) {
  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      const dateString = format(date, 'yyyy-MM-dd');
      onToggleDate(dateString);
    }
  };

  const completedDatesSet = new Set(habit.completedDates);
  const colorStyle = colorClasses[habit.color] || colorClasses.primary;
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className={cn(
          'relative p-5 border transition-all duration-300 shadow-card hover:shadow-hover overflow-hidden',
          colorStyle.card,
          isCompletedToday && 'opacity-70',
          onSelect && 'cursor-pointer'
        )}
        onClick={onSelect}
      >
        {/* Inner border glow */}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 dark:ring-black/20 pointer-events-none" />
        
        {/* Decorative watermark */}
        <div className="absolute top-3 right-3 text-5xl opacity-[0.08] select-none pointer-events-none">
          {colorStyle.watermark}
        </div>
        <div className="relative flex items-start gap-4">
          {/* Icon */}
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="flex-shrink-0 text-4xl select-none cursor-pointer"
            whileHover={{ scale: 1.15, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            {habit.icon}
          </motion.button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className={cn(
                  "font-semibold text-lg mb-1",
                  isCompletedToday && "line-through opacity-60"
                )}>
                  {habit.name}
                </h3>
                {habit.description && (
                  <p className="text-sm text-muted-foreground">{habit.description}</p>
                )}
              </div>

              {/* Completion Button */}
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggle();
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={cn(
                  "flex-shrink-0 transition-colors",
                  isCompletedToday ? "text-success" : "text-muted-foreground"
                )}
              >
                {isCompletedToday ? (
                  <CheckCircle2 className="h-7 w-7" />
                ) : (
                  <Circle className="h-7 w-7" />
                )}
              </motion.button>
            </div>

            {/* Stats and Actions */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-3 text-sm">
                <StreakBadge streak={habit.streak} color={habit.color} />
              </div>

              <div className="flex items-center gap-1">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => e.stopPropagation()}
                      className="h-8 w-8 hover:bg-background/80"
                    >
                      <Calendar className="h-4 w-4" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="end">
                    <CalendarComponent
                      mode="single"
                      onSelect={handleDateSelect}
                      disabled={(date) => date > new Date()}
                      modifiers={{
                        completed: (date) => completedDatesSet.has(format(date, 'yyyy-MM-dd'))
                      }}
                      modifiersClassNames={{
                        completed: 'bg-success/20 text-success font-semibold'
                      }}
                      initialFocus
                      className="p-3"
                    />
                  </PopoverContent>
                </Popover>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit();
                  }}
                  className="h-8 w-8 hover:bg-background/80"
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                  }}
                  className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
