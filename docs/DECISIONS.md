# Decisions

The log of every architectural decision, its reason, and what would reverse it.
Nothing below is final until Josie reviews it. A decision changes only by adding a dated entry here, never by silent edit elsewhere.

Status values: **Proposed** (awaiting review), **Pending spike** (proposed, and a Phase 0 test must confirm it), **Candidate** (a dependency that passed a first test or audit and is not yet chosen), **Accepted** (Josie stated it, here by her master amendment of 2026-12-07), **Replaced**.

Entries 1 to 22 were written on 2026-12-07 before the master amendment. Later the same day the amendment and the Phase 0 experiments changed some of them and added 23 to 40. Each change says so under "Changed" with its reason. Evidence for every "demonstrated" below is in `PHASE_0_REPORT.md` and `experiments/phase0/`.

## Decisions

### 1. VibeStack is a pinned dependency, driven through its command line, behind one adapter package

- Status: Proposed
- Reason: the `vibestack` package exports no function for check, generation or review. The command line is the documented surface. The project releases several times a week.
- Consequence: `packages/vibestack-adapter` is the only package that names VibeStack. Contract tests guard the `check --json` shape. The version is pinned to an exact release tarball.
- Reverse if: VibeStack ships a documented programmatic API.
- Changed 2026-12-07, status now Accepted in principle (amendment section 21), details demonstrated: the amendment fixes VibeStack as a modular dependency behind a versioned adapter, first pin v0.4.0. The run showed the pin must be the release tarball address: the scaffolder's `--vibestack-version 0.4.0` looks on npm, where the name belongs to an unrelated package, and fails. The repository address `lalalune/vibestack` now resolves to `SlopDotCash/vibestack`.

### 2. Do not embed or fork VibeStack Studio

- Status: Proposed
- Reason: Studio forbids framing and cross-origin calls, runs one job at a time, and its routes are internal. Forking a codebase that changes daily means carrying every change by hand.
- Consequence: we reuse Studio's file conventions and ideas (change manifest, sync prompt, restoring tool-owned files, pinned notes), not its code or its server. A designer may still open Studio beside this workspace on the same project; both read the same files.
- Reverse if: Studio gains an embed mode.
- Changed 2026-12-07, status now Accepted: the amendment says this is a separate product and Studio must not be assumed embeddable.

### 3. One git repository per project holds design, spec, prototype exports and code

- Status: Proposed
- Reason: the brief's core principle is that design, specification and implementation stay connected. One repository means one commit can hold a frame, its story and its implementation, and one branch isolates all three.
- Consequence: project layout in `ARCHITECTURE.md`, "Project on disk".
- Clarified 2026-12-07: see decision 38. The project repository is the generated application's repository and stands alone.

### 4. An agent run is isolated in its own git worktree and branch

- Status: Proposed
- Reason: VibeStack already provides and registers worktrees for agents. A worktree gives a run its own files, its own check and its own preview server, so runs can go in parallel and a rejected run leaves no trace on main.
- Consequence: accepting a run is a merge the designer triggers. Rejecting removes the worktree.
- Changed 2026-12-07, demonstrated: `vibestack worktrees add` made a registered worktree in 0.8 s and a real agent run worked inside it (no write in its event stream targeted a path outside; the boundary was not tested). The new worktree needs `pnpm install` before an agent starts (7.3 s), and VibeStack's own `AGENTS.md` asks agents to merge and push, which the host must override.

### 5. The design document is stored as deterministic JSON files with persistent IDs, merged by structure, with no CRDT for now

- Status: Proposed, depends on open question 6
- Reason: the brief asks for Git integration, branches, visual diffs and selective acceptance, not for live multi-user editing. Text files with stable key order give readable diffs and work with git as it is. A structural three-way merge by node ID and property gives conflict detection and per-object acceptance.
- Consequence: one file per top-level frame under `design/pages/`. The in-memory store keeps a transaction log for undo. The store sits behind an interface so a CRDT (Loro or Automerge, both MIT) can replace it if live collaboration is required.
- Reverse if: real-time collaboration becomes a requirement.
- Changed 2026-12-07 by decision 26: the amendment settles open question 6 (single user, local first) and asks that git is not the mechanism for every canvas operation. Per-page deterministic files are demonstrated in the probe (one file per page, an edit touches one file, restore is exact). The structural three-way merge is not yet tested.

