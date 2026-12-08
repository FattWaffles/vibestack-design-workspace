# VibeStack integration

What VibeStack is, what it gives this product, what it does not, and how the two connect.
This file is the record of the audit. Nothing here is assumed: each claim names the file it was read in.

- Repository: https://github.com/lalalune/vibestack
- Audited: commit `1d96f16d` (2026-12-06), release v0.4.0, on 2026-12-07.
- Method: read `README.md`, `SPEC.md`, `AGENTS.md`, the three package manifests, the Studio server and its own spec, and the stories, design, worktrees and lint modules.
- Not done: nothing was installed or run. Every statement below is from reading source. Behaviour under load, on this Mac, and with a real agent is unverified until the Phase 0 spikes in `ROADMAP.md`.

Status words used in this file: **demonstrated** (read directly in source), **suspected** (inferred, not read end to end), **unverified** (not checked).

## Verdict

### 1. What is it?

A toolchain for building an application with a coding agent, in which behaviour is written as stories and rules, modelled in Quint, and proved with Dafny. It is three packages, released as tarballs on GitHub Releases (not npm), MIT licensed, Node 26 or later, pnpm 10.

| Package | What it is | Evidence |
|---|---|---|
| `vibestack` | The command line (`vibestack`, also `spec`), the generator, simulator, prover, plus exports for testing, design tokens, lint and Vite | `packages/vibestack/package.json` |
| `vibestack-studio` | A local web page and server for editing stories, running checks, starting an agent and previewing the app. No runtime dependencies | `packages/studio/package.json`, `packages/studio/src/server.vibe` |
| `create-vibestack` | The scaffolder that copies `template/` | `README.md`, "Quickstart" |

The default application it scaffolds: React 19, Vite 8, Tailwind 4, shadcn/ui on Radix, design tokens in one JSON file, VibeLang on Effect 4 for side effects, Vitest and Playwright, Alchemy 2 on Cloudflare for deployment.

### 2. What is genuinely good or original?

- **The story is the unit of work, with a checkable chain under it.** `spec/**/*.md` holds `## Story:` headings, `###` rules, and a Quint block per rule. `vibestack check` runs eleven stages over that chain: model, always, sometimes, replay, types, proof, tests, traces, explore, review, prototype (`SPEC.md`, "Stages of pnpm check"). demonstrated
- **A counterexample, not a failed assertion.** A broken rule returns the exact event sequence that breaks it (`README.md`, "Your first change"). demonstrated
- **Traceability already exists on the code side.** Code cites a story by file and heading (`// spec/app/index.md, "Story: Say hello"`), tests must cite one, a component names its model with an `@model` tag, and the component catalog records each component's source file and line, props, stories, citations and the generated identifiers it uses (`packages/vibestack/src/stories/emit.ts`, `Component` interface). demonstrated
- **A typed, validated design token file.** `tokens.json` has a fixed schema, colours only in `oklch()`, and a change function that refuses any change breaking WCAG AA contrast (`packages/vibestack/src/design/tokens.ts`, `applyChanges`, `contrastIssues`). A Vite plugin swaps token values into the running app without a rebuild (`packages/vibestack/src/vite.ts`, `designTokens`). demonstrated
- **A design feedback channel to the agent.** HTML files in `prototype/` are shown in Studio, a person pins notes to elements, the notes land in `prototype/.notes.json`, and `check` fails until an agent applies and removes them (`packages/vibestack/src/prototype-notes.ts`, `SPEC.md` stage table). demonstrated
- **Isolation for parallel agents.** `vibestack worktrees add <name> --purpose <text>` makes a git worktree on its own branch and registers who made it and why. `vibestack remote` moves heavy checks to remote boxes, one per worktree (`README.md`, "Commands", "Remote boxes"). demonstrated

### 3. What the investigation uncovered that is not obvious

Each row keeps the four parts: observation, source, interpretation, what would disprove it.

