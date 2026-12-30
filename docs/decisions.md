# Decisions

Agreed with Sergio before the repo existed. Do not re-ask these; if one looks wrong, say so in your report.

## What it is
- **Stylonym** (called StyleDex until 2026-12-26): a catalog of web design styles with specific names, a way to browse and choose one, and a layer agents can read. Primary audience: people who want to see and pick a style in a simple UI. Secondary: agents (Claude and others) that need exact vocabulary for what a person wants.
- Static site, no backend. It is also a portfolio piece, so it is open source with clear credit: built by Sergio with Claude (Anthropic).

## Content model
- Several kinds per style, from a controlled vocabulary: `visual-style`, `art-movement`, `effect`, `technique`, `layout-pattern`, `interaction`. A style may carry more than one (pointillism is an art movement and a technique).
- Relationships: `related` and `derived_from` link slugs.
- Canonical name in English; Spanish name or interpretation in `name.es`, plus aliases in both languages.
- Palette is guidance first ("works best with pastels", "neon on dark"); exact swatches only when they add something. Most fields may be incomplete, but fill as many as honestly possible.
- Examples: at least 1 real example per style, ideally 2. A license applies only when something licensable is shown; an art movement has none (`license: null`). Link out; never copy images or code from a site without an open license.
- `status: draft | verified`. `verified` needs at least 1 example with a recorded check date, at least 1 source, Spanish name and summary, and English and Spanish reviewers. Sergio reviews English and Spanish.

## Scope
- MVP: about 30 styles with live samples, chosen for being distinct from each other, having at least one live real example, and being showable in CSS or a small React component.
  - 15 seeded from the MIT `ui-ux-pro-max` dataset (already in `data/styles/` as drafts).
  - About 10 inspired by art movements (pointillism, halftone, risograph, ukiyo-e, art deco, constructivism, De Stijl and similar; research decides).
  - About 5 effects or techniques (liquid glass, mesh gradient, liquid metal, grain, 3D with React; see the effects catalog in the `web-effects-reference` skill).
- Long term: every style that exists, including new ones as they appear. Finding them is the research job.
- Research runs in two phases: A, a wide census with light entries; B, full entries for the MVP 30. Sergio checks in between.

## Product
- Samples: a shared sample template (hero, card, button, type specimen, form field) restyled per style by a sample file in `web/samples/<slug>/` (CSS, plus a small component when CSS is not enough). The data describes the style and is the spec; the chat that owns `web/` implements the samples, so the two chats share no variable contract. Each style also gets a "try this style" switch that restyles the whole site. Real examples are linked; videos are linked, not embedded.
- Choosing: filters (mood, era, complexity, performance, accessibility, tech), compare 2 or 3 side by side, and a **Copy brief for my agent** button that outputs the prompt, tokens and checklist. Also static `styles.json`, `llms.txt` and `/styles/<slug>.md`. No MCP server for now.
- Site shell: minimal, Swiss, light and dark, so it does not compete with the styles it shows.
- Languages: English first, Spanish second, both reviewed by Sergio. Structure must let others contribute more languages through PRs.

## Stack and hosting
- Next.js (App Router, static export), React, TypeScript, Zod for data validation, plain CSS custom properties for style themes (no Tailwind inside style samples, so styles cannot leak into each other).
- Vercel Hobby (personal, non-commercial, open source), repo on GitHub under `5ergioC`. The repo is `5ergioC/stylonym`; the local folder is still `style-dex`. Public name: Stylonym; no domain of its own yet.

## Licenses and credit
- Code: MIT. Original content (text, data): CC BY 4.0. Entries seeded from `ui-ux-pro-max` keep their MIT notice (`provenance`). Every source is listed in `ATTRIBUTION.md` and in each entry's `sources`.
- Respect the license of every project used; show third-party work only where its license allows it.
- Open to PRs from anyone.

