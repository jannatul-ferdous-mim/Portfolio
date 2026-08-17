import type { Profile } from "@/types";

// PROJECT.md §4.1. `linkedin` and `github` are unanswered open questions (§10
// items 1 and 2) — they stay empty until the user supplies them, and every
// consumer omits the link when the value is empty. Do not fabricate profile URLs.
export const profile: Profile = {
  name: "Jannatul Ferdous Mim",
  role: "AI/ML Engineer · Model Evaluation & Technical Writing",
  location: "Dhaka, Bangladesh",
  email: "mimahmed0140@gmail.com",
  phone: "+8801785594057",
  linkedin: "",
  github: "",
  resumeUrl: "/Jannatul_Ferdous_Mim_CV.pdf",
};

/** Monogram used as the nav logo mark and the About fallback tile. */
export const monogram = "JFM";
