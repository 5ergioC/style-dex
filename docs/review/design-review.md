# StyleDex design and product review

Reviewed 2026-11-12 on branch `review`, against a local static build (`web/out`, 67 styles, all `draft`). Screenshots are in `docs/review/img/` (`before/` is the full matrix, `after/` the Tier 1 fixes). Every measurement below was taken in headless Chrome 157 unless marked otherwise.

## Requests

**For the research chat (`data/`, `research/`)**

1. Replace the weak "real examples". 13 of 129 examples are daisyUI trend demos, which are one admin template recoloured per style, and 21 example notes say in their own words that the example is a demo, a concept or no longer shows the style (Art Deco's first example is a site that "has probably been redesigned since"). Each style needs at least one production site where the style is plainly visible today.
2. Move research working notes out of reader-facing fields. `origin.note` and `provenance.note` are shown on the page and carry text such as "year_start 1925 is that exhibition, not the start of the style" and "Phase B entry written from the Phase A census". Either reword them for readers or add an internal-notes field (schema change, see Sergio's list).
3. Trim the tag vocabulary. There are 269 distinct tags for 67 styles; most are used once, so the Tag filter is a 269-option select that rarely returns more than one style.
4. Fill the gaps: 16 styles have no swatches and 23 have no `origin.year_start`.
5. Styles the references list that are in neither `data/styles` nor `research/census.json`: HUD / sci-fi FUI, spatial UI (visionOS), e-ink / paper UI, organic or biophilic design, data-dense dashboard, horizontal-scroll layout, isometric illustration, monochrome. Already in the census and worth promoting first because two references feature them: dark mode, terminal / CRT UI, micro-interactions, marquee, Metro.

**For Sergio**

1. Set `NEXT_PUBLIC_SITE_URL` on Vercel before sharing any link. Without it `og:image` resolves to `http://localhost:3000/social-card.png` and the links in `llms.txt` stay relative, so the LinkedIn preview would have no image.
2. Decide the Tier 2 proposals below (each one is a look or structure change, so none is implemented).
3. Schema: an internal notes field (request 2 above) and a per-example `thumbnail` or `shows_style: strong | partial` flag would let the site rank and present examples honestly.
4. `web/NOTES.md` still says the tag filter is disabled; it is live. The web chat should correct it.
5. `docs/review/img/` is 14 MB. Prune it before the repo goes public if that weight bothers you.

**Questions only Sergio can answer**

1. Who is the LinkedIn post for: designers, developers who prompt agents, or recruiters? The hero should be written for that one reader. Recommended: developers who prompt agents, because that is the part no reference site does for free.
2. Is it acceptable to launch with 0 of 67 entries verified? Recommended: verify 8 to 10 flagship styles first and say "10 verified, 57 in draft"; a catalog that is 100% draft reads as unfinished.
3. Does "try this style on the whole site" stay a headline feature? Recommended: yes, and show it on the home page, since it is the most memorable thing here.

## Verdict

1. The idea is sound and the craft is real: 67 hand-built emblems and live samples with no third-party images is more than any free reference offers, and the per-style Markdown is good enough to hand to an agent as is.
2. The site does not sell it. The home page says "Web design styles" and shows a filter form; nothing in the first screen says why this beats a list, and on a phone no style is visible until 900 px down.
3. Honesty signalling has tipped into self-sabotage: 67 red "Draft" badges, a draft banner on every page and example notes that admit the example is weak.
4. "Real examples" is the weakest assumption. The samples carry the product; the examples are text links at the bottom of a long page, and a fifth of them are not convincing.
5. Ship after fixing the home page, the mobile gallery and the draft noise. Everything else can follow. Confidence: high on 2 and 3 (measured), medium on 4 (I read the notes, I did not open all 129 links).

## What is genuinely good

- The emblems. Each card reads as its style at 280 px wide, and they are consistent in size and framing across all 67 (`before/gallery-en-light-1280.jpg`).
- Sample isolation works. Trying neubrutalism restyles the shell while every emblem keeps its own look (`before/try-neubrutalism-gallery-en-1280.png`).
- The shell passes WCAG AA contrast everywhere I measured, light and dark: 0 text nodes under 4.5:1 across gallery, style page, compare, pick and about.
- No horizontal scroll at 375 px on any of the 28 phone screenshots, and no console errors on any of the 56 matrix pages.
- Spanish reads naturally. In 12 entries across all six kinds I found no calques and no leftover English; `i18n:scan` reports 0.
- URLs carry state: `?q=cristal&kind=effect`, `?s=a,b,c` and `?mood=calm&complexity=high` all restore correctly on load.
- The per-style Markdown (`/styles/liquid-glass.md`, 5.5 KB) has a prompt, tokens, CSS hints with fallbacks and a checklist. It marks its own uncertainty ("[unverified per browser]").
- Reduced motion is respected: kinetic typography runs 1 animation normally and 0 under `prefers-reduced-motion`.

## The ten problems that matter most

Ranked by impact over effort.

### 1. The home page does not say what this is or why it is better

- **Evidence:** `before/gallery-en-light-1280.jpg`. The first screen is the title "Web design styles", one grey sentence and a search form. The words "agent", "live" and "brief" appear once, in 18 px grey text.
- **Why it matters:** this is the screen a LinkedIn visitor judges in ten seconds. A Pinterest board also shows "web design styles".
- **Fix (Tier 2):** a hero that states the claim and proves it: one line ("Name the look. Hand your agent the brief."), three proof points with numbers (67 named styles, a live sample for each, a brief an agent can read) and one emblem switching styles. Filters move below it.

### 2. On a phone the gallery opens with a form, not with styles

- **Evidence:** `before/gallery-en-dark-375.jpg`. The first card starts about 900 px down on an 812 px screen; search, six checkboxes and two selects come first.
- **Why it matters:** the emblems are the best asset and a phone visitor sees none of them.
- **Fix (Tier 2):** keep search visible, collapse Kind, Tag and Era behind one "Filters" button under 768 px, and show the active count on it.

### 3. Draft signalling is so loud it undermines the content

- **Evidence:** 67 of 67 cards carry a red monospace "Draft" badge; every style page repeats it as a badge and as a banner (`before/artdeco-en-light-1280.jpg`); Compare shows it three more times.
- **Why it matters:** a label that is on everything carries no information, and red reads as an error. Visitors will conclude the site is unfinished, not that it is careful.
- **Fix (Tier 2, needs Sergio):** one sentence under the gallery title ("All 67 entries are drafts awaiting review. What that means") linking to About, no badge on cards while everything is draft, and a neutral grey badge on the style page. Bring the badge back to cards once some entries are verified, on the verified ones.

### 4. "Real examples" are weak and buried

- **Evidence:** data count above (13 daisyUI demos, 21 self-admitted weak notes, 84 of 129 labelled "License: Proprietary"). On the page they sit after Traits, Palette, Use when, Ratings, Origin, Prompt, Tokens and Checklist, about 2,900 px down (`before/artdeco-en-light-1280-lower.jpg`), as text links.
- **Why it matters:** "real examples" is in the product promise. A designer wants to see the style in the wild before trusting the description.
- **Fix:** research replaces the weak ones (request 1). Tier 2: move examples directly under the live sample and present them as link cards with the domain and a one-line "what to look for". "License: Proprietary" on a link to someone's site is confusing; show the license only when something licensable is shown.

### 5. Gallery cards are walls of text in a flat alphabetical list

- **Evidence:** `before/gallery-en-light-1280.jpg`. Summaries average 240 characters (max 331), so cards run 5 to 7 lines and rows have ragged heights. The page is 10,412 px tall. Order is alphabetical, so "Anti-design" is the first thing anyone sees.
- **Why it matters:** people scan pictures and names; the summary belongs on the style page. Alphabetical order hides the fact that there are six kinds.
- **Fix (Tier 2):** clamp the summary to two lines, lead with a curated row ("Start here": 6 distinctive styles), and offer a "group by kind" view with headings.

### 6. Compare starts as a dead end and does not line things up

- **Evidence:** `before/compare-en-light-1280.jpg` is three selects reading "None" and the sentence "Choose at least two styles". Each select has 67 options. With three styles chosen the text blocks have different heights, so Palette in column 1 sits beside Traits in column 3 (`after/compare3-en-light-1280.jpg`).
- **Why it matters:** comparing is a headline feature and nobody discovers it from an empty form.
- **Fix:** Tier 1 done for traits (bullets instead of a run-on sentence). Tier 2: offer three ready-made comparisons in the empty state (glassmorphism vs liquid glass vs neumorphism; brutalism vs neubrutalism; halftone vs dithering vs pointillism), align rows with subgrid, show swatches, and add "Compare" to gallery cards.

### 7. The agent files are good one at a time and unusable as a whole

- **Evidence:** `styles.json` is 927 KB (264 KB gzipped), roughly 230,000 tokens, more than most agents can load. `llms.txt` is 20 KB and its links are relative unless the env variable is set. The Markdown does not include or link the sample CSS, which is the one artefact that actually reproduces the style.
- **Why it matters:** an agent that needs "which styles exist and which fits" has to read 20 KB or 927 KB; there is nothing in between.
- **Fix (Tier 2, small):** add `/styles/index.json` (slug, name, kinds, moods, ratings, one-line summary, URL of the `.md`; about 25 KB), state the size of `styles.json` in `llms.txt`, and add a "Reference implementation" link in each `.md` to that style's sample CSS on GitHub. Cut nothing from the `.md`.

### 8. The style page puts the useful things last and leaks research notes

- **Evidence:** the prompt starts about 2,300 px down and tokens about 2,700 px down on a 4,552 px page. Origin shows internal notes to readers: "year_start 1925 is that exhibition, not the start of the style", "Spanish spelling: FundéuRAE recommends…" (`before/artdeco-en-light-1280.jpg`). Provenance says "Phase B entry written from the Phase A census".
- **Why it matters:** the two audiences want the sample, the prompt and the examples. History and provenance are footnotes.
- **Fix:** Tier 1 done for the parts that were plain bugs (swatches stacked in a column, traits looked like disabled inputs, "Related styles" label printed twice). Tier 2: reorder to sample, prompt and tokens, examples, traits and palette, use and avoid, then origin, sources and provenance in a collapsed "About this entry".

### 9. Search engines and link previews get almost nothing

- **Evidence:** before the fix every style page had `og:title` "StyleDex" and the generic description; the home `<title>` was "StyleDex". There is no `sitemap.xml`, no `robots.txt` and no canonical link. One social image serves all 142 pages.
- **Why it matters:** 67 named styles in two languages are 134 pages people search for by name. Shared links all look the same.
- **Fix:** Tier 1 done for titles and per-style social text. Tier 2: sitemap and robots (needs the final domain), canonical and `x-default` links, and a generated social image per style from its emblem.

### 10. Pages are heavier than they look

- **Evidence:** gallery HTML is 665 KB (174 KB gzipped) with 3,498 DOM nodes; Pick is 655 KB; Compare is 485 KB while showing an empty form, because every sample ships in the page. The build is 53 MB for 1,316 files.
- **Why it matters:** fine on desktop, slow to parse on a mid-range phone, and the gallery is the landing page. Not measured on a real device.
- **Fix (Tier 2):** load Compare samples on selection, and check what in each card repeats (inline SVG emblems are the likely bulk) before deciding on `content-visibility: auto` for cards below the fold.

## Smaller issues

- The 404 page is the unstyled Next.js default with no header or way back (`before/404-en-light-1280.png`).
- Tag filter: a 269-option select; replace with the 15 most used tags or remove it.
- Text is small: on the gallery 70 nodes are 12 px and 75 are 13 px (kinds line, badges, hints); on a style page 37 nodes are 13 px. Raise the floor to 14 px.
- "All styles" back link is 16 px tall and "Markdown for agents" 20 px; both are under the 24 px minimum target.
- Checkboxes are 18 px; the label is clickable, so this passes, but the row is tight on touch.
- The try-style banner covers card text at the bottom centre and has no close without undoing (`before/try-neubrutalism-gallery-en-1280.png`).
- Only 7 of 67 styles reskin the logo; the rest fall back to neubrutalism, so trying Art Deco shows a neubrutalist mark.
- Bento Grid's sample is a single column on phones, so the style named after its grid shows no grid (`before/bento-en-light-375.jpg`).
- Era and Place stay in English on Spanish pages ("Cupertino, United States (Apple)"); known and marked `lang="en"`, but visible.
- Pick: the mood counts are announced as "Calm , 22" (stray comma in the accessible text).
- Pick results are a text list while the gallery is a grid; the same style looks like two different things.
- The home page auto-redirects by browser language with no visible hint that the other language exists beyond the select.
- Footer: fine. About: clear, but it is the only place that explains the idea, and the home page should not depend on it.
- Not exercised: clipboard output of "Copy brief for my agent" (headless Chrome has no clipboard); a real Tab-key pass (a global `:focus-visible` rule exists in `globals.css`, I did not drive the keyboard).

## Reference comparison

Addresses found by search and opened on 2026-11-12. Descriptions are what each page says about itself.

| Reference | What it is | Does better than StyleDex | StyleDex does that it does not | Worth borrowing |
|---|---|---|---|---|
| [Refero Styles](https://styles.refero.design/) | Beta gallery of "2,000+ AI-readable design systems" extracted from real product sites (Linear, Vercel, Raycast), each a DESIGN.md | Real brands with screenshots; Trending, Popular and Newest sorting; an MCP connection | Names the style itself, not a brand; explains origin and when to avoid it; fully open data | Mood chips above the grid ("Dark mode SaaS", "Brutalist portfolio"); a one-line mood per card instead of a paragraph |
| [MotionSites](https://motionsites.ai/) | Library of copy-and-paste prompts for animated landing pages, with a paid "Unlimited" tier; pricing not shown on the home page | Sells an outcome ("build landing pages in minutes"); category chips by use (Hero, SaaS, Portfolio) | Free; explains the style instead of handing over an opaque prompt; sources cited | Outcome-first headline; filter by what you are building |
| [Awwwards](https://www.awwwards.com/websites/) | Award gallery of live sites with facets for category, about 60 tags, technology, font and colour | Thousands of real production sites; filter by colour and font | A stable, defined vocabulary; Awwwards tags mix styles, page types and tools | Link each style to an Awwwards tag search as a source of live examples (Parallax, Retro, Flat Design, Minimal, Typography exist as tags) |
| [HTMLrev](https://htmlrev.com/) | Directory of free HTML templates grouped by 17 frameworks; no style filters | Things you can download and use today | Everything about style; HTMLrev has no style axis at all | Little. It is a template list, not a style reference |
| [Superdesign styles encyclopedia](https://www.superdesign.dev/styles) | 10 styles, each with a definition, a CSS and Tailwind recipe, live examples, "when not to use it" and trend data from its own generations | Trend data per style; a full copyable recipe; an interactive card on the index | 67 styles against 10; two languages; art movements, effects and layouts; no product funnel | A "how common is it" signal; a complete recipe block, not hints |
| UI/UX Pro Max (local `styles.csv`, 84 rows) | A dataset for agents: styles plus landing and dashboard patterns | Covers product patterns (dashboards, conversion pages) | A site people can look at; live samples; sources and honesty about drafts | Its dashboard and landing-pattern rows as a future "patterns" kind |

The closest competitor is Superdesign, which has the same page anatomy with a sixth of the breadth. Refero is the one to watch: it answers "make it look like Linear", which is the question many people actually have, and StyleDex has no answer to it.

## Prepared changes

### Tier 1, implemented on `review` (one commit each)

| Commit | Change | Evidence |
|---|---|---|
| `31cb2b3` | Result count read "1 of 67 style"; now "1 of 67 styles" (and "1 de 67 estilos") | `before/gallery-sharedurl-en-light-1280.png`, `after/count-grammar-en-light-1280.png` |
| `0191ff8` | "Related styles" appeared as section title and row label; the row now says "See also" / "Ver también" | `before/artdeco-en-light-1280-lower.jpg`, `after/related-label-en-light-1280.png` |
| `3829b1b` | Palette swatches stacked in a column and traits rendered as 13 px grey boxes because `.sec ul` outranked both rules; swatches are a row, traits are readable | `before/artdeco-en-light-1280.jpg`, `after/traits-palette-en-light-1280.png`, `after/traits-palette-es-dark-375.png` |
| `d3540ef` | Compare joined traits into one sentence; now a bullet list | `before/compare3-en-light-1280.jpg`, `after/compare3-en-light-1280.jpg`, `after/compare2-es-dark-375.png` |
| `2083dc7` | Style pages get their own `og:title`, `og:description` and Twitter tags; home `<title>` is "StyleDex · Web design styles" | checked in the built HTML |

`npm run build` passes (i18n check: 232 keys match) and `npm run i18n:scan` reports 0 English texts on Spanish pages.

### Tier 2, proposed only

In the order I would do them:

1. Home hero that states and proves the claim (problem 1). **Implemented 2026-11-13 after Sergio approved it:** headline, one sentence with the live style count, two actions and three real emblems fanned like the logo, each linking to its style. See `after/hero-en-light-1280.png`, `after/hero-es-dark-1280.png`, `after/hero-en-dark-375.png` and `after/hero-es-light-375.png`. On phones the hero adds height above the gallery, so proposal 2 matters more now: the first gallery card starts about 1,400 px down.
2. Collapsible filters on phones (problem 2). **Implemented 2026-11-13 after Sergio approved it:** under 960 px search stays visible and Kind, Tag and Era sit behind a "Filters" button that shows how many are active; "Clear filters" stays outside it. The first gallery card on a 375 px screen moved from about 1,370 px to 992 px. Wide screens are unchanged. See `after/mobile-filters-closed-en-dark-375.png`, `after/mobile-filters-open-es-light-375.png`, `after/mobile-filters-active-en-light-375.png` and `after/mobile-filters-closed-en-light-768.png`.
3. One draft notice instead of 67 badges (problem 3).
4. Card diet and a curated first row (problem 5).
5. Style page reorder, examples as cards (problems 4 and 8).
6. Compare presets and aligned rows (problem 6).
7. `/styles/index.json` and sample CSS links for agents (problem 7).
8. Sitemap, robots, canonical, per-style social image (problem 9), once the domain is final.
9. Branded 404, 14 px text floor, trimmed tag filter.

On the name and the metaphor: "StyleDex" works and is easy to say in both languages. The card fan works in the logo, but nothing on the site behaves like a deck: entries have no number and you cannot flip through them. Numbering entries (No. 014) and adding previous and next on style pages would make the name mean something. Confidence: medium; this is taste.

## Not verified

- Screen readers, Safari and Firefox.
- Performance on a real phone; WebGL samples ran on SwiftShader only.
- Whether the 129 example links are live today. I read their notes and did not open them.
- Clipboard contents of the copy buttons, and keyboard order with a real Tab key.
- Reference details behind logins or pricing pages (MotionSites prices, Refero pricing, Superdesign's individual style pages).
