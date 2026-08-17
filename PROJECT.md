# PROJECT.md — Portfolio Website Build Spec

> **Read this file completely before writing any code.**
> This is the single source of truth for the build. Every color, font, section, and
> piece of copy comes from here. Do not invent content that is not in this file.
> If something is genuinely ambiguous, ask before guessing.

---

## 0. Brief

Build a **personal portfolio website** for **Jannatul Ferdous Mim**, a final-year
CSE (AI/ML major) student at North South University, Dhaka.

**Reference site:** https://alvi00-portfolio.vercel.app/
The reference is a dark, motion-heavy, single-page developer portfolio.

**The one hard constraint: NO 3D.**
No `three.js`, no `@react-three/fiber`, no Spline, no WebGL scenes, no 3D model
loaders. Every visual effect must be achieved with 2D techniques only:

| Instead of 3D | Use this |
|---|---|
| Rotating 3D hero object | Animated SVG / 2D canvas signal-waveform |
| 3D particle field | 2D canvas dot-field with parallax on mouse move |
| 3D card tilt with depth | CSS `transform: rotate()` + `translate()` only, or a flat "lift + border glow" hover |
| WebGL gradient mesh | CSS radial-gradient blobs with `filter: blur()` + slow keyframe drift |
| 3D scroll scene | Framer Motion `useScroll` + `useTransform` on 2D elements |

Everything else about the reference — the section list, the density, the dark
tone, the "serious researcher who also ships product" feeling — we keep.

**Audience:** recruiters and hiring managers for AI/ML, QA/evaluation, and
technical-writing roles; plus professors reading references. They land on the
page, scan for 20 seconds, and need to leave knowing: who she is, what she has
built, what she has won, and how to contact her.

**Success = ** the page loads fast, reads clearly on a phone, and does not look
like a template.

---

## 1. Tech stack (use exactly this — do not substitute)

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 15+, App Router** | TypeScript, `src/` directory |
| Language | **TypeScript (strict)** | No `any` in committed code |
| Styling | **Tailwind CSS v4** | CSS-first config via `@theme` in `globals.css` |
| Animation | **`motion`** (Framer Motion v11+, `npm i motion`) | Import from `motion/react` |
| Icons | **`lucide-react`** | One icon set only |
| Fonts | **`next/font`** (Google) + Fontshare via `<link>` if needed | See §3 |
| Forms | **`react-hook-form` + `zod`** | With `@hookform/resolvers` |
| Contact delivery | **Formspree** (free, no backend) or a Next.js Route Handler + **Resend** | Pick Formspree first for simplicity; env-var driven |
| Deployment | **Vercel** | |
| Package manager | **npm** | Keep `package-lock.json` committed |

Do **not** add: a CMS, a database, Redux, a component library like MUI/Chakra,
or any 3D/physics library. Keep the dependency list short — every extra package
must be justified in the commit message.

---

## 2. Sections (the full list — build all of them, in this order)

The reference site is client-rendered, so verify the exact section order by
opening https://alvi00-portfolio.vercel.app/ in a browser before Phase 3 and
adjust ordering if it differs. The section *set* below is the requirement.

1. **Sticky nav** — logo mark, section links, scroll-progress bar, "Resume" button
2. **Hero** — name, role line, one-sentence positioning, primary + secondary CTA, signature 2D visual
3. **About** — 2-paragraph narrative, portrait or monogram, quick-stat strip
4. **Skills** — grouped, categorized skill grid
5. **Projects** — 3 project cards with full detail, stack chips, links
6. **Achievements** — competition wins timeline / award grid
7. **Education** — 3 education entries, vertical timeline
8. **Leadership & Activities** — 2 club roles with bullets
9. **References** — 2 academic referees
10. **Contact** — form + direct email/phone/LinkedIn/GitHub
11. **Footer** — copyright, back-to-top, socials

Plus: a `/resume` route (or a direct PDF download link), a custom 404, and an
OG image.

---

## 3. Design system (implement this exactly)

### 3.1 Direction

