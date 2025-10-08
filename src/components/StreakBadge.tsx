import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

interface StreakBadgeProps {
  streak: number;
  color: string;
}

const colorClasses: Record<string, { bg: string; text: string; ring: string }> = {
  primary: { 
    bg: 'bg-lavender/20 dark:bg-lavender/10', 
    text: 'text-lavender dark:text-lavender',
    ring: 'ring-lavender/30'
  },
  secondary: { 
    bg: 'bg-peach/20 dark:bg-peach/10', 
    text: 'text-peach dark:text-peach',
    ring: 'ring-peach/30'
  },
  accent: { 
    bg: 'bg-sky/20 dark:bg-sky/10', 
    text: 'text-sky dark:text-sky',
    ring: 'ring-sky/30'
  },
  success: { 
    bg: 'bg-mint/20 dark:bg-mint/10', 
    text: 'text-mint dark:text-mint',
    ring: 'ring-mint/30'
  },
};

export function StreakBadge({ streak, color }: StreakBadgeProps) {
  if (streak === 0) return null;
  
  const classes = colorClasses[color] || colorClasses.primary;
  
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${classes.bg} ring-1 ${classes.ring} font-medium text-xs ${classes.text}`}
    >
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          repeatDelay: 2,
        }}
      >
        <Flame className="h-3.5 w-3.5" />
      </motion.div>
      <span>{streak} day streak</span>
    </motion.div>
  );
}
