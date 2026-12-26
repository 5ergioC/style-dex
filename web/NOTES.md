# web/ notes

The StyleDex site: Next.js App Router, static export (`output: "export"`), React, TypeScript, Zod, CSS custom properties. No backend, no analytics, no third-party scripts or fonts.

## Run

```bash
cd web
npm install
npm run dev        # http://localhost:3000
npm run build      # i18n:check, then writes web/out
npm run i18n:check # fails if en.json and es.json differ in keys or {placeholders}
npm run i18n:scan  # after a build: English text on /es pages outside code and lang="en" passages
npx serve out      # or any static server pointed at web/out
```

`npm run build` reads every file in `../data/styles/`, validates it with `../schema/style.schema.ts` and fails on any mismatch or unknown `related`/`derived_from` slug (`lib/styles.ts`). After `next build` it runs `scripts/flatten-segments.mjs` (see below).

## Browser tests

```bash
npx playwright install firefox webkit chromium-headless-shell   # once per machine
npm run build && npm run test:e2e
```

`e2e/` runs against `web/out` in Chromium, Firefox, WebKit, an emulated iPhone and an emulated Android phone: every style page, trying and removing every style, the demos, and the main pages. `a11y.spec.ts` (Chromium only) runs axe (WCAG 2.2 A and AA) and keyboard and announcement checks. WebKit is Safari's engine, not Safari, and none of this replaces a real phone or a person using a screen reader. `.github/workflows/tests.yml` builds the site and runs the same suite on every pull request and on every push to `dev` and `main`.

## Deploy (Vercel)

- Project root directory: `web`. Framework preset: Next.js. Build command: `npm run build`. Output directory: `out`.
- Only `web/node_modules` is needed: `next.config.ts` aliases the `zod` import in `../schema` to web's own copy, and `turbopack.root` is the repo root so `../schema` and `../data` are readable.
- Optional env `NEXT_PUBLIC_SITE_URL` (for example `https://style-dex.vercel.app`, no trailing slash) makes links in `llms.txt`, `styles.json`, the agent briefs and `sitemap.xml` absolute. Unset, they are relative, and `robots.txt` does not name the sitemap.
- `public/google46e8e010e4e6b566.html` proves to Google Search Console that Sergio owns the site. Keep it: without it the site loses its verification. Vercel serves `.html` files of a Next export without the extension, so `vercel.json` answers at the address Google asks for.
- `vercel.json` also sets the security headers: no other site can show this one in a frame, and pages cannot use the camera, microphone or location. The test server (`e2e/serve.mjs`) sends the same headers.
- `/` is a static page that picks `en` or `es` from the browser language, with plain links as fallback (static export has no server redirects).
- `scripts/flatten-segments.mjs` exists because Next 16 writes per-segment prefetch files as nested folders while the client asks for dotted file names; without it every client prefetch 404s on a plain static host. Remove it if a later Next version fixes this.

## Layout

