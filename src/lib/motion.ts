import type { Transition, Variants } from "motion/react";

/** §3.5 — the one easing curve and the one default transition. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DEFAULT_TRANSITION: Transition = { duration: 0.6, ease: EASE };

/** Instant, not animated — the reduced-motion counterpart of the above. */
export const INSTANT_TRANSITION: Transition = { duration: 0 };

export const STAGGER_STEP = 0.06;

/** Scroll reveals fire once, at 25% visibility. */
export const REVEAL_VIEWPORT = { once: true, amount: 0.25 } as const;

const REVEAL_DISTANCE = 24;

/**
 * fade + y:24→0, or a plain opacity swap when motion is reduced.
 * `delay` is baked into the variant because a variant's own transition beats
 * whatever is passed via the `transition` prop.
 */
export function revealVariants(reduced: boolean, delay = 0): Variants {
  return {
    hidden: { opacity: 0, y: reduced ? 0 : REVEAL_DISTANCE },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduced ? INSTANT_TRANSITION : { ...DEFAULT_TRANSITION, delay },
    },
  };
}

/** Parent half of a stagger: no visual change of its own, just timing. */
export function staggerVariants(reduced: boolean, step = STAGGER_STEP): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduced ? 0 : step },
    },
  };
}