### 6. One command registry serves menus, shortcuts, the inspector, the command palette, context menus, the headless command line and agent tools

- Status: Proposed
- Reason: required by the brief, section H. It is also what makes agent changes traceable and reversible: an agent can only do what a command does, and every command produces a transaction.
- Consequence: interface code never mutates the document directly. A static test enforces it.

### 7. Menus show only what works

- Status: Proposed
- Reason: the brief forbids presenting nonfunctional menu items as completed features.
- Consequence: a menu item is enabled only when its capability is Implemented or Verified in `FEATURE_REGISTRY.md`. Planned items are hidden by default and visible, greyed and labelled with their status, under View, Show planned features.

### 8. Rendering uses Skia through CanvasKit, behind a renderer interface

- Status: Candidate. The spike passed; the amendment keeps CanvasKit a candidate until the Phase 0 review
- Reason: one BSD-3-Clause library covers anti-aliased paths, stroke-to-path conversion, path Booleans, gradients including conic, blend modes, image filters, programmable shaders for raster effects, and text shaping. A Canvas 2D or SVG renderer cannot carry the effects and appearance stacks the brief lists.
- Consequence: `packages/render` defines the interface; the CanvasKit backend implements it. A reference CPU path exists for tests and export.
- Reverse if: the CanvasKit probe in Phase 0 fails on outline stroke, Boolean accuracy, shader effects or headless use in Node. Alternatives to probe then: Vello (Apache-2.0) through WebGPU, or a custom WebGL renderer.
- Changed 2026-12-07, demonstrated: CanvasKit 0.42 passed 16 of 20 checks headless in Node and rendered through WebGL in a browser. It does not provide PDF, SVG file reading or writing, glyph outlines, CMYK or ICC profiles, or a point-reducing Simplify, and its type file lists two path methods the shipped build lacks. These need other libraries (see `ARCHITECTURE.md`). Redrawing everything each frame is interactive at about 1,000 complex shapes and not at 10,000, so decision 39 adds caching.

### 9. The geometry kernel sits behind its own interface, with Skia PathOps as the first implementation

- Status: Pending spike
- Reason: Outline Stroke, Offset Path, Booleans and Simplify must return real, editable geometry. Curve Boolean code is where vector tools fail in practice, so it must be replaceable and fuzz tested.
- Consequence: property-based tests define correctness (for example, area of union equals the sum of areas minus the intersection). Candidates for a second implementation: Paper.js Booleans (MIT), kurbo (Apache-2.0) compiled to WebAssembly.
- Changed 2026-12-07, status now Candidate, demonstrated: union, difference, intersection and exclusion agreed with point membership on 12,700 samples each with no disagreement; outline stroke and offset (stroke plus Boolean) returned editable paths. Skia writes circles as many quadratic curves and adds a closing segment in SVG path strings, so the document keeps its own path model and its own SVG code. Gaps to fill from another source: point-reducing Simplify and glyph outlines. The audit found paper.js active again and in TypeScript, and Josie's own font and path engine has exact union and curve fitting (`LOCAL_INFRASTRUCTURE_AUDIT.md`).

### 10. TypeScript first; a Rust kernel compiled to WebAssembly is an option kept open

- Status: Proposed
- Reason: the document, command, agent and host layers are easiest to share between browser and Node in TypeScript, and VibeStack's own stack is TypeScript. Hot numeric paths can move later without changing the interfaces in decisions 8 and 9.

### 11. Auto layout uses an existing flexbox and grid engine

