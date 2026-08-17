"use client";

import { motion } from "motion/react";

import { REVEAL_VIEWPORT, revealVariants, staggerVariants } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

type ListTag = "div" | "ul" | "ol";
type ItemTag = "div" | "li";

type StaggerListProps = {
  children: React.ReactNode;
  className?: string;
  /** Use `ul`/`ol` when the children are genuinely a list. */
  as?: ListTag;
  step?: number;
};

/**
 * Parent half of a staggered reveal — children animate 0.06s apart. §3.5
 * Wrap each child in <StaggerItem> so it inherits the parent's variant state.
 */
export function StaggerList({
  children,
  className,
  as = "div",
  step,
}: StaggerListProps) {
  const reduced = useReducedMotionSafe();
  const Component = motion[as];

  return (
    <Component
      className={className}
      variants={staggerVariants(reduced, step)}
      initial="hidden"
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
    >
      {children}
    </Component>
  );
}

type StaggerItemProps = {
  children: React.ReactNode;
  className?: string;
  as?: ItemTag;
};

export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const reduced = useReducedMotionSafe();
  const Component = motion[as];

  // No initial/whileInView here — the parent drives the state.
  return (
    <Component className={className} variants={revealVariants(reduced)}>
      {children}
    </Component>
  );
}