## Working in the repo
- Two Claude chats work in parallel in separate git worktrees on separate branches, with separate folders: research owns `research/` and `data/`; web owns `web/`. See `CLAUDE.md`.
- Commits are automated and pre-authorized in this repo; pushes go to the chat's own branch only.

## Status log

### 2026-11-04: first integration
- `research` and `web` merged into `main`. 30 styles validate (all `draft`); the site builds with all 30 (60 style pages, 30 `.md` files, `styles.json`, `llms.txt`).
- All 30 styles have 2 or more examples and Spanish drafts; 59 of 63 example links respond 200 (the other 4 look like bot blocks: Behance 403 twice, a rate limit, a museum redirect) and need a manual check.
- 15 styles have live samples (the seeded ones). The 15 added by research show the neutral template with a "no live sample yet" note. Writing them is the next job for the web chat.
- Schema: added optional `moods` (controlled vocabulary `MOODS`) for the picker. `origin.year_start` already exists and is filled for 14 of 30 styles; research fills the rest.
- Sergio still has to review English and Spanish before any style becomes `verified`.

### 2026-12-23: finish plan closed and merged
- `finish` merged into `main` through PR #1 (commit `43eacba`). This entry replaces the counts and pending items in the 2026-11-04 entry, which stays as history.
- 67 styles, all `verified`: Sergio approved each one by name between 2026-12-18 and 2026-12-23, in English and Spanish. All 67 have a live sample and an emblem; 11 have a full-screen demo.
- The finish chat is closed and its temporary permissions in `CLAUDE.md` are removed.
- Sergio accepted 13 styles knowing that none of their examples is a production site. They are `mid-century-modern`, `duotone`, `constructivism`, `de-stijl`, `pop-art`, `op-art`, `pointillism`, `glitch-effect`, `view-transitions`, `shader-mesh-gradient`, `particle-effects`, `liquid-metal` and `vaporwave` (a WordPress theme demo and a catalog demo).
- Not verified yet: Safari, Firefox, real phones, screen readers, contrast on the reworked samples, and some of the long sentences in the demos.
- The `research`, `web` and `review` branches are behind `main`. Each chat merges `main` into its own branch before working again.

### 2026-12-25: alternative styles merged and verified
- `research` and `web` merged into `main`: 13 underground and alternative styles (`acid-graphics`, `indie-web-revival`, `lain-web`, `metalheart`, `neo-gothic`, `net-art`, `pc-98`, `punk-zine`, `scene-myspace`, `seapunk`, `silicon-dreams`, `terminal-ui`, `weirdcore`), each with a live sample and an emblem.
- 80 styles, all `verified`. Sergio approved the 13 as a set after looking at them.
- The licenses of the images and fonts in the new samples were checked at their source records and are in `ATTRIBUTION.md`.
- `global-village-coffeehouse` and `cyberdelia` stay in the census: they did not reach two clear real sites.
- Known weak points: `metalheart` rests on two archives and a recreation; the second example of `seapunk`, `punk-zine` and `terminal-ui` and the third of `neo-gothic` are weak; no native speaker has read the Japanese in `pc-98` and `lain-web`.
- Not verified yet: Safari, Firefox, real phones and screen readers.

### 2026-12-26: first version published
- The site is live at https://style-dex.vercel.app (Vercel Hobby, root directory `web`, `NEXT_PUBLIC_SITE_URL` set). Every push to `main` publishes.
- The 67 older samples were rebuilt so that each is the same page as its picture. Sergio approved their design; their new Spanish texts are still a draft.
- The browser tests in `web/e2e/` run on every push and pull request (`.github/workflows/tests.yml`): Chromium, Firefox, WebKit and emulated phones. This replaces "not verified yet: Safari, Firefox" above only in part: Safari itself, real phones and a real screen reader are still untested.
- Branches: work happens in short branches from `dev`, merged into `dev` by pull request or by Sergio. `main` is what is published and only receives `dev`, by pull request with the tests passing and with a merge commit, never squashed, so the two branches do not drift apart.