The subject's world is **signals** — speech models, accent waveforms, benchmark
curves, OCR scans. The page's visual language is borrowed from that: a thin
vertical **signal rail** running down the left edge of the viewport whose
amplitude responds to scroll position, and section headers marked by amplitude
ticks rather than generic numbers. That rail is the **signature element**. Spend
the boldness there and keep everything else quiet and disciplined.

### 3.2 Color tokens

Define these in `globals.css` under Tailwind v4's `@theme`. Dark is the only
theme (no light-mode toggle — it doubles the QA surface for no benefit here).

```css
@theme {
  --color-ink:       #0B080C; /* page background, matches reference theme-color */
  --color-surface:   #15111B; /* cards, raised panels */
  --color-surface-2: #1D1826; /* hover state on cards */
  --color-line:      #2B2436; /* 1px borders, dividers */
  --color-text:      #F2EDF7; /* primary text */
  --color-muted:     #9C93AB; /* secondary text, captions */
  --color-accent:    #B98CFF; /* interactive: links, focus, CTA, active nav */
  --color-signal:    #4FD1C5; /* DATA ONLY: waveform, stat numbers, chart strokes */
}
```

Rules:
- `--color-signal` never appears on a button or a link. It marks measured things
  only — the rail, stat figures, benchmark bars. This is what keeps the palette
  from reading as decoration.
- Body text on `--color-ink` must hit **4.5:1**; muted text **4.5:1** at
  ≥16px. Verify with a contrast checker, don't eyeball it.
- Never use pure `#000` or pure `#fff` anywhere.

### 3.3 Typography

Three roles, three faces:

| Role | Face | Fallback | Use |
|---|---|---|---|
| Display | **Bricolage Grotesque** (Google) | `system-ui` | Hero name, section headings |
| Body | **Inter Tight** (Google) | `system-ui` | Paragraphs, card copy, nav |
| Utility | **JetBrains Mono** (Google) | `ui-monospace` | Eyebrows, stack chips, dates, stat labels |

Load with `next/font/google`, `display: 'swap'`, subset `latin`, exposed as CSS
variables (`--font-display`, `--font-body`, `--font-mono`).

Type scale (clamp-based, fluid):

```css
--text-hero:    clamp(2.75rem, 8vw, 6.5rem);   /* line-height 0.95, tracking -0.03em */
--text-h2:      clamp(1.75rem, 4vw, 3rem);     /* line-height 1.05, tracking -0.02em */
--text-h3:      clamp(1.15rem, 2vw, 1.5rem);
--text-body:    1.0625rem;                      /* line-height 1.65 */
--text-small:   0.875rem;
--text-mono:    0.75rem;                        /* uppercase, tracking 0.14em */
```

Display face is used **only** for the hero and section H2s. Do not set body
paragraphs in it.

### 3.4 Layout & spacing

- Max content width **1180px**, gutters `clamp(1.25rem, 5vw, 4rem)`.
- Section vertical rhythm: `py-28 md:py-40`. Define one `<Section>` component
  and apply padding **there only** — never add section padding in a child
  component. (Duplicate padding across `.section` and inner elements is the
  single most common bug in this kind of build.)
- Border radius: `12px` on cards, `8px` on chips, `999px` on pills. Nothing else.
- Borders are always `1px solid var(--color-line)`. No shadows except one
  subtle `0 1px 0 rgba(255,255,255,0.04)` inset on cards.
- Grid: 12-column on desktop, single column below `768px`.

### 3.5 Motion rules

- Library: `motion/react`. Default transition:
  `{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }`.
- Scroll reveals: fade + `y: 24px → 0`, triggered `once: true`,
  `amount: 0.25`. Stagger children by `0.06s`.
- Hover on cards: border color → `--color-accent` at 40% opacity, background →
  `--color-surface-2`, `translateY(-2px)`. 180ms. Nothing rotates.
- The hero waveform is the only continuously-running animation on the page.
- **`prefers-reduced-motion: reduce` must disable all of it** — reveals become
  instant opacity, the waveform freezes at a static path. Implement this once
  with a `useReducedMotion()` hook and a global CSS guard; test it.

---

## 4. Content (verbatim — do not paraphrase, do not invent)

Store all of this in typed files under `src/data/`. **No hardcoded strings in
components.**

