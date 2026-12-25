import type { Transition, Variants } from 'framer-motion';

// Shared motion tokens so every animation has the same rhythm.
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SOFT: Transition = { type: 'spring', stiffness: 160, damping: 20, mass: 0.6 };
export const SPRING_SNAPPY: Transition = { type: 'spring', stiffness: 320, damping: 24 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

export const staggerContainer = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
