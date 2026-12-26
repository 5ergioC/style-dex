# StyleDex brand

The mark is a fan of three index cards: the same card, restyled. Its geometry never changes; skins only change fill, stroke, corners, shadow and texture. That is the idea of the site, and it is what the "try this style" switch drives.

## Files

| File | Use |
|---|---|
| `mark.svg` | The logo, default (neubrutalism) skin. Fixed colors, no CSS needed. |
| `favicon.svg` | Same mark with thicker strokes for 16 to 48 px. |
| `mark-themable.svg` + `skins.css` | The mark driven by CSS variables. Inline it in HTML (an `<img>` cannot be restyled) and add a skin class. |
| `mark-mono-black.svg`, `mark-mono-white.svg` | One color, transparent cutout. |
| `lockup.svg` | Mark plus the word "StyleDex", outlined from Archivo Black (no live text). |
| `png/`, `favicon.ico` | Generated: `python scripts/render-brand.py` (needs Chrome). |
| `png/mark-3d.png`, `social-card-scene.jpg` | The mark in 3D, and the same mark in front of a wall of real previews. Generated: `blender -b -P scripts/social-card.py`. |
| `png/social-card.png` | The link preview: `social-card-scene.jpg` plus the name. After a new scene run `python scripts/render-brand.py social-card` and copy the result to `web/public/`. |
| `preview.html` | Local check page: serve this folder and open it. |

## Using the themable mark

```html
<link rel="stylesheet" href="skins.css">
<!-- inline the contents of mark-themable.svg, then: -->
<svg class="sx-mark sx-skin-claymorphism" style="--sx-size: 48px" ...>
```

Skins: `neubrutalism` (default), `claymorphism`, `glassmorphism`, `halftone`, `pixel`, `sketch`, `swiss`. Glass needs a colorful background to read. To add a skin, define the `--sx-*` variables in `skins.css`; do not redraw the shapes.

Variables: `--sx-card`, `--sx-tab`, `--sx-a` (left card), `--sx-b` (right card), `--sx-dot`, `--sx-ink` (stroke color), `--sx-sw` (stroke width, in the 100-unit viewBox), `--sx-r` (corner radius), `--sx-join`, `--sx-hard` (1 shows the hard shadow, 0 hides it), `--sx-filter` (soft shadow or roughness filter), `--sx-size`.

## Colors

| Name | Hex |
|---|---|
| Ink | `#111111` |
| Card yellow | `#FFD60A` |
| Pink | `#FF4D8D` |
| Blue | `#2F6BFF` |

## Rules

- Minimum size: 16 px with `favicon.svg`; 24 px with `mark.svg`.
- Clear space: at least half the width of the front card on every side.
- Use the neubrutalism skin for static contexts (favicon, icons). Other skins are for the live site.
- Use the 3D mark only large, from about 200 px: link previews, posts, a profile. The flat mark stays the logo of the site.
- Do not recolor, rotate, stretch, or add effects to the flat mark.

## Fonts

The word "StyleDex" in `lockup.svg` is outlined from Archivo Black (SIL Open Font License 1.1, in `third_party/archivo-black/`), so the file does not depend on any installed font. Rebuild it with `python scripts/build-lockup.py`, then `python scripts/render-brand.py` for the PNGs.

## License

Brand assets are released under CC BY 4.0, like the rest of the project content.