- Status: Pending spike
- Reason: auto layout must match what a browser does with the generated code, or design and implementation drift. Taffy (MIT, flexbox and CSS grid) and Yoga (MIT, flexbox) are both candidates.
- Consequence: Phase 0 picks one on grid support, size and accuracy against a browser.
- Changed 2026-12-07: not tested in Phase 0. Still Pending spike. It is an open task in `HANDOFF.md`.

### 12. Local host process plus web interface first; a desktop shell later

- Status: Proposed, shell choice open (question 4)
- Reason: this is the shape VibeStack Studio uses and it reaches a working end-to-end flow soonest. The top application menus are drawn inside the window, so they do not depend on a desktop shell.
- Consequence: `packages/host` is a Node process that owns files, git, child processes and preview servers. For the shell, Electron (MIT) is proposed over Tauri (Apache-2.0) because one fixed browser engine gives the same rendering on every machine, which matters for a graphics tool.
- Changed 2026-12-07: the host-plus-web shape is demonstrated (a Node host ran an agent, a check and a document store at once; the layout ran in a browser). The shell choice stays open and now has more weight, because the amendment requires panels that detach to a second monitor: detached windows could not be tested in the browser pane. Josie already owns a Tauri 2 prototype with a locked command list and an agent permission engine, and the Tauri tools are installed, so Tauri is a real candidate beside Electron. A shell spike is an open task.

### 13. This product is itself built as a VibeStack project in `typescript` mode

- Status: Pending spike
- Reason: the behavioural core (transactions, run life cycle, acceptance, capability status) is exactly what VibeStack proves, and building with it tests the integration every day.
- Consequence: engine packages must sit outside VibeStack's app lint rules, which ban timers, effect hooks and `requestAnimationFrame`.
- Reverse if: the lint spike shows the engines cannot coexist. Fallback: two workspaces in one repository.
- Changed 2026-12-07, replaced by decision 40: the lint spike ran. VibeStack's lint refused effect hooks, timers, animation frames and a literal color in a canvas component.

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
- Changed 2026-12-07, demonstrated: with sign-off on, the agent's work ended with only the review stage failing (ten items waiting), and one `accept` made the check all green. The amendment adds that agents must not need approval for routine operations: sign-off applies to changed behavioural rules and to merging, not to each step (decision 32). Still needs Josie's confirmation as the default.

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
- dockview: the repository's licence file says packages carry different licences. Check the exact package before use; FlexLayout (MIT) is the alternative. Checked 2026-12-07: `dockview-core` is MIT and was used in the layout probe; a paid enterprise package holds auto-hide edge groups and is not used (decision 35).
- Added 2026-12-07 from the audits: Glaxnimate (GPL-3.0-or-later), Natron (GPL-2.0-or-later), nemo (GPL-3.0-or-later) and Inkscape (GPL) are references only; Inkscape may be called as a separate converter process, never linked. The FFmpeg package of motion-canvas is GPLv3 and is not used. FFmpeg itself only as a separate process in an LGPL build. The scopes plugin of rete is non-commercial and is not used.
- Adobe and Figma: no source code, assets, icons, names or file-format code taken from either. Interaction conventions only.

### 19. Capability status needs evidence

- Status: Proposed
- Planned: listed, no code. In development: a branch exists. Implemented: the command exists, validates its input, is undoable, runs headless, and has passing tests. Verified: its acceptance criteria in `ROADMAP.md` were run and the date and commit are recorded in `FEATURE_REGISTRY.md`. Blocked: the blocker is named.
- A status moves in the same commit as the code and tests that justify it.

### 20. The nine documents are created before `vibestack init`

- Status: Proposed
- Reason: VibeStack's hook guards new Markdown files once a project is linked. Created first, they are existing documents, and its rule "put what you learn in an existing document" then points at them.
- To verify: that our tracked `CLAUDE.md` stays tracked after `vibestack link`.
- Changed 2026-12-07: partly tested. In a scaffolded project `CLAUDE.md` is an ignored link to the tracked `AGENTS.md`, and `vibestack link` keeps a managed block between two markers in that file; text added after the block survived a re-link. What `vibestack init` does to a `CLAUDE.md` that is already tracked is not tested. Under decision 40 the question matters less, because only a small spec package would be linked.

