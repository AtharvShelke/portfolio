import type { Variants } from 'motion/react';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  micro: 0.16,
  fast: 0.24,
  base: 0.38,
  slow: 0.52,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  margin: '-60px',
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.base,
      ease: EASE_EDITORIAL,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};
