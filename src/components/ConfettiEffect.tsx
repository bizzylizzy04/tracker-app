import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export function triggerConfetti() {
  // Subtle, tasteful confetti
  const count = 80; // Reduced count for subtlety
  const defaults = {
    origin: { y: 0.6 },
    zIndex: 9999,
    colors: ['#A78BFA', '#F8B4B4', '#93C5FD', '#86EFAC', '#FDE68A'], // Pastel colors
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.3, {
    spread: 35,
    startVelocity: 40,
    scalar: 0.8,
  });

  fire(0.3, {
    spread: 50,
    startVelocity: 30,
    scalar: 0.7,
  });

  fire(0.4, {
    spread: 70,
    decay: 0.92,
    scalar: 0.6,
  });
}

interface ConfettiEffectProps {
  trigger: boolean;
}

export function ConfettiEffect({ trigger }: ConfettiEffectProps) {
  useEffect(() => {
    if (trigger) {
      triggerConfetti();
    }
  }, [trigger]);

  return null;
}
