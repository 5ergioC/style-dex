# Contributing to Stylonym

Thank you for helping. Pull requests are welcome for new styles, fixes, examples and translations.

## How changes get in

1. Fork the repository and create a branch from `dev`.
2. Open the pull request against `dev`. The tests run on it; a maintainer approves the run first when it comes from a fork.
3. Once merged, the change waits in `dev` until a maintainer merges `dev` into `main`, which publishes the site.

## Add or improve a style

1. Copy an existing file in `data/styles/` and name it `<slug>.json` (kebab-case, same as the `slug` field).
2. Fill what you can honestly support. Nothing invented: every claim, date and example must be real and checkable.
3. Run `npm install` and `npm run validate`. The check must pass.
4. Open a pull request against `dev`. New entries start as `"status": "draft"`; a maintainer promotes them to `verified`.

## Rules for examples and sources

- Each style needs at least one real example before it can be `verified`; two is better. Open the link and confirm it shows the style, and record the date in `checked_at`.
- Put the license of what the example shows in `license`, or `null` when no license applies (for instance an art movement).
- Link to examples. Do not copy images, screenshots or code from other sites unless their license allows it, and then credit them in `sources` and in [ATTRIBUTION.md](ATTRIBUTION.md).

## Translations

English is the canonical language. To add Spanish or another language, fill the matching language fields (`name`, `summary`, `traits`, ...) and say who reviewed the text. A native reviewer is required for a style to be `verified` in that language.

To add a whole new language to the site, add `web/messages/<code>.json` (copy `en.json`) and one line in `web/lib/i18n.ts`. Missing keys fall back to English.

## License

By contributing you agree that your code is released under the MIT license and your text and data under CC BY 4.0.