### 21. Agent drivers: Claude Code and Codex command lines first

- Status: Proposed
- Reason: these are the two programs VibeStack Studio starts, with known flags and known output streams. A driver interface keeps others possible.
- Changed 2026-12-07, extended by decision 31: the Claude Code driver is demonstrated end to end. Codex is not installed on this machine and was not run; the audit found that `codex exec` rejects every approval request, so approvals need its app server.

### 22. The workspace interface follows the golden proportion contract

- Status: Proposed, values are the designer's call
- Reason: Josie's standing proportion system. Details and the measurement table are in `DESIGN_SYSTEM.md`.

### 23. The default workspace arrangement is fixed

- Status: Accepted (amendment sections 2, 3 and 9). Class: approved interface requirement
- Decision: left to right: retractable project explorer, creative tool rail, layers and components panel, canvas, property inspector, agent window. Application menus and a contextual toolbar on top. Timeline, graph editor, node editor, version history and technical tools at the bottom under the canvas. Panels resize, collapse, dock and detach. Canvas, inspector, timeline and agent window can be seen together.
- Supersedes: the earlier arrangement in `DESIGN_SYSTEM.md` that put agents in a bottom drawer and had no project explorer. Reason: the amendment.
- Evidence: the arrangement was built in a dock library and measured (`experiments/phase0/results/layout-probe.json`). Open: default panel states on small windows (open question 13) and detaching to a second window (unverified).
- Detail: `WORKSPACE_SPEC.md`.

### 24. Workspace presets replace modes

- Status: Accepted (amendment sections 4 and 20)
- Decision: Research, Graphic design, Illustration, UI design, Design systems, Prototyping, Motion graphics, Compositing, Procedural design, Development and Testing are presets. A preset changes visible tools and panel arrangement. It never changes the document format, and the default layout is always available.
- Supersedes: the six modes of the first specification (Research, Design, Prototype, Motion, Build, Test). Reason: the amendment forbids separate document systems. What each mode was for is kept as a preset.

### 25. One document model for every page

- Status: Accepted as a requirement (amendment section 4); the model itself is Proposed
- Decision: a project holds folders and pages. Sticky notes, evidence, connectors, vector paths, text, media, frames, components, compositions, node graphs and annotations are kinds of node in one table, each with a persistent id and provenance. Moving keeps the id and every relationship. Duplicating makes new ids and records where the copy came from.
- Evidence: demonstrated in the probe (`experiments/phase0/src/doc.ts`, tests named "10." and "8.").

### 26. Local-first storage: an operation log for editing, git for checkpoints

- Status: Accepted as a requirement (amendment section 25); the design is Proposed. Amends decision 5
- Decision: every change is a list of structured operations in a transaction. The log, with snapshots, carries undo and redo, autosave, crash recovery and object-level history. Git carries named checkpoints, branches, agent runs and implementation. Git is not written on every canvas operation. No CRDT library is adopted now; the document follows the compatibility rules listed in `ARCHITECTURE.md` so one can be added for collaboration (Phase 18).
- Evidence: operations with inverses, transactions, undo of a random session of 300 steps (more than 200 committed commands) back to the exact starting document, and object-level history are demonstrated. Autosave, crash recovery and the on-disk log are designed, not tested.

### 27. Animation lives in the document as channels with a fixed resolution order

