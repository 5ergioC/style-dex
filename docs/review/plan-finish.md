# Plan: finish the catalog, fix the previews, leave draft

Written 2026-11-13 by the review chat for an executor running Claude Opus 5.5. Read `CLAUDE.md`, `docs/decisions.md` and `docs/review/design-review.md` first. This plan replaces nothing in them; where they disagree with this file, they win and you tell Sergio.

## Goal

When this plan is done:

1. Every gallery preview (emblem) and every live sample looks drawn on purpose for its style. None reads as a generic AI illustration.
2. Every entry that Sergio has approved is `verified`; the rest are still `draft` with a written reason.
3. The site as a whole looks finished at 1280 px and 375 px, light and dark, in English and Spanish.

## Not in this plan

New styles, the remaining Tier 2 proposals in `design-review.md` (compare presets, agent index, sitemap), deployment, and any change to `schema/`. If one of these blocks you, stop and ask.

## Decisions Sergio must make before you start

Ask the open ones once, together, using the `grilling` skill. A recommendation is given for each; decision 2 is already settled.

**Answered by Sergio (2026-11-13 and 2026-11-14):** 1, work in `style-dex-finish` on branch `finish`; 2, settled; 3, batches of 8 to 10, flagship styles first; 4, the local review page; 5, proposal 3 (one notice, neutral badge, "Verified" mark only on verified entries). Also: emblems became rendered mini pages with public-domain or CC0 images (approved by Sergio), and he approved the after contact sheet. On 2026-11-15 he agreed to use ThreeUI (threeui.com, MIT repo github.com/MengTo/threeui) as an example and source for the 3D entries (webgl-3d-scene, and particle-effects or liquid-metal if it has fitting components) when their batch comes up. It is not a seventh reference site, and its code is not imported: samples stay raw WebGL without three.js. On 2026-12-16 he agreed to use godly.website and land-book.com as places to find production examples (the entry links the original site, not the gallery) and fontinlogo.com to check which typefaces a cited brand uses. None of them is a reference site or a source in an entry.

**Sergio's answers of 2026-12-16 (batches 2 to 7):** demo examples stay, labelled as demos (the schema label is the main chat's change); weak examples keep a note that says so; seed-derived traits stay, with provenance declared. Entries whose examples are only demos may be verified, except cybercore, mid-century-modern, constructivism, duotone, glitch-effect and webgl-image-distortion; when one is verified, its examples must say that no production site was found (added per entry at verification time). Spanish: English names for mid-century modern and anti-design; "Semitono" for halftone (Spanish Wikipedia); "Dithering" with "tramado" as an alias; "modernismo" kept as an alias of art nouveau because Britannica, already a source, records the Spanish regional name; "canvas infinito" and "Neo-Y2K" removed; "degradado de malla" kept as an alias. The Frutiger Aero Archive is cited as a source, not re-checked as an example. Next in web/: redo the samples that read as another style, then home-made 3D hero prototypes with the emblems (no React Bits code: Commons Clause), then per-style code in other stacks, marked unverified. Nothing becomes verified until Sergio names the slugs; vaporwave waits for a new emblem.

1. **Where you work.** The work touches `data/` (research chat), `web/` (web chat) and needs both in one head. Recommended: one new worktree `style-dex-finish` on branch `finish`, cut from `main` after `review` is merged, owning `data/`, `web/` and `docs/review/` while the research, web and review chats stay idle. This needs a line in the root `CLAUDE.md`, which only Sergio or the main chat may add.
2. **Reference sites (settled 2026-11-13).** There are six and no more: Refero Styles, MotionSites, Awwwards, HTMLrev, Superdesign's styles encyclopedia and UI/UX Pro Max. Their addresses and what each one is are in the comparison table in `design-review.md`. Do not ask Sergio for more.
3. **Verification in batches or all at once.** Recommended: batches of 8 to 10, flagship styles first, so the site can say "10 verified" early.
4. **How Sergio reviews.** Recommended: the local review page in Workstream C, not the 1,679-line `research/review-sheet.md`.
5. **The draft badge once some entries are verified.** Recommended: proposal 3 in `design-review.md` (one notice, neutral badge, a "Verified" mark only on verified entries).

## Order of work

Workstream A, then B, then C, then D. A and B change how entries look; Sergio should review entries (C) only after they look right, so he reviews each one once.

Commit in small steps with the repo's message style (`web: ...`, `data: ...`, `docs: ...`). `npm run build` inside `web/` before every commit that touches `web/`; `npm run validate` before every commit that touches `data/`. Push only your own branch.

## Workstream A: redo the weak previews

### What is wrong

Sergio's words: several previews look machine-made, especially Ukiyo-e, Vaporwave and the scroll ones. The review chat looked at all 67 emblems on one contact sheet at about 290 px wide. Three patterns explain most of it:

