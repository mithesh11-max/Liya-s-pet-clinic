import type { Transition, Variants } from 'framer-motion';

export const softSpring: Transition = { type: 'spring', stiffness: 130, damping: 19, mass: 0.9 };
export const bouncySpring: Transition = { type: 'spring', stiffness: 300, damping: 15, mass: 0.7 };
export const gentleSpring: Transition = { type: 'spring', stiffness: 170, damping: 24, mass: 0.8 };
export const snappySpring: Transition = { type: 'spring', stiffness: 420, damping: 30, mass: 0.6 };
export const easeSoft: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const viewportOnce = { once: true, margin: '-70px' } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: softSpring },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: easeSoft } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: bouncySpring },
};

export const fadeUpSmall: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: gentleSpring },
};

export const stagger = (staggerChildren = 0.09, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const starPop: Variants = {
  hidden: { opacity: 0, scale: 0.2, rotate: -40 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: bouncySpring },
};