| Path | What |
|---|---|
| `app/(site)/[locale]/` | Gallery, `styles/[slug]`, `styles/[slug]/demo`, `compare`, `pick`, `about` |
| `app/styles.json`, `app/llms.txt`, `app/styles/[file]` | English machine-readable outputs (`/styles.json`, `/llms.txt`, `/styles/<slug>.md`) |
| `app/sitemap.ts`, `app/robots.ts` | `/sitemap.xml` (every page in every language) and `/robots.txt` |
| `app/(site)/[locale]/{llms.txt,styles.json,briefs/[file]}` | The same per language for every non-English locale: `/es/llms.txt`, `/es/styles.json` (one-language records, English fallback per field), `/es/briefs/<slug>.md` |
| `lib/` | Data loading, i18n (Intl plurals, dates, lists, collation, `localize()` for string-or-`{en, es}` notes), derived fields, briefs, machine outputs |
| `messages/<locale>.json` | UI strings. Add a language: new JSON file plus one line in `lib/i18n.ts`. Missing keys fall back to English |
| `samples/Template.tsx` | The one shared sample (hero, card, button, type specimen, form field) |
| `samples/<slug>/sample.module.css` | One per style. `.root` restyles the template; `.site` sets the same tokens on `<body>` for "try this style". A fix that only the site needs goes in a second `.site` block after the shared one, so the sample keeps its look |
| `samples/registry.ts` | Maps slugs to samples; optional `Decor` component for what CSS cannot draw (`samples/<slug>/Decor.tsx`) |
| `samples/<slug>/words.ts` | The sample's own words in English and Spanish, over the template's shared ones. Compare shows the shared words so that styles can be judged on the same text |
| `samples/Emblem.tsx`, `samples/emblems.module.css` | The flagship piece on gallery cards and picker results: one small composition per style, not the sample. The styles listed in `RENDERED` show a rendered mini page (below); a new style without one gets a generic emblem from its swatches and first trait |
| `emblems/src/<slug>.html`, `scripts/render-emblems.mjs`, `public/emblems/<slug>.webp` | Rendered emblems: a 960x600 page written in the style, rendered by headless Chrome (DevTools Protocol, SwiftShader for WebGL pages via `emblems/src/gl.js`) to WebP. Run `node scripts/render-emblems.mjs [slug ...]` and then `npm run emblems:thumbs` by hand after editing a page, and commit the WebP files; the site build does not need Chrome. Images in `emblems/src/img/` are public domain or CC0, each credited in the entry's `sources` and in `ATTRIBUTION.md` |
| `samples/demos/<slug>/Demo.tsx`, `samples/demos/registry.ts` | Full-screen demos at `/styles/<slug>/demo/`, for 11 styles whose effect needs a whole page |
| `public/sample-img/` | Photos and artworks used inside samples; public domain or CC0, credited in `ATTRIBUTION.md` |
| `public/` | Copies of `../brand` files: `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `social-card.png`. Re-copy when the brand changes |
| `components/Logo.tsx`, `lib/brand.ts` | The header logo: `brand/mark-themable.svg` inlined (read at build time) with `brand/skins.css`, sized by `--sx-size`. Icons, manifest and Open Graph metadata |
| `AGENTS.md` | Written by `next dev` (Next.js agent rules); committed so the tree stays clean, as the file itself recommends |
| `components/SiteFooter.tsx`, `app/(site)/[locale]/about/` | Footer (brand with the tried style's skin, Explore, Project, For agents, bottom bar) and the about and credits page. GitHub links come from `lib/links.ts` |
| `samples/webgl-3d-scene/stage.ts`, `ShaderStage.tsx` | The lazy WebGL runner that the four WebGL samples share |

Isolation: CSS Modules scope every sample class, and the template's `.frame` resets all tokens, so a sample never inherits the site's or a tried style's values. A style without a sample shows the neutral template and a note.

Specificity: the template's own rules use `:where()` (`:where(.root)`, `.root :where([data-part=…])`), so a style module's `.root …` rule always wins regardless of stylesheet order. Before this, some sample rules (card backgrounds, root padding) lost silently depending on CSS chunk order. The secondary-button, `:active` and `:focus-visible` rules keep their old specificity.

WebGL samples (liquid metal, shader mesh gradient, 3D scene): the server renders an empty canvas whose CSS background is the static fallback. The shader loads on first intersection, pauses off-screen and in hidden tabs, caps devicePixelRatio, and draws one still frame under `prefers-reduced-motion`. Without WebGL the fallback stays. Shaders are written here (raw WebGL, no three.js).

## Assumptions (please review)

- **Moods** come from the schema's `moods`, recorded in all 80 entries. An entry without them gets moods inferred by keyword from its English traits and summary (`lib/derive.ts`), and the picker marks them "inferred".
- **Era filter** buckets `origin.era` free text into decades ("2007-2012 iOS" becomes 2000s, "Y2K 2000s" becomes 2000s).
- **Tech** is "CSS only" unless `tech.libraries` is non-empty. All 15 seeds are CSS only.
- **CSS hints**: the seed split hints on commas (`rgba(255`, `255`, `0.15)`). The site rejoins fragments until parentheses balance, for display and briefs only. Data is untouched.
- **Agent briefs** follow the page language with English fallback per field; kinds stay as slugs and era stays English (free text in the data).
- **Example and source titles** carry `lang`: the entry's recorded language, or English when none is recorded (the schema's default), whenever it differs from the page language. A plain-string note follows its item's `lang` the same way. `i18n:scan` reports 0 English texts on /es; it lists separately, as information, Spanish notes that quote English inline (the data has no markup to mark those quotes).
- **Era, place, provenance note** are English-only free text and render with `lang="en"` on Spanish pages.
- **Samples** are interpretations of each entry's traits, palette, motion, tokens and css hints. All colors, gradients and the skeuomorphism noise texture are written here; nothing is copied from a site. Specific calls:
  - Neumorphism: the data lists the shadow colors reversed (dark top-left); the sample uses light top-left, which matches the "light source" trait.
  - Liquid glass is a web approximation (blur, saturate, layered highlights, morphing blob). It is not Apple's material.
  - The Glassmorphism gradient was darkened from the listed swatches so white text keeps contrast. Vaporwave keeps pastels and sets dark violet text on them.
  - Brutalism and Neubrutalism use pure `#000`/`#fff` because the data asks for it.
  - Bento brand accent is a generic blue focus ring; the data gives no brand.
  - System font stacks only: no web fonts are loaded, so type is approximate (for example Futura falls back to Century Gothic or Trebuchet).
