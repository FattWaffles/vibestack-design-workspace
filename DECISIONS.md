# Decisions

The log of every architectural decision, its reason, and what would reverse it.
Nothing below is final until Josie reviews it. A decision changes only by adding a dated entry here, never by silent edit elsewhere.

Status values: **Proposed** (awaiting review), **Pending spike** (proposed, and a Phase 0 test must confirm it), **Accepted**, **Replaced**.

Date of all entries below: 2026-12-07.

## Decisions

### 1. VibeStack is a pinned dependency, driven through its command line, behind one adapter package

- Status: Proposed
- Reason: the `vibestack` package exports no function for check, generation or review. The command line is the documented surface. The project releases several times a week.
- Consequence: `packages/vibestack-adapter` is the only package that names VibeStack. Contract tests guard the `check --json` shape. The version is pinned to an exact release tarball.
- Reverse if: VibeStack ships a documented programmatic API.

### 2. Do not embed or fork VibeStack Studio

- Status: Proposed
- Reason: Studio forbids framing and cross-origin calls, runs one job at a time, and its routes are internal. Forking a codebase that changes daily means carrying every change by hand.
- Consequence: we reuse Studio's file conventions and ideas (change manifest, sync prompt, restoring tool-owned files, pinned notes), not its code or its server. A designer may still open Studio beside this workspace on the same project; both read the same files.
- Reverse if: Shaw prefers this product to live inside the VibeStack repository, or Studio gains an embed mode. See open question 2.

### 3. One git repository per project holds design, spec, prototype exports and code

- Status: Proposed
- Reason: the brief's core principle is that design, specification and implementation stay connected. One repository means one commit can hold a frame, its story and its implementation, and one branch isolates all three.
- Consequence: project layout in `ARCHITECTURE.md`, "Project on disk".

### 4. An agent run is isolated in its own git worktree and branch

- Status: Proposed
- Reason: VibeStack already provides and registers worktrees for agents. A worktree gives a run its own files, its own check and its own preview server, so runs can go in parallel and a rejected run leaves no trace on main.
- Consequence: accepting a run is a merge the designer triggers. Rejecting removes the worktree.

### 5. The design document is stored as deterministic JSON files with persistent IDs, merged by structure, with no CRDT for now

- Status: Proposed, depends on open question 6
- Reason: the brief asks for Git integration, branches, visual diffs and selective acceptance, not for live multi-user editing. Text files with stable key order give readable diffs and work with git as it is. A structural three-way merge by node ID and property gives conflict detection and per-object acceptance.
- Consequence: one file per top-level frame under `design/pages/`. The in-memory store keeps a transaction log for undo. The store sits behind an interface so a CRDT (Loro or Automerge, both MIT) can replace it if live collaboration is required.
- Reverse if: real-time collaboration becomes a requirement.

### 6. One command registry serves menus, shortcuts, the inspector, the command palette, context menus, the headless command line and agent tools

- Status: Proposed
- Reason: required by the brief, section H. It is also what makes agent changes traceable and reversible: an agent can only do what a command does, and every command produces a transaction.
- Consequence: interface code never mutates the document directly. A static test enforces it.

### 7. Menus show only what works

- Status: Proposed
- Reason: the brief forbids presenting nonfunctional menu items as completed features.
- Consequence: a menu item is enabled only when its capability is Implemented or Verified in `FEATURE_REGISTRY.md`. Planned items are hidden by default and visible, greyed and labelled with their status, under View, Show planned features.

### 8. Rendering uses Skia through CanvasKit, behind a renderer interface

- Status: Pending spike
- Reason: one BSD-3-Clause library covers anti-aliased paths, stroke-to-path conversion, path Booleans, gradients including conic, blend modes, image filters, programmable shaders for raster effects, and text shaping. A Canvas 2D or SVG renderer cannot carry the effects and appearance stacks the brief lists.
- Consequence: `packages/render` defines the interface; the CanvasKit backend implements it. A reference CPU path exists for tests and export.
- Reverse if: the CanvasKit probe in Phase 0 fails on outline stroke, Boolean accuracy, shader effects or headless use in Node. Alternatives to probe then: Vello (Apache-2.0) through WebGPU, or a custom WebGL renderer.

