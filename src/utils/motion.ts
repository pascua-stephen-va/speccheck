import type { Transition, Variants } from 'motion/react';

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
  mass: 0.7,
};

export const SPRING_CARD: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 26,
  mass: 0.85,
};

export const SPRING_NAV_PILL: Transition = {
  type: 'spring',
  stiffness: 480,
  damping: 34,
};

export const SPRING_BAR: Transition = {
  type: 'spring',
  stiffness: 220,
  damping: 26,
};

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const panelVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    scale: 0.99,
  },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.42,
      delay: Math.min(index * 0.045, 0.32),
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const viewTransitionVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: EASE_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.1, ease: 'easeIn' },
  },
};

export const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: -6, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: SPRING_SNAPPY,
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.96,
    transition: { duration: 0.14, ease: 'easeIn' },
  },
};

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.16 } },
};

export const modalDialogVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: SPRING_SNAPPY,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 12,
    transition: { duration: 0.15, ease: 'easeIn' },
  },
};
