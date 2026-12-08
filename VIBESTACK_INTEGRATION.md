# VibeStack integration

What VibeStack is, what it gives this product, what it does not, and how the two connect.
This file is the record of the source audit and of the first run. Nothing here is assumed: each claim names the file it was read in or the log it was observed in.

- Repository: https://github.com/lalalune/vibestack. On 2026-12-07 this address resolves to https://github.com/SlopDotCash/vibestack (GitHub API). The v0.4.0 release notes link their pull requests under the new owner.
- Audited in source: commit `1d96f16d` (2026-12-06), release v0.4.0, on 2026-12-07.
- Method of the source audit: read `README.md`, `SPEC.md`, `AGENTS.md`, the three package manifests, the Studio server and its own spec, and the stories, design, worktrees and lint modules.
- Run: release v0.4.0 was installed and run on 2026-12-07 in a throwaway project, `experiments/.sandbox/vs-probe` (git-ignored, its own git repository). Logs are in `experiments/phase0/logs/`, results in `experiments/phase0/results/`. The section "Run results, 2026-12-07" says what was run and what was not.
- Still not done: the baseline test, anything on a second machine, and every command listed under "Not tested" below.
- Requirement class (`DECISIONS.md`, decision 36): VibeStack behind a versioned adapter is an Architectural requirement (amendment section 21). The pinned release v0.4.0 is the candidate version, subject to the Phase 0 review (decision 1). The sandbox project and the host script are Experimental infrastructure. Nothing in this file is a Verified implementation.
- Class and reuse mode (`REPOSITORY_AUDIT.md`, combined summary table): Integration candidate, importing a dependency.

Status words used in this file: **demonstrated** (read directly in source, or observed in the run; a row confirmed by running says so), **suspected** (inferred, not read or run end to end), **unverified** (not checked).

## Verdict

### 1. What is it?

A toolchain for building an application with a coding agent, in which behaviour is written as stories and rules, modelled in Quint, and proved with Dafny. It is three packages, released as tarballs on GitHub Releases (not npm), MIT licensed, Node 26 or later, pnpm 10. The name `vibestack` on npm belongs to an unrelated package (confirmed by run: a pin by version number failed).

| Package | What it is | Evidence |
|---|---|---|
| `vibestack` | The command line (`vibestack`, also `spec`), the generator, simulator, prover, plus exports for testing, design tokens, lint and Vite | `packages/vibestack/package.json` |
| `vibestack-studio` | A local web page and server for editing stories, running checks, starting an agent and previewing the app. No runtime dependencies | `packages/studio/package.json`, `packages/studio/src/server.vibe` |
| `create-vibestack` | The scaffolder that copies `template/` | `README.md`, "Quickstart"; run on 2026-12-07 |

The default application it scaffolds: React 19, Vite 8, Tailwind 4, shadcn/ui on Radix, design tokens in one JSON file, VibeLang on Effect 4 for side effects, Vitest and Playwright, Alchemy 2 on Cloudflare for deployment.

### 2. What is genuinely good or original?

- **The story is the unit of work, with a checkable chain under it.** `spec/**/*.md` holds `## Story:` headings, `###` rules, and a Quint block per rule. `vibestack check` runs eleven stages over that chain: model, always, sometimes, replay, types, proof, tests, traces, explore, review, prototype (`SPEC.md`, "Stages of pnpm check"). demonstrated. Confirmed by run for ten of the eleven; the prototype stage did not appear on a project with no prototype files.
- **A counterexample, not a failed assertion.** A broken rule returns the exact event sequence that breaks it (`README.md`, "Your first change"). demonstrated. In the run the agent reported that the check caught a mistake in its first test driver, and the saved counterexample file is in its commit (`apps/app/test/counterexamples/app__notes/`). The file is demonstrated; the account of how it arose is the agent's own and is suspected.
- **Traceability already exists on the code side.** Code cites a story by file and heading (`// spec/app/index.md, "Story: Say hello"`), tests must cite one, a component names its model with an `@model` tag, and the component catalog records each component's source file and line, props, stories, citations and the generated identifiers it uses (`packages/vibestack/src/stories/emit.ts`, `Component` interface). demonstrated. Confirmed by run for citations: the agent cited the new story in five files.
- **A typed, validated design token file.** `tokens.json` has a fixed schema, colours only in `oklch()`, and a change function that refuses any change breaking WCAG AA contrast (`packages/vibestack/src/design/tokens.ts`, `applyChanges`, `contrastIssues`). A Vite plugin swaps token values into the running app without a rebuild (`packages/vibestack/src/vite.ts`, `designTokens`). demonstrated in source, not run.
- **A design feedback channel to the agent.** HTML files in `prototype/` are shown in Studio, a person pins notes to elements, the notes land in `prototype/.notes.json`, and `check` fails until an agent applies and removes them (`packages/vibestack/src/prototype-notes.ts`, `SPEC.md` stage table). demonstrated in source, not run.
- **Isolation for parallel agents.** `vibestack worktrees add <name> --purpose <text>` makes a git worktree on its own branch and registers who made it and why. `vibestack remote` moves heavy checks to remote boxes, one per worktree (`README.md`, "Commands", "Remote boxes"). demonstrated. Worktrees confirmed by run; remote boxes not run.
- **A guard on what agents may touch.** Under Claude Code a hook passes each tool call through VibeStack. In the run it refused the deletion of a saved counterexample folder and the deletion of a test file (in a command that also appended to another test file). demonstrated by run. Whether the guard stops a shell append or rewrite of a test file is unverified.