### 9. The geometry kernel sits behind its own interface, with Skia PathOps as the first implementation

- Status: Pending spike
- Reason: Outline Stroke, Offset Path, Booleans and Simplify must return real, editable geometry. Curve Boolean code is where vector tools fail in practice, so it must be replaceable and fuzz tested.
- Consequence: property-based tests define correctness (for example, area of union equals the sum of areas minus the intersection). Candidates for a second implementation: Paper.js Booleans (MIT), kurbo (Apache-2.0) compiled to WebAssembly.

### 10. TypeScript first; a Rust kernel compiled to WebAssembly is an option kept open

- Status: Proposed
- Reason: the document, command, agent and host layers are easiest to share between browser and Node in TypeScript, and VibeStack's own stack is TypeScript. Hot numeric paths can move later without changing the interfaces in decisions 8 and 9.

### 11. Auto layout uses an existing flexbox and grid engine

- Status: Pending spike
- Reason: auto layout must match what a browser does with the generated code, or design and implementation drift. Taffy (MIT, flexbox and CSS grid) and Yoga (MIT, flexbox) are both candidates.
- Consequence: Phase 0 picks one on grid support, size and accuracy against a browser.

### 12. Local host process plus web interface first; a desktop shell later

- Status: Proposed, shell choice open (question 4)
- Reason: this is the shape VibeStack Studio uses and it reaches a working end-to-end flow soonest. The top application menus are drawn inside the window, so they do not depend on a desktop shell.
- Consequence: `packages/host` is a Node process that owns files, git, child processes and preview servers. For the shell, Electron (MIT) is proposed over Tauri (Apache-2.0) because one fixed browser engine gives the same rendering on every machine, which matters for a graphics tool.

### 13. This product is itself built as a VibeStack project in `typescript` mode

- Status: Pending spike
- Reason: the behavioural core (transactions, run life cycle, acceptance, capability status) is exactly what VibeStack proves, and building with it tests the integration every day.
- Consequence: engine packages must sit outside VibeStack's app lint rules, which ban timers, effect hooks and `requestAnimationFrame`.
- Reverse if: the lint spike shows the engines cannot coexist. Fallback: two workspaces in one repository.

### 14. Tokens that reach code live in VibeStack's `tokens.json`

- Status: Proposed
- Reason: one source of truth. The file is validated, contrast checked and hot swapped into the running app.
- Consequence: the inspector edits tokens through the adapter. Variables that the schema cannot hold (spacing, extra modes) are stored in the design document and marked design only.

### 15. Story and rule text lives only in `spec/**/*.md`

- Status: Proposed
- Reason: two copies drift. VibeStack reviews, proves and fingerprints that text.
- Consequence: the design document stores a persistent ID and a pointer (file and heading). `design/trace.json` maps IDs to headings and is rewritten when a heading is renamed.

### 16. A person accepts every rule change and every run

- Status: Proposed, needs Josie's confirmation because it differs from VibeStack's default
- Reason: the brief asks for human-controlled acceptance. VibeStack's default `"signOff": false` lets a passing check record changed rules by itself.
- Consequence: projects created by this workspace set `"signOff": true`. Agents are never allowed to run `accept`. Merging a run and signing off rules are two visible actions by the designer.

### 17. Visual fidelity is a report, not a test in the generated app

- Status: Proposed
- Reason: VibeStack's rule is that tests never compare pictures. A designer still needs to see whether the build matches the frame.
- Consequence: the Test mode shows a side-by-side and an overlay difference of the frame and a screenshot of the running app. It informs the accept decision and blocks nothing by itself.