### 4.1 Identity

```ts
export const profile = {
  name: "Jannatul Ferdous Mim",
  role: "AI/ML Engineer · Model Evaluation & Technical Writing",
  location: "Dhaka, Bangladesh",
  email: "mimahmed0140@gmail.com",
  phone: "+8801785594057",
  linkedin: "https://www.linkedin.com/in/", // ASK USER for the exact handle
  github: "",                                // ASK USER — omit the icon if empty
  resumeUrl: "/Jannatul_Ferdous_Mim_CV.pdf",
};
```

> The CV links "LinkedIn" as text without a visible URL, and lists no GitHub.
> **Ask the user for both before Phase 3.** Do not fabricate profile URLs.

### 4.2 Hero copy

- Eyebrow: `FINAL-YEAR CSE · AI/ML MAJOR · NORTH SOUTH UNIVERSITY`
- Headline: `Jannatul Ferdous Mim`
- Sub-headline: `I break models before users do — evaluation, benchmarking, and the writing that makes results usable.`
- Supporting line: `Fine-tuned speech models past their baselines. Built RAG over research papers. Structured the output of a multimodal clinical assistant.`
- Primary CTA: `View projects` → `#projects`
- Secondary CTA: `Download resume` → resume PDF

### 4.3 Stat strip (hero or about)

| Figure | Label |
|---|---|
| `2×` | NASA Space Apps podium (2023 Champion, 2025 1st Runner-Up) |
| `1st` | IBM Granite Hackathon |
| `5` | Top-30 hackathon finishes |
| `5.00` | GPA, both SSC and HSC |

Figures set in `--font-mono`, colored `--color-signal`. Labels in muted body.

### 4.4 About (write it as these two paragraphs)

> Paragraph 1: Final-year Computer Science and Engineering student at North South
> University, majoring in Artificial Intelligence and Machine Learning. Work
> spans three things that usually sit in different job descriptions: evaluating
> whether a model actually performs, writing the documentation that makes the
> result usable, and shipping the product around it end to end.

> Paragraph 2: That mix comes from competition and club work as much as
> coursework — Champion of the NASA Space Apps Challenge in 2023, 1st Runner-Up
> in 2025, and two years running logistics, procurement, and corporate
> communication for university-wide events. Comfortable owning a deliverable
> from scoping to hand-off, under a deadline.

### 4.5 Skills

```ts
export const skills = [
  {
    group: "Testing & Quality",
    items: ["Model evaluation & benchmarking", "Accuracy comparison against baselines",
            "Error analysis", "Output validation across multimodal inputs",
            "Iterative debugging"],
  },
  {
    group: "Documentation & Writing",
    items: ["Technical writing & summarisation", "Structured reporting formats",
            "Literature review & synthesis", "Communication strategy support"],
  },
  {
    group: "Product & Coordination",
    items: ["Scoping deliverables under deadline", "Cross-functional coordination",
            "Event logistics & procurement planning", "Stakeholder & guest communication"],
  },
  {
    group: "Machine Learning & AI",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "LSTM", "LLMs", "RAG",
            "LangChain", "OpenAI", "Model fine-tuning", "Speech recognition",
            "OCR", "Image analysis"],
  },
  {
    group: "Programming",
    items: ["Python", "C", "C++", "Java", "JavaScript", "PHP", "SQL"],
  },
  {
    group: "Web",
    items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    group: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    group: "Languages",
    items: ["Bangla (native)", "English (professional working proficiency)"],
  },
];
```

Render as a grid of grouped panels. The first three groups are the differentiator
for the roles she is targeting — give them visual priority (first row, wider
cards), and let the tool lists sit below as compact mono chips.

### 4.6 Projects