### 3. What the investigation uncovered that is not obvious

Each row keeps the four parts: observation, source, interpretation, what would disprove it.

| Finding | Source | What it means for us | Disproved by | Status |
|---|---|---|---|---|
| The `vibestack` package exports nothing for check, generation or review. Its exports are alchemy, emulate, qa, formal, testing, stories, design, eslint, remote-cache, chromium, config and vite. | `packages/vibestack/package.json`, `exports` | The stable way in is the command line. `vibestack check --json` prints one JSON result per stage, then a final object. We treat that output as the contract and pin the version. | A documented pipeline export in a later release | demonstrated. Output shape confirmed by run |
| VibeStack contains no model and no agent of its own. Studio starts an outside program: `claude -p --output-format stream-json ...` or `codex exec --json ...`, with the prompt on standard input. No model SDK is imported in either package's source. | `packages/studio/src/server.vibe`, `AGENTS` map, lines 35 to 48; import search | "Invoke VibeStack to implement a story" means: write the story into the spec, start a coding agent that follows `AGENTS.md`, and let it loop on `check`. Run orchestration is ours to build. | An agent loop found inside `packages/vibestack` | demonstrated. Confirmed by run: our own host started the agent, and nothing in VibeStack did |
| Studio cannot be placed in a frame or called from another web page. It sends `frame-ancestors 'none'`, refuses a request whose Origin differs from its own host, and answers only on a loopback Host. | `packages/studio/src/server.vibe`, `STUDIO_SECURITY_HEADERS`, request guards near line 700 | We cannot embed Studio's interface in ours. A local process can call its routes, but they are not documented or versioned. | An embed mode or a documented API | demonstrated in source. Studio was not run |
| Studio runs one job at a time per project: `Job = Idle, Checking, Syncing, SigningOff, Building`, and a job starts only when none runs. | `packages/studio/spec/index.md`, "A job starts only when none is running" | Studio is not a parallel orchestrator. Parallel runs need one worktree and one check process each. | Studio accepting concurrent jobs | demonstrated in source |
| Stories and rules are identified by heading text. A rule's key is `<story> / <heading>`, and a renamed heading counts as one rule removed and one added. | `SPEC.md`, "Writing a spec" and "Review" | VibeStack has no persistent IDs. Ours must live in our own trace file and follow renames. | Stable IDs appearing in the spec format | demonstrated. The review items in the run were keyed by heading text |
| The spec language covers behaviour only. Quint blocks hold types and pure definitions over integers, booleans, strings, records, sums, lists, sets and maps. No floating point, no loops. | `SPEC.md`, "What goes in the Quint blocks", "Supported Quint" | Geometry, layout and appearance cannot be specified or proved there. The visual document is ours. The spec stays the truth for behaviour. | Numeric or visual types added to the spec language | demonstrated |
| Generated apps are held to the tokens by lint. Arbitrary colours, radii and shadows are refused, palette colours are refused, raw `input` and `textarea` are refused, and `applyChanges` rejects a token path that does not already exist. | `packages/vibestack/src/design/eslint.ts`, `packages/vibestack/src/design/tokens.ts`, `packages/vibestack/src/eslint.ts` line 3701 | A designer's free colour reaches the app only as a token. New tokens are added by editing `tokens.json` and passing `parseTokens`, not by `applyChanges`. Exact artwork ships as an asset. | The lint accepting literal values | demonstrated. Confirmed by run for a literal color in a style attribute |
| The lint also refuses effect hooks, timers and `requestAnimationFrame`, and bans redux, zustand, mobx, jotai, recoil, valtio, xstate and other interface frameworks. | `packages/vibestack/src/eslint.ts`, lines 1073, 1818 to 1822; `experiments/phase0/logs/08-lint-canvas-code.log` | A canvas engine cannot live under these rules. Decision 40: only the behavioural core is a VibeStack-checked spec, and engines and interface live in packages outside this lint. | A way to exclude a package inside one workspace, shown by a spike | demonstrated by run (six errors on one canvas component). Excluding a package inside one workspace is unverified |
| Proof has stated limits. `leadsTo` rules are never proved, laws of opaque functions are assumed, `valid...` predicates are checked only when run, and an obligation may be accepted as simulated only. | `SPEC.md`, "Liveness", "Opaque functions", "Checked values", "Review" | Our interface must show each rule as proved, simulated or assumed. It must never show one blanket "verified". | none needed, the document states it | demonstrated |
| The project's own examples carry no accepted unproved obligations. | `unproved` is empty in all nine `spec/lock.json` files (template, seven examples, Studio) | The proof stage is used in earnest by its author, not waived. | A lock file with recorded exceptions | demonstrated |
| The project is 25 days old and moving fast: created 2026-11-12, about 1,438 commits, almost all by one author, six releases between 2026-12-03 and 2026-12-07. CI on `main` shows real failures followed by fixes on 2026-12-07. The repository changed owner in that time. | GitHub API, 2026-12-07 | Tests are run and failures are fixed, which is the behaviour that matters. Breaking changes are likely. Pin an exact release and put contract tests in front of it. | A period of stable releases | demonstrated |
| A deployed app sends `X-Frame-Options: DENY`. The development server does not send it. | `template/apps/app/public/_headers`; `experiments/phase0/results/layout-probe.json` | Our preview panel can frame the local development server. It cannot frame a deployed app. | A release in which the development server sends a frame-blocking header | demonstrated by run: the Vite server sent neither `X-Frame-Options` nor `Content-Security-Policy`, and an iframe on another origin showed the app |
| In a scaffolded project `CLAUDE.md` is a git-ignored symbolic link to `AGENTS.md`. VibeStack's rules sit in `AGENTS.md` between a start and an end marker. Text added after the end marker survived `vibestack link`. | `packages/vibestack/src/skill-links.ts`, lines 28, 748 to 763; sandbox `.gitignore` line 13; `ls -l` and `vibestack link` in the sandbox | Our own documents are created before any `vibestack init`. What `init` or `link` does to a `CLAUDE.md` that is already a tracked, ordinary file was not run. | A run of `vibestack init` on a copy of this repository | demonstrated for a scaffolded project. Unverified for an existing repository |
| VibeStack's hook blocks new Markdown files under Claude Code. | `AGENTS.md`, "Hard rules" | An agent's context cannot be a new Markdown file in the project. | A run in which an agent adds a Markdown file | demonstrated in source. Not tried in the run |
| The scaffolder reaches outside its own folder. Run inside this repository, it registered a `post-checkout` hook section in this repository's `.git/config` and wrote `.git/vibestack-hook`. It also installs Dafny, Z3, Chromium, FFmpeg and its own pnpm under the home folder. | `experiments/phase0/logs/02-scaffold-default.log`; this repository's `.git/config` before the clean-up | A generated application is never scaffolded inside another repository (decision 38). First-run setup must tell the designer what is installed and where. | A scaffolder option that leaves the enclosing repository alone | demonstrated by run. The hook was removed by hand |
| `create-vibestack --vibestack-version 0.4.0` fails. It writes the bare version into the dependency catalog, and pnpm then looks on npm, where the latest `vibestack` is an unrelated 0.1.2. Without the flag, the release pins its own tarball address. | `experiments/phase0/logs/01-scaffold.log`; sandbox `package.json` line 61 | The adapter never passes a bare version. It names the release tarball address and then reads the pin back from `package.json` (decision 1). | A release in which the flag resolves release tarballs | demonstrated by run |
| A new worktree is not ready to use. `vibestack worktrees add` took 0.8 s and gave a folder with no `node_modules`, no `.claude/` settings and no `CLAUDE.md` link. `pnpm install --frozen-lockfile` (7.3 s) created them through its `vibestack link` step. | `experiments/phase0/logs/05-worktree-add.log`; `experiments/phase0/results/agent-run-run-notes.json`, `prepare` | The host installs before it starts an agent. Until then VibeStack's own guard and deny rules are not in the worktree. | A release in which `worktrees add` installs | demonstrated by run |
| `.worktrees.json` records who made a worktree: branch, base, time, purpose, and `createdBy` with the agent name and the session id of the Claude session that ran the command. | sandbox `.worktrees.json` | VibeStack reads the calling agent's environment. Our host should expect its own identity there, and must not depend on it. | none needed | demonstrated by run |
| The generated `AGENTS.md` tells agents to merge easy changes directly to `develop` or `main`, to keep every pushed branch merged or in an open pull request, and to prune branches. | sandbox `AGENTS.md`, "Working on a task" | This conflicts with our rule that nothing reaches `main` without a person. The host must override it in the prompt and deny the git commands (`AGENT_PROTOCOL.md`). | A VibeStack profile without these instructions | demonstrated by run: the prompt override held and `main` stayed at its commit. The agent attempted none of the denied commands, so that the deny list stops an attempt is unverified |
| VibeStack's guard and its deny rules reach Claude Code through the project's own `.claude/settings.json`, which `vibestack link` writes. | sandbox worktree `.claude/settings.json`: 14 deny rules, 6 ask rules, a `SessionStart` and a `PreToolUse` hook | `AGENT_HARNESS_AUDIT.md` advises starting a run with project settings switched off, because a repository can put anything in that file. Doing so would also switch off VibeStack's guard. The host must load the guard from a copy it owns. | A VibeStack command that prints the guard for a host to install | demonstrated by run that the guard loads from project settings. The host-owned copy is designed, not built |
| `check` remembers results. A check with nothing changed returned in 0.55 to 0.65 s, against 69.5 s for the first full check. | `experiments/phase0/results/agent-run-run-notes.json`, `hostCheckMs`; `experiments/phase0/logs/07-check-after-accept.err` | The host's own check after an agent's last check is nearly free. A cold check is slow, mostly the 60 s browser exploration. | none needed | demonstrated by run |

