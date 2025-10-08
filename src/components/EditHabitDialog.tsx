import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Habit } from '@/types/habit';
import { motion } from 'framer-motion';

interface EditHabitDialogProps {
  habit: Habit | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: (id: string, updates: Partial<Habit>) => void;
}

const COLORS = [
  { name: 'Lavender', value: 'primary', class: 'bg-primary' },
  { name: 'Peach', value: 'secondary', class: 'bg-secondary' },
  { name: 'Sky', value: 'accent', class: 'bg-accent' },
  { name: 'Mint', value: 'success', class: 'bg-success' },
];

const EMOJIS = ['🎯', '💪', '📚', '🧘', '💧', '🎨', '✍️', '🏃', '🌱', '⭐', '🎵', '🍎'];

export function EditHabitDialog({ habit, open, onOpenChange, onUpdate }: EditHabitDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('primary');
  const [icon, setIcon] = useState('🎯');

  useEffect(() => {
    if (habit) {
      setName(habit.name);
      setDescription(habit.description || '');
      setColor(habit.color);
      setIcon(habit.icon);
    }
  }, [habit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!habit || !name.trim()) return;

    onUpdate(habit.id, { name, description, color, icon });
    onOpenChange(false);
  };

  if (!habit) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Habit</DialogTitle>
          <DialogDescription>
            Update your habit details, icon, and color.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="edit-name">Habit Name</Label>
            <Input
              id="edit-name"
              placeholder="e.g., Morning Meditation"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-description">Description (optional)</Label>
            <Textarea
              id="edit-description"
              placeholder="What's this habit about?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label>Choose an Icon</Label>
            <div className="grid grid-cols-6 gap-2">
              {EMOJIS.map((emoji) => (
                <motion.button
                  key={emoji}
                  type="button"
                  onClick={() => setIcon(emoji)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`text-3xl p-3 rounded-lg border-2 transition-all ${
                    icon === emoji
                      ? 'border-primary bg-primary/10 shadow-sm'
                      : 'border-border hover:border-primary/30'
                  }`}
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Choose a Color</Label>
            <div className="grid grid-cols-4 gap-3">
              {COLORS.map((c) => (
                <motion.button
                  key={c.value}
                  type="button"
                  onClick={() => setColor(c.value)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    color === c.value
                      ? 'border-foreground shadow-sm'
                      : 'border-border hover:border-foreground/30'
                  }`}
                >
                  <div className={`h-8 w-full rounded ${c.class}`} />
                  <span className="text-xs mt-2 block">{c.name}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!name.trim()}>
              Update Habit
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
