export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
};

export type NavItem = {
  /** Matches the `id` on the rendered <Section>. */
  id: string;
  /** Nav link and signal-rail label. */
  label: string;
  /** Mono eyebrow above the section H2. */
  eyebrow: string;
  /** Section H2, display face. */
  title: string;
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  stack: string[];
  bullets: string[];
  role: string;
  links: ProjectLink[];
};

export type AchievementTier = "gold" | "silver" | "finalist";

export type Achievement = {
  year: string;
  title: string;
  tier: AchievementTier;
};

export type Education = {
  school: string;
  credential: string;
  detail: string;
  location: string;
  period: string;
};

export type Leadership = {
  org: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
};

export type Reference = {
  name: string;
  title: string;
  email: string;
};

export type Stat = {
  figure: string;
  label: string;
};