**The three tests.**

- **Baseline test: not run.** It is still open after Phase 0: the same five change requests on the template project, once with VibeStack's agent rules and check loop and once without, comparing the defects each run lets through. One story was implemented once, with the rules and the loop. That shows the loop works. It does not show what the loop adds.
- **Falsifiability test: passes.** The claim is "the generated code keeps every rule". The result that would prove it wrong is an app that passes `check` while a reachable state breaks a stated `always` rule. The project names its own failure conditions (simulated only, liveness never proved) and ships self tests titled "each check catches its own kind of mistake" (`package.json`, `selftest:tools:*`). demonstrated in source. In the run, a hand test of the generated app agreed with the story's rule (five notes kept, the sixth refused), which is one case and not a proof.
- **Contradiction test: three edge cases found.** (a) "Zero runtime npm dependencies" for Studio holds: its manifest has none. (b) "A proof covers every case a rule speaks of" (`README.md`) has the exceptions listed above, stated in `SPEC.md` itself. (c) `AGENTS.md` says "No comments but spec citations and tool directives", yet `packages/studio/src/server.vibe` lines 62 and 67 carry plain explanatory comments. Minor, and it shows the rules are enforced by lint within a scope, not absolutely. suspected (lint scope not read). (d) The scaffolder's help text offers `--vibestack-version <ver|path>` to pin a version, while `README.md` says the npm name belongs to someone else. A bare version therefore cannot work, and it did not. demonstrated by run.

