# Samples upgrade plan (2026-12-17)

Source: three independent audits of all 67 live samples (screenshots at 1440 px plus each sample's CSS, decor and data).
Full tables are in the session notes (sample-audit-A/B/C.md). Scores: 1 to 5, where 5 means a designer recognises
the style at once. Brutalism and neubrutalism scored 5; nothing scored 1.

## Full-screen demos (`/<locale>/styles/<slug>/demo/`)

Built: parallax-scrolling (pilot).

Next, worst first: scrollytelling (2), scroll-driven-animation (2), smooth-scroll (2), ascii-rendering (2),
dithering (2), op-art (2), custom-cursor (2), infinite-canvas (3), view-transitions (3), kinetic-typography (3).

- ascii-rendering: an ASCII field as the whole page, with a richer subject than the sphere and box-drawing borders.
- dithering: a whole-page dithered image, with a control to compare ordered (Bayer) and error-diffusion dithering.
- op-art: the page itself as the moire pattern; the boxed disc goes.
- custom-cursor: a playground where the cursor changes per zone.
- infinite-canvas: a pan-and-zoom board (the data lists zoom; the sample has none).

## Boxed or covered effects (fix inside the sample, M)

- halftone (2): the opaque hero panel hides the dots, and the dots are one flat ink. Let the dots run under the text in
  two inks, screening a real shape.
- liquid-metal (3): one chrome ring in a corner, clipped by the cards. Make the metal shader a full-bleed surface.
- webgl-image-distortion, webgl-3d-scene, particle-effects (3): the effect sits in a box; let it take the hero.

## Bugs found

- op-art: `--bg-image` carries `0 0 / 40px 40px`, which is invalid inside `background-image`, so the checkerboard never
  renders. (Confirmed in the CSS.)
- pixel-art-ui, classic-mac-ui: the SVG pixel filter left the titles blank in the headless screenshots and on a fresh
  load in a hidden browser pane; they appear after any repaint. Not yet confirmed on a visible screen; check before fixing.

## Smaller fixes (S/M)

web-1-0-geocities (marquee, hit counter, tiled background), broken-grid-layout, editorial-layout, anti-design,
art-nouveau, glitch-effect, magnetic-button, liquid-glass, glassmorphism, frutiger-aero, fluent-design,
material-design, memphis-design, neumorphism, risograph, skeuomorphism, retro-windows-ui, y2k, ukiyo-e.
The rest scored 4 with small CSS notes.
