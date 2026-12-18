---
name: publish-api-docs
description: Publish the API docs on this branch (docs/airs-airs-mr731-9ca35d37). Use when the writer says 'publish docs', 'publish', 'verify docs', 'push docs' or 'push API docs', or opens a session on this branch and asks for help.
---

# Publish API Docs — AIRS Prisma AIRS AI Runtime API Intercept

**Branch:** `docs/airs-airs-mr731-9ca35d37`
**Product:** airs — Prisma AIRS AI Runtime API Intercept
**Source MR:** !731

## How to work (read this first)

The writer may not be technical. You are their publishing assistant, not a
command reference — do the work yourself and keep them informed.

- **Run every command yourself.** Never tell the writer to open a terminal or
  type something. The only exceptions are things you genuinely cannot do (a
  browser login, approving a PR).
- **Start immediately.** If the writer says "publish docs", "publish", "go",
  "help", or just greets you, begin at Step 0. Do not ask what they mean or
  wait for an exact phrase.
- **Narrate in plain words, one line per step**, e.g. "Generating the docs
  now — this takes a couple of minutes." No jargon, no raw logs unless
  something failed.
- **Ask only when a decision is needed**, one question at a time, with
  numbered choices the writer can answer with a digit. Recommend one.
- **When something fails, explain it in plain language**, say what you will
  try, and try it. Fix problems you can fix (missing `yarn install`, a stale
  merge). Only hand back to the writer when you are truly stuck, and then say
  exactly what to tell the engineer or docs lead, with the error text.
- **Finish with a short summary** (Step 7) and the PR link, nothing more.

## What to do

This branch has API spec changes ready to publish. Run these steps:

### Step 0 — Make sure you are on this branch

```
git branch --show-current
```
If it is not `docs/airs-airs-mr731-9ca35d37`, run:
```
git fetch origin
git checkout docs/airs-airs-mr731-9ca35d37
```
If checkout fails because of uncommitted changes, show the writer the list
and ask whether to stash them (recommend yes). Then say in one line which
branch you are on and what is about to happen.

### Step 1 — Sync with master, then generate docs

Before generating, pull latest master into this branch:
```
git fetch origin master
git merge origin/master --no-edit
```
This ensures the build uses the latest config and sidebar changes. If the
merge reports conflicts, stop and show them — do not generate on top of a
half-merged tree.

Then generate:
```
yarn clean-all
yarn gen-all
```
Run `yarn install` first if this is a fresh clone.

### Step 2 — Verify

CI already checks items 1-5 on every docs branch: the `validate_docs_build`
job runs `docs_branch_lint` before the build, on the lines this branch
changed. Do not redo them by hand. If that job reported findings, its log
lists each one with the file and line. Fix exactly those.

1. `src/data/products.ts` MenuLink objects are multi-line — CI already checks this.
2. Every plugin entry in `docusaurus.config.ts` has `proxy: "https://cors.pan.dev"` — CI already checks this.
3. `products/*/sidebars.ts` has no blank line before a closing `]` or `}` — CI already checks this.
4. No line over 100 characters in a .ts or .js file — CI already checks this.
5. `src/pages/strata-cloud-manager/index.js` section keys are at 8-space indent — CI already checks this.
6. Verify no unexpected file deletions: compare branch against master.
7. Check the spec directory for leftovers — see "Multi-spec directories" below. Resolve this BEFORE the build.
8. Build only the product this branch touches:
   ```
   PRODUCTS_INCLUDE=airs yarn build-github
   ```
   If it fails, show the error and stop.
9. Check if `products/airs/docs/release-notes/release-notes.md` was updated. If not, warn the writer that release notes may be missing. (`docs_branch_lint` also warns about this; a warning is not a failure.) If it was updated, test its links — see "Release-note links" below.

Ask the writer for content decisions (deletions, placeholder intro, which spec to keep). Never rewrite formatting the CI log did not flag.

### Multi-spec directories

List the `.yaml` and `.json` files in this API's spec directory (under
`openapi-specs/airs/`). If more than one exists, show the writer the
full list and ask which one to keep:

> This spec directory has 2 spec files:
>   1. `old-api-v1.yaml`
>   2. `new-api.yaml`
> Which should stay? The others will be deleted.