### 4. What could it improve in this project?

Project: this workspace (`12-2026-VibeStack-Design-Workspace`).

| Change | VibeStack part reused | Run on 2026-12-07 |
|---|---|---|
| User stories and behavioural specifications are not reinvented. | The spec format and `spec/**/*.md` as the single home of story and rule text | A story written by the host was given rules and a model by the agent |
| "Verified functionality" has a real meaning. | `vibestack check --json`, eleven stages, counterexamples | Confirmed |
| The code side of design-to-code traceability exists already. | Citations, `@model`, `generated/stories/catalog.json` | Citations confirmed. Catalog not run |
| Tokens flow from the inspector to a running app without a rebuild. | `tokens.json`, `vibestack/design/tokens`, the `designTokens` Vite plugin | Not run |
| The component panel can list real coded components with their props. | `catalog.json`, `ComponentMeta` files | Not run |
| A frame can be handed to an agent as a concrete artefact. | `prototype/*.html` and `prototype/.notes.json` | Not run. The run passed the frame's id in the prompt only |
| Agents run isolated and in parallel. | `vibestack worktrees`, `vibestack clean`, `vibestack remote` | One worktree and one agent confirmed. Two at once, `clean` and `remote` not run |
| Human control of rule changes. | `"signOff": true` and `vibestack accept` | Confirmed |
| Functional previews, including phones. | The app's own Vite server, `vibestack device` | Vite preview confirmed. `device` not run |
| Deployment. | `pnpm run deploy` through Alchemy on Cloudflare | Not run |

### 5. Install, extract ideas, keep as reference, or ignore?

**Install as a pinned dependency and drive it through its command line. Extract ideas from Studio; do not embed or fork it.**

The run supports this verdict for the build-run loop on the default scaffold: scaffold, check, worktree, an outside agent, sign-off and preview all worked through the command line alone. The fit for this product's own code is narrower than first proposed (decision 40).

