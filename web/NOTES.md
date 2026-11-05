# web/ notes

The StyleDex site: Next.js App Router, static export (`output: "export"`), React, TypeScript, Zod, CSS custom properties. No backend, no analytics, no third-party scripts or fonts.

## Run

```bash
cd web
npm install
npm run dev        # http://localhost:3000
npm run build      # writes web/out
npx serve out      # or any static server pointed at web/out
```

`npm run build` reads every file in `../data/styles/`, validates it with `../schema/style.schema.ts` and fails on any mismatch or unknown `related`/`derived_from` slug (`lib/styles.ts`). After `next build` it runs `scripts/flatten-segments.mjs` (see below).

## Deploy (Vercel)

- Project root directory: `web`. Framework preset: Next.js. Build command: `npm run build`. Output directory: `out`.
- Only `web/node_modules` is needed: `next.config.ts` aliases the `zod` import in `../schema` to web's own copy, and `turbopack.root` is the repo root so `../schema` and `../data` are readable.
- Optional env `NEXT_PUBLIC_SITE_URL` (for example `https://style-dex.vercel.app`, no trailing slash) makes links in `llms.txt`, `styles.json` and the agent briefs absolute. Unset, they are relative.
- `/` is a static page that picks `en` or `es` from the browser language, with plain links as fallback (static export has no server redirects).
- `scripts/flatten-segments.mjs` exists because Next 16 writes per-segment prefetch files as nested folders while the client asks for dotted file names; without it every client prefetch 404s on a plain static host. Remove it if a later Next version fixes this.

## Layout

| Path | What |
|---|---|
| `app/(site)/[locale]/` | Gallery, `styles/[slug]`, `compare`, `pick` |
| `app/styles.json`, `app/llms.txt`, `app/styles/[file]` | Build-time machine-readable outputs (`/styles/<slug>.md`) |
| `lib/` | Data loading, i18n, derived fields, agent brief markdown |
| `messages/<locale>.json` | UI strings. Add a language: new JSON file plus one line in `lib/i18n.ts`. Missing keys fall back to English |
| `samples/Template.tsx` | The one shared sample (hero, card, button, type specimen, form field) |
| `samples/<slug>/sample.module.css` | One per style. `.root` restyles the template; `.site` sets the same tokens on `<body>` for "try this style" |
| `samples/registry.ts` | Maps slugs to samples; optional `Decor` component for what CSS cannot draw |

Isolation: CSS Modules scope every sample class, and the template's `.frame` resets all tokens, so a sample never inherits the site's or a tried style's values. A style without a sample shows the neutral template and a note.

## Assumptions (please review)

- **Moods** (calm, playful, bold, futuristic, retro, tactile) are not in the schema. They are inferred from English traits and summary by keyword (`lib/derive.ts`). The picker says so.
- **Era filter** buckets `origin.era` free text into decades ("2007-2012 iOS" becomes 2000s, "Y2K 2000s" becomes 2000s).
- **Tech** is "CSS only" unless `tech.libraries` is non-empty. All 15 seeds are CSS only.
- **CSS hints**: the seed split hints on commas (`rgba(255`, `255`, `0.15)`). The site rejoins fragments until parentheses balance, for display and briefs only. Data is untouched.
- **Agent briefs** are English (canonical), with the Spanish name and aliases when present.
- **Samples** are interpretations of each entry's traits, palette, motion, tokens and css hints. All colors, gradients and the skeuomorphism noise texture are written here; nothing is copied from a site. Specific calls:
  - Neumorphism: the data lists the shadow colors reversed (dark top-left); the sample uses light top-left, which matches the "light source" trait.
  - Liquid glass is a web approximation (blur, saturate, layered highlights, morphing blob). It is not Apple's material.
  - Glassmorphism and Vaporwave gradients were darkened from the listed swatches so white text keeps contrast.
  - Brutalism and Neubrutalism use pure `#000`/`#fff` because the data asks for it.
  - Bento brand accent is a generic blue focus ring; the data gives no brand.
  - System font stacks only: no web fonts are loaded, so type is approximate (for example Futura falls back to Century Gothic or Trebuchet).
- No 3D or WebGL sample exists yet; none of the 15 seeds needs one. The registry's `Decor` slot is where a lazy-loaded island with a static fallback would go.
- While a style is tried on the whole site, contrast may drop below AA; the undo banner keeps fixed neutral colors and says so.

## Checked in a browser (local static server on web/out)

- Gallery filters (kind multi-select, era, search) and URL query sync; tag filter is disabled with a note because no entry has tags yet.
- Style page, copy buttons, "try this style" (persists across pages, samples stay isolated, undo restores the shell), Compare with 2 and 3 styles, Picker counts.
- Light and dark (system and manual), 375px phone width with no horizontal scroll, skip link and visible focus on Tab.
- Not done: screen-reader pass, full automated contrast audit of every sample, Safari/Firefox.
