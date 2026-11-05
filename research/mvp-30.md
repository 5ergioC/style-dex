# MVP 30

Selection for Phase B, drawn from `research/census.json` (92 candidates). Criteria from `docs/decisions.md`: distinct from each other, at least one live real example, and showable in CSS or a small React component.

Status of this list: **written in Phase B**, pending Sergio's review. *needs example* marks entries that had no verified example at selection time; see "Phase B result" below for what was found.

## Seeds (15): all kept

| Slug | Decision | Reason |
|---|---|---|
| `aurora-ui` | keep | Distinct soft-blur gradient look, CSS-only (blurred radial gradients). Kept apart from `shader-mesh-gradient`, which is the WebGL technique. |
| `bento-box-grid` | keep | Strong live evidence (4 examples); CSS Grid. |
| `brutalism` | keep | High confidence; brutalistwebsites.com examples; plain HTML/CSS. |
| `claymorphism` | keep, *needs example* | Distinct soft 3D look in CSS shadows. No live product example verified yet. |
| `cyberpunk-ui` | keep | 3 examples; distinct neon-on-dark HUD look. |
| `flat-design` | keep, *needs example* | Foundational era; trivially showable. No example recorded in census. |
| `glassmorphism` | keep, *needs example* | `backdrop-filter` in CSS. Must be told apart from `liquid-glass` (refraction, Apple). |
| `liquid-glass` | keep | High confidence; Apple 2025. CSS approximation plus optional SVG filter. |
| `memphis-design` | keep, *needs example* | Museum-sourced; distinct shapes and patterns. Only daisyUI catalog as web evidence. |
| `minimalism-swiss` | keep, re-scoped | Re-scoped to Swiss Style / International Typographic Style (Sergio, Q3). Slug unchanged. Web minimalism goes to a later `minimalism` entry. |
| `neubrutalism` | keep | High confidence; NN/g; Gumroad and Figma cited. |
| `neumorphism` | keep, *needs example* | Distinct; CSS shadows. Accessibility concerns are part of the entry. |
| `skeuomorphism` | keep, *needs example* | Foundational era; CSS gradients and textures. |
| `vaporwave` | keep, *needs example* | Low confidence (Wikipedia-only sources); Phase B needs a non-Wikipedia source. |
| `y2k` | keep, *needs example* | CARI-sourced; absorbs neo-Y2K. |

No seed is replaced: each is distinct, and the ones without examples are well-known enough that an example search is likely to succeed.

## Art movements and print techniques (10)

| Slug | Reason | Fallback if no example |
|---|---|---|
| `bauhaus` | High confidence; 4 live examples. | — |
| `art-deco` | Tate and V&A sources; esbnyc.com example. | — |
| `de-stijl` | Highly distinct (primary colours, black grid); CSS Grid. Only demo-grade examples. | `collage` |
| `constructivism` | Distinct diagonal, red-black type composition; weak web evidence. | `art-nouveau` |
| `halftone` | High confidence; css-irl tutorial; CSS radial gradients. | — |
| `risograph` | Codrops tutorial with MIT repo; grain plus misregistered spot colours. | — |
| `pointillism` | Named in `docs/decisions.md`; CSS dot patterns or a small canvas. *needs example*. | `duotone` |
| `ukiyo-e` | Named in `docs/decisions.md`; flat colour, outline, wave motifs. *needs example*. | `collage` |
| `pop-art` | Distinct (Ben-Day dots, bold outlines, comic type); weak web evidence. | `art-nouveau` |
| `op-art` | Distinct (high-contrast geometric illusions in CSS); demo-grade examples. | `duotone` |

## Effects and techniques (5)

| Slug | Reason |
|---|---|
| `shader-mesh-gradient` | Named in `docs/decisions.md` (mesh gradient); 3 examples; WebGL or CSS approximation. |
| `liquid-metal` | Named in `docs/decisions.md`; low confidence, 1 example. Phase B needs a second example. |
| `grain-noise-texture` | Named in `docs/decisions.md` (grain); SVG `feTurbulence` or noise image. |
| `webgl-3d-scene` | Named in `docs/decisions.md` (3D with React); react-three-fiber. |
| `scroll-driven-animation` | High confidence; native CSS (`animation-timeline`); the strongest CSS-only motion technique in the census. |

Not chosen this round, with reason: `kinetic-typography`, `glass-refraction-shader` (too close to `liquid-glass`), `particle-effects`, `view-transitions` (a transition mechanism more than a look), and `duotone` (kept as a fallback).

## Phase B result (2026-11-04)

All 30 entries are written in `data/styles/` as drafts; `npm run validate` passes. Every entry has at least 2 examples, each opened on 2026-11-04 with `checked_at`. Some examples are demos, generators or tutorials rather than production sites:

| Evidence level | Slugs |
|---|---|
| At least 1 production site | bauhaus, bento-box-grid, brutalism, cyberpunk-ui, grain-noise-texture, halftone (personal portfolio), liquid-glass (Apple's own pages), memphis-design (memphis.it), neubrutalism, risograph, scroll-driven-animation, skeuomorphism, webgl-3d-scene, y2k |
| Weak production | art-deco (esbnyc.com, light Deco cues), aurora-ui (stripe.com, ribbons rather than blobs), de-stijl (Automattic's shipped "Stijl" theme on its demo site), ukiyo-e (2 personal portfolios) |
| Demos, generators or articles only | claymorphism, constructivism, flat-design, glassmorphism, liquid-metal, minimalism-swiss, neumorphism, op-art, pointillism, pop-art, shader-mesh-gradient, vaporwave |

None of the fallbacks (`collage`, `art-nouveau`, `duotone`) has stronger evidence than the entries it would replace, so no swap was made. Sergio decided on 2026-11-04 to keep all 30, including the art movements with weak or demo-only evidence; the live samples are built in CSS regardless.