Ideas taken from Studio's source: the change manifest and its per-change to-do list (`packages/studio/src/doc.ts`), the sync prompt, restoring the files only the tools may write after an agent run (`restoreOwnedFiles`), the readable log lines from each agent's JSON stream (`readable`), and the pinned-note format.

**Recheck trigger:** any VibeStack minor release, a documented programmatic API or embed mode for Studio, stable IDs in the spec format, a change to the `check --json` output, a change to what the scaffolder or `link` writes outside the project, or the repository moving again.

## Run results, 2026-12-07

Machine: Apple M3 Pro, 18 GB. Node 20 was installed and VibeStack needs 26, so Node 26.14.0 (checksum verified against the published list) and pnpm 10 were installed under `experiments/.tools/`, which is git-ignored. Nothing was installed system-wide by hand. Every row is demonstrated by run unless it says otherwise. Paths under `logs/` and `results/` are in `experiments/phase0/`. The logs and results are in the repository with home folder paths replaced by `<project>` and `<home>`; only the raw agent event stream stays local, in the git-ignored sandbox (`experiments/.sandbox/`).

| Step | What happened | Evidence |
|---|---|---|
| Scaffold with `--vibestack-version 0.4.0` | Failed in 5 s with `ERR_PNPM_NO_MATCHING_VERSION`. A partial project folder was left and had to be removed. | `logs/01-scaffold.log` |
| Scaffold with the release's own default, `--no-dev` | Succeeded in 69 s. `package.json` pins `vibestack` to the v0.4.0 release tarball address. | `logs/02-scaffold-default.log` |
| What the scaffold put outside the project | Dafny 4.11.0 and Z3 4.12.1 under `~/.cache/vibestack/dafny/`. Chromium, a headless Chromium shell and FFmpeg under the Playwright cache, `~/Library/Caches/ms-playwright/`. pnpm 10.24.0, the version the project names, under `~/Library/pnpm/`. Quint's evaluator v0.7.1 under `~/.quint/`. A hook section in the enclosing repository's `.git/config` and the file `.git/vibestack-hook`. | `logs/02-scaffold-default.log` |
| Clean-up and isolation | The hook section and file were removed from this repository. The probe was made its own repository with `git init`, and `vibestack link` installed the hook there. | `git config` of both repositories |
| `vibestack doctor` | Every line passed: node, version (v0.4.0, reported as latest), pnpm, dafny, z3, quint, chromium, stack, lint (54 source files), skills (10 agent skill links), manifest (8 managed files), worktrees, worktree hook, tool guard, in the scaffolder's own doctor output (`logs/02-scaffold-default.log`), with one advisory: no Cloudflare profile, needed only for live deploys. The separate doctor run (`logs/03-doctor.log`) exited 0 with two advisories: the same one, and worktree hook not installed. That the second follows from removing the hook from the enclosing repository is suspected. A doctor run after `vibestack link` in the probe's own repository was not recorded. `doctor --json` was not run. | `logs/02-scaffold-default.log`, `logs/03-doctor.log` |
| First full `vibestack check --json` | Exit 0 in 69.5 s. 41 JSON lines: 40 stage results and a final line `{ok: true, results, next: "all green", wrote: {}}`. Every stage result carried `ok, stage, summary, detail, where`. Stages seen: model, always, replay, sometimes, types, proof, traces, tests, explore, review. The explore stage reported 545 browser actions in 60 s. | `logs/04-check-first.jsonl`, `logs/04-check-first.err` |
| Sign-off switched on | `vibestack.json` with `"signOff": true`, committed in the probe. | probe commit `b742bfe` |
| `vibestack worktrees add run-notes --purpose "..."` | 0.8 s. Path `.worktrees/run-notes`, branch `run-notes`, base `main`. `.worktrees.json` records the creating agent and session id. | `logs/05-worktree-add.log` |
| Install in the worktree | `pnpm install --frozen-lockfile`, 7.3 s. Its link step created `.claude/settings.json` and the `CLAUDE.md` link. | `results/agent-run-run-notes.json`, `prepare` |
| Agent run | The host wrote a story with no rules into `spec/app/notes.md` and started Claude Code headless in the worktree. In 346 s and 81 turns the agent wrote 8 rules with their Quint model, a VibeLang shell, a React panel and the tests, and stopped with only the review stage failing. It touched no tool-owned file. Details are in `AGENT_PROTOCOL.md`, "What the real run showed". | `results/agent-run-run-notes.json` |
| The host's own check after the run | Exit 1. 50 stage results. One failing: review, "spec/app/notes.md: 10 item(s) to reconcile, then run `pnpm accept`", carrying a `rules` list of 8 entries. The 10 items are one document, one story and eight rules. 0.55 s, because the agent's last check was remembered. | `results/agent-run-run-notes.json`, `hostCheck` |
| `pnpm accept` | Run once, in the throwaway sandbox, to test the mechanism. In the product only a person does this. It recorded the document, the story and the rules. The next check: exit 0, 50 stage results, "all green", 0.65 s. `git status` showed only `spec/lock.json` changed. | `logs/07-check-after-accept.jsonl`, `logs/07-check-after-accept.err` |
| Preview | `pnpm dev --port 5273 --strictPort` in the worktree's `apps/app` served the app. By hand in a browser: five notes kept, the sixth refused, remove works. | `results/app-preview.json` |
| Framing the preview | The development server sent no `X-Frame-Options` and no `Content-Security-Policy` header. An iframe on another origin showed the app inside the layout probe's canvas panel. | `results/layout-probe.json`, `generatedAppEmbeddedInCanvasPanel` |
| Design link in generated code | The agent put `data-design-id` with the frame's id on the panel's root element, `apps/app/src/NotesPanel.tsx` line 30, as the prompt asked, and the lint and the check accepted it. | `results/agent-run-run-notes.json`, `trace` |
| Lint against canvas-style code | A React component with an effect hook, two `requestAnimationFrame` calls, a `setInterval` and a literal color got six errors: two for effect hooks, three for timers, one for the literal color. The file was removed afterwards. | `logs/08-lint-canvas-code.log` |
| `AGENTS.md` and `CLAUDE.md` | `CLAUDE.md` is a git-ignored symbolic link to `AGENTS.md`. Text added after the end marker of the managed block survived `vibestack link`. | sandbox files |
| VibeStack's guard during the run | It refused two of the agent's shell commands: one that deleted a saved counterexample folder, and one that deleted a test file (the same command also appended to another test file). The one plain shell append to a test file was refused by the driver, not by the guard. | raw agent stream, kept in the git-ignored sandbox |

