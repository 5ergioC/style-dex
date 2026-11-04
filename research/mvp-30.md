# MVP 30

Selection for Phase B, drawn from `research/census.json` (92 candidates). Criteria from `docs/decisions.md`: distinct from each other, at least one live real example, and showable in CSS or a small React component.

Status of this list: **provisional**. Entries marked *needs example* have no verified production web example yet. Phase B searches for one; if none is found, the entry is swapped for the listed fallback and this file is updated.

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

Not chosen this round, with reason: `kinetic-typography`, `glass-refraction-shader` (too close to `liquid-glass`), `particle-effects`, `view-transitions` (a transition mechanism more than a look), `halftone`-adjacent `duotone` (kept as fallback).