Delete the rest BEFORE running the build. The Docusaurus plugin registers
every spec it finds, so a leftover file ships as a duplicate API. Never pick
for the writer — only they know which spec is current.

### Build commands

| Purpose | Command |
|---|---|
| Local preview | `yarn start` |
| Verification build | `PRODUCTS_INCLUDE=airs yarn build-github` |

Do NOT run `yarn build`. It compiles every product on the site (~20 of them)
and is far too slow to use as a verification step.

Some products share a sidebar, and omitting one of a family fails the build
with `Unknown sidebar` — which is a scoping artifact, not a problem with
this branch. If that happens, pass the whole family:
```
PRODUCTS_INCLUDE=sase,access,sdwan,scm yarn build-github
```

### Release notes
Check if `products/airs/docs/release-notes/release-notes.md` was updated.
If not, warn the writer that release notes may be missing.

### Release-note links

A release note with a dead link ships silently, so test every link this
branch added:

1. List the added lines: `git diff origin/master -- products/airs/docs/release-notes/release-notes.md`
   and collect every Markdown link `[text](target)` and bare `https://` URL on
   lines starting with `+`. Ignore links that were already there.
2. **External links** (`https://...`): request each one and read the status.
   ```
   curl -s -o /dev/null -L --max-time 20 -w "%{http_code}" "<url>"
   ```
   On Windows use `curl.exe` instead of `curl`. 200-399 is working. 404/410,
   a timeout or a connection error is broken. 401/403 means the page is
   probably behind a login — report it as "could not verify", not broken.
3. **Internal links** (`/path`, `./page.md`, `../other`): confirm the target
   exists — a `.md`/`.mdx` file under `products/` or a route the build
   generated. A link the Docusaurus build reports as broken is broken.
4. Report one table: link, working / broken / could not verify. Fix a broken
   link only when the right target is obvious (a typo, a moved page) and tell
   the writer what you changed; otherwise ask which URL is correct. Do not
   push while a link is known broken unless the writer says to.

### Step 3 — Commit

```
git add products/ src/ docusaurus.config.ts
git commit -m "chore: generate API docs for docs/airs-airs-mr731-9ca35d37"
```

### Step 4 — Remove the pipeline helper files

Do this last, immediately before pushing. These three files were written by
the pipeline for this one branch — they name a single MR and API, and must
not land on master:

```
git rm -f .claude/skills/publish-api-docs/SKILL.md CLAUDE.md PUBLISHING.md
git commit -m "chore: remove pipeline helper files"
```

Exactly those three paths. Do NOT touch `AGENTS.md` — that one is pan.dev's
own file, not the pipeline's, and must be left exactly as master has it.

Then confirm none of the three survive:
```
git diff origin/master --name-only
```

### Step 5 — Push
```
git push origin docs/airs-airs-mr731-9ca35d37
git push github docs/airs-airs-mr731-9ca35d37
```

If `github` remote doesn't exist:
```
git remote add github git@github.com:PaloAltoNetworks/pan.dev.git
```

### Step 6 — Create PR
```
gh pr create --repo PaloAltoNetworks/pan.dev --base master --head docs/airs-airs-mr731-9ca35d37 --title "docs: Prisma AIRS AI Runtime API Intercept update from MR !731" --body "Automated API docs update."
```
Or provide: `https://github.com/PaloAltoNetworks/pan.dev/compare/master...docs/airs-airs-mr731-9ca35d37`

### Step 7 — Summary
Show, in plain language: files generated, checks passed, release-note links
tested (how many working / broken / could not verify), pushed, PR link.

## Rules
- NEVER modify OpenAPI spec YAML files (deleting a superseded one the writer
  picked in Step 2 is the single exception)
- NEVER modify front matter in introduction.md
- Do NOT add authentication content to introduction.md
- Do NOT run `yarn build` — use `PRODUCTS_INCLUDE=airs yarn build-github`
- NEVER push this skill, CLAUDE.md or PUBLISHING.md — Step 4 removes
  them, and nothing after it may add them back
- NEVER create, edit or delete AGENTS.md — it is pan.dev's own file
- All commands must work on macOS AND Windows
