/**
 * THE POLARIS MOTION LANGUAGE — our "Fable engine".
 *
 * Fable-grade output is not about more animation, it's about *choreography*:
 * the right easing, the right stagger, restraint. These are the reusable
 * primitives that give every Polaris surface a consistent, premium feel — and
 * later get injected into the generation engine so produced pages move like
 * this too.
 */
import type { Variants, Transition } from "framer-motion";

/** Signature easing curves. expoOut is the Polaris "house" curve. */
export const ease = {
  expoOut: [0.16, 1, 0.3, 1] as const,
  smooth: [0.22, 0.61, 0.36, 1] as const,
  spring: { type: "spring", stiffness: 120, damping: 18, mass: 0.9 } as Transition,
};

/** Default viewport config for scroll-triggered reveals. */
export const inView = { once: true, margin: "-12% 0px -12% 0px" } as const;

/** Fade + lift. The workhorse entrance. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: ease.expoOut },
  },
};

/** Soft blur-in for hero headlines / hero media. */
export const blurIn: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: ease.expoOut },
  },
};

/** Scale + fade for cards / media. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: ease.expoOut },
  },
};

/** Container that staggers its children. */
export function stagger(staggerChildren = 0.08, delayChildren = 0): Variants {
  return {
    hidden: {},
    show: {
      transition: { staggerChildren, delayChildren },
    },
  };
}

/** Per-word headline reveal (used by <RevealText/>). */
export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "0.6em", filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: ease.expoOut },
  },
};

/** Standard hover lift for interactive cards. */
export const hoverLift = {
  whileHover: { y: -6, transition: { duration: 0.3, ease: ease.smooth } },
};