- **A diagram of the idea instead of the look.** The interaction and scroll emblems draw a curve, a mouse icon, a dashed line between two boxes. That explains the technique; it does not show what a site using it looks like.
- **Grey bars standing in for content.** About a dozen emblems are white cards with grey lines, so they read as the same wireframe in different colours.
- **The same motifs repeated.** A sun over a horizon appears in six emblems (Duotone, Synthwave, Vaporwave, Parallax scrolling, WebGL image distortion, Ukiyo-e). Blue-to-purple gradients carry four more. A glowing cube stands for 3D.

### Verdict per emblem

Judged from the contact sheet only; confirm each one yourself at 240 px and 560 px before changing it. If you disagree with a verdict, say why in your report and follow your own judgment.

**Redo (19):**

| Slug | Problem seen |
|---|---|
| `ukiyo-e` | Named by Sergio. The wave is crude and cropped; nothing says woodblock print (no flat colour planes with keyline, no bokashi gradation, no paper grain) |
| `vaporwave` | Named by Sergio. Sun and grid, nearly the same picture as Synthwave; no vaporwave signs (statuary, old OS windows, Japanese type, pink and teal) |
| `synthwave-outrun` | Fine alone, but must be told apart from Vaporwave at a glance; redo the two together |
| `parallax-scrolling` | Named by Sergio as a scroll one. Stock layered mountains with a sun |
| `scroll-driven-animation` | Named by Sergio as a scroll one. Three blank white cards and a progress bar |
| `smooth-scroll` | Named by Sergio as a scroll one. An easing curve and a mouse icon: a diagram |
| `view-transitions` | Two gradient boxes and a dashed line: a diagram |
| `webgl-3d-scene` | Purple glowing cube on a grid floor |
| `webgl-image-distortion` | Another sunset; the distortion is barely visible |
| `duotone` | A sun over a hill; duotone needs a photo-like subject with two inks |
| `collage` | Flat rectangles; no cut-outs, torn edges or tape, which the entry lists as traits |
| `card-based-layout` | Grey wireframe cards |
| `material-design` | Blank white cards; only the FAB says Material |
| `fluent-design` | A generic blurred panel; could be Glassmorphism |
| `liquid-metal` | A flat ring with a thin chrome edge; no flowing metal |
| `art-nouveau` | A thin arch and a vine; too sparse to read as Art Nouveau |
| `custom-cursor` | An abstract circle and bars; no pointer is visible |
| `split-screen-layout` | Reuses the sun motif; the split itself is weak |
| `cybercore` | A window and a planet; reads as generic sci-fi |

**Keep (48):** `anti-design`, `art-deco`, `ascii-rendering`, `aurora-ui`, `bauhaus`, `bento-box-grid`, `broken-grid-layout`, `brutalism`, `classic-mac-ui`, `claymorphism`, `constructivism`, `cyberpunk-ui`, `de-stijl`, `dithering`, `editorial-layout`, `flat-design`, `frutiger-aero`, `glassmorphism`, `glitch-effect`, `grain-noise-texture`, `halftone`, `hand-drawn-ui`, `infinite-canvas`, `kinetic-typography`, `liquid-glass`, `magnetic-button`, `masonry-layout`, `material-you`, `maximalism-web`, `memphis-design`, `mid-century-modern`, `minimalism-swiss`, `neubrutalism`, `neumorphism`, `op-art`, `particle-effects`, `pixel-art-ui`, `pointillism`, `pop-art`, `psychedelic`, `quiet-luxury`, `retro-windows-ui`, `risograph`, `scrollytelling`, `shader-mesh-gradient`, `skeuomorphism`, `web-1-0-geocities`, `y2k`.

### Rules for a redone emblem

1. **Show the look, not the mechanism.** A stranger should name the style, or get close, from the emblem alone. For motion and scroll styles, draw one frozen moment of a believable page using it (a tall editorial page mid-scroll with layers visibly offset), not arrows or curves.
2. **Work from real examples.** Before drawing, open the entry's examples and sources and two more real instances of the style. Write down three to five visual facts that make the style recognisable (for ukiyo-e: flat colour planes, black keyline, graded sky, a cartouche, visible paper). The emblem must carry at least three. Never copy an image, trace an artwork or reuse code; the content rules in `CLAUDE.md` apply. Record what you looked at in the commit message.
3. **No shared motifs.** At most one emblem in the catalog may use a sun over a horizon, and at most one a floating cube. No blue-to-purple gradient unless the style is defined by it.
4. **No grey bars as content.** If the emblem shows interface, give it real short words, a real shape or a real image treatment.
5. **Keep the existing technique and limits.** Emblems are CSS on empty layers plus SVG where needed (`web/samples/Emblem.tsx`, `emblems.module.css`, `emblem-art.tsx`); system fonts only; no third-party images; `cqi` only inside the emblem (see `web/NOTES.md`).
6. **Check it small and next to its neighbours.** Screenshot at 240 px wide in the gallery, in English and Spanish order, and confirm it does not look like the card beside it.

