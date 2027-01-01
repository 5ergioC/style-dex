# How to write an outfit

An outfit is what a style adds to a page wireframe beyond its colors, type and borders: its drawings, its materials, how its buttons react. One file per style, `<slug>.module.css`, plus its line in `index.ts`. The tests in `e2e/mixer.spec.ts` find it by its file name and fail if the line is missing.

## Before writing

1. Open `/en/mix/?style=<slug>` with every wireframe. The colors, type, borders and shadows are already there: they come from the tokens of `samples/<slug>/sample.module.css`. Write only what is missing.
2. See which wireframes `data/pairings.json` recommends for the style, and make those the best. The others only have to hold together. If looking at the result changes your mind, change the file: it is an opinion.
3. Read the style's `traits` and `checklist` in `data/styles/<slug>.json`. The outfit has to show the ones that make it recognizable.

## Rules

- Start every selector with `.outfit[data-dress]`. That makes it win over `page.module.css` whatever the order the files load in.
- Never name a wireframe. Aim at what a block is, so the outfit also works on pages that do not exist yet.
- Do not move blocks: the wireframe decides where things go. Spacing, padding and lines are yours.
- The one exception is the first screen, which a style may arrange from its `composition`: see `../openings.ts`. Its loose drawings are `[data-block="shape"]` with `data-form`; centered blocks carry `data-align="center"`. A style that is only a way of moving or reacting, such as a cursor effect, has no `composition` and no line in `openings.ts`: it has an effect in `../motion` instead.
- The pictures carry most of a style, so they come from the art of its own page (`samples/<slug>`): the same photograph, render or engraving, with the same treatment. `scripts/mix-pictures.py` makes them from `public/sample-img` into `public/sample-img/mix`: `0` to `5` for cards, `wide` for a picture on its own, and sometimes `ground` for the page. `3`, `4` and `5` go in `[data-more]`, so a shop with six products repeats none. Objects that no photograph gives are modelled and rendered with Blender by `scripts/mix-renders.py`, into `scripts/renders`. They are used at `center / cover`, so the subject goes in the middle and a wide one also survives being cut square; where it does not, show `0` under `:not([data-wide])`. Words read on a `ground` need their contrast measured against its pixels.
- A style whose own page is drawn instead of photographed uses CSS, or an original SVG in `../drawings` when shapes are not enough: 600 by 200 with the subject in the middle 200, because the same picture is cut wide and square, and used as `url("../drawings/<slug>-<n>.svg")` at `center / auto 100%`, so a very wide picture repeats the sides: nothing should be cut at the left and right edges. No new third-party images or fonts: only what is already in `public/sample-img` and credited in `ATTRIBUTION.md`.
- The copied HTML carries the SVGs inside. The pictures of `public/sample-img` are linked to the published site instead, because they would make the file several hundred kilobytes.
- Text keeps a contrast of at least 4.5:1, or 3:1 when large. Text painted with a background needs a plain color under `@media (forced-colors: active)`.
- A phone is `@container (max-width: 40rem)`, because the preview can be narrow on a wide screen.

## Styles that move

The styles that are a way of moving or reacting have an effect in `../motion/<slug>.ts`, with a line in its `index.ts` and one in `tries` of `../copy.ts`, which tells people how to try it.

- The same file moves the preview, the full screen and the copied HTML, where it goes as plain JavaScript (`../script.ts`). It may import only types, and it receives what scrolls the page instead of assuming it is the window.
- It returns a function that leaves the page exactly as it was. The mixer calls it before copying, so nothing the effect adds ends up in the file.
- It does not run when the reader asks for less motion, and the page must be complete without it. An effect that follows a pointer does nothing on touch.
- It does not move blocks or change the page's height, and it stops its loop when nothing changes.

## What to aim at

| Selector | What it is |
|---|---|
| `[data-block="nav"]`, `"title"`, `"text"`, `"actions"`, `"tags"`, `"image"`, `"panel"`, `"prose"`, `"quote"`, `"list"`, `"menu"`, `"chart"`, `"table"` | A block of the wireframe |
| `[data-block="panel"][data-kind="picture"]`, `"words"`, `"figure"`, `"form"` | A panel with an image, with text only, with a large number, or with a field |
| `[data-wide]` | A block as wide as the page, with nothing beside it |
| `[data-n="0"]`, `"1"`, `"2"` | Turns that repeat, to vary color from one block or image to the next |
| `[data-mix="image"][data-more]` | The pictures of the second row of cards: same `data-n`, another picture |
| `h3`, `[data-mix="panel-title"]` | The page's title and a panel's title |
| `[data-mix="image"]` and its two empty `i` | A picture, and the two shapes to draw it with |
| `[data-mix="button"]`, `[data-mix="tag"]`, `[data-quiet]` | A button, a filter, and the secondary ones |
| `[data-mix="field"]`, `input`, `[data-mix="price"]`, `[data-mix="figure"]` | A field with its button, a price, and a large number |
| `blockquote`, `figcaption` | A quote and who said it |
| `[data-mix="chart"] i` and `span` | A bar and its label |
| `th`, `td`, `[data-current]` | Table cells, and the chosen item of a side menu |
