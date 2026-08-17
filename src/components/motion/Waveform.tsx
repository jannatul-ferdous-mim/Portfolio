"use client";

import { useEffect, useRef } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

import { cn } from "@/lib/cn";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/** §6 Phase 2 asks for a ~40fps cap — the trace is smooth well below 60. */
const FRAME_MS = 1000 / 40;

/** Summed sines. Non-integer frequency ratios keep the trace from repeating. */
const LAYERS = [
  { amp: 1, freq: 1.6, speed: 0.34, phase: 0, alpha: 1, lineWidth: 1.4 },
  { amp: 0.62, freq: 2.7, speed: -0.21, phase: 1.7, alpha: 0.5, lineWidth: 1 },
  { amp: 0.36, freq: 4.3, speed: 0.47, phase: 3.1, alpha: 0.28, lineWidth: 1 },
];

/** Horizontal step in CSS px. 2 is visually identical to 1 at half the work. */
const STEP = 2;

type WaveformProps = {
  className?: string;
};

/**
 * 2D canvas signal trace — the signature element (§3.1) and the only
 * continuously-running animation on the page (§3.5). No WebGL, no 3D.
 *
 * Amplitude is driven by scroll progress, the loop is gated on both
 * IntersectionObserver and document visibility, and reduced motion renders a
 * single static frame instead of starting the loop at all.
 */
export function Waveform({ className }: WaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionSafe();

  // Scroll progress is read through a ref so the canvas loop never re-renders React.
  const progressRef = useRef(0);
  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    progressRef.current = value;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stroke =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--color-signal")
        .trim() || "#4fd1c5";

    let width = 0;
    let height = 0;

    const resize = () => {
      // Scale the backing store by DPR or the trace looks fuzzy. §7
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (seconds: number) => {
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);
      const mid = height / 2;
      // The trace calms as the hero scrolls away — amplitude is scroll-driven.
      const damping = 1 - Math.min(progressRef.current, 1) * 0.7;
      const base = height * 0.34 * damping;

      ctx.strokeStyle = stroke;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      for (const layer of LAYERS) {
        ctx.beginPath();
        ctx.globalAlpha = layer.alpha;
        ctx.lineWidth = layer.lineWidth;

        for (let x = 0; x <= width; x += STEP) {
          const t = x / width;
          // Taper both ends so the trace fades into the layout instead of
          // hitting the edges flat.
          const envelope = Math.sin(Math.PI * t) ** 0.8;
          const y =
            mid +
            Math.sin(t * Math.PI * 2 * layer.freq + layer.phase + seconds * layer.speed) *
              base *
              layer.amp *
              envelope;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    const observer = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });
    observer.observe(canvas);
    resize();

    if (reduced) {
      // Frozen at a static path — never start the loop. §3.5
      draw(0);
      return () => observer.disconnect();
    }

    let raf = 0;
    let lastFrame = 0;
    let onScreen = true;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - lastFrame < FRAME_MS) return;
      lastFrame = now;
      draw(now / 1000);
    };

    const start = () => {
      if (raf === 0) raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (raf !== 0) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    // Idle whenever the hero is off-screen or the tab is backgrounded. §7
    const sync = () => {
      if (onScreen && document.visibilityState === "visible") start();
      else stop();
    };

    const visibility = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );
    visibility.observe(canvas);

    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      stop();
      observer.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("block h-full w-full", className)}
    />
  );
}
