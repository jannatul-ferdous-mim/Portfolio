import { cn } from "@/lib/cn";
import { Container } from "./Container";

type SectionProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * The ONLY place section vertical padding is allowed to live (§3.4, §7).
 * If spacing ever looks doubled, a child added its own — fix it there, not here.
 */
export function Section({ id, children, className }: SectionProps) {
  return (
    <section
      id={id}
      // scroll-mt clears the fixed nav when jumping to an anchor.
      className={cn("scroll-mt-20 py-28 md:py-40", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