- Status: Proposed
- Decision: one channel per animated property. A channel can hold keyframes, a node graph driver and an expression at once. The value is resolved in a fixed order: base value, keyframes, driver, expression, then interactive state. Each later source receives the value so far. Adding or switching a source never deletes another. Converting to keyframes is its own command and keeps the other sources, switched off. Editing a value that a later source overrides stores it and says so.
- Reason: amendment section 13 asks for explicit conflict rules and no silent overwrite. The order follows the convention motion designers already know, where an expression sees the keyframed value.
- Evidence: demonstrated in the probe (tests named "11." and "14."). Interactive state as a last stage is designed, not tested.
- Detail: `MOTION_AND_NODES.md`.
- Phase moves, 2026-12-07: `mode.motion` and `motion.timeline` moved from Phase 9 to Phase 13, and `motion.export` from Phase 9 to Phase 16. Reason: the amendment (sections 11 to 19) widened motion from one mode in Phase 9 to the motion work of Phases 13 to 16, and export needs the media pipeline of Phase 16. The registry notes and change log record the same moves.
- Changed 2026-12-07: time remapping is delivered in Phase 13 with the timeline, as the roadmap's Phase 13 acceptance 3 already tests it; the registry row said Phase 15.

### 28. The node evaluation engine is the product's own

- Status: Proposed
- Decision: typed sockets, validation, cycle rejection, topological order, a cache keyed on resolved inputs, and dependency tracking are written here. A library supplies only the node editor interface. Candidate: xyflow (MIT), which the audit found is interface only.
- Reason: no audited library has a typed engine that fits one shared document. The amendment forbids decorative nodes.
- Evidence: demonstrated at small scale (tests named "13."). Large graphs, subgraphs, geometry and image sockets, and a previous-frame node for feedback are not tested.

### 29. Expressions use the product's own constrained language

- Status: Proposed
- Decision: a small expression language with its own parser and evaluator. No JavaScript evaluation. Only listed names and functions exist. No file, network or system access is reachable, and each evaluation has a cost limit.
- Reason: amendment section 14 requires a constrained environment. A sandbox around a full language is harder to keep closed than a language that cannot express the escape.
- Evidence: demonstrated for the evaluator (sixteen hostile inputs refused; seeded results repeat). The property link was a stand-in in that test; the real resolver is suspected to follow inherited names and is unverified.
- Open: whether designers need the familiar scripting syntax of other motion tools. If so, a translator can target this language.

### 30. Build strategy: an independent application with replaceable engines

- Status: Proposed, for the Phase 0 review
- Decision: strategy A of the amendment (an independent application built from modular libraries and engines), with the seam from strategy C that an engine may run out of process where its licence or weight requires it (media, a converter, agents). Strategy B (extending Graphite or Penpot) is rejected.
- Reason: the three things the product cannot borrow are the ones it is defined by: the unified document, the shared command registry, and the fixed workspace. The audit found Graphite's document is a node graph with unpublished crates and pointer automation for agents, and Penpot needs its server stack and is written in ClojureScript under MPL-2.0. Either would dictate the interface or the document.
- Evidence and assumptions: `REPOSITORY_AUDIT.md`. Nothing in the audits was built or run.

### 31. A thin agent host owned by the product, with replaceable drivers

- Status: Proposed. Extends decision 21
- Decision: the host owns runs, worktrees, permissions, budgets, logs, review and merge. A driver is a child process that streams JSON events. Claude Code is the first driver. Creative tools reach any agent through one Model Context Protocol server that exposes the command registry. Agent Client Protocol is a later driver. No whole framework is adopted.
- Reason: the audit found each driver covers one run well, and none covers visual comparison, person-gated merge, a design-document branch or cost across vendors.
- Evidence: the driver seam is demonstrated with a real run. The MCP server for commands is designed, not tested.
- Open: whether a product may drive a designer's own Claude login (open question 5).

### 32. Autonomy classes and approval policy

- Status: Accepted as a requirement (amendment section 24); the default policy table is Proposed
- Decision: routine operations inside an approved scope run without prompts. A person approves changes to approved behavioural requirements, changes to shared design systems, destructive operations, external actions, deployment and merging into main. Policies are configurable per project. An agent cannot widen its own permissions: the host sets them from outside the agent's reach.
- Evidence: in the real run ten commands were refused and the agent adapted, but fourteen shell commands that were not on the host's list still ran (reads, one write by redirection, one `mv`), because the driver has its own idea of what is safe. A list handed to a driver is not enforcement. Enforcement needs a sandbox or a stricter permission mode, plus the check the host runs afterwards. That is not yet tested. The policy table is in `AGENT_PROTOCOL.md`.

