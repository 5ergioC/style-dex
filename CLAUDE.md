# Stylonym: rules for every chat working here

Read `docs/decisions.md` first. Then read your brief in `briefs/` if you have one.

## First thing, every session

Run `pwd` and `git branch --show-current`. Know which folder and branch you are in before you edit, commit or run `git checkout`. When several chats work at once, each one has its own folder (a git worktree) and its own branch. Never switch branches inside someone else's folder.

## Branches

| Branch | What | How it changes |
|---|---|---|
| `main` | What is published at stylonym.vercel.app | Only by pull request from `dev`, tests passing, with a merge commit (no squash) |
| `dev` | Finished work waiting to be published | By pull request, or by the main chat when Sergio asks |
| short branches (`data/…`, `site/…`, `docs/…`) | One change each | Yours while you work on it; deleted after the merge |
| `site/mixer` | The wireframe and style mixer, until it is complete | See `docs/mixer-plan.md`; reaches `dev` by one pull request when Sergio asks |

Start from an up-to-date `dev`: `git fetch origin && git switch -c site/my-change origin/dev`. Use `site/`, not `web/`: Git cannot create `web/…` while a branch named `web` exists. For a separate folder: `git worktree add ../style-dex-<name> -b <branch> origin/dev`.

## Who owns what

| Path | Who changes it |
|---|---|
| `research/`, `data/` | the research chat |
| `web/`, `brand/` | the web chat |
| `schema/`, `briefs/`, `docs/`, `scripts/`, `.github/`, root files | Sergio and the main chat |

This applies when several chats are working. Two chats must never edit the same file. If you need a change in a path you do not own, do not make it: put it under "Requests" at the top of your final report and tell Sergio.

## Git

- Commits are pre-authorized in this repo, for both research and code. Commit in small, coherent steps with messages like `data: add pointillism` or `web: gallery filters`.
- Push only your own branch, and only when Sergio asks. Never push to `main`, never force-push, never rewrite history.
- Merge pull requests from the command line, only when Sergio asks for that one, so the merge commit carries this repo's noreply address and not his account email: `gh pr merge <number> --merge --author-email "$(git config user.email)"`. Check first that `git config user.email` ends in `@users.noreply.github.com`.
- Run `npm run validate` before committing anything under `data/`. A web change must pass `npm run build` inside `web/` before it is committed, and `npm run test:e2e` before its pull request.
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
