# How to write an outfit

An outfit is what a style adds to a page wireframe beyond its colors, type and borders: its drawings, its materials, how its buttons react. One file per style, `<slug>.module.css`, plus its line in `index.ts`. The tests in `e2e/mixer.spec.ts` find it by its file name and fail if the line is missing.

## Before writing

1. Open `/en/mix/?style=<slug>` with the three wireframes. The colors, type, borders and shadows are already there: they come from the tokens of `samples/<slug>/sample.module.css`. Write only what is missing.
2. Read the style's `traits` and `checklist` in `data/styles/<slug>.json`. The outfit has to show the ones that make it recognizable.

## Rules

- Start every selector with `.outfit[data-dress]`. That makes it win over `mixer.module.css` whatever the order the files load in.
- Never name a wireframe. Aim at what a block is, so the outfit also works on pages that do not exist yet.
- Do not move blocks: the wireframe decides where things go. Spacing, padding and lines are yours.
- Draw with CSS only, with no third-party images or fonts.
- Text keeps a contrast of at least 4.5:1, or 3:1 when large. Text painted with a background needs a plain color under `@media (forced-colors: active)`.
- A phone is `@container (max-width: 40rem)`, because the preview can be narrow on a wide screen.

## What to aim at

| Selector | What it is |
|---|---|
| `[data-block="nav"]`, `"title"`, `"text"`, `"actions"`, `"tags"`, `"image"`, `"panel"` | A block of the wireframe |
| `[data-block="panel"][data-kind="picture"]`, `"words"`, `"form"` | A panel with an image, with text only, or with a field |
| `[data-n="0"]`, `"1"`, `"2"` | Turns that repeat, to vary color from one block or image to the next |
| `h3`, `[data-mix="panel-title"]` | The page's title and a panel's title |
| `[data-mix="image"]` and its two empty `i` | A picture, and the two shapes to draw it with |
| `[data-mix="button"]`, `[data-mix="tag"]`, `[data-quiet]` | A button, a filter, and the secondary ones |
| `[data-mix="field"]`, `input`, `[data-mix="price"]` | A field with its button, and a price |