```ts
export const projects = [
  {
    slug: "accent-recognition",
    title: "Accent Recognition System",
    tagline: "Fine-tuned speech classification that beat its pre-trained baselines.",
    stack: ["Python", "Qwen", "Groq", "Mixtral", "Speech processing"],
    bullets: [
      "Fine-tuned Qwen models on accent-specific speech patterns and served inference through Groq and Mixtral for low-latency classification.",
      "Benchmarked the fine-tuned system against standard pre-trained models and iterated on the setup until it beat those baselines on classification accuracy.",
    ],
    role: "Fine-tuning, benchmarking, error analysis",
    links: [], // ASK USER for repo/demo links
  },
  {
    slug: "medical-pre-diagnosis",
    title: "Medical Pre-Diagnosis Conversational AI",
    tagline: "A multimodal intake pipeline that turns messy clinical input into one readable summary.",
    stack: ["Python", "NLP", "Speech recognition", "OCR", "Medical image analysis"],
    bullets: [
      "Built a multimodal intake pipeline combining OCR for medical reports, speech recognition for patient consultations, and image analysis for scans.",
      "Aggregated the extracted signals into structured clinical summaries with a consistent format across input types, so clinicians can scan a case quickly and act on it.",
    ],
    role: "Structured output design, output validation",
    links: [],
  },
  {
    slug: "research-paper-automation",
    title: "Research Paper Automation",
    tagline: "RAG over papers — ask a question, get an answer grounded in the source.",
    stack: ["Python", "LangChain", "OpenAI", "RAG"],
    bullets: [
      "Implemented a retrieval-augmented pipeline that ingests papers, answers user questions against them, and returns summaries grounded in the source text.",
      "Turned long papers into queryable, sectioned summaries, cutting the manual reading load in literature review.",
    ],
    role: "Pipeline implementation, summarisation quality",
    links: [],
  },
];
```

Card anatomy: mono index tick → title (display face) → tagline → bullets →
stack chips → links row. If `links` is empty, render no empty link row — do not
render a dead "Coming soon" button.

### 4.7 Achievements

```ts
export const achievements = [
  { year: "2023", title: "Champion — NASA Space Apps Challenge", tier: "gold" },
  { year: "2025", title: "1st Runner-Up — NASA Space Apps Challenge", tier: "silver" },
  { year: "",     title: "1st Place — IBM Granite Hackathon", tier: "gold" },
  { year: "",     title: "Top-30 — UIU Project Showcase", tier: "finalist" },
  { year: "",     title: "Top-30 — BUBT Hackathon", tier: "finalist" },
  { year: "",     title: "Top-30 — Solvio Hackathon", tier: "finalist" },
  { year: "",     title: "Top-30 — Lovable AI Hackathon", tier: "finalist" },
  { year: "",     title: "Top-30 — Co-Creating with GPT-5 Hackathon", tier: "finalist" },
];
```

> Years are missing for six of these on the CV. **Ask the user** to fill them in;
> if unavailable, render without the year rather than guessing. `tier` drives a
> subtle left-border color only — no trophy emoji, no gold gradients.

### 4.8 Education

```ts
export const education = [
  {
    school: "North South University",
    credential: "B.Sc. in Computer Science and Engineering",
    detail: "Major in Artificial Intelligence and Machine Learning",
    location: "Dhaka, Bangladesh",
    period: "Spring 2022 – Present",
  },
  {
    school: "Udayan Higher Secondary School",
    credential: "Higher Secondary Certificate, Science",
    detail: "GPA 5.00",
    location: "",
    period: "2020",
  },
  {
    school: "Ahmed Bawany Academy School and College",
    credential: "Secondary School Certificate, Science",
    detail: "GPA 5.00",
    location: "",
    period: "2018",
  },
];
```

### 4.9 Leadership & extracurricular

```ts
export const leadership = [
  {
    org: "NSU Computer and Engineering Club",
    role: "General Member, Corporate Team",
    location: "Dhaka, Bangladesh",
    period: "Jan 2022 – Present",
    bullets: [
      "Execute the corporate team's communication strategy across sponsor and guest touchpoints, keeping messaging consistent through each event cycle.",
      "Organise professional development sessions with core members, coordinating scheduling and on-day logistics end to end.",
      "Host corporate guests at high-profile club activities, owning arrangements from arrival to close.",
    ],
  },
  {
    org: "NSU ACM Student Chapter",
    role: "General Member, Logistics and Team Provision",
    location: "Dhaka, Bangladesh",
    period: "Jun 2022 – Feb 2023",
    bullets: [
      "Streamlined logistical workflows for major events so team requirements were covered ahead of time rather than patched on the day.",
      "Handled procurement and distribution of provisions across teams through long event days, keeping efficiency and morale steady.",
      "Tracked physical assets and resources for cross-functional teams, making sure nothing blocked a session from starting.",
    ],
  },
];
```

