import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';

interface AddHabitDialogProps {
  onAdd: (habit: {
    name: string;
    description: string;
    color: string;
    icon: string;
  }) => void;
}

const COLORS = [
  { name: 'Lavender', value: 'primary', class: 'bg-primary' },
  { name: 'Peach', value: 'secondary', class: 'bg-secondary' },
  { name: 'Sky', value: 'accent', class: 'bg-accent' },
  { name: 'Mint', value: 'success', class: 'bg-success' },
];

const EMOJIS = ['🎯', '💪', '📚', '🧘', '💧', '🎨', '✍️', '🏃', '🌱', '⭐', '🎵', '🍎'];

export function AddHabitDialog({ onAdd }: AddHabitDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('primary');
  const [icon, setIcon] = useState('🎯');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({ name, description, color, icon });
    
    // Reset form
    setName('');
    setDescription('');
    setColor('primary');
    setIcon('🎯');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="lg" 
          className="shadow-soft hover:shadow-lg transition-all duration-300"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add New Habit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create a New Habit</DialogTitle>
          <DialogDescription>
            Add a new habit to track. Choose an emoji and color to make it yours!
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Habit Name</Label>
            <Input
              id="name"
              placeholder="e.g., Morning Meditation"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (optional)</Label>
            <Textarea
              id="description"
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
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!name.trim()}>
              Create Habit
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
