# Attribution

StyleDex was built by Sergio Alejandro Castaño Arcila with Claude (Anthropic). It stands on other people's work, listed here. Every project's license is respected; where a license does not allow showing or reusing something, we link to it instead of copying it.

## Seed data (reused, with the MIT notice)

| Source | License | What we use |
|---|---|---|
| [UI/UX Pro Max Skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) by Next Level Builder | MIT | Its styles dataset seeded 15 entries in `data/styles/` (names, keywords, effects, use and avoid guidance, tokens, prompts). Those entries keep `provenance.origin = "ui-ux-pro-max"`; the notice is in `third_party/ui-ux-pro-max/LICENSE`. Research has since extended them. |

## Libraries and tools referenced (linked, no code copied)

Listed from the `tech.libraries` field of each style; licenses are as recorded when the entry was researched. Re-check a license before relying on it.

| Project | License | Styles |
|---|---|---|
| [Arwes](https://github.com/arwes/arwes) | MIT | cyberpunk-ui |
| [augmented-ui](https://github.com/propjockey/augmented-ui) | BSD-2-Clause | cyberpunk-ui |
| [clay.css (Adrian Bece)](https://github.com/codeAdrian/clay.css) | not recorded; see its site | claymorphism |
| [drei (@react-three/drei)](https://github.com/pmndrs/drei) | MIT | webgl-3d-scene |
| [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | not recorded; see its site | scroll-driven-animation |
| [Interfaz-Studio/halftone (WebGL2 halftone engine)](https://github.com/Interfaz-Studio/halftone) | MIT | halftone |
| [liquid-glass-js](https://github.com/dashersw/liquid-glass-js) | MIT | liquid-glass |
| [neobrutalism-components (ekmas)](https://github.com/ekmas/neobrutalism-components) | MIT | neubrutalism |
| [Neumorphism UI (Themesberg)](https://github.com/themesberg/neumorphism-ui) | MIT | neumorphism |
| [Neumorphism.io CSS shadow generator](https://github.com/adamgiebl/neumorphism) | BSD-3-Clause | neumorphism |
| [Paper Shaders (GrainGradient)](https://github.com/paper-design/shaders) | Apache-2.0 | grain-noise-texture, liquid-metal, shader-mesh-gradient |
| [React Bits (Liquid Chrome background)](https://github.com/DavidHDev/react-bits) | MIT + Commons Clause 1.0 | liquid-metal |
| [react-three-fiber](https://github.com/pmndrs/react-three-fiber) | MIT | shader-mesh-gradient, webgl-3d-scene |
| [Robpayot/risograph-grain-shader (Codrops tutorial code)](https://github.com/Robpayot/risograph-grain-shader) | MIT | risograph |
| [sciartio/stippling (Three.js photo-to-stippling app)](https://github.com/sciartio/stippling) | MIT | pointillism |
| [scroll-timeline polyfill (flackr)](https://github.com/flackr/scroll-timeline) | Apache-2.0 | scroll-driven-animation |
| [ShaderGradient](https://github.com/ruucm/shadergradient) | MIT | shader-mesh-gradient |
| [three.js](https://github.com/mrdoob/three.js) | MIT | risograph, shader-mesh-gradient |
| [three.js](https://threejs.org/) | MIT | webgl-3d-scene |
| [trinlol/dotfield (stipple / pointillism particle field)](https://github.com/trinlol/dotfield) | MIT | pointillism |
| [zogs/Pointiller (convert an image to pointillism, JavaScript)](https://github.com/zogs/Pointiller) | MIT | pointillism |

License notes:

- **MIT + Commons Clause** (React Bits) restricts selling the software and is not an OSI open-source license. Linked only.
- **PolyForm Shield 1.0.0** (`paper-design/liquid-logo`, cited as a source) forbids using it to build a competing product. Linked only; its code is not reused.
- **GSAP** is distributed under its own license; see gsap.com before use.

## Sources cited in entries

Each style lists its sources in `sources`, and the full bibliography with access dates is in `research/sources.md`. Cited material is paraphrased in our own words and linked. Some cited works are all rights reserved or proprietary (articles, books, vendor blogs); we link to them and do not reproduce them. Artworks cited from the Art Institute of Chicago (for example Seurat and Hokusai) are CC0.

## Examples

Real-world examples are links to third-party sites, each with the license of what it shows recorded in `license` (`proprietary` for most sites, `null` for art movements). No images, screenshots or code are copied from them.

## How to add a source

Add a row when a new third party contributes data, code or media, with its license. Per-entry citations live in each style's `sources`.