| Finding | Source | What it means for us | Disproved by | Status |
|---|---|---|---|---|
| The `vibestack` package exports nothing for check, generation or review. Its exports are alchemy, emulate, qa, formal, testing, stories, design, eslint, remote-cache, chromium, config and vite. | `packages/vibestack/package.json`, `exports` | The stable way in is the command line. `vibestack check --json` prints one JSON result per stage, then a final object. We treat that output as the contract and pin the version. | A documented pipeline export in a later release | demonstrated |
| VibeStack contains no model and no agent of its own. Studio starts an outside program: `claude -p --output-format stream-json ...` or `codex exec --json ...`, with the prompt on standard input. No model SDK is imported in either package's source. | `packages/studio/src/server.vibe`, `AGENTS` map, lines 35 to 48; import search | "Invoke VibeStack to implement a story" means: write the story into the spec, start a coding agent that follows `AGENTS.md`, and let it loop on `check`. Run orchestration is ours to build. | An agent loop found inside `packages/vibestack` | demonstrated |
| Studio cannot be placed in a frame or called from another web page. It sends `frame-ancestors 'none'`, refuses a request whose Origin differs from its own host, and answers only on a loopback Host. | `packages/studio/src/server.vibe`, `STUDIO_SECURITY_HEADERS`, request guards near line 700 | We cannot embed Studio's interface in ours. A local process can call its routes, but they are not documented or versioned. | An embed mode or a documented API | demonstrated |
| Studio runs one job at a time per project: `Job = Idle, Checking, Syncing, SigningOff, Building`, and a job starts only when none runs. | `packages/studio/spec/index.md`, "A job starts only when none is running" | Studio is not a parallel orchestrator. Parallel runs need one worktree and one check process each. | Studio accepting concurrent jobs | demonstrated |
| Stories and rules are identified by heading text. A rule's key is `<story> / <heading>`, and a renamed heading counts as one rule removed and one added. | `SPEC.md`, "Writing a spec" and "Review" | VibeStack has no persistent IDs. Ours must live in our own trace file and follow renames. | Stable IDs appearing in the spec format | demonstrated |
| The spec language covers behaviour only. Quint blocks hold types and pure definitions over integers, booleans, strings, records, sums, lists, sets and maps. No floating point, no loops. | `SPEC.md`, "What goes in the Quint blocks", "Supported Quint" | Geometry, layout and appearance cannot be specified or proved there. The visual document is ours. The spec stays the truth for behaviour. | Numeric or visual types added to the spec language | demonstrated |
| Generated apps are held to the tokens by lint. Arbitrary colours, radii and shadows are refused, palette colours are refused, raw `input` and `textarea` are refused, and `applyChanges` rejects a token path that does not already exist. | `packages/vibestack/src/design/eslint.ts`, `packages/vibestack/src/design/tokens.ts`, `packages/vibestack/src/eslint.ts` line 3701 | A designer's free colour reaches the app only as a token. New tokens are added by editing `tokens.json` and passing `parseTokens`, not by `applyChanges`. Exact artwork ships as an asset. | The lint accepting literal values | demonstrated |
| The lint also refuses effect hooks, timers and `requestAnimationFrame`, and bans redux, zustand, mobx, jotai, recoil, valtio, xstate and other interface frameworks. | `packages/vibestack/src/eslint.ts`, lines 1073, 1818 to 1822 | A canvas engine cannot live under these rules. If this product is itself a VibeStack project, the engine packages must sit outside that lint scope. | Phase 0 lint spike showing no way to exclude a package | demonstrated (the rule), unverified (the exclusion) |
| Proof has stated limits. `leadsTo` rules are never proved, laws of opaque functions are assumed, `valid...` predicates are checked only when run, and an obligation may be accepted as simulated only. | `SPEC.md`, "Liveness", "Opaque functions", "Checked values", "Review" | Our interface must show each rule as proved, simulated or assumed. It must never show one blanket "verified". | none needed, the document states it | demonstrated |
| The project's own examples carry no accepted unproved obligations. | `unproved` is empty in all nine `spec/lock.json` files (template, seven examples, Studio) | The proof stage is used in earnest by its author, not waived. | A lock file with recorded exceptions | demonstrated |
| The project is 25 days old and moving fast: created 2026-11-12, about 1,438 commits, almost all by one author, six releases between 2026-12-03 and 2026-12-07. CI on `main` shows real failures followed by fixes on 2026-12-07. | GitHub API, 2026-12-07 | Tests are run and failures are fixed, which is the behaviour that matters. Breaking changes are likely. Pin an exact release and put contract tests in front of it. | A period of stable releases | demonstrated |
| A deployed app sends `X-Frame-Options: DENY`. The development server does not read that file. | `template/apps/app/public/_headers` | Our preview panel can frame the local development server, as Studio does. It cannot frame a deployed app. | unverified until run | suspected |
| VibeStack's own hook blocks new Markdown files under Claude Code, and `vibestack link` manages `CLAUDE.md`: a project's own file is kept and given an import of `AGENTS.md`, and `/CLAUDE.md` is on its generated ignore list. | `AGENTS.md`, "Hard rules"; `packages/vibestack/src/skill-links.ts`, lines 28, 748 to 763 | Our nine documents are created before `vibestack init`. Whether our tracked `CLAUDE.md` stays tracked after `link` must be checked. | Phase 0 spike | suspected |

**The three tests.**