### 33. Media pipeline

- Status: Candidate
- Decision: decode and encode through the platform's codecs by WebCodecs, with a muxing library (Mediabunny, MPL-2.0). FFmpeg only as a separate process in an LGPL build, never linked and never with its GPL or non-free options. Lottie for exchange of vector animation.
- Evidence: licences read in the audit; nothing run. ProRes, transparent video and per-device codec support are unverified.

### 34. 3D and tracking are separate engines

- Status: Candidate, later phases
- Decision: the 2D renderer carries 2.5D layers. Cameras, lights, materials and imported 3D assets use a separate engine behind an interface (three.js is the candidate). Tracking, stabilization, rotoscoping and background removal use a computer vision library (OpenCV and MediaPipe, both Apache-2.0, are candidates).
- Reason: amendment sections 16 and 17 say not to assume the canvas renderer provides these. The probe confirms it does not.
- Changed 2026-12-07: the evaluation of a separate 3D engine is due in Phase 11, before the first 3D rows; scene cameras, lights and materials stay in Phase 17.

### 35. Panel system

- Status: Candidate
- Decision: a dock layout library carries resizing, tabs, floating panels and saved layouts. `dockview-core` (MIT) passed the layout probe. Its paid enterprise package is not used. The project explorer and tool rail sit outside the dock so that nothing can push the tool rail away.
- Unverified: detaching a panel to its own window or second monitor, and behaviour inside a desktop shell.

### 36. Seven requirement classes

- Status: Accepted (amendment, "Instructions and precedence")
- Decision: every requirement and dependency carries one label: approved product requirement, approved interface requirement, architectural requirement, candidate dependency, experimental infrastructure, future capability, verified implementation. Research may change how the product is built, not what is built.
- State today: nothing is verified implementation. Phase 0 built probes, which are experimental infrastructure.

### 37. The feature registry is generated from data in the repository

- Status: Proposed
- Decision: `tools/build_registry.py` writes `FEATURE_REGISTRY.md` from `registry/`. It fails if an id is duplicated or if any of the first 412 ids is missing.
- Reason: the first registry was produced by a script that lived in a temporary folder and was lost. A registry that cannot be regenerated cannot be trusted to stay complete.
- Phase moves, 2026-12-07, recorded here as `ROADMAP.md` requires: seven rows, `research.evidence`, `research.link.userStories`, `research.observedVsInferred`, `research.linkEvidence`, `inspector.researchEvidence`, `page.holds.researchEvidence` and `trace.rel.research`, moved from Phase 9 to Phase 2, because the Phase 2 scenario and its acceptance 14 link one piece of evidence to a story. The other evidence links and research workflows stay in Phase 9. The motion moves are under decision 27 and the 3D evaluation move under decision 34.

### 38. Generated applications live in their own repositories

- Status: Proposed
- Decision: an application the workspace creates is its own git repository, outside this product's repository and outside any other.
- Reason: scaffolding a VibeStack project inside this repository registered a git hook in this repository's configuration and wrote a hook file into its `.git` folder. Both were removed. Demonstrated.
- Relation to decision 3 (proposed 2026-12-07, waits for review): the project repository of decision 3 is the generated application's repository of this decision. The scaffolder creates it in a fresh folder, and `design/`, `spec/` and the application code live in it together, so one commit can still hold a frame, its story and its implementation. "Its own repository" means it is never nested inside this product's repository or any other. A second, separate application repository per project is not planned; if one is ever wanted, how trace links and acceptance cross repositories must be decided first.

### 39. Rendering approach