### 18. Libraries excluded or restricted on licence grounds

- Status: Proposed
- tldraw: its own licence, not an open-source one. Not used.
- Ghostscript (`ArtifexSoftware/ghostpdl`): GPL family. Not linked. EPS is written directly or by way of PDF.
- potrace: GPL (from memory, not looked up today). Not used. Tracing candidates: VTracer (MIT), ImageTracer (Unlicense).
- Penpot: MPL-2.0. Used as a reference for behaviour only. Copying files brings file-level copyleft.
- dockview: the repository's licence file says packages carry different licences. Check the exact package before use; FlexLayout (MIT) is the alternative.
- Adobe and Figma: no source code, assets, icons, names or file-format code taken from either. Interaction conventions only.

### 19. Capability status needs evidence

- Status: Proposed
- Planned: listed, no code. In development: a branch exists. Implemented: the command exists, validates its input, is undoable, runs headless, and has passing tests. Verified: its acceptance criteria in `ROADMAP.md` were run and the date and commit are recorded in `FEATURE_REGISTRY.md`. Blocked: the blocker is named.
- A status moves in the same commit as the code and tests that justify it.

### 20. The nine documents are created before `vibestack init`

- Status: Proposed
- Reason: VibeStack's hook guards new Markdown files once a project is linked. Created first, they are existing documents, and its rule "put what you learn in an existing document" then points at them.
- To verify: that our tracked `CLAUDE.md` stays tracked after `vibestack link`.

### 21. Agent drivers: Claude Code and Codex command lines first

- Status: Proposed
- Reason: these are the two programs VibeStack Studio starts, with known flags and known output streams. A driver interface keeps others possible.

### 22. The workspace interface follows the golden proportion contract

- Status: Proposed, values are the designer's call
- Reason: Josie's standing proportion system. Details and the measurement table are in `DESIGN_SYSTEM.md`.

## Open questions for Josie

Answers change the plan. Each has a default the plan currently assumes.

1. **Name, home and licence.** What is the product called, where does the repository live (personal, an organisation, private or public), and is the product open source? Default assumed: working title "VibeStack Design Workspace", local private repository, licence undecided. The licence decides whether MPL or GPL code can ever be considered.
2. **Relationship to VibeStack.** A separate product that depends on VibeStack (assumed), a contribution inside `lalalune/vibestack`, or a replacement for Studio? Where is Shaw's suggestion written down? The linked issue `eliza-research/thenetwork#1678` is the Network vision essay; it mentions VibeStack as the Network's verification edge and does not mention a design tool.
3. **Who builds it and how fast.** Josie with agents, or a team? `ROADMAP.md` has no dates until this is known.
4. **Platform.** macOS first (assumed)? Is a browser tab with a local host process acceptable through Phase 2 (assumed), with the desktop shell later?
5. **Agents and cost.** Claude Code and Codex at launch (assumed), each running on the user's own account and paid by the user (assumed)?
6. **Collaboration.** Single user, local first (assumed), or live multi-user editing? This decides decision 5.
7. **Generated app targets.** VibeStack's default web stack on Cloudflare only at first (assumed)? Rust, Python, native and Web3 targets exist in VibeStack but multiply the work.
8. **Fidelity contract.** Should an implementation match the frame by tokens and structure with an advisory picture comparison (assumed), or within a pixel tolerance?
9. **Motion mode.** The brief names the mode and nothing in it. Assumed: timeline and keyframe animation of node properties, exported as CSS and Lottie. Confirm or correct.
10. **Research mode.** Assumed: sticky notes, shapes, connectors, sections, images and links on the same canvas, with any note linkable to a user story as evidence. Anything more, such as interview synthesis by an agent?
11. **Print depth.** CMYK, spot colour, ICC and EPS are in the registry at the architecture level. Is real print production a launch need or a later one (assumed later)?
12. **Sign-off default.** Confirm decision 16.