- **Baseline test: not run.** Nothing was installed during this audit. It is the first Phase 0 spike: the same five change requests on the template project, once with VibeStack's agent rules and check loop and once without, comparing the defects each run lets through.
- **Falsifiability test: passes.** The claim is "the generated code keeps every rule". The result that would prove it wrong is an app that passes `check` while a reachable state breaks a stated `always` rule. The project names its own failure conditions (simulated only, liveness never proved) and ships self tests titled "each check catches its own kind of mistake" (`package.json`, `selftest:tools:*`). demonstrated
- **Contradiction test: two edge cases found.** (a) "Zero runtime npm dependencies" for Studio holds: its manifest has none. (b) "A proof covers every case a rule speaks of" (`README.md`) has the exceptions listed above, stated in `SPEC.md` itself. (c) `AGENTS.md` says "No comments but spec citations and tool directives", yet `packages/studio/src/server.vibe` lines 62 and 67 carry plain explanatory comments. Minor, and it shows the rules are enforced by lint within a scope, not absolutely. suspected (lint scope not read)

### 4. What could it improve in this project?

Project: this workspace (`12-2026-VibeStack-Design-Workspace`).

| Change | VibeStack part reused |
|---|---|
| User stories and behavioural specifications are not reinvented. | The spec format and `spec/**/*.md` as the single home of story and rule text |
| "Verified functionality" has a real meaning. | `vibestack check --json`, eleven stages, counterexamples |
| The code side of design-to-code traceability exists already. | Citations, `@model`, `generated/stories/catalog.json` |
| Tokens flow from the inspector to a running app without a rebuild. | `tokens.json`, `vibestack/design/tokens`, the `designTokens` Vite plugin |
| The component panel can list real coded components with their props. | `catalog.json`, `ComponentMeta` files |
| A frame can be handed to an agent as a concrete artefact. | `prototype/*.html` and `prototype/.notes.json` |
| Agents run isolated and in parallel. | `vibestack worktrees`, `vibestack clean`, `vibestack remote` |
| Human control of rule changes. | `"signOff": true` and `vibestack accept` |
| Functional previews, including phones. | The app's own Vite server, `vibestack device` |
| Deployment. | `pnpm run deploy` through Alchemy on Cloudflare |

### 5. Install, extract ideas, keep as reference, or ignore?

**Install as a pinned dependency and drive it through its command line. Extract ideas from Studio; do not embed or fork it.**

Ideas taken from Studio's source: the change manifest and its per-change to-do list (`packages/studio/src/doc.ts`), the sync prompt, restoring the files only the tools may write after an agent run (`restoreOwnedFiles`), the readable log lines from each agent's JSON stream (`readable`), and the pinned-note format.

**Recheck trigger:** any VibeStack minor release, a documented programmatic API or embed mode for Studio, stable IDs in the spec format, or a change to the `check --json` output.

## What VibeStack does not provide

All demonstrated by absence in the source read, except where marked.

- A visual canvas, vector data, layout model, or any design file format.
- A link from a design element to code. Its links run story to rule to code and test.
- Persistent identifiers for stories, rules or components.
- Parallel orchestration, proposal review, selective acceptance, visual diff or a branch interface.
- A generator from a design to React. An agent writes `src/*.tsx` by hand.
- Variables or themes beyond light and dark colours. There is no spacing scale in the token schema (`packages/vibestack/src/design/tokens.ts`, `Tokens`).
- A deployment target other than Cloudflare in the default stack.

## The adapter

One package, `packages/vibestack-adapter`, is the only code that knows VibeStack exists. Everything else talks to its interface. If VibeStack changes, one package changes.

| Adapter function | VibeStack surface | Stability |
|---|---|---|
| `doctor()` | `vibestack doctor --json` | command line, documented |
| `scaffold(target)` | `create-vibestack <name> [--target ...]` | command line, documented |
| `check(dir, {only, frozen})` returns stage results and verdict | `vibestack check --json [--only] [--frozen]`; result shape `{ok, stage, summary, detail, where?, rules?}` from `packages/vibestack/src/gen-fast.ts` | command line documented; JSON shape read in source, guarded by a contract test |
| `generate(dir)` | `vibestack gen` | command line, documented |
| `accept(dir)` | `vibestack accept`, only on a person's action | command line, documented |
| `readSpecs(dir)`, `writeStory(...)`, `renameHeading(...)` | `spec/**/*.md` format as in `SPEC.md` | file format, documented |
| `readCatalog(dir)` | `generated/stories/catalog.json`, `ComponentIndex` version 1 | file, shape read in source |
| `readTokens`, `proposeTokenChanges`, `writeTokens` | `vibestack/design/tokens` (`parseTokens`, `applyChanges`, `contrastIssues`), `vibestack/design/project` | package export, public |
| `exportPrototype(frame)`, `readNotes`, `writeNotes` | `prototype/*.html`, `prototype/.notes.json` (`{"v":1,"notes":[...]}`) | file, shape read in source |
| `addWorktree(name, purpose, base)`, `listWorktrees`, `clean` | `vibestack worktrees add`, `worktrees --json`, `clean --json` | command line, documented |
| `startPreview(dir)` | the project's `dev` script; Vite on ports 5173 to 5192 | project script |
| `deploy(dir)`, `deployPlan(dir)` | `pnpm run deploy`, `pnpm deploy:plan` | project script |
| `qa(dir)`, `explore(dir)` | `vibestack qa plan/run/status --json`, the `explore` stage | command line, documented |

