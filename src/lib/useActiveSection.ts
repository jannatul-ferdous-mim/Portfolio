"use client";

import { useEffect, useState } from "react";

import { navItems } from "@/data/nav";

/**
 * Id of the section currently crossing the middle of the viewport, or "" before
 * the first one is reached.
 *
 * Shared by the nav and the signal rail so the two can never disagree about
 * what is active — they are two read-outs of one piece of state.
 */
export function useActiveSection(): string {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    // The negative margins collapse the root to a thin band across the middle
    // of the viewport, so at most one section is "active" at a time.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return activeId;
}
