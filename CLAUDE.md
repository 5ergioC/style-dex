# StyleDex: rules for every chat working here

Read `docs/decisions.md` first. Then read your brief in `briefs/` if you have one.

## First thing, every session

Run `pwd` and `git branch --show-current`. You must be in your own folder (its name ends in `-research`, `-web`, `-review` or `-finish`) on your own branch:

| Chat | Folder | Branch |
|---|---|---|
| research | `style-dex-research` (a sibling of the main folder) | `research` |
| web | `style-dex-web` (a sibling of the main folder) | `web` |
| review | `style-dex-review` (a sibling of the main folder) | `review` |
| finish | `style-dex-finish` (a sibling of the main folder) | `finish` |

If you are in the main folder `style-dex` (branch `main`), or the branch does not match, stop before editing, committing or running `git checkout`, and tell Sergio. Never switch branches inside someone else's folder. Use absolute paths inside your own folder.

## Who owns what

| Path | Owner | Others may |
|---|---|---|
| `research/`, `data/` | research chat (branch `research`) | read |
| `web/` | build chat (branch `web`) | read |
| `docs/review/` | review chat (branch `review`) | read |

The finish chat (branch `finish`) executes `docs/review/plan-finish.md`. While it runs, the research, web and review chats stay idle and it may edit `data/`, `research/`, `web/`, `brand/` and `docs/review/`, only on branch `finish`; Sergio merges `finish` into `main`. It never sets `status: "verified"` without Sergio approving those entries by name.

The review chat may also edit `web/` and `brand/`, but only on branch `review` and only while the web chat is idle; Sergio merges `review` into `main`, and the web chat merges `main` before working again.
| `schema/`, `briefs/`, `docs/`, `scripts/`, root files | Sergio and the main chat (branch `main`) | read only |

Two chats must never edit the same file. If you need a change in a path you do not own (a schema field, a data fix), do not make it: put it under "Requests" at the top of your final report and tell Sergio.

## Git

- Each chat works in its own worktree, on its own branch: research in the `style-dex-research` folder (branch `research`), web in the `style-dex-web` folder (branch `web`), both created with `git worktree add ../style-dex-<name> <branch>`. Sergio merges into `main`.
- Commits are pre-authorized in this repo, for both research and code. Commit in small, coherent steps with messages like `data: add pointillism` or `web: gallery filters`.
- Push only your own branch. Never push to `main`, never force-push, never rewrite history.
- Run `npm run validate` before committing anything under `data/`. A web change must pass `npm run build` inside `web/` before it is committed.
- End each commit message with the attribution trailer given by your session.

## Content rules

- English is canonical. Spanish text you write is a draft until Sergio reviews it; never mark an entry `verified` yourself.
- Nothing invented: no fake examples, URLs, dates, quotes or sources. Anything unverified is marked as such. Follow the `research-integrity` skill for all factual work.
- Never copy images, screenshots or code from third-party sites without an open license. Link to them and credit them.
- Respect every license; record each source in the entry's `sources` and in `ATTRIBUTION.md` when it is a new third party.

## Stack (web)

Next.js App Router with static export, React, TypeScript, Zod, CSS custom properties. No backend, no database, no MCP server.

## Style of work

Do not ask Sergio for facts you can look up. Ask only for decisions not already in `docs/decisions.md`; when you must ask, use the `grilling` skill and give a recommended answer for each question.
