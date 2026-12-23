# Live samples audit

Done 2026-11-13 on branch `finish`, against the static build (`web/out`) in headless Chrome 157.

## Method

- **Screenshots:** every style page's live sample (`.sample-frame`) at 1280 px and 375 px, light scheme: `img/samples/<slug>-<width>.webp` (134 files).
- **Traits:** each sample compared with its entry's traits; at least three must be visible. For interaction styles the behaviour lives in `web/samples/interactive.tsx` and is described from the code: a static screenshot cannot show it, and I did not drive a pointer in this audit.
- **Contrast:** every visible text node in the sample measured against its nearest solid background (WCAG 2 ratio: 4.5:1, or 3:1 for large text). Text over gradients, photos or `background-clip: text` cannot be measured that way and was checked in the screenshots.
- **375 px:** no page has horizontal scroll at 375 px (measured on all 67), and each sample keeps its look on a phone.
- **Relative:** the sample is told apart from the first entry in its `related` list.

## What failed and was fixed

| Problem | Samples | Fix (commits `4aa81c9`, `59440b5`, `966d1bd`) |
|---|---|---|
| Text or button labels under 4.5:1 | anti-design, broken grid, collage, duotone, flat design, kinetic typography, Material Design, maximalism, mid-century modern, pixel art, psychedelic, scrollytelling, split screen, view transitions | Accents darkened just enough; dark muted helper text on white fields |
| Text on gradients or photos hard to read | Material Design ("Read more" indigo on indigo), Frutiger Aero (white on sky), vaporwave (white on pastel), bento (text on photo) | Dark text or a stronger scrim |
| No grid on phones | bento grid | Two columns on phones: photo tile beside the specimen, field full width |
| Image covering the headline on phones | vaporwave, Art Nouveau, collage, broken grid | Smaller image on phones |
| Sample and emblem telling different stories | vaporwave (sunset and grid, like synthwave), ukiyo-e, Art Nouveau, duotone, split screen, cybercore, WebGL image distortion; gradient placeholders in masonry, card-based, bento, quiet luxury, editorial, broken grid, collage | Same public-domain or CC0 images as the emblem (`web/public/sample-img/`); vaporwave restyled as a pastel window collage; the distortion shader samples the emblem's photo |

## Result per sample