- **Entry status**: only a draft shows a badge, on cards, in Compare, on its page and in its brief. Verified is the normal case and is not shown; the About page explains the review.
- **Footer and about page**: the footer mark is a second inline copy without `<defs>` (`brandMark({ defs: false })`), so the page has one set of pattern and filter ids. "Contribute", "Licenses" and "Markdown per style" point to sections of the about page, which links CONTRIBUTING.md, ATTRIBUTION.md, LICENSE and an example brief. The about page counts entries and verified entries from the data at build time. GitHub links assume the repository is public.
- **Logo skins**: while a style is tried, the header mark takes its skin: neubrutalism, claymorphism, glassmorphism, halftone, pixel-art-ui (pixel), hand-drawn-ui (sketch) and minimalism-swiss (swiss); every other style uses the default neubrutalism skin. The map lives in `lib/skins.ts`, and the build fails if it names a slug that is not in `data/styles`. The link's accessible name is localized ("StyleDex, página de inicio"); the mark itself is aria-hidden. Skin changes cross-fade over 0.35s, and skins.css drops the transition under reduced motion. The mark's pattern and filter ids are fixed (skins.css refers to them), so only one inline mark per page.
- **Open Graph image** URLs are absolute only with `NEXT_PUBLIC_SITE_URL` set (or on Vercel, where Next falls back to the production URL); a local build shows localhost.
- **Batch 3** (ASCII rendering, cybercore, editorial layout, hand-drawn UI, quiet luxury, WebGL image distortion). ASCII: a `<pre>` redrawn about 24 times a second from a lit sphere and wave field, brighter under the pointer; the server renders frame 0, which is the fallback without script and under reduced motion; paused off-screen. WebGL image distortion: the `distort` shader ripples a CC0 flower photo around the eased pointer, with a red/blue split; the CSS fallback is the same photo; reduced motion shows it without ripple. Hand-drawn: an SVG roughness filter on border pseudo-elements only, so text stays crisp, and annotation strokes that draw in; the look follows kits like Drawably (MIT), with no code taken from them.
- **Alternative styles** (the 13 entries of `briefs/web-alt.md`). Each sample is a page of an invented owner, not a restyled hero with three cards. Shared calls:
  - A style may bring its own words: `samples/<slug>/words.ts` replaces the template's texts on that style's page, in English and Spanish. The compare page passes `sharedWords`, so there every style shows the same texts. Names of people, places, bands, sites and products are invented.
  - Each style's art comes from its own script in `scripts/art/<slug>.*`, with its usage at the top; `raster.mjs` holds shared maths. 3D pieces are headless Blender (Cycles) renders. Source photos, scans and fonts are named in the scripts and stay out of the repository, except the reduced punk zine sources in `emblems/src/img/`.
  - No web fonts. Special lettering is drawn, rendered, or outlined from SIL OFL fonts at build time. Navigation, players and webrings inside the samples are scenery: they are not links.
  - Terminal UI: the harbour watch "kittiwake" over ssh, on an exact character grid. Bars, map dots and digits are drawn as SVG cells, so a missing glyph cannot break the columns. No CRT layer: the entry calls it optional.
  - Net art: "Which window is you", a house whose windows are form controls. Everything answers in place, with no navigation, pop-ups or history entries, and a skip button passes the many controls. Its colours are browser defaults, not the green of the entry's tokens; the entry says there is no fixed palette.
  - PC-98: the invented 1993 game "Last Boat". The room is modelled in Blender, then reduced in code to 16 colours with 25, 50 and 75% patterns; pictures scale only by whole numbers.
  - Lain web: "pantry", a mail relay that somebody may have moved into. The character is original and seen from behind; nothing comes from the series.
  - Indie web revival: "Not Your Sweater", a moth watcher's page. The moths are cut from W. J. Holland's *The Moth Book*; all 88x31 buttons are drawn here.
  - Scene MySpace: an invented profile page. No existing character, site name or logo appears.
  - Weirdcore: the lost property office of the "Fernhill Building", built from altered CC0 and public-domain photos of empty places. The orange camera dates are hidden decoration and fall below 4.5:1.
  - Seapunk: "landlocked", a pool lifeguard's blog. Picking a hashtag keeps its posts and sinks the rest, in CSS only.
  - Punk zine: a spread of "BZZZT!". Black and one red; the pictures go through a simulated photocopier.
  - Neo-gothic: "Vesperal", an incense maker's shop laid out like a book of hours, with public-domain engravings, woodcuts and a psalter initial. The cross on top of the censer was removed.
  - Metalheart: "TORVANE", a 2001 form laboratory. At full width the interface shell and the sculpture are one render; numbers and callouts measure nothing.
  - Acid graphics: the club night VITRIOL. Only the display word is warped, and it is a picture.
  - Silicon Dreams: the menu of the invented CD-ROM "Orbis Somni". Rooms, wire view and pause work without client code; text never sits on the checkerboard.
