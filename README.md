# Green Peru Adventures — Website (Next.js)

Three design directions for the new greenperuadventures.com, built with **Next.js 16 (App Router) + TypeScript**.
All content (tours, prices, itineraries, team, reviews, contact details) is the client's real content.

| Route | What |
|---|---|
| `/` | Design picker (not indexed by search engines) |
| `/a` | Design A — Clean & Modern |
| `/b` | Design B — Andean Heritage |
| `/c` | Design C — Bright & Friendly |

Each design has the same 8 pages: home, `who-we-are`, `why-with-us`, `tours`, `tours/salkantay-trek`,
`information-about-peru`, `contact`, `blog`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (what Vercel runs)
```

## Deploy to Vercel

**Option 1 — GitHub (recommended)**
1. Push this `nextjs` folder to a GitHub repository (as the repo root, or set Vercel's *Root Directory* to `nextjs`).
2. In Vercel: *Add New → Project → Import* the repo. Framework preset **Next.js** is detected automatically; no settings or environment variables are needed.
3. Deploy. You get `https://<project>.vercel.app` — share `/` (picker) or `/a`, `/b`, `/c` directly.

**Option 2 — Vercel CLI**
```bash
npx vercel          # first time: log in and link the project
npx vercel --prod   # production deployment
```

## Project structure

```
src/
  app/
    (home)/            design picker — its own root layout
    (a)/a/...          Design A routes, root layout loads designs/a/styles.css + fonts
    (b)/b/...          Design B routes
    (c)/c/...          Design C routes
  designs/<a|b|c>/     Header, Footer, CTA, TourBody components + the design's stylesheet
  components/          ScriptsA / ScriptsShared — client-side behaviour (menus, lightbox, itinerary)
  lib/                 site.ts (contact details), useActiveNav.ts (menu highlighting)
public/img/            the client's photos (from their WordPress media library)
```

Each design is its own **root layout** (route groups), so the three stylesheets never clash; moving
between designs does a full page load by design. Fonts are self-hosted with `next/font`.

## Notes

- Forms are not connected yet — on submit they show "Preview only — form not connected yet".
  Connect them to an API route, Formspree, or the WordPress site when a design is chosen.
- Tour cards other than Salkantay, and individual blog articles, link to the live WordPress pages.
- The pages were generated once from the approved static designs by `../tools/to_next.py`.
  **This Next.js project is now the source of truth** — edit the `.tsx` files directly.
  Re-running the converter would overwrite `src/designs/` and the design routes.