### Failed or negative results

1. A bare version number cannot pin VibeStack.
2. The scaffolder changed the git configuration of the repository around it.
3. A fresh worktree has no dependencies, no agent settings and no guard until install runs.
4. The generated `AGENTS.md` asks agents to merge and push.
5. The lint refuses the code a canvas, a timeline or any animated interface needs.
6. VibeStack's guard depends on project settings that a careful host would switch off.

### Not tested

`create-vibestack --lang ts` and every target other than the default. `vibestack init` on an existing repository, including what it does to a tracked `CLAUDE.md`. The Markdown hook. `doctor --json`, `worktrees --json`, `worktrees add --base`, `clean`. `check --only`, `--frozen` and `--nightly`. The prototype stage, prototype files and pinned notes. The component catalog. The token functions and the `designTokens` plugin. Studio. `qa`. Deploy and deploy plan. Remote boxes. `device`. Inline SVG artwork with literal colours under the lint. Two agent runs at the same time. Codex as the agent. A second machine, Linux, Windows.

## What VibeStack does not provide

All demonstrated by absence in the source read, except where marked.

- A visual canvas, vector data, layout model, or any design file format.
- A link from a design element to code. Its links run story to rule to code and test. The `data-design-id` attribute in the run is ours, carried by the prompt.
- Persistent identifiers for stories, rules or components.
- Parallel orchestration, proposal review, selective acceptance, visual diff or a branch interface.
- A generator from a design to React. An agent writes `src/*.tsx` by hand. Confirmed by run.
- Variables or themes beyond light and dark colours. There is no spacing scale in the token schema (`packages/vibestack/src/design/tokens.ts`, `Tokens`).
- A deployment target other than Cloudflare in the default stack.
- A worktree that is ready for an agent the moment it is made. Demonstrated by run.
- Agent rules that leave merging to a person. Demonstrated by run.

## The adapter

One package, `packages/vibestack-adapter`, is the only code that knows VibeStack exists. Everything else talks to its interface. If VibeStack changes, one package changes. The adapter is versioned with the VibeStack release it was tested against.

