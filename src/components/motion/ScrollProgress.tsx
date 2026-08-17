"use client";

import { motion, useScroll } from "motion/react";

/**
 * 1px read-out of page scroll, pinned to the top edge of the nav.
 * Not decorative motion — it tracks position directly, so it stays accurate
 * under reduced motion (no spring, nothing eases).
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="absolute inset-x-0 top-0 h-px origin-left bg-signal"
    />
  );
}