### Steps

1. Save a "before" contact sheet of all 67 emblems to `docs/review/img/emblems-before.png`.
2. Redo the emblems Sergio named first (`ukiyo-e`, `vaporwave` with `synthwave-outrun`, the three scroll ones) and show him those six before continuing. His reaction calibrates the rest.
3. Redo the remaining thirteen. One commit per emblem.
4. Save `docs/review/img/emblems-after.png` and ask Sergio to approve the sheet.

**Done when** Sergio has approved the after sheet and no emblem breaks rules 3 and 4.

## Workstream B: audit the live samples and the page

Sergio finds the samples better than the previews, but nobody has looked at all 67 with fresh eyes.

1. Screenshot every style page's live sample at 1280 px and 375 px, light scheme, into `docs/review/img/samples/`. Use headless Chrome through the DevTools Protocol; the review chat's approach is described in `design-review.md`.
2. Score each sample against its own entry: does it show at least three of the entry's traits, is all text readable (4.5:1), does it hold at 375 px, and does it differ from its nearest relative (`related` in the data)? Put the table in `docs/review/samples-audit.md`.
3. Fix what fails. Known from the review: Bento Grid shows no grid on phones.
4. For every emblem redone in Workstream A, bring the sample in line so the card and the page tell the same story.
5. Take the gallery, three style pages, compare, pick and about at 1280 px and 375 px, light and dark, both languages, and fix anything that looks unfinished. Use the `design-taste-frontend` skill for judgment; the shell stays minimal and Swiss (`docs/decisions.md`).

**Done when** `samples-audit.md` has no failing row, and `npm run build` and `npm run i18n:scan` are clean.

## Workstream C: leave draft

### The rule you may not bend

`CLAUDE.md`: "never mark an entry `verified` yourself". Sergio reviews English and Spanish. You prepare, he approves, and only then do you set `status: "verified"` with his name in `review`. An approval covers the entries he named in that message and nothing else.

What the schema requires for `verified` (`schema/style.schema.ts`): at least one example, every example with `checked_at`, at least one source, a Spanish name and summary, and `review.en_reviewed_by` plus `review.es_reviewed_by`.

### Steps

1. **Fix the examples first.** `design-review.md` request 1: 13 of 129 examples are daisyUI demos (one template recoloured) and 21 notes admit the example is weak. For each entry, open every example link today, confirm the style is visible, update `checked_at`, and replace examples that fail with a production site that shows the style now. Follow the `research-integrity` skill: nothing invented, every claim traceable, anything unconfirmed marked as such. An entry with no convincing example stays `draft`.
2. **Clean reader-facing notes.** Rewrite `origin.note` and `provenance.note` where they carry working notes ("year_start 1925 is that exhibition...", "Phase B entry written from the Phase A census"). Readers should see history, not process.
3. **Settle the 35 Spanish names still marked draft** in `research/review-sheet.md`. Give Sergio the list with your recommendation and the evidence for each; he decides.
4. **Build a review page for Sergio.** A local-only route or a static HTML file under `docs/review/` that shows, per entry and side by side: emblem, sample, English and Spanish name, summary and traits, and each example as a link with its check date. One entry per screen, with a plain checklist he can answer in chat ("batch 1: all fine except art-deco, summary ES"). It must not ship in the public build.
5. **Run the batches.** Send a batch, wait for Sergio's answer, apply his corrections, then set `status` and `review` for the entries he approved, with `reviewed_at` as that day's date. `npm run validate` must pass. One commit per batch.
6. **Update the site's wording** as entries move: the count on the About page is computed from data; the draft notice and badge follow decision 5.

**Done when** every entry is either `verified` with Sergio's approval on record in the commit message, or listed in your report with the reason it stays `draft`.

## Workstream D: close

1. `npm run validate`, `npm run build` and `npm run i18n:scan` clean.
2. Update `web/NOTES.md` (it still says the tag filter is disabled) and add what you checked in a browser.
3. Final report: what changed, what stayed draft and why, what you could not verify, and "Requests" for anything outside the paths you own.

## The review chat as advisor

The chat that wrote this plan stays available. Ask it when a decision is about design judgment or about what the review found, for example whether a redone emblem reads as its style, or how to rank two candidate examples. Send a screenshot path and one specific question; it answers with a recommendation and its confidence. It does not approve verification (only Sergio does) and it does not decide anything in `docs/decisions.md`.

Do not ask it, or Sergio, for facts you can look up.

## Risks

- **Redoing an emblem into a different cliché.** The six-emblem checkpoint with Sergio in Workstream A exists to catch this early.
- **Sergio's time is the bottleneck for Workstream C.** 67 entries in two languages is hours of reading. Batches and the review page are there to make it possible; do not shorten his review by pre-approving anything.
- **Examples rot.** A link checked today can change next month. `checked_at` records the day; the notes should say what was seen.
- **Scope creep.** New styles and new features wait for a later plan.