| Style | Traits seen | Text contrast | 375 px | Differs from relative | Result |
|---|---|---|---|---|---|
| `anti-design` | clashing acid and striped grounds; rotated boxes; mixed faces; raw default inputs | pass, min 5.3:1 | pass | pass, vs `brutalism` | pass |
| `art-deco` | gold sunburst; stepped arch frames; double rules; wide-tracked caps | pass, min 1.14:1 measured (large text at 3:1, or text on a gradient or photo, checked in the screenshot) | pass | pass, vs `bauhaus` | pass |
| `art-nouveau` | Mucha poster in an arched, gold-ruled frame; arched cards; decorative italic display | pass, min 7.96:1 | pass | pass, vs `art-deco` | pass |
| `ascii-rendering` | green monospace on black; live character-ramp render; terminal UI | pass, min 9.92:1 | pass | pass, vs `dithering` | pass |
| `aurora-ui` | blurred neighbouring-hue blobs on dark; plain readable cards on top | pass, min 12.81:1 | pass | pass, vs `glassmorphism` | pass |
| `bauhaus` | circle, square, triangle in primaries; ruled grid; geometric sans; no ornament | pass, min 5.02:1 | pass | pass, vs `de-stijl` | pass |
| `bento-box-grid` | mixed-span tiles with a photo tile; one radius; tight gutters; still a grid on phones | pass, min 1.09:1 measured (large text at 3:1, or text on a gradient or photo, checked in the screenshot) | pass | pass, vs `flat-design` | pass |
| `broken-grid-layout` | headline crossing a photo; offset cards at uneven heights; visible column lines | pass, min 5.2:1 | pass | pass, vs `split-screen-layout` | pass |
| `brutalism` | browser-default serif and mono; raw borders; blue underlined links; garish yellow block | pass, min 8.59:1 | pass | pass, vs `neubrutalism` | pass |
| `card-based-layout` | repeated cards, photo on top and text below; rounded tonal cards; reflowing grid | pass, min 5.48:1 | pass | pass, vs `material-design` | pass |
| `classic-mac-ui` | striped title bars with close box; 1px outlines and hard shadows; dithered grey desktop | pass, min 21:1 | pass | pass, vs `retro-windows-ui` | pass |
| `claymorphism` | inflated pastel cards with two inner shadows and a soft outer one; large radii | pass, min 6.52:1 | pass | pass, vs `neumorphism` | pass |
| `collage` | torn cut-out photo with tape; rotated paper cards; mixed type | pass, min 5.12:1 | pass | pass, vs `anti-design` | pass |
| `constructivism` | diagonal heavy condensed caps; red wedge and black circle; red, black and kraft | pass, min 7.6:1 | pass | pass, vs `bauhaus` | pass |
| `custom-cursor` | pointer-following ring with a label over links (interactive.tsx); dark portfolio shell | pass, min 6.04:1 | pass | pass, vs `magnetic-button` | pass |
| `cybercore` | cobalt and electric blue; chrome wide type with glow; planet photo; scan-line light | pass, min 1:1 measured (large text at 3:1, or text on a gradient or photo, checked in the screenshot) | pass | pass, vs `y2k` | pass |
| `cyberpunk-ui` | near-black with acid green and magenta; HUD outlines; monospace; clipped buttons | pass, min 6.2:1 | pass | pass, vs `y2k` | pass |
| `de-stijl` | thick black rules dividing unequal cells; flat red, yellow, blue blocks; plain sans | pass, min 8.44:1 | pass | pass, vs `bauhaus` | pass |
| `dithering` | ordered-dither sphere in two colours; crisp pixels; monospace | pass, min 6.64:1 | pass | pass, vs `halftone` | pass |
| `duotone` | two-ink portrait (navy shadows, pink highlights); same pair across the page; poster contrast | pass, min 5.17:1 | pass | pass, vs `halftone` | pass |
| `editorial-layout` | large serif headline; drop cap; full-bleed black-and-white photo band; caption rail | pass, min 7.07:1 | pass | pass, vs `minimalism-swiss` | pass |
| `flat-design` | solid fills, no shadows; bright flat colours; sans hierarchy; small radii | pass, min 4.92:1 | pass | pass, vs `skeuomorphism` | pass |
| `fluent-design` | acrylic blur panels; soft layered shadows; Segoe UI; one blue accent | pass, min 5.38:1 | pass | pass, vs `glassmorphism` | pass |
| `frutiger-aero` | glossy pill buttons with a top highlight; sky, grass and bubbles; translucent glass cards | pass, min 5.76:1 | pass | pass, vs `skeuomorphism` | pass |
| `glassmorphism` | frosted translucent cards over vivid orbs; light rim; stacked layers | pass, min 9.6:1 | pass | pass, vs `liquid-glass` | pass |
| `glitch-effect` | RGB-split headline; jumped slices; scan lines on black | pass, min 11.01:1 | pass | pass, vs `cyberpunk-ui` | pass |
| `grain-noise-texture` | fine overlay grain on a warm gradient; banding hidden; quiet serif | pass, min 9.51:1 | pass | pass, vs `shader-mesh-gradient` | pass |
| `halftone` | regular angled dot fills growing toward a corner; flat inks on paper; comic association | pass, min 12.3:1 | pass | pass, vs `pop-art` | pass |
| `hand-drawn-ui` | wobbly sketched borders; marker underline; annotation arrow and circle; paper ground | pass (the 1.0 flagged is a false positive: the button fill is drawn in ::before, light text on #1f1f1f) | pass | pass, vs `collage` | pass |
| `infinite-canvas` | dot-grid board; objects placed by coordinates; pan by drag (interactive.tsx) | pass, min 4.51:1 | pass | pass, vs `card-based-layout` | pass |
| `kinetic-typography` | huge display type; outlined repeats of the word; stagger animation (static under reduced motion) | pass, min 3.82:1 measured (large text at 3:1, or text on a gradient or photo, checked in the screenshot) | pass | pass, vs `scroll-driven-animation` | pass |
| `liquid-glass` | capsule glass shapes with bright rims over a colour field; morphing blob (a web approximation) | pass, min 8.64:1 | pass | pass, vs `glassmorphism` | pass |
| `liquid-metal` | WebGL chrome ring with flowing reflections; greyscale metal on plain grey | pass, min 6.16:1 | pass | pass, vs `y2k` | pass |
| `magnetic-button` | buttons that follow the pointer a fraction, the label moving more (interactive.tsx) | pass, min 8.84:1 | pass | pass, vs `custom-cursor` | pass |
| `masonry-layout` | fixed columns, varied heights with photo tiles; no row lines; even gutters | pass, min 8.21:1 | pass | pass, vs `card-based-layout` | pass |
| `material-design` | indigo app bar; pink FAB; elevation shadows on cards; Roboto-style type | pass, min 4.95:1 | pass | pass, vs `material-you` | pass |
| `material-you` | tonal palette from one seed; pill buttons and chips; large radii; tone instead of shadow | pass, min 6.44:1 | pass | pass, vs `material-design` | pass |
| `maximalism-web` | saturated striped and dotted grounds; stickers and badges; eclectic type; one focal headline | pass, min 3.49:1 measured (large text at 3:1, or text on a gradient or photo, checked in the screenshot) | pass | pass, vs `memphis-design` | pass |
| `memphis-design` | dotted ground; triangle, squiggle, striped circle; black outlines; clashing colours | pass, min 6.68:1 | pass | pass, vs `neubrutalism` | pass |
| `mid-century-modern` | mustard, teal, orange, olive on cream; starburst and kidney shapes; flat illustration | pass, min 3.61:1 measured (large text at 3:1, or text on a gradient or photo, checked in the screenshot) | pass | pass, vs `flat-design` | pass |
| `minimalism-swiss` | grid with a flush-left grotesque; scale contrast; red accent; rules, no ornament | pass, min 5.42:1 | pass | pass, vs `bauhaus` | pass |
| `neubrutalism` | thick black borders; hard offset shadows; flat yellow, pink, blue; press-into-shadow buttons | pass, min 5.9:1 | pass | pass, vs `brutalism` | pass |
| `neumorphism` | same-colour surfaces shaped by a light and a dark shadow; raised and pressed states | pass, min 5.67:1 | pass | pass, vs `skeuomorphism` | pass |
| `op-art` | black and white concentric rings; hard edges; text on calm flat panels | pass, min 5.82:1 | pass | pass, vs `pop-art` | pass |
| `parallax-scrolling` | layered illustrated planes that move at different speeds while scrolling (interactive.tsx) | pass, min 9.62:1 | pass | pass, vs `scroll-driven-animation` | pass |
| `particle-effects` | drifting linked dots on navy; pointer interaction (interactive.tsx) | pass, min 10.68:1 | pass | pass, vs `webgl-3d-scene` | pass |
| `pixel-art-ui` | pixel type; notched square borders; flat limited palette; no anti-aliasing | pass, min 4.68:1 | pass | pass, vs `retro-windows-ui` | pass |
| `pointillism` | seeded dabs of unmixed complementary colour that resolve from a distance | pass, min 6.46:1 | pass | pass, vs `halftone` | pass |
| `pop-art` | Ben-Day dot ground; starburst; thick black outlines; comic caps in red, yellow, blue | pass, min 4.53:1 | pass | pass, vs `memphis-design` | pass |
| `psychedelic` | warped outlined lettering; vibrating complementary swirl bands; melting forms | pass, min 5.32:1 | pass | pass, vs `op-art` | pass |
| `quiet-luxury` | muted ivory and taupe; wide-tracked small caps; high-contrast serif; large photo with space | pass, min 6.59:1 | pass | pass, vs `editorial-layout` | pass |
| `retro-windows-ui` | silver bevelled windows; navy title bars with buttons; teal desktop; small sans | pass, min 1.82:1 measured (large text at 3:1, or text on a gradient or photo, checked in the screenshot) | pass | pass, vs `classic-mac-ui` | pass |
| `risograph` | two spot inks overprinted out of register; grain; bold display | pass, min 5.64:1 | pass | pass, vs `halftone` | pass |
| `scroll-driven-animation` | reading-progress bar; cards revealed by a view timeline; CSS scroll timelines | pass, min 4.82:1 | pass | pass, vs `webgl-3d-scene` | pass |
| `scrollytelling` | text steps beside a chart whose highlighted bar follows the active step (interactive.tsx) | pass, min 5.64:1 | pass | pass, vs `scroll-driven-animation` | pass |
| `shader-mesh-gradient` | WebGL mesh of four blended colour spots; simple large type on top | pass, min 11.22:1 | pass | pass, vs `aurora-ui` | pass |
| `skeuomorphism` | leather ground with stitching; glossy toggle; paper and metal textures; one top light | pass, min 1.44:1 measured (large text at 3:1, or text on a gradient or photo, checked in the screenshot) | pass | pass, vs `flat-design` | pass |
| `smooth-scroll` | scroll box with eased, inertial wheel scrolling (interactive.tsx); editorial italic serif | pass, min 8.33:1 | pass | pass, vs `scroll-driven-animation` | pass |
| `split-screen-layout` | two full-height halves, photo left and text right; stacks on phones | pass, min 5.45:1 | pass | pass, vs `minimalism-swiss` | pass |
| `synthwave-outrun` | striped low sun; magenta grid; cyan wireframe hills; palms; chrome italic title | pass, min 1.13:1 measured (large text at 3:1, or text on a gradient or photo, checked in the screenshot) | pass | pass, vs `vaporwave` | pass |
| `ukiyo-e` | band of Hokusai's Great Wave; vertical cartouche with seal; flat ink fills on a paper tone | pass, min 4.97:1 | pass | pass, vs `flat-design` | pass |
| `vaporwave` | cut-out marble bust; old-OS window with drag trail; pastel pink-to-cyan; katakana; chequered plaza floor; scanlines | pass, min 6.17:1 | pass | pass, vs `y2k` | pass |
| `view-transitions` | cards that morph between layouts on 'Swap layout' (interactive.tsx); cross-fade | pass, min 5.47:1 | pass | pass, vs `scroll-driven-animation` | pass |
| `web-1-0-geocities` | tiled star background; centred table layout; yellow Comic Sans; construction stripe | pass, min 10.05:1 | pass | pass, vs `y2k` | pass |
| `webgl-3d-scene` | WebGL 3D objects with lighting over a grid floor; DOM text over the canvas | pass, min 6.04:1 | pass | pass, vs `shader-mesh-gradient` | pass |
| `webgl-image-distortion` | WebGL ripple around the pointer over a photo, with a red/blue split | pass, min 12.13:1 | pass | pass, vs `webgl-3d-scene` | pass |
| `y2k` | chrome headline; glossy candy pills; translucent pastel panels; sparkles | pass, min 9.69:1 | pass | pass, vs `vaporwave` | pass |

## Since this audit

The table describes the samples as audited on 2026-11-13. In December, 48 samples were reworked and vaporwave was redone (2026-12-23), so contrast figures for those are from before the rework. A sweep on 2026-12-23 found no console errors and no horizontal overflow on any page at the sizes listed in `web/NOTES.md`.

## Not checked

- Interaction behaviour (cursor, magnetic pull, smooth scroll, view transitions, parallax, particles, infinite canvas, scrollytelling) was read from code, not driven with a pointer in this audit.
- Dark scheme: samples set their own colours and do not follow the site theme, so they were captured in light only.
- Safari, Firefox and real phones.