- **The sample is the page in the picture.** Each live sample opens on the same page as the style's emblem: same invented brand, words, palette, type, composition and picture, with its controls working. The template's card, type specimen and email field continue that page below, so a sample is taller than its emblem. Where they differ:
  - Contrast wins over the picture. Some colours are darker than in the emblem; it shows most in glassmorphism, liquid glass, grain and flat design.
  - The style's name (the template's eyebrow) takes the place of a tag or caption.
  - Maximalism: "actually" is pink italic, not heavy black, because CSS can only style a first line on its own.
  - Everything people, shops and prices say is invented. Email placeholders use reserved example domains.
- **Interaction samples** never hide the native cursor in text zones, on touch or under reduced motion. Smooth scroll is scoped to the sample's own scroll box and passes the wheel to the page at either end, so it never traps the reader. The custom cursor leaves a ribbon (`samples/custom-cursor/cursor.tsx`, shared with its demo): a cord of points drawn as one tapering SVG path. Emblem fix on the way: `cqi` on an emblem itself resolved against the viewport, so emblem-level padding, gaps and patterned grounds now use `%` or `::before`.
- **New samples** (art deco, Bauhaus, constructivism, De Stijl, op art, pop art, pointillism, halftone, risograph, ukiyo-e, grain, liquid metal, mesh gradient, scroll-driven animation, WebGL 3D scene) follow the same rules. Calls: op art is static because the data rates it "risky"; the ukiyo-e wave is Hokusai's Great Wave from a public-domain museum image, and the cartouche reads 浮世絵 (ukiyo-e); pointillism dots are seeded-random SVG; scroll-driven uses CSS scroll timelines only and stays fully visible without support.
- **Trying a style on the whole site** (`components/TryStyle.tsx`):
  - A one-line bar sits above the header on every page: the style's name and a button that removes it. It is always in the HTML, and a script before the first paint shows it, so nothing shifts on reload. Its colours are fixed and never come from the tried style. Long names end in an ellipsis.
  - The bar's height is `--try-h` (0 when nothing is tried). Anything sticky, fixed or a full screen tall must count it: `top: var(--try-h, 0px)`, `calc(100svh - var(--try-h, 0px))`.
  - `--page-column` is a plain column the width of the content. Put it first in a skin's `--bg-image` when the pattern would run behind text; the pattern then shows only at the edges.
  - `--surface-muted` is secondary text on `--surface`; it defaults to `--muted`.
  - A line under the buttons of the style page says what trying changes: colours, type and borders, not layout or effects. It points to the live sample, or links to the full-screen demo when the style has one.
  - Removing a style from the bar moves the focus to the main content, and a status message announces both changes.

## Checked in a browser (local static server on web/out)

