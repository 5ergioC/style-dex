# Mixer: plan

Pick a page wireframe, pick a style, see the page. All of it is developed on the branch `site/mixer` and published only when the list under "Ready to publish" is complete. Why it exists and what the prototype showed: `docs/decisions.md`, 2026-12-29.

## Systems

| System | Today (prototype) | Needed |
|---|---|---|
| **1. Wireframes** | 3 pages written in `web/mixer/pages.ts` | Data of their own in `data/wireframes/`, with a schema and `npm run validate`: name, what the page is for, when to use it, blocks, texts in English and Spanish. 5 pages: landing, shop, portfolio, article, dashboard |
| **2. Renderer** | `web/mixer/MixedPage.tsx` turns blocks into HTML; one column on a phone | Roles that article and dashboard need: body text, quote, list, table, chart, side menu |
| **3. Outfits** | 3 styles in one CSS file | One file per style, a short guide on how to write one, and a list of which styles are complete. The others show colors, type and borders, with a notice |
| **4. First screen** | The wireframe always decides | An option to let the style arrange it, using its `composition` data |
| **5. Page** | Selectors, preview, phone width, address that keeps the choice | Choosing styles by picture, a full-screen view, links from each style page |
| **6. Way out** | Combined brief | Brief checked with a real agent; copy of the page's HTML and CSS; wireframes in `styles.json` and `llms.txt` |
| **7. Tests** | Nine combinations open without errors or sideways scroll | Every complete style by every wireframe: contrast and accessibility, phone width, forced colors, reduced motion |

## Phases

Each phase ends with something Sergio can open and judge.

1. **Base.** Wireframes as validated data, one file per outfit, the test for every combination. Nothing new to see, but the rest rests on it.
2. **Pages.** Article and dashboard, with the roles they need, in the three styles that exist.
3. **Styles.** Nine more outfits, in groups of three, each group reviewed by Sergio.
4. **First screen by style.** For the styles that have `composition`; add it to the 12 where it is missing.
5. **Page and way out.** Final interface, full screen, HTML copy, brief tested with an agent.
6. **Review.** Spanish and English texts, a real phone, all tests. Then a pull request to `dev`.

Proposed 12 styles, to be confirmed by Sergio: `bauhaus`, `neubrutalism`, `y2k` (done), `minimalism-swiss`, `editorial-layout`, `glassmorphism`, `art-deco`, `terminal-ui`, `pc-98`, `risograph`, `vaporwave`, `brutalism`.

## Ready to publish

- [ ] 5 wireframes and 12 complete styles
- [ ] The other styles work in basic form and say so
- [ ] Every combination passes the tests
- [ ] Texts reviewed by Sergio in both languages, including the `composition` texts
- [ ] Tried on a real phone
- [ ] The page is linked from the menu, is in the sitemap, and no longer says `noindex`

## Working on the branch

- Small changes go straight to `site/mixer`. It lives longer than other branches, so bring `dev` in often (`git merge origin/dev`); never rebase it.
- It includes `site/composition`. If the composition pilot is published first, merge `dev` back here.
- Fixes to the published site do not belong here: they go in their own branch from `dev`.

## Open decisions

| Decision | Recommendation |
|---|---|
| Who arranges the first screen, the wireframe or the style | The wireframe by default, with a switch for the style |
| Copy of the HTML | Yes, but last: the brief already serves an agent |
| Name of the section | Decide in phase 5, with the page in front |