Not used: Studio's HTTP routes (`/api/project`, `/api/events`, `/api/check`, `/api/agent`, `/api/publish`, `/api/sim` and the rest). They work from a local process but carry no promise. Decision 2 in `DECISIONS.md`.

## Limitations and conflicts

| Limitation | Effect | How we handle it |
|---|---|---|
| Node 26 or later; Dafny 4.11 with Z3, Quint's evaluator and Chromium must be installed (`vibestack doctor --install`). Dafny has no Linux arm64 build. | Heavy first-run setup. A cloud container on arm64 needs an x64 image. | First-run setup screen driven by `doctor --json`. Remote boxes later. |
| Fast release cadence, single maintainer. | Breakage risk. | Exact version pin, contract tests, a canary job against the newest release. |
| Checks are slow relative to canvas edits (proofs, browser exploration). | Verification cannot be a live, per-keystroke signal. | Checks belong to a run. The canvas shows the last verdict and whether it is stale. |
| Story identity is the heading text. | Renames break links. | Our trace file maps persistent IDs to headings and rewrites on rename. |
| Design reaches code only through tokens and the interface package. | A frame is not reproduced pixel for pixel by rule. | Token and component binding in the inspector; exact artwork exported as SVG assets; an advisory screenshot comparison. |
| VibeStack's rule: tests never compare pictures (`AGENTS.md`, "Tests"). | Visual fidelity cannot be a test inside the generated app. | Fidelity is a report in our tool, outside the app's test suite. Decision 17. |
| Agents may not add Markdown, edit `gen/`, `.spec-cache/`, `.studio/` or `spec/lock.json`, or run `accept`. | Our context for an agent cannot be a Markdown file in the project. | The assignment goes on standard input and in a JSON file under a git-ignored folder. |
| Token schema has no spacing scale and only light and dark themes. | Our variables and modes do not all map. | Variables that cannot map are marked design only in the inspector. Raised upstream. |
| `signOff` defaults to `false`: a passing check records rule changes itself. | A rule changed by an agent could be recorded without a person reading it. | Projects made by this workspace set `"signOff": true`. Decision 16. |

## Using VibeStack to build this product

The product has two kinds of code, and VibeStack suits one of them.

- **Behavioural core: specify and prove with VibeStack.** Transactions and undo, the agent run life cycle, proposal acceptance, the capability status rules, and the session around a project are state machines with rules such as "a run's changes reach main only by acceptance". These go in `spec/` with Quint and are proved. Studio itself is built this way and is the working example (`packages/studio/spec/index.md`).
- **Engines: outside the spec.** Geometry, rendering, text and effects are numeric code Quint cannot express. They are plain TypeScript packages with property-based and reference-image tests, outside the VibeStack lint rules.

Proposed setup: one workspace in VibeStack's `typescript` mode. Whether engine packages can sit in that workspace without tripping the lint and the `tests` stage is the lint spike in Phase 0. The fallback is two workspaces in one repository.

## Requests to raise upstream

Worth asking Shaw before building around their absence.

1. A documented export or stable JSON schema for `check`, `gen` and the review ledger.
2. An option for Studio to accept a configured agent list and to run under another local origin.
3. Stable IDs for stories and rules, or a blessed sidecar for them.
4. A place for a design link in the component catalog (a field naming a design node).
5. A spacing scale and named modes in the token schema.

## Open points to verify by running (Phase 0)

1. `doctor` and a green `check` on the reference Mac at the pinned version.
2. A headless agent run in a worktree, started the way Studio starts one, ending in a green or review-only check.
3. The baseline test above.
4. The lint and ownership spike for engine packages.
5. How the lint treats inline SVG artwork with literal colours.
6. Whether our tracked `CLAUDE.md` survives `vibestack link`.
7. Framing the development server in our preview panel.