### 2026-12-26: renamed to Stylonym
- Reason: styledex.games, a catalog of video game art styles, already uses the name StyleDex. Sergio chose Stylonym ("style" plus "-onym", name).
- On that day `.com`, `.dev` and `.design` were unregistered and no product with the name was found; an old fashion blog and an Instagram account use it. Registered trademarks were not checked.
- `research/` and `briefs/` keep the old name because they record how the project was made. The logo is the same.
- The address is https://stylonym.vercel.app, and style-dex.vercel.app redirects to it. `NEXT_PUBLIC_SITE_URL` in Vercel must hold the new address; its type is Config, because it is public.
- For search engines: every page names its canonical address, style titles say what the page answers, and the root address carries the site name as structured data.

### 2026-12-29: layout and hierarchy, pilot with five styles
- A friend of Sergio's asked for layouts and information hierarchy, because a hero differs from one style to the next. Sergio approved a pilot: `bauhaus`, `neubrutalism`, `minimalism-swiss`, `editorial-layout` and `y2k`.
- It lives inside each style, not in a section of its own: optional field `composition` (first screen, what is seen first, structure, wireframe). It appears on the style page, in the brief and in the comparison. Leave it out where it does not apply, such as a cursor effect.
- Its text must rest on the entry's own examples and sources (`based_on`), and it has its own `status`: the pilot texts are a draft until Sergio reviews them in both languages. The entries themselves stay `verified`.
- A wireframe is data: blocks with a role on a grid of 12 columns, without colors or type.

**Idea for later, not started: wireframes as a section of their own, combined with a style.** Sergio's idea: a person picks a wireframe, picks a style and sees a preview of the page they want. What is already in place for it: wireframes share one vocabulary of roles and hold no style. What is missing:
- wireframes that belong to no style (landing page, shop, portfolio, article, dashboard);
- a renderer that turns each role into real HTML dressed by the style. The samples in `web/samples/` style a fixed page, so check with two or three styles whether their CSS can be reused before promising all 80;
- a way out: a combined brief for an agent, and maybe the HTML.
Decide after the pilot.

### 2026-12-29: mixer prototype (branch `site/mixer`, not published)
- `/<locale>/mix/`: three page wireframes (landing, shop, portfolio) by three styles (`bauhaus`, `neubrutalism`, `y2k`), with a live preview, a phone width and a combined brief. Nothing links to it and it is `noindex`.
- Finding: a sample's own CSS is tied to its page and cannot be reused, but the `.site` tokens every style already has can. Colors, type and borders therefore work on any wireframe at no cost. What makes a style recognizable (drawings, chrome, pressed buttons) needs a short outfit written by hand; the three here take between 80 and 110 lines of CSS each.
- The wireframe arranges the first screen by default, and a selector lets the style do it (Sergio approved phase 4 on 2026-12-29). The styles' arrangements are written by hand from their `composition`: the drawing there is too coarse to place real text.
- The mixer copies the page as one HTML file (Sergio asked for it on 2026-12-29). Its CSS comes from the source files, not from the compiled ones, whose class names are unreadable. Only PC-98 uses pictures from stylonym.vercel.app; a page copied in that style needs them downloaded before it is published.
- The mixer's brief gives one grid, the page's, and says that it wins over the style. With both grids in it, an agent had to choose between two places for the title. The style's own `composition` goes along only when the style arranges the first screen, and without its cells.
- Sergio decided to develop the whole feature on `site/mixer` and publish it only when it is reasonably complete. Plan: `docs/mixer-plan.md`.
- Sergio decided that each style recommends 2 or 3 wireframes, and that the others say they may not look as good while still being made as good as possible. The choices in `data/pairings.json` are a draft by Claude, drawn from each style's `use_when` and `avoid_when`.
