import type { NavItem } from "@/types";

// Section order per PROJECT.md §2. The `eyebrow` values are structural labels
// for the mono line above each H2 (§6 Phase 1) — the section prose itself comes
// verbatim from §4 and is never authored here.
export const navItems: NavItem[] = [
  { id: "about", label: "About", eyebrow: "Profile", title: "About" },
  { id: "skills", label: "Skills", eyebrow: "Capabilities", title: "Skills" },
  { id: "projects", label: "Projects", eyebrow: "Selected work", title: "Projects" },
  {
    id: "achievements",
    label: "Achievements",
    eyebrow: "Recognition",
    title: "Achievements",
  },
  { id: "education", label: "Education", eyebrow: "Background", title: "Education" },
  {
    id: "leadership",
    label: "Leadership",
    eyebrow: "Clubs & activities",
    title: "Leadership",
  },
  { id: "references", label: "References", eyebrow: "Referees", title: "References" },
  { id: "contact", label: "Contact", eyebrow: "Get in touch", title: "Let's talk" },
];