- Status: Proposed
- Decision: a GPU surface for interaction, the CPU path for reference tests and export, and cached tiles or recorded pictures for pan and zoom, with only changed regions redrawn.
- Reason: measured on one machine at 2048 by 2048. GPU: 1,000 filled and stroked curved shapes in 17.5 ms a frame, 10,000 in 171 ms, 50,000 in 847 ms. CPU: 125 ms, 703 ms and 2,279 ms. Panning a cached image of the same scene: under 0.1 ms. The GPU figures for 10,000 and 50,000 shapes and the cached pan figure were measured only in a hidden browser pane and were not repeated; the 1,000 shape figure repeated at 17.6 ms in a visible pane.

### 40. Only the behavioural core is checked by VibeStack

- Status: Proposed. Replaces decision 13
- Decision: the parts of this product that are state machines with rules (run life cycle, permission policy, link states, command transactions, capability status) are written as stories and rules in a spec that VibeStack checks. Engines and the interface live in packages outside VibeStack's lint.
- Reason: the lint refused the code a canvas needs (effect hooks, timers, animation frames, literal colors). Demonstrated.
- Not tested: a scaffold in `typescript` mode, and how the lint is scoped per package. It is an open task.

## Open questions for Josie

Answers change the plan. Questions the master amendment answered are kept with their answer.

1. **Name, home and licence.** Open. The working title stays "VibeStack Design Workspace". Home: a private GitHub repository is being prepared (see `HANDOFF.md`); the account or organisation and the repository name are Josie's to choose. The product licence is undecided, and it decides whether MPL or GPL code can ever be considered.
2. **Relationship to VibeStack.** Answered by the amendment: a separate product with VibeStack as a modular dependency. The linked issue is a conceptual reference, not a dependency.
3. **Who builds it and how fast.** Partly answered: Josie with agents, and a second developer who runs his own agents. `ROADMAP.md` still has no dates.
4. **Platform and shell.** Open. macOS first is assumed. Electron or Tauri is not chosen (decision 12).
5. **Agents, accounts and cost.** Open, and sharper: may the product start agents on a designer's own Claude login, or must each user bring an API key? The audit could not confirm what the terms allow. The real run used the subscription login on this machine and reported the equivalent of 1.07 US dollars.
6. **Collaboration.** Answered by the amendment: single user and local first, built so collaboration can follow (decision 26, Phase 18).
7. **Generated app targets.** Open. VibeStack's default web stack is assumed first.
8. **Fidelity contract.** Open. Tokens and structure with an advisory picture comparison is assumed.
9. **Motion.** Answered by the amendment: professional motion graphics and compositing is the long-term target (sections 11 to 19).
10. **Research.** Answered by the amendment: a first-class capability with evidence, synthesis and traceability (section 10).
11. **Print depth.** Partly answered: RGB and CMYK workflows where technically feasible. CanvasKit has no CMYK or ICC support, so print needs a color management library. Launch need or later is still open.
12. **Sign-off default.** Open: confirm decision 16.
13. **Default panel states on small windows.** New. Computed, not measured: with the explorer, layers, inspector and agent window at 233 px and the tool rail at 55 px, the canvas is 453 px wide on a 1440 px window, 741 at 1728 and 933 at 1920. Options are in `WORKSPACE_SPEC.md`. The six-column order is not in question; only which panels start collapsed or narrower on a small window.
14. **The local infrastructure audit and the shared repository.** New. `LOCAL_INFRASTRUCTURE_AUDIT.md` describes folders, client folder names and installed tools on Josie's machine. It is kept out of git by default. Say if it should be shared.
15. **Interface framework.** New. React is assumed (VibeStack's template and the node editor candidate both use it). Confirm before Phase 1.
16. **Expression syntax.** New. The product's own small language is proposed (decision 29). Is the familiar scripting syntax of other motion tools needed for people who bring expressions with them?
17. **Design choices still open in `DESIGN_SYSTEM.md`.** Typeface and body size, accent hue, icon style, default theme, density.
