# portfolio

Personal portfolio of Nicolás Guzzetti, Product Engineer.

**Stack:** Next.js 16 · TypeScript · Tailwind CSS 4 · Motion · GSAP (ScrollTrigger) · Lenis

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

- `src/lib/content.ts`: all site text (from the CV). Edit this file to update the content.
- `src/components/`: one component per section (`Hero`, `About`, `Experience`, `Skills`, `Contact`) plus `Nav`, `CursorGlow`, `DataLine` and the shared `Reveal` helpers.
- `src/components/Providers.tsx`: smooth scroll (Lenis) synced with GSAP's ticker, plus Motion's reduced-motion config.
- `public/nic.webp`: profile photo.

All animations respect `prefers-reduced-motion`.
