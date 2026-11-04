# Build brief

Open Claude Code in `D:\Proyectos\style-dex-web` (branch `web`) and paste this as the first message.

---

You are the build chat for StyleDex. Read `CLAUDE.md` and `docs/decisions.md` in this repo first; do not re-ask what they settle. Build the MVP of the site in `web/`.

You own `web/`. Do not touch `schema/`, `data/`, `research/`, `briefs/` or `docs/`. The research chat is filling `data/` in parallel on another branch; do not wait for it and do not edit it. Build against the 15 draft styles already in `data/styles/` and make everything tolerate missing fields.

## Stack

Next.js (App Router) with `output: "export"` for a fully static site, React, TypeScript, Zod, CSS custom properties. No backend, database or MCP server. Import the schema from `../schema/style.schema` (use a tsconfig path alias and Next's `experimental.externalDir`, or equivalent) so there is one source of truth. The build must fail when any file in `data/styles/` does not match the schema.

## Skills

- `web-effects-reference` for any effect or 3D, and the design skills that your global rules enable for design work.
- `web-design-guidelines` for the accessibility audit.
- Use `grilling` only for decisions the docs do not settle.

## What to build

**Site shell.** Minimal, Swiss, light and dark, keyboard friendly, WCAG AA, honours `prefers-reduced-motion`. It must not compete with the styles it shows.

**Pages and routes** (static, under a `[locale]` segment for `en` and `es`, with message files so others can add languages by PR):
1. **Gallery**: a card per style with name, kinds, one line, and status. Filter by kind (multi-select), tag, era and a text search that also matches aliases in both languages.
2. **Style page** (`/[locale]/styles/[slug]`): summary, traits, use and avoid, palette guidance, ratings, origin, related styles, real examples (links only, with title, note and license), the prompt with a copy button, and the **live sample**.
3. **Compare**: 2 or 3 styles side by side.
4. **Pick a style**: a guided filter (mood, era, complexity, performance, accessibility, tech) that narrows to a short list.
5. **Copy brief for my agent**: on every style page and in Compare, a button that copies a markdown brief with the name, aliases, traits, prompt, palette guidance, tokens, css hints and checklist, ready to paste into an agent.
6. **Machine-readable outputs generated at build time**: `/styles.json`, `/llms.txt` and `/styles/<slug>.md`.

**Live samples.** One shared sample template (hero, card, button, type specimen, form field). Each style is implemented in `web/samples/<slug>/` as CSS plus a small component only when CSS cannot express it (pointillism, halftone and similar will need it). A "try this style" control restyles the whole site and can be undone. Each sample is isolated so styles never leak into one another. 3D or WebGL samples are lazy-loaded islands with a static fallback and respect reduced motion.

The data describes each style and is your spec: use its traits, palette guidance, motion, tokens and css hints. For a seeded style with thin data, implement the best faithful sample you can and note anything you assumed in `web/NOTES.md`.

## Rules

- Link to third-party examples; never copy their images or code. Add `rel="noopener noreferrer"` to external links.
- Draft styles show a clear "draft" badge. Missing Spanish text falls back to English with a small "not yet translated" note.
- No analytics or third-party scripts.

## Done means

- `npm run build` passes inside `web/` and the static output works when served from `web/out`.
- Light and dark, keyboard navigation and a phone-width check were looked at in a browser; say what you saw.
- Everything is committed on branch `web` and pushed to `origin web`. Never push `main`.
- Sergio will deploy to Vercel himself. Add short deploy notes in `web/NOTES.md`.
- Your final report has: what works, what is missing, what you assumed, and a "Requests" list for anything needing changes outside `web/`.

Commit as you go, in small steps, for example `web: gallery filters`. Commits are pre-authorized in this repo.