- Gallery filters (kind multi-select, era, search) and URL query sync. The tag filter is on: all 80 entries have tags.
- 2026-12-25 (try this style, all 80): headless Chrome compared every text colour of the site shell with the pixels behind it on seven pages, light and dark, at 1280px and 375px. 78 styles passed; the two gallery headings it flagged (hand-drawn UI, art nouveau) sit on a plain ground and were judged by eye. Applied, carried through seven pages and removed by click and keyboard for each style at 1280px and 375px, half in English and half in Spanish, with no exceptions, failed requests or horizontal overflow; layout shift on reload 0. The 23 samples whose CSS changed match their earlier screenshots. Not checked: Safari, Firefox, real phones, screen readers.
- 2026-12-25 (samples match their pictures): 67 samples reworked, each looked at beside its emblem at 1280px (English) and 375px (Spanish). All 80 style pages loaded at 1280px, 375px and 320px with no exceptions, failed requests or horizontal overflow, and no endless animation under reduced motion. Site text with each style tried was measured again as below: 78 pass, the same two headings were flagged. Contrast inside the samples was measured by script on plain text; first-line colours, gradient text and text over pictures were judged by eye. Not checked: Safari, Firefox, real phones, screen readers.
- Style page, copy buttons, "try this style" (persists across pages, samples stay isolated, undo restores the shell), Compare with 2 and 3 styles, Picker counts.
- Light and dark (system and manual), 375px phone width with no horizontal scroll, skip link and visible focus on Tab.
- 2026-12-25 (terminal-ui, net-art, pc-98, lain-web): 56 page loads in headless Chrome (home, compare, pick and the four style pages; English and Spanish, 1280px and 375px, light and dark) with no horizontal overflow or exceptions. The only failed requests are the emblems of the nine alternative styles still to be made. Text contrast measured at 4.56:1 or more in the four samples; PC-98 card text sits on a solid colour painted as a background image, so it was checked by eye. "Try this style" persists and undoes for each. No animation runs under reduced motion. Not checked: Safari, Firefox, real phones, screen readers.
- 2026-12-25 (all 13 alternative styles): 128 page loads in headless Chrome (home, compare, pick and the 13 style pages; English and Spanish, 1280px and 375px, light and dark) with no failed requests, exceptions or horizontal overflow; all 80 emblems and thumbnails load. The nine new samples were also looked at in Spanish at 850px. Text contrast measured at 4.56:1 or more, except the outlined pink letters in weirdcore (see above). Text over gradients or pictures (metalheart, Silicon Dreams, PC-98) was checked by eye and against the lightest or darkest stop behind it. "Try this style" persists and undoes for each. No animation runs under reduced motion. Not checked: Safari, Firefox, real phones, screen readers, animations in motion.
- 2026-12-25 (rework of the 13 alternative styles): 128 page loads in headless Chrome (home, compare, pick and the 13 style pages; English and Spanish, 1280px and 375px, light and dark) with no failed requests, exceptions or horizontal overflow, and the 13 again at 850px. Text contrast passes AA except the hidden camera dates in weirdcore; text over pictures was checked by eye. "Try this style" persists and undoes for each, and no animation runs under reduced motion. i18n:scan at 0. Not checked: Safari, Firefox, real phones, screen readers.
- 2026-12-23 (closing sweep): 172 page loads in headless Chrome with no exceptions, console errors, failed requests or horizontal overflow. Covers the gallery, compare, pick, about, 67 style pages and 11 demos in both languages: Spanish at 375px dark, English at 1280px light; the four main pages also at the other width.
- 2026-12-18 to 2026-12-23: every reworked sample screenshotted at 1280px and 375px. Pointer feel and animation were judged from stills, except where Sergio tried them by hand.
- 2026-11-06 (footer): about page in English and Spanish at 1280px and 375px with no horizontal scroll; footer columns stack on phones; the footer mark follows the tried style like the header; i18n:check and i18n:scan at 0.
- 2026-11-06 (batch 3): six samples screenshotted; ASCII frames change live and stay still under reduced motion; the distortion image changes under the pointer and not under reduced motion (Chrome DevTools Protocol screenshots). Gallery neighbours of the six new cards checked in English and Spanish order. Logo skin map now `hand-drawn-ui` to sketch, checked against the data at build time.
- 2026-11-06 (brand): header logo checked in six skins (neubrutalism, claymorphism, glassmorphism, halftone, pixel, swiss) by trying each style; untried and unmapped styles (art deco) keep the default; transition 0.35s, 0s under reduced motion. Head tags checked: icons, apple-touch-icon, manifest, og:image 1200x630 with Spanish alt on /es.
- 2026-11-06: 31 more samples and emblems (61 total). Interaction samples checked with real input through the Chrome DevTools Protocol: the cursor follows and grows over buttons, magnetic buttons lean 0.4 of the offset, smooth scroll eases 300px of wheel input, the layout swap runs as a view transition, parallax updates on scroll, scrollytelling activates the step in view, particles animate, the canvas pans. Under reduced motion the follower, magnet, parallax and particle loop are off, the wheel scrolls natively and the swap is instant; panning stays (direct manipulation). Gallery checked for look-alike neighbours in English and Spanish order.
- 2026-11-05: all 30 samples and emblems screenshotted (headless Chrome, SwiftShader for WebGL); Spanish pages at 375px with no horizontal scroll; language switch keeps path and query on gallery, compare, pick and style pages.
- Not done: screen-reader pass, full automated contrast audit of every sample, Safari/Firefox.
