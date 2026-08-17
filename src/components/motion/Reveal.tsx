"use client";

import { motion } from "motion/react";

import { REVEAL_VIEWPORT, revealVariants } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds of head start, for hand-tuned sequences. Ignored when motion is reduced. */
  delay?: number;
};

/** Scroll reveal: fade + y:24→0, once, at 25% visibility. §3.5 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduced = useReducedMotionSafe();

  return (
    <motion.div
      className={className}
      variants={revealVariants(reduced, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
    >
      {children}
    </motion.div>
  );
}
