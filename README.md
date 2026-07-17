# Strata — Observability Landing Page

A fully responsive SaaS landing page for **Strata**, a fictional real-time
observability product for distributed systems (think: distributed tracing,
alerting, and latency monitoring for microservices).

**Live demo:** _add your deployed URL here after step 5 of the deployment guide_
**Repo:** _add your GitHub URL here_

---

## Why React + Vite + Tailwind CSS

- **React** — the UI is naturally a tree of independent, reusable pieces
  (nav, hero, pricing card, footer column). React's component model maps
  directly onto that without extra ceremony, and it's the framework most
  relevant to my internship work, so this doubles as practice.
- **Vite** — near-instant dev server start and hot reload, and a build step
  that's simple to wire into any static host (Vercel, Netlify, GitHub Pages)
  with zero configuration.
- **Tailwind CSS v4** — enforces a design system at the CSS layer instead of
  scattering hex codes and magic numbers through components. All colors,
  fonts, and spacing are declared once as design tokens (see
  `src/index.css`) and every component consumes them by name
  (`bg-signal`, `text-mist`, `font-display`), so the whole page stays
  visually consistent by construction, not by discipline.

No UI kit (MUI, shadcn, etc.) was used — every component is hand-built so
the design decisions are visible and owned, not inherited from a library's
defaults.

## Design system

| Token | Value | Used for |
|---|---|---|
| `--color-ink` | `#14171c` | page background |
| `--color-panel` / `--color-panel-2` | `#1b2027` / `#232a34` | cards, elevated surfaces |
| `--color-paper` | `#edf0f3` | primary text |
| `--color-mist` | `#8b93a1` | secondary/muted text |
| `--color-signal` | `#4c7eff` | primary accent — links, primary CTAs, data |
| `--color-pulse` | `#f5a524` | reserved accent for alerts (used sparingly) |
| `--color-mint` | `#35c78a` | success / healthy status |

**Type:** Space Grotesk (display/headings) + Inter (body) + JetBrains Mono
(metrics, labels, eyebrow text) — the mono face is a deliberate nod to the
product being a developer tool.

**Signature element:** the animated pulse/waveform line in the hero
(`src/components/PulseSignature.jsx`) — a self-drawing SVG line that echoes
the product's core idea (a live system health signal), rather than a
generic gradient blob or stock illustration.

All tokens live in one place — `src/index.css` under `@theme` — so changing
the brand palette or type scale means editing one file, not hunting through
every component.

## Component structure

```
src/
├── App.jsx                  # composes the page from sections, in order
├── main.jsx                 # React entry point
├── index.css                 # design tokens (@theme) + base styles + animations
└── components/
    ├── Navbar.jsx            # sticky nav, responsive hamburger menu on mobile
    ├── PulseSignature.jsx    # animated SVG signature element (hero backdrop)
    ├── Hero.jsx               # headline, CTAs, live-metrics readout
    ├── TrustedBy.jsx          # logo strip
    ├── Features.jsx           # 4-card feature grid
    ├── HowItWorks.jsx          # 3-step numbered process (real sequence, not decorative)
    ├── Pricing.jsx              # 3-tier pricing cards
    ├── Testimonial.jsx          # single pull-quote
    ├── CTA.jsx                   # closing call-to-action band
    └── Footer.jsx                 # link columns + legal
```

Each component owns its own content/data as local arrays and only reaches
the design tokens through Tailwind classes — no prop drilling, no shared
state, since a marketing page doesn't need it.

## Responsive breakpoints

Built mobile-first with Tailwind's default breakpoints:

| Breakpoint | Width | Key changes |
|---|---|---|
| Base (mobile) | `< 640px` | single column, hamburger nav, stacked CTAs |
| `sm:` | `≥ 640px` | 2-column feature grid, inline hero CTAs |
| `lg:` | `≥ 1024px` | full nav links visible, 4-column feature grid, 3-column pricing |

Test it at 375px (mobile), 768px (tablet), and 1440px (desktop) using your
browser's device toolbar.

## Running locally

```bash
npm install
npm run dev
```

Open the printed `localhost` URL. To produce a production build:

```bash
npm run build
npm run preview   # serves the built dist/ folder locally to sanity-check it
```

## Deployment

This is a static site with zero server-side requirements, so it deploys
cleanly to Vercel, Netlify, or GitHub Pages. See the step-by-step
deployment guide provided alongside this project for exact commands.
