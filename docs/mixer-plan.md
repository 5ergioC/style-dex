# Mixer: plan

Pick a page wireframe, pick a style, see the page. All of it is developed on the branch `site/mixer` and published only when the list under "Ready to publish" is complete. Why it exists and what the prototype showed: `docs/decisions.md`, 2026-12-29.

## Systems

| System | Today | Needed |
|---|---|---|
| **1. Wireframes** | 5 pages as data in `data/wireframes/`, checked by `schema/wireframe.schema.ts`: name, what the page is for, when to use it, blocks, texts in English and Spanish | Sergio's review of the texts |
| **2. Renderer** | `web/mixer/MixedPage.tsx` turns blocks into HTML; one column on a phone. Besides the first roles: running text, quote, list, table, bar chart, side menu, large figure | Nothing known |
| **3. Outfits** | One file per style in `web/mixer/outfits/`, with a guide (`README.md`) and the list of complete styles (`index.ts`): all 80. A style added later without one shows colors, type and borders, with a notice | Sergio's review |
| **Recommendations** | `data/pairings.json` names the 2 or 3 wireframes that suit each of the 80 styles, best first. The page marks them, puts them first, and warns on the others with the style's own `avoid_when` | Sergio's review |
| **4. First screen** | `web/mixer/openings.ts` places the first screen of 74 styles, drawn from their `composition`; the 6 that are a way of moving or reacting have none, and move instead (`web/mixer/motion/`); a selector switches between the wireframe and the style. A dashboard keeps its own order | Sergio's review |
| **5. Page** | Styles chosen by picture, with search; full screen; phone width; address that keeps the choice; a link from each style page, which opens the style's best wireframe | Sergio's review |
| **6. Way out** | Combined brief; the page copied as one HTML file, with the CSS written at build time from the source files (`web/mixer/stylesheet.ts`, served at `/mix/<slug>.css`); wireframes and recommendations in `styles.json`, announced in `llms.txt` | Nothing known. Two agents that saw only the brief built a landing page in Risograph and a shop in Y2K on 2026-12-29; what confused the first one was corrected before the second |
| **7. Tests** | `e2e/mixer.spec.ts` and `e2e/a11y.spec.ts` find wireframes and styles by themselves. Complete styles by every wireframe: no overlaps or cut content, wide and phone, accessibility, forced colors, reduced motion. All 80 styles: readable text, gradients included. The copied HTML of every complete style, opened alone, matches the preview element by element | The new roles and options as they arrive |

## Phases

Each phase ends with something Sergio can open and judge.

1. **Base** (done 2026-12-29). Wireframes as validated data, one file per outfit, the test for every combination. Nothing new to see, but the rest rests on it.
2. **Pages** (done 2026-12-29). Article and dashboard, with the roles they need, in the three styles that exist.
3. **Styles** (done 2026-12-29, Sergio's review pending). Nine more outfits, in groups of three, each group reviewed by Sergio. Six more on 2026-12-30: `ukiyo-e`, `claymorphism`, `punk-zine`, `memphis-design`, `art-nouveau`, `retro-windows-ui`. The other 62 the same day, in batches. On 2026-12-31 every combination of style and page was photographed and reviewed, and all 80 styles were refined.
4. **First screen by style** (done 2026-12-29, Sergio's review pending). The complete styles have `composition` and a first screen of their own.
5. **Page and way out** (done 2026-12-29, Sergio's review pending). Final interface, full screen, HTML copy. Two agents tested the brief.
6. **Review.** Spanish and English texts, a real phone, all tests. Then a pull request to `dev`.

All 80 styles are complete. Since 2026-12-31, 55 of them show the art of their own page (photographs, renders, engravings, each with the treatment of its style) instead of flat drawings, and 12 also carry its ground; `web/scripts/mix-pictures.py` makes those pictures. Every style has six different ones for cards, and some come from objects modelled and rendered for this site with Blender (`web/scripts/mix-renders.py`). Six have no first screen of their own and really move, in the preview and in the copied HTML, since 2026-12-31: `custom-cursor`, `magnetic-button`, `smooth-scroll`, `view-transitions`, `scroll-driven-animation`, `webgl-image-distortion`.

## Ready to publish

- [x] 5 wireframes and 80 complete styles
- [x] Every combination passes the tests (to repeat before publishing)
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
| Name of the section in the menu | "Mix" / "Combinar": one verb, like "Compare" / "Comparar" beside it. The page keeps its longer title |
