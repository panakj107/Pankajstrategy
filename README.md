# Pankaj Kumar — Portfolio

Personal site for Pankaj Kumar, positioning him as a senior Design & Experience
Leader across enterprise, financial-services and agentic AI work. Built with
Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Content architecture

All editable content lives under `src/content/`, separate from the components
that render it — add or edit a case study without touching any component.

- `src/content/site.ts` — global positioning copy, nav, proof strip, credibility
  strip, AI philosophy, leadership philosophy, contact copy.
- `src/content/career.ts` — the dated career/phase entries used by the About
  page's career timeline and the homepage's phase arc.
- `src/content/thinking.ts` — the short point-of-view pieces on `/thinking`.
- `src/content/case-studies/*.ts` — one file per case study, typed by the
  `CaseStudy` interface in `src/content/types.ts` (context, complexity,
  challenge, strategic thinking, role, approach, outcome). Add a new file and
  register it in `src/content/case-studies/index.ts` to add a new case study —
  `/work` and its detail page pick it up automatically via
  `generateStaticParams`.

Each case study also references a `diagram` key (`network`, `consolidation`,
`studio-build`, or `agentic-loop`) resolved through
`src/components/diagrams/index.ts`. Add a new SVG diagram component there and
give it a new key to use a different diagram for a new case study.

## Design system notes

- Colour tokens, fonts, and the light/dark palette are defined in
  `src/app/globals.css` (`@theme inline`), sourced from self-hosted fonts in
  `src/lib/fonts.ts` (Newsreader, Inter, IBM Plex Mono).
- `src/components/motion/Reveal.tsx` and `RevealHeadline.tsx` provide the
  site's scroll-reveal and headline-stagger motion, both respecting
  `prefers-reduced-motion`.
- `src/components/layout/Section.tsx` and `Container.tsx` provide the shared
  section rhythm (hairline dividers, consistent padding, max-width column).
