# Stylonym

A catalog of web design styles, each with its specific name, what defines it, where it came from, real examples, and a brief you can hand to an AI agent. Browse, compare and pick a style, instead of describing it from scratch.

**Live site: [stylonym.vercel.app](https://stylonym.vercel.app)**, in English and Spanish.

![Stylonym](brand/png/social-card.png)

> Status: first version. 80 styles, each with sources, real examples and a live sample. Sergio reviewed every entry in English and Spanish; the newest Spanish texts inside the samples are still a draft. 11 also have a full-screen demo. The site is a static Next.js app in `web/`.

## What is in the repo

| Path | What |
|---|---|
| `data/styles/` | One JSON file per style, validated against the schema |
| `data/pairings.json` | The wireframes recommended for each style |
| `data/wireframes/` | One JSON file per page wireframe, for the mixer in development (`docs/mixer-plan.md`) |
| `schema/` | The data contract (the `.ts` files are the source; the `.json` files are generated) |
| `research/` | Notes, sources and the census behind the data |
| `web/` | The Next.js site |
| `brand/` | The Stylonym logo: SVGs, themable skins, favicon and PNGs |
| `docs/decisions.md` | What was decided and why |
| `briefs/`, `CLAUDE.md` | How it was made: the instructions given to the AI agents |

## Running the site

```bash
cd web
npm install
npm run dev             # http://localhost:3000
npm run build           # static site in web/out
npm run test:e2e        # browser, phone and accessibility tests, after a build
```

The tests need their browsers once: `npx playwright install firefox webkit chromium-headless-shell`. More in [web/NOTES.md](web/NOTES.md).

## Data for agents

- [`/llms.txt`](https://stylonym.vercel.app/llms.txt): index of every style, one line each.
- [`/styles.json`](https://stylonym.vercel.app/styles.json): the whole catalog.
- `/styles/<slug>.md`: the brief of one style, for example [`/styles/pc-98.md`](https://stylonym.vercel.app/styles/pc-98.md).

## Working on the data

```bash
npm install
npm run validate        # checks every file in data/ against its schema
npm run schema:json     # regenerates schema/style.schema.json
```

A style has several kinds at once (`visual-style`, `art-movement`, `effect`, `technique`, `layout-pattern`, `interaction`), English and Spanish text, real examples with their license, and a `status` of `draft` or `verified`.

## Contributing

Pull requests are welcome, including translations. Read [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits and licenses

Built by Sergio Alejandro Castaño Arcila with Claude (Anthropic).

- Code: [MIT](LICENSE).
- Original content (text and data): CC BY 4.0. Entries seeded from the MIT-licensed UI/UX Pro Max dataset keep their MIT notice.
- Third-party work is credited in [ATTRIBUTION.md](ATTRIBUTION.md) and linked, never copied without an open license.
