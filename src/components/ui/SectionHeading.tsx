import { cn } from "@/lib/cn";

const BAR_COUNT = 5;

/**
 * Deterministic per-section amplitude signature. §3.1 asks for amplitude ticks
 * instead of generic section numbers, so each heading gets its own repeatable
 * bar pattern derived from the section id.
 */
function amplitudes(seed: string): number[] {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return Array.from({ length: BAR_COUNT }, (_, i) => {
    const value = (hash >>> (i * 3)) % 7;
    return 0.3 + value / 9; // 0.30 – 0.97 of the tick height
  });
}

type SectionHeadingProps = {
  /** Drives the amplitude tick; pass the section id. */
  seed: string;
  eyebrow: string;
  title: string;
  className?: string;
};

export function SectionHeading({
  seed,
  eyebrow,
  title,
  className,
}: SectionHeadingProps) {
  const bars = amplitudes(seed);

  return (
    <header className={cn("mb-14 md:mb-20", className)}>
      <div className="flex items-center gap-3">
        <svg
          aria-hidden="true"
          width={BAR_COUNT * 4 - 1}
          height={12}
          viewBox={`0 0 ${BAR_COUNT * 4 - 1} 12`}
          className="shrink-0 text-signal"
        >
          {bars.map((amplitude, i) => {
            const height = Math.round(amplitude * 12);
            return (
              <rect
                key={i}
                x={i * 4}
                y={12 - height}
                width={1}
                height={height}
                fill="currentColor"
              />
            );
          })}
        </svg>
        <p className="font-mono text-mono uppercase text-muted">{eyebrow}</p>
      </div>

      <div className="mt-5 flex items-center gap-6">
        <h2 className="font-display text-h2 text-text">{title}</h2>
        {/* The 1px rule starts after the text rather than running under it. §6 Phase 1 */}
        <span aria-hidden="true" className="h-px min-w-8 flex-1 bg-line" />
      </div>
    </header>
  );
}
