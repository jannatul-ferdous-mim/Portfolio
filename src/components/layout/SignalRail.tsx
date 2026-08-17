"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";

import { navItems } from "@/data/nav";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/useActiveSection";

type RailTick = {
  id: string;
  label: string;
  /** 0–1 position along the rail, in the same basis as scrollYProgress. */
  pos: number;
};

/**
 * The signature element (§3.1): a thin vertical rail down the left gutter whose
 * filled segment tracks scroll, with an amplitude tick at each section boundary.
 *
 * Desktop only (≥1024px) and aria-hidden — it is a positional read-out of the
 * nav that already exists, so exposing it again would just duplicate the link
 * list for screen readers.
 *
 * The fill tracks the user's own scroll position rather than easing on its own,
 * so it stays accurate under reduced motion; freezing it would make it lie.
 * The section label is the only part that animates, and that fade is dropped
 * when motion is reduced.
 */
export function SignalRail() {
  const [ticks, setTicks] = useState<RailTick[]>([]);
  const activeId = useActiveSection();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const measure = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollable <= 0) {
        setTicks([]);
        return;
      }

      setTicks(
        navItems.flatMap((item) => {
          const el = document.getElementById(item.id);
          if (!el) return [];

          const top = el.getBoundingClientRect().top + window.scrollY;
          return [
            {
              id: item.id,
              label: item.label,
              pos: Math.min(Math.max(top / scrollable, 0), 1),
            },
          ];
        }),
      );
    };

    measure();

    // Section heights change as fonts land and on resize; re-measure for both.
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  if (ticks.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-24 left-5 top-24 z-40 hidden w-px lg:block"
    >
      <div className="absolute inset-0 bg-line" />

      <motion.div
        style={{ scaleY: scrollYProgress }}
        className="absolute inset-0 origin-top bg-signal"
      />

      {ticks.map((tick) => {
        const isActive = activeId === tick.id;

        return (
          <div
            key={tick.id}
            className="absolute left-0"
            style={{ top: `${tick.pos * 100}%` }}
          >
            <span
              className={cn(
                "absolute top-0 block h-px transition-colors duration-200",
                isActive ? "w-3 bg-signal" : "w-2 bg-line",
              )}
            />

            {/* Vertical so the label fits the gutter without crowding content. */}
            <motion.span
              animate={{ opacity: isActive ? 1 : 0 }}
              initial={false}
              transition={{ duration: 0.18 }}
              className="absolute left-4 top-0 whitespace-nowrap font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted [writing-mode:vertical-rl]"
            >
              {tick.label}
            </motion.span>
          </div>
        );
      })}
    </div>
  );
}