### 4.10 References

```ts
export const references = [
  { name: "Dr. Md Adnan Arefeen",     title: "Assistant Professor, North South University", email: "adnan.arefeen@northsouth.edu" },
  { name: "Dr. Sumaiya Tabassum Nimi", title: "Assistant Professor, North South University", email: "sumaiya.nimi@northsouth.edu" },
];
```

> Confirm with the user that both referees are happy to have their emails public
> on the open web before shipping. If not, render names and titles only, with
> "Contact details on request."

### 4.11 Microcopy

- Contact heading: `Let's talk`
- Contact sub: `Open to AI/ML, evaluation, and technical writing roles — internships or full-time. Fastest reply is by email.`
- Form fields: `Your name`, `Email`, `Message`
- Submit button: `Send message` → success toast: `Message sent`
- Form error: `That email address doesn't look right.` (name the fix, don't apologize)
- Empty/failed submit: `Message didn't send. Email mimahmed0140@gmail.com directly.`
- 404: `This page doesn't exist. Back to the portfolio →`
- Footer: `© 2026 Jannatul Ferdous Mim · Built in Dhaka`

---

## 5. File structure

```
portfolio/
├─ CLAUDE.md                       # short working rules (see §9)
├─ PROJECT.md                      # this file
├─ public/
│  ├─ Jannatul_Ferdous_Mim_CV.pdf
│  ├─ og.png                       # 1200×630
│  ├─ favicon.ico
│  └─ portrait.jpg                 # optional; ASK USER
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                # fonts, metadata, <SignalRail/>, <Nav/>, <Footer/>
│  │  ├─ page.tsx                  # composes all sections in order
│  │  ├─ globals.css               # @theme tokens, base layer, reduced-motion guard
│  │  ├─ not-found.tsx
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ api/contact/route.ts      # only if using Resend instead of Formspree
│  ├─ components/
│  │  ├─ layout/  Nav.tsx  Footer.tsx  Section.tsx  Container.tsx  SignalRail.tsx
│  │  ├─ motion/  Reveal.tsx  StaggerList.tsx  ScrollProgress.tsx  Waveform.tsx
│  │  ├─ sections/ Hero.tsx  About.tsx  Skills.tsx  Projects.tsx
│  │  │            Achievements.tsx  Education.tsx  Leadership.tsx
│  │  │            References.tsx  Contact.tsx
│  │  └─ ui/      Chip.tsx  Card.tsx  Button.tsx  SectionHeading.tsx  Stat.tsx
│  ├─ data/       profile.ts  skills.ts  projects.ts  achievements.ts
│  │              education.ts  leadership.ts  references.ts  nav.ts
│  ├─ lib/        cn.ts  motion.ts  useReducedMotionSafe.ts
│  └─ types/      index.ts
├─ .env.local.example
└─ README.md
```

---

## 6. Build phases

Work **one phase at a time**. After each phase: run `npm run build`, run
`npx tsc --noEmit`, screenshot the result at 390px and 1440px widths, check it
against the acceptance criteria, then commit. Do not start the next phase with
a failing build.

### Phase 0 — Scaffold
```bash
npx create-next-app@latest portfolio --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd portfolio
npm i motion lucide-react react-hook-form zod @hookform/resolvers
git init && git add -A && git commit -m "chore: scaffold next app"
```
- Add `PROJECT.md` and `CLAUDE.md` at the root.
- Copy the CV PDF into `public/`.
- **Accept when:** `npm run dev` serves a blank page with no console errors.

### Phase 1 — Design tokens & shell
- Write `globals.css`: `@theme` block from §3.2, base resets, focus-visible ring
  (`2px solid var(--color-accent)`, `offset 2px`), selection color,
  `prefers-reduced-motion` guard, subtle noise/grain overlay (base64 SVG, ≤8% opacity).
- Load the three fonts in `layout.tsx` via `next/font/google`.
- Build `Container`, `Section`, `SectionHeading` (eyebrow in mono + H2 in display
  + a 1px rule that stops at the text).
- Build `Nav`: fixed, `backdrop-blur` + `bg-ink/70`, links to each section,
  active-link tracking via `IntersectionObserver`, `ScrollProgress` bar at the
  top edge, mobile drawer under 768px (focus-trapped, closes on `Esc`).
- Build `Footer`.
- **Accept when:** tokens render, nav is sticky and keyboard-navigable, mobile
  drawer traps focus, no layout shift on font load.

### Phase 2 — Motion primitives & the signal rail
- `Reveal.tsx`: wraps children, `whileInView`, respects reduced motion.
- `StaggerList.tsx`: parent/child variants, 0.06s stagger.
- `Waveform.tsx`: **2D `<canvas>` or SVG polyline** drawing a summed-sine
  waveform. Amplitude driven by `useScroll` progress; ~40fps cap; pauses via
  `IntersectionObserver` when off-screen; static path when reduced motion is on.
- `SignalRail.tsx`: fixed left rail (desktop ≥1024px only), 1px `--color-line`
  line with a `--color-signal` segment tracking scroll, and a tick + section
  label at each section boundary.
- **Accept when:** the rail tracks scroll accurately, CPU is idle when the tab
  is backgrounded, and reduced motion kills every animation.

### Phase 3 — Hero
- Full-height (`min-h-[92svh]`, not `100vh` — mobile browser chrome).
- Left: eyebrow, name in display face at `--text-hero`, sub-headline, supporting
  line, two CTAs, location + availability line.
- Right (or behind, on mobile): the `Waveform`, plus 2–3 blurred radial gradient
  blobs drifting on a 20s+ loop.
- Page-load sequence: eyebrow → name (per-line clip reveal) → sub → CTAs, total
  under 1.2s. This is the orchestrated moment; nothing else on the page needs one.
- **Accept when:** no horizontal scroll at 320px, hero text is readable over the
  visual at every breakpoint, CLS = 0.

### Phase 4 — About + stats
- Two-column: narrative left, portrait or monogram card right (if no photo is
  supplied, use a mono monogram tile — do not use a stock avatar).
- Stat strip below, 4 items, mono figures in `--color-signal`.
- **Accept when:** stacks cleanly to one column below 768px.

### Phase 5 — Skills
- First row: the three "role" groups (Testing & Quality, Documentation &
  Writing, Product & Coordination) as wider panels with the items as a bulleted
  list.
- Below: the tool groups as compact mono chips grouped under mono labels.
- **Accept when:** every item from §4.5 appears; chips wrap without overflow.

### Phase 6 — Projects
- Three cards, full-width rows on desktop (not a cramped 3-up grid — there are
  only three, give them room).
- Anatomy per §4.6. Hover per §3.5.
- **Accept when:** all bullets render verbatim; no dead links.

### Phase 7 — Achievements
- Grid or timeline. `tier` sets a left-border color: gold `#E3B341`, silver
  `#B8BCC4`, finalist `--color-line`. No emoji.
- **Accept when:** all 8 entries present, years render only where known.

### Phase 8 — Education
- Vertical timeline, mono dates in a left column, school + credential right.
- **Accept when:** all 3 entries render; timeline line aligns with dots at every
  breakpoint.

### Phase 9 — Leadership
- Two entries, org + role + period header, bullets below.
- **Accept when:** all 6 bullets render verbatim.

### Phase 10 — References
- Two compact cards, `mailto:` links on emails (pending the §4.10 confirmation).
- **Accept when:** confirmed with the user before emails ship publicly.

### Phase 11 — Contact
- `react-hook-form` + `zod` schema (name ≥2 chars, valid email, message ≥10 chars).
- Submit → Formspree endpoint from `NEXT_PUBLIC_FORMSPREE_ID`, or POST to
  `/api/contact` if using Resend (`RESEND_API_KEY`, server-side only).
- Include a honeypot field, disable the button while pending, show inline field
  errors and a success state that replaces the form.
- Beside the form: email, phone, LinkedIn as direct links.
- **Accept when:** a real test message arrives; validation errors are announced
  to screen readers via `aria-live`; the fallback email is visible if the form fails.

### Phase 12 — Meta, SEO, polish
- `metadata` in `layout.tsx`: title, description, `openGraph`, `twitter`,
  `themeColor: '#0B080C'`, canonical.
- `og.png` at 1200×630 (or a `opengraph-image.tsx` generated with `next/og`).
- `sitemap.ts`, `robots.ts`, JSON-LD `Person` schema.
- `not-found.tsx`.
- Resume: link `public/Jannatul_Ferdous_Mim_CV.pdf` with `download`.
- **Accept when:** the OG card previews correctly in a validator.

### Phase 13 — QA gate (do not skip)
- `npx tsc --noEmit` clean; `npm run lint` clean; `npm run build` clean.
- Lighthouse (mobile, production build): **Performance ≥ 90, Accessibility 100,
  Best Practices ≥ 95, SEO 100**.
- Manual: tab through the whole page — every interactive element has a visible
  focus ring and a sensible order. All images have `alt`. One `<h1>` only.
- Test at 320 / 390 / 768 / 1024 / 1440 / 1920 px.
- Test with `prefers-reduced-motion: reduce` forced on in DevTools.
- Test in dark-mode-off system settings (page is dark either way — confirm no
  broken `dark:` variants).
- **Accept when:** all of the above pass and are reported back with numbers.

### Phase 14 — Deploy
- Push to GitHub, import to Vercel, set env vars, deploy.
- Verify the production URL on a real phone.
- Add the URL to README.

---

## 7. Things that will go wrong (pre-empt them)

- **Duplicate section padding.** Padding lives on `<Section>` only. If spacing
  looks doubled, you added it in a child.
- **Tailwind v4 syntax.** No `tailwind.config.js` theme extension — tokens go in
  `@theme` inside `globals.css`. Don't copy v3 patterns from memory.
- **`100vh` on mobile.** Use `svh`/`dvh`.
- **Canvas on a high-DPI screen.** Scale by `devicePixelRatio` or the waveform
  will look fuzzy.
- **Animation running off-screen.** Gate the canvas loop with
  `IntersectionObserver` and `document.visibilityState`.
- **`whileInView` firing on load for above-fold content.** Set `once: true` and
  give the hero its own load sequence instead.
- **Hydration mismatch** from `window` access during render — guard in
  `useEffect`.
- **Fabricated content.** If a link, year, or photo is not in §4, it does not go
  on the site. Ask instead.

---

## 8. Commands

```bash
npm run dev            # local
npm run build          # must pass before every commit
npx tsc --noEmit       # type gate
npm run lint
npx serve@latest out   # not needed — Next handles it; use `npm start` after build
```

Commit convention: `feat(hero): ...`, `fix(nav): ...`, `chore: ...`, `style: ...`.
One commit per phase minimum.

---

## 9. Suggested `CLAUDE.md` (put this at repo root)

```md
# Working rules
- PROJECT.md is the spec. Read it before each phase. Do not deviate silently.
- No 3D libraries. Ever. 2D only: SVG, canvas, CSS, Framer Motion.
- All content comes from PROJECT.md §4. Never invent bullets, links, dates, or metrics.
- All copy lives in src/data/*.ts. No hardcoded strings in components.
- Run `npm run build` and `npx tsc --noEmit` before saying a phase is done.
- One phase per session chunk. Report what you built and what you skipped.
- If a requirement is ambiguous, ask — don't pick for me.
- Respect prefers-reduced-motion in every animated component you write.
```

---

## 10. Open questions — answer these before Phase 3

1. Exact LinkedIn URL?
2. GitHub username (or omit GitHub entirely)?
3. Live demo or repo links for any of the three projects?
4. Years for the IBM Granite Hackathon and the five Top-30 finishes?
5. Is there a portrait photo to use, or should the About section use a monogram?
6. Are both referees OK with their emails being public on the site?
7. Custom domain, or is the `.vercel.app` URL fine?