| Adapter function | VibeStack surface | Stability | Run on 2026-12-07 |
|---|---|---|---|
| `doctor()` | `vibestack doctor --json` | command line, documented | Plain output confirmed. `--json` not run |
| `scaffold(target)` | `pnpm dlx --package=<release tarball address> create-vibestack <name> --no-dev [--target ...]` | command line, documented | Confirmed for the default target. Rules from the run: never pass a bare version; read the pin back from `package.json`; run it in a folder that is not inside any other git repository (decision 38); remove a partial folder after a failure; report what is installed under the home folder |
| `check(dir, {only, frozen})` returns stage results and verdict | `vibestack check --json [--only] [--frozen]`; result shape `{ok, stage, summary, detail, where?, rules?}` from `packages/vibestack/src/gen-fast.ts`; final line `{ok, results, next, wrote}` | command line documented; JSON shape read in source, guarded by a contract test | Output contract confirmed on a green check (40 results) and a failing one (50 results, `rules` on the failing review result). Exit code 0 when green, 1 when failing. `--only` and `--frozen` not run |
| `generate(dir)` | `vibestack gen` | command line, documented | Not run by the host. The agent's checks generated `gen/` |
| `accept(dir)` | `vibestack accept`, only on a person's action | command line, documented | Confirmed once in the sandbox: it changed only `spec/lock.json` and the next check was green |
| `readSpecs(dir)`, `writeStory(...)`, `renameHeading(...)` | `spec/**/*.md` format as in `SPEC.md` | file format, documented | `writeStory` confirmed in its simplest form: a new file with a title, a `## Story:` heading and a quoted story was accepted as the agent's starting point |
| `readCatalog(dir)` | `generated/stories/catalog.json`, `ComponentIndex` version 1 | file, shape read in source | Not run |
| `readTokens`, `proposeTokenChanges`, `writeTokens` | `vibestack/design/tokens` (`parseTokens`, `applyChanges`, `contrastIssues`), `vibestack/design/project` | package export, public | Not run |
| `exportPrototype(frame)`, `readNotes`, `writeNotes` | `prototype/*.html`, `prototype/.notes.json` (`{"v":1,"notes":[...]}`) | file, shape read in source | Not run |
| `addWorktree(name, purpose, base)`, `listWorktrees`, `clean` | `vibestack worktrees add`, `worktrees --json`, `clean --json` | command line, documented | `add` confirmed: 0.8 s, path `.worktrees/<name>`, branch `<name>`. Rule from the run: `addWorktree` is followed by `pnpm install --frozen-lockfile` before any agent starts. `--base`, `worktrees --json` and `clean` not run |
| `startPreview(dir)` | the project's `dev` script; Vite on ports 5173 to 5192 | project script | Confirmed with `pnpm dev --port <n> --strictPort` in `apps/app`. The preview can be framed |
| `deploy(dir)`, `deployPlan(dir)` | `pnpm run deploy`, `pnpm deploy:plan` | project script | Not run |
| `qa(dir)`, `explore(dir)` | `vibestack qa plan/run/status --json`, the `explore` stage | command line, documented | The explore stage ran inside `check`. `qa` not run |
| `guardSettings()` (new) | the deny rules, ask rules and hooks that `vibestack link` writes into `.claude/settings.json` | file written by the tool, shape observed in the run | Observed. The function, which hands the guard to the host so project settings can stay off, is designed and not built |

Not used: Studio's HTTP routes (`/api/project`, `/api/events`, `/api/check`, `/api/agent`, `/api/publish`, `/api/sim` and the rest). They work from a local process but carry no promise. Decision 2 in `DECISIONS.md`.

## Limitations and conflicts

| Limitation | Effect | How we handle it |
|---|---|---|
| Node 26 or later; Dafny 4.11 with Z3, Quint's evaluator and Chromium must be installed (`vibestack doctor --install`). Dafny has no Linux arm64 build. | Heavy first-run setup: 69 s on this Mac and connection, with Dafny, Z3, two Chromium builds, FFmpeg and a pnpm copy placed under the home folder. A cloud container on arm64 needs an x64 image. | First-run setup screen driven by `doctor --json`, which lists what is installed and where. Remote boxes later. |
| Fast release cadence, single maintainer, a change of repository owner within the first month. | Breakage risk. | Exact pin by release tarball address, contract tests, a canary job against the newest release. |
| Checks are slow relative to canvas edits: 69.5 s cold, of which 60 s is browser exploration. | Verification cannot be a live, per-keystroke signal. | Checks belong to a run. The canvas shows the last verdict and whether it is stale. Unchanged work rechecks in under a second. |
| Story identity is the heading text. | Renames break links. | Our trace file maps persistent IDs to headings and rewrites on rename. |
| Design reaches code only through tokens and the interface package. | A frame is not reproduced pixel for pixel by rule. | Token and component binding in the inspector; exact artwork exported as SVG assets; an advisory screenshot comparison. |
| VibeStack's rule: tests never compare pictures (`AGENTS.md`, "Tests"). | Visual fidelity cannot be a test inside the generated app. | Fidelity is a report in our tool, outside the app's test suite. Decision 17. |
| Agents may not add Markdown, edit `gen/`, `.spec-cache/`, `.studio/` or `spec/lock.json`, or run `accept`. | Our context for an agent cannot be a Markdown file in the project. | The assignment goes on standard input and in a JSON file under a git-ignored folder. |
| Token schema has no spacing scale and only light and dark themes. | Our variables and modes do not all map. | Variables that cannot map are marked design only in the inspector. Raised upstream. |
| `signOff` defaults to `false`: a passing check records rule changes itself. | A rule changed by an agent could be recorded without a person reading it. | Projects made by this workspace set `"signOff": true`. Decision 16. The path works end to end, demonstrated by run. |
| The scaffolder writes into the git configuration of an enclosing repository. | Scaffolding a generated app inside the workspace product's repository changes that repository. | Generated applications live in their own git repositories. Decision 38. |
| The generated `AGENTS.md` asks agents to merge to `main`, push and manage branches. | An agent following its own project rules would bypass the person. | The host's prompt overrides it, the host denies commit, merge and push, and only the host commits. |
| A new worktree lacks dependencies, settings and guard. | An agent started at once would run with none of VibeStack's protections. | The host installs first, then starts the agent. |
| VibeStack's guard lives in project settings. | Switching project settings off for safety removes the guard; leaving them on trusts whatever the repository holds. | The host loads a copy of the guard that it owns and keeps project settings off (`AGENT_PROTOCOL.md`). Designed, not built. |
| The lint refuses effect hooks, timers, animation frames and literal colors. | The workspace's own canvas, timeline and node editor cannot be written under it. | Decision 40: only the behavioural core is VibeStack-checked. |

