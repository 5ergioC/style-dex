# StyleDex

A catalog of web design styles, each with its specific name, what defines it, where it came from, real examples, and a brief you can hand to an AI agent. Browse, compare and pick a style, instead of describing it from scratch.

> Status: early version. 67 styles, all verified: each one approved by name by Sergio, in English and Spanish. The site is a static Next.js app in `web/`.

## What is in the repo

| Path | What |
|---|---|
| `data/styles/` | One JSON file per style, validated against the schema |
| `schema/` | The data contract (`style.schema.ts` is the source; `style.schema.json` is generated) |
| `research/` | Notes, sources and the census behind the data |
| `web/` | The Next.js site |
| `brand/` | The StyleDex logo: SVGs, themable skins, favicon and PNGs |
| `briefs/` | Instructions for the research and build chats |
| `docs/decisions.md` | What was decided and why |

## Working on the data

```bash
npm install
npm run validate        # checks every file in data/styles against the schema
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
