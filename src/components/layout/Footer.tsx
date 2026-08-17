import { ArrowUp } from "lucide-react";

import { Container } from "./Container";
import { profile } from "@/data/profile";

// lucide-react v1 ships no brand marks, and §1 allows one icon set only — so
// socials are mono text links rather than a second icon dependency.
// LinkedIn and GitHub stay hidden while their URLs are unanswered (§10 items 1–2).
const socials = [
  { label: "Email", href: `mailto:${profile.email}` },
  profile.linkedin ? { label: "LinkedIn", href: profile.linkedin } : null,
  profile.github ? { label: "GitHub", href: profile.github } : null,
].filter((social) => social !== null);

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container>
        <div className="flex flex-col items-start gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-mono uppercase text-muted">
            © 2026 {profile.name} · Built in Dhaka
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="font-mono text-mono uppercase text-muted transition-colors hover:text-accent"
              >
                {label}
              </a>
            ))}

            <a
              href="#top"
              className="flex items-center gap-2 rounded-pill border border-line px-4 py-2 font-mono text-mono uppercase text-text transition-colors hover:border-accent/40 hover:bg-surface-2"
            >
              <ArrowUp size={14} aria-hidden="true" />
              Top
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
