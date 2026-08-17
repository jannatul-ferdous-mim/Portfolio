import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { navItems } from "@/data/nav";

// Section shells only. Each one is filled in by its own phase (§6 Phases 3–11);
// no §4 copy is rendered here yet.
export default function Home() {
  return (
    <>
      {navItems.map((item) => (
        <Section key={item.id} id={item.id}>
          <SectionHeading seed={item.id} eyebrow={item.eyebrow} title={item.title} />
        </Section>
      ))}
    </>
  );
}