## Using VibeStack to build this product

The product has two kinds of code, and VibeStack suits one of them.

- **Behavioural core: specify and prove with VibeStack.** The run state machine, the permission and approval policy, trace link states and command transactions are state machines with rules such as "a run's changes reach main only by acceptance". These go in a `spec/` with Quint and are proved. Studio itself is built this way and is the working example (`packages/studio/spec/index.md`).
- **Engines and interface: outside VibeStack's lint.** Geometry, rendering, text, effects, motion and node evaluation are numeric code Quint cannot express, and the canvas, timeline and node editor need animation frames and effect hooks. They are plain TypeScript packages with property-based and reference-image tests.

This is decision 40, which replaces decision 13. The earlier proposal was one workspace in VibeStack's `typescript` mode holding everything, with the lint question left to a spike. The reason for the change: the lint refused a canvas component on six counts (`experiments/phase0/logs/08-lint-canvas-code.log`), and no way to exclude a package was found or tested. Still open: whether the behavioural core is a `--lang ts` VibeStack project beside the engine packages in one repository, or a separate package checked on its own. The `--lang ts` scaffold has not been run. No `spec/` exists in this repository yet, and `vibestack init` has not been run here.

## Requests to raise upstream

Worth asking Shaw before building around their absence.

1. A documented export or stable JSON schema for `check`, `gen` and the review ledger.
2. An option for Studio to accept a configured agent list and to run under another local origin.
3. Stable IDs for stories and rules, or a blessed sidecar for them.
4. A place for a design link in the component catalog (a field naming a design node).
5. A spacing scale and named modes in the token schema.
6. A scaffolder that leaves an enclosing repository's git configuration alone, or an option for it.
7. A `--vibestack-version` that resolves release tarballs.
8. An `AGENTS.md` profile without the merge, push and branch instructions, for hosts where a person gates merging.
9. A command that prints the guard and deny rules, so a host can install them without trusting project settings.
10. `worktrees add` with an option to install.

## Points to verify by running: results

| Point | Result | Status |
|---|---|---|
| 1. `doctor` and a green `check` on the reference Mac at the pinned version | Both passed. First full check 69.5 s. | demonstrated |
| 2. A headless agent run in a worktree, started the way Studio starts one, ending in a green or review-only check | Passed with Claude Code. Review-only after 346 s, green after sign-off. | demonstrated for Claude Code. Codex not installed, not tested |
| 3. The baseline test | Not run. | unverified |
| 4. The lint and ownership spike for engine packages | The lint refuses canvas code. Excluding a package was not tried. Decision 40 moves engines out of its reach. | demonstrated for the rule, unverified for the exclusion |
| 5. How the lint treats inline SVG artwork with literal colours | Not run. A literal color in a style attribute was refused. | unverified |
| 6. Whether our tracked `CLAUDE.md` survives `vibestack link` | In a scaffolded project `CLAUDE.md` is a link to `AGENTS.md`, and text after the managed block survived `link`. `init` on a repository with its own tracked `CLAUDE.md` was not run. | suspected |
| 7. Framing the development server in our preview panel | Worked from another origin. | demonstrated |

New points raised by the run, all open: the `--lang ts` scaffold and where the behavioural core lives; `vibestack init` on an existing repository; a host-owned copy of the guard with project settings off; two runs at once and the load of two checks; `clean` after a rejected run; the Codex driver through its app server; the same steps on a second machine.
