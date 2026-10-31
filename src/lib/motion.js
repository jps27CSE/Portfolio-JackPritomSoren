/**
 * Shared motion language. Every section animates through these so the
 * page reads as one piece rather than a dozen.
 */

export const EASE = [0.22, 1, 0.36, 1]; // expo-out, the default
export const EASE_IO = [0.65, 0, 0.35, 1]; // in-out, for clip + mask work
export const SPRING = { type: 'spring', stiffness: 320, damping: 34, mass: 0.7 };

/** Standard viewport config — fire a little before the element lands. */
export const VIEWPORT = { once: true, amount: 0.25, margin: '0px 0px -8% 0px' };

/** Builds a stagger container. */
export function stagger(step = 0.06, delayChildren = 0) {
  return {
    hidden: {},
    show: { transition: { staggerChildren: step, delayChildren } },
  };
}

/** Builds a stagger child, with an optional extra delay. */
export function staggerItem(i, step = 0.06, extra = 0) {
  return {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE, delay: i * step + extra },
    },
  };
}
