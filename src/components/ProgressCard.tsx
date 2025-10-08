import { motion } from 'framer-motion';
import { TrendingUp, ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ProgressCardProps {
  completedToday: number;
  totalHabits: number;
  completionRate: number;
}

export function ProgressCard({ completedToday, totalHabits, completionRate }: ProgressCardProps) {
  const [prevCompletion, setPrevCompletion] = useState(completionRate);
  const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    if (completionRate > prevCompletion) {
      setShowArrow(true);
      setTimeout(() => setShowArrow(false), 1000);
    }
    setPrevCompletion(completionRate);
  }, [completionRate, prevCompletion]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative p-6 bg-gradient-progress rounded-2xl border border-white/20 dark:border-white/5 shadow-soft overflow-hidden"
    >
      {/* Decorative watermark */}
      <div className="absolute top-4 right-4 text-6xl opacity-[0.08] select-none pointer-events-none">
        ⭐️
      </div>
      
      {/* Inner border glow */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 dark:ring-black/20 pointer-events-none" />
      
      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-sm text-foreground/70 mb-1 font-medium">Today's Progress</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold font-heading">
              {completedToday} / {totalHabits}
            </p>
            {completedToday > 0 && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-foreground/60"
              >
                wins today 🎯
              </motion.p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="flex items-center gap-1">
              <p className="text-4xl font-bold font-heading bg-gradient-to-br from-lavender to-sky bg-clip-text text-transparent">
                {completionRate}%
              </p>
              {showArrow && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: [0, 1, 1, 0],
                    y: [10, -5, -5, -10]
                  }}
                  transition={{ 
                    duration: 1,
                    times: [0, 0.3, 0.7, 1],
                    ease: "easeOut"
                  }}
                >
                  <ArrowUp className="h-5 w-5 text-success" />
                </motion.div>
              )}
            </div>
            <p className="text-xs text-foreground/60">Complete</p>
          </div>
          <TrendingUp className="h-8 w-8 text-lavender" />
        </div>
      </div>
      
      {/* Animated Progress Bar */}
      <div className="mt-4 h-3 bg-white/20 dark:bg-black/20 rounded-full overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${completionRate}%` }}
          transition={{ 
            duration: 0.6,
            ease: [0.4, 0, 0.2, 1]
          }}
          className="h-full bg-gradient-to-r from-lavender via-peach to-sky rounded-full relative overflow-hidden"
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
              repeat: completionRate > 0 ? 1 : 0,
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
