# Working rules

- PROJECT.md is the spec. Read it before each phase. Do not deviate silently.
- No 3D libraries. Ever. 2D only: SVG, canvas, CSS, Framer Motion.
- All content comes from PROJECT.md §4. Never invent bullets, links, dates, or metrics.
- All copy lives in src/data/*.ts. No hardcoded strings in components.
- Run `npm run build` and `npx tsc --noEmit` before saying a phase is done.
- One phase per session chunk. Report what you built and what you skipped.
- If a requirement is ambiguous, ask — don't pick for me.
- Respect prefers-reduced-motion in every animated component you write.
