"use client";

import { useReducedMotion } from "motion/react";

/**
 * Single source of truth for the reduced-motion branch (§3.5).
 * motion's hook reports `null` before it has read the media query; treat that as
 * "no preference" so the value is a plain boolean and matches on the server.
 */
export function useReducedMotionSafe(): boolean {
  return useReducedMotion() ?? false;
}
