# Phase 0 report

Date: 2026-12-07. Machine: Apple M3 Pro, 18 GB, macOS. Run by Claude in one session, with four research agents for the audits.
This is evidence, not a requirement document. `PRODUCT_SPEC.md` still wins.

Status words: **demonstrated** means it was run here and the output is in `experiments/phase0/`. **Suspected** means reasoned from what was read. **Unverified** means not checked. Nothing in the three audits was built or run; they are source and documentation reading.

No product code was written. Everything under `experiments/phase0/` is a throwaway probe. No capability changed status: all are Planned.

## 1. Capability count

1,199 capabilities, all Planned. The 412 from before the master amendment are all kept with their ids and wording. The amendment added 787, in new sections for the project explorer, pages, menus, panels, research, motion, the node editor, expressions, effects and compositing, tracking, 3D, media, rendering and export, presets, the command contract, the agent harness, roles, permissions and local-first versioning. `FEATURE_REGISTRY.md` is now generated from `registry/` by `tools/build_registry.py`, which fails if any of the 412 is missing. Sections 26 to 34 of the amendment are process, not capabilities, and are carried by the audits, this report and the roadmap.

By phase: 1: 173, 2: 129, 3: 75, 4: 52, 5: 51, 6: 70, 7: 68, 8: 13, 9: 46, 10: 31, 11: 30, 12: 8, 13: 79, 14: 158, 15: 112, 16: 62, 17: 41, 18: 1.

## 2. Technical test results

| # | Point to verify | Result | Evidence |
|---:|---|---|---|
| 1 | VibeStack v0.4.0 runs locally | Demonstrated. Scaffold in 69 s, doctor exit 0 with one advisory (a second doctor run also warned that the worktree hook was not installed, `logs/03`), first full check all green in 69.5 s with 40 stage results | `experiments/phase0/logs/02` to `04` |
| 2 | A minimal specification can be generated and verified | Demonstrated. The agent turned one story into eight rules with a Quint model; the check proved nine obligations for it | `results/agent-run-run-notes.json`, `logs/07` |
| 3 | An external coding agent can implement it | Demonstrated. Claude Code headless: 346 s, 81 turns, 33 edits, 10 new or changed files | same |
| 4 | Implementation runs in an isolated worktree | Demonstrated. Worktree made by VibeStack in 0.8 s; the agent's edits, writes and shell redirections in the event stream targeted nothing outside it and no tool-owned file (read from the stream; the host did not compare anything outside the worktree). The isolation is by folder, not by a sandbox, and no write outside was attempted, so the boundary is unverified | same |
| 5 | The application can be previewed | Demonstrated. Five notes kept, the sixth refused, remove works; embedded in the canvas panel by iframe | `results/app-preview.json`, `results/layout-probe.json` |
| 6 | Rendering supports foundational operations | Demonstrated for 16 of 20 checks. The other four are things CanvasKit does not have | `results/render-probe.json`, `results/render-probe.png` |
| 7 | Design objects serialize and restore | Demonstrated. Equal document, identical bytes, one file per page, a broken file is refused whole | `test/document.test.ts` |
| 8 | Relationships connect design, specification and code | Demonstrated twice: in the probe, and on the real run, where the agent wrote the frame's id into the code and cited the story in five files. Links went stale on a design edit and on a simulated code change (a different file hash supplied by the host) | same, and the run result |
| 9 | Agents do not block the interface | Demonstrated in parts. Host: 20,976 document commands at 60.6 a second during the run, 99th percentile 0.42 ms, longest 8.9 ms. Browser: 16.7 ms frames (99th percentile 25.1) while a synthetic stream of about 200 events a second arrived. Not yet in one integrated application | run result, layout probe |
| 10 | Research and design objects share a schema | Demonstrated. Sticky notes, connectors and evidence live in the same node table as frames and paths, on any page, and copy between pages as editable objects with new ids and provenance | `test/document.test.ts` |
| 11 | Animation exists without its editor | Demonstrated. Channels are document data, sampled with no interface, and survive a save | `test/motion.test.ts` |
| 12 | Compositions and nested timelines fit | Demonstrated. Start and stretch map time through a nested composition; a composition is reused twice; self-containment is refused | same |
| 13 | A typed node graph evaluates an animation | Demonstrated. Typed sockets, wrong types and cycles refused, cache and dependency counts as expected | same |
| 14 | Timeline and node editing share data | Demonstrated at the data level. Keyframes, a node driver and an expression on one property, none overwriting another; conversion to keyframes is explicit and undoable. There are no editors yet | same |
| 15 | Existing agent infrastructure can be reused | Demonstrated for Claude Code as a driver. Josie's own reusable code is identified, not run | `AGENT_HARNESS_AUDIT.md`, `LOCAL_INFRASTRUCTURE_AUDIT.md` |
| 16 | The architecture supports the approved layout | Demonstrated in a dock library with a GPU canvas: order, collapse to rail, resize, floating panel, restore after reload. Detaching to its own window: unverified | `results/layout-probe.json` |
| 17 | Nothing prevents future professional capabilities | Suspected. An assessment: each engine sits behind an interface, the document already holds motion, node and research data, and the gaps found have named candidates. No experiment can prove a negative | sections 10 to 16 |

The probe code has 16 tests, all passing. Five deliberate breaks of the code were each caught by a test. The breaks and the failing output were not recorded, so no evidence file shows them.

## 3. Failed experiments and negative findings

- **Pinning by version number failed.** `create-vibestack --vibestack-version 0.4.0` looks on npm, where the name `vibestack` belongs to an unrelated package. The release's own default pins the tarball address and works.
- **The scaffolder changed this repository.** Run inside this project, it registered a git hook in this repository's configuration and wrote `.git/vibestack-hook`. Both were removed. It also installed Dafny, Z3, Quint, a browser and a copy of pnpm into cache folders in the home directory, which remain.
- **A fresh worktree is not ready for an agent.** It has no dependencies and no agent settings until `pnpm install` runs.
- **VibeStack's own agent instructions conflict with ours.** Its `AGENTS.md` tells agents to merge to main and push. The host had to forbid that in the prompt and by denied commands.
- **VibeStack's lint refuses canvas code.** Effect hooks, timers, animation frames and a literal color were all errors.
- **The host's allow list did not confine the agent's shell.** Fourteen shell commands ran that were not on it, including one file write by redirection. See section 17.
- **CanvasKit 0.42 lacks:** PDF export, SVG file reading and writing, glyph outlines for Create Outlines, CMYK and ICC profiles, a point-reducing Simplify. Its type file lists two path methods the shipped build does not have.
- **Skia's path strings are not safe for storage.** It writes a circle as many quadratic curves and adds a closing segment.
- **Three of my own test mistakes** were found and fixed before results were recorded: a sample grid that sat exactly on shape edges, a wrong bounds index, and a benchmark that passed a builder where a path was needed.
- **The first browser timing run was invalid.** The pane was hidden and the browser throttled it. The 1,000 shape figure (17.6 ms) and the event stream test were repeated with the pane visible. The 10,000 and 50,000 shape figures, the zoomed figures and the cached pan figure come only from the hidden pane run and were not repeated.
- **Not run:** the baseline test of VibeStack against no VibeStack; Taffy against Yoga; the structural merge of two design branches; a scaffold in `typescript` mode; `vibestack init` on an existing repository; Codex (not installed); detaching a panel to its own window; blue-noise dithering; variable fonts and OpenType features; audio, video, tracking and 3D of any kind.

## 4. Repository audit findings

Full record: `REPOSITORY_AUDIT.md`. All from reading source at a recorded commit.

- **Graphite** (MIT or Apache-2.0): its document is a node graph, its engine crates are not published for outside use, and its route for agents is pointer automation with screenshots. It cannot replace the creative engine as specified. Its geometry comes from kurbo and linesweeper, which can be used directly. Architectural reference.
- **Penpot** (MPL-2.0): needs its server stack, is written in ClojureScript, wrote its own shape Booleans, and renders through rust-skia. Reference for the product-design model and for token exchange, not a foundation.
- **paper.js** (MIT): active again, moving to TypeScript, with Booleans, offset and outline. Reusable library, one author.
- **Inkscape** (GPL): usable only as a separate converter process.
- **tldraw**: needs a paid production key and reports the page address to its vendor. Not used.
- **excalidraw** (MIT): reusable source for hand-drawn shapes. **nemo** (GPL): not used. **splinely** (MIT): a pattern for agent command lines.
- **Motion:** no candidate supplies the engine. motion-canvas is code-first. Glaxnimate (moved to KDE) and Natron are GPL.
- **Nodes:** xyflow (MIT) is interface only. rete has a small untyped engine.
- **Collaboration:** yjs (MIT) fits later, with no tree move; Loro claims one (unverified).

## 5. Local infrastructure findings

Full record: `LOCAL_INFRASTRUCTURE_AUDIT.md`, kept on Josie's machine and out of the shared repository by default.

- Her own Tauri 2 desktop prototype with a locked command list and an engine that separates agent tools from approvals only a person can give. The Tauri tools and Rust are installed.
- The golden-ratio skill with a lint that fails a build, and a font and path engine with exact union and curve fitting.
- Saved workflow scripts with a blind-judge baseline test, a Figma plugin and site tokens, an Illustrator connector.
- Not found: an agent harness of her own, model routing, worktree automation, a node editor, a packaged component library, user research on designers, a general test framework.
- None of it was run. Reuse is a recommendation to test, not a result.

## 6. Agent harness findings

Full record: `AGENT_HARNESS_AUDIT.md`.

- For one run, a driver such as Claude Code or Codex already supplies the loop, context, tools, permissions, logs and resume. For the product, no candidate supplies visual comparison, a merge gated by a person, a branch of the design document, or cost across vendors.
- Three seams keep drivers replaceable: a host-owned driver interface over a child process with a JSON event stream, the Model Context Protocol for tools, and Agent Client Protocol later.
- `codex exec` rejects every approval request. `claude -p` runs a repository's hooks and connects its MCP servers with no trust dialog unless project settings are switched off. AutoGen is archived. OpenHands and opencode have moved.
- Unverified: whether a product may drive a designer's own Claude login.

## 7. Reusable subsystem recommendations

| Need | Recommendation | Evidence |
|---|---|---|
| Specification and verification | VibeStack, pinned, through its command line | Demonstrated |
| Agent loop for build runs | Claude Code as first driver; Codex second | Claude demonstrated; Codex unverified |
| Tools for design runs | One MCP server over the command registry | Designed, not tested |
| 2D rendering | CanvasKit behind an interface | Demonstrated with gaps |
| Booleans, outline, offset | Skia PathOps first; paper.js or kurbo as second source | PathOps demonstrated; others read only |
| Simplify and curve fitting | Josie's own path engine, or new code | Suspected |
| Glyph outlines | fontkit, opentype.js or HarfBuzz | Unverified |
| Panels | dockview-core | Demonstrated, popout unverified |
| Node editor interface | xyflow | Read only |
| Node engine, motion model, expressions | The product's own | Demonstrated as a probe |
| Video and audio | WebCodecs with Mediabunny | Licences read, nothing run |
| Tracking | OpenCV, MediaPipe | Read only |
| 3D | three.js | Suspected |
| Desktop shell | Tauri or Electron, by a spike | Unverified |

## 8. Licensing findings

- Safe to depend on: CanvasKit (BSD-3-Clause), dockview-core, xyflow, paper.js, yjs, zod, VibeStack (all MIT), kurbo and vello (Apache-2.0 or MIT), OpenCV and MediaPipe (Apache-2.0).
- With conditions: Mediabunny and Penpot files (MPL-2.0, file-level copyleft); FFmpeg (only a separate LGPL build).
- Not to be linked or copied: Inkscape, Glaxnimate, Natron, nemo, the FFmpeg package of motion-canvas (all GPL); tldraw (own licence, paid key); the scopes plugin of rete (non-commercial); the paid enterprise package of dockview.
- Closed source: Claude Code and its TypeScript SDK. The product starts it as a program; it does not ship it.
- The product's own licence is undecided, which keeps every copyleft question open.
- Codec patents (H.264, H.265, AAC, ProRes) are avoided only by using the platform's own codecs. Per-device support is unverified.

## 9. Performance observations

One machine. Proposals in `ROADMAP.md` should be read against these.

| Measurement | Result |
|---|---|
| CanvasKit start in Node | 23 ms in the recorded run; 8.2 MB of WebAssembly |
| GPU, 2048 square, full redraw of filled and stroked curved shapes | 1,000 in 17.5 ms (17.6 ms repeated in a visible pane); 10,000 in 171 ms; 50,000 in 847 ms. The 10,000 and 50,000 figures were measured only in a hidden pane and were not repeated |
| CPU, same scenes | 125 ms; 703 ms; 2,279 ms |
| Panning a cached image of the scene, GPU | under 0.1 ms |
| Union of two 500 point shapes | 3 ms |
| Outline of a 500 point stroke | 0.16 ms |
| Hit test on a curved path | 0.17 microseconds each; 1,000 pointer tests over 10,000 shapes in 55 ms |
| Document command while an agent runs | median 0.085 ms, 99th percentile 0.42 ms |
| VibeStack full check, first run | 69.5 s. Unchanged project: 0.6 s |
| Agent run for one small story | 5 min 46 s |

Meaning: redrawing everything each frame is fine for about a thousand complex shapes and not for ten thousand. Pan and zoom must come from cached tiles or pictures (decision 39). The CPU path is for tests and export.

## 10. Architecture comparison

Detail and the eleven points for each: `REPOSITORY_AUDIT.md`.

- **A. Independent application from modular libraries.** Keeps the unified document, the one command registry and the fixed workspace. Most engineering, least dependency risk.
- **B. Extend Graphite or Penpot.** Would hand over the document model and the interface. Graphite's document is a node graph and its agents click pixels; Penpot needs a server and another language. Both would quietly remove approved requirements, so B is rejected.
- **C. A shell around several engines and agent systems.** Right for the parts that are heavy or under copyleft (media, converters, agents). Wrong as the whole, because several engines mean several documents.

## 11. Recommended architecture

Strategy A, with C's out-of-process seam where a licence or weight calls for it (decision 30).

- The product owns the document, the command registry, the workspace shell, the motion model, the node engine, the expression language, the trace links and the agent host.
- It borrows the renderer, path operations, text shaping, panels, node editor interface, codecs, tracking, 3D, the agent loop and the specification toolchain, each behind an interface.
- Evidence: each owned part ran as a probe; each borrowed part was run (renderer, panels, agent, VibeStack) or read (the rest).
- Assumption: that probes of a few hundred lines grow into engines without a change of shape. That is what Phases 1 to 4 test.

## 12. Dependency map

The full table with licence, class and state of evidence is in `ARCHITECTURE.md`. Changes since the first plan: paper.js added as a geometry source; a font library is now required, not optional; PDF, SVG file and color management libraries are required; xyflow, dockview-core, Mediabunny, OpenCV, MediaPipe and three.js added as candidates; Tauri added beside Electron; the VibeStack pin is a tarball address.

## 13. Document schema implications

- One node table for every kind of object, including research, compositions and node graphs (decision 25). Demonstrated.
- Animation in a channels table beside the nodes, not inside them, so that playing never rewrites a base value (decision 27).
- Links in their own table, with a content hash at each end. A deleted object leaves a broken link in view; it is never dropped quietly.
- Every change is an operation with an inverse (decision 26). Files are deterministic, one per page.
- The document keeps its own path model. Engine path strings are for exchange only.
- Not yet in the schema probe: components with variants, auto layout, variables and tokens, effects with typed parameters, text runs, media references with proxies, masks.

## 14. Workspace compatibility findings

- The approved six-column order, top bars and bottom area were built and measured. Canvas, inspector, timeline and agent window are visible together at 1440 by 900.
- The explorer collapses to a 34 px rail and the tool rail stays in place.
- Calculated, not measured: with the explorer, layers panel, inspector and agent window at 233 px each and the tool rail at 55 px, the canvas is 453 px wide on a 1440 px window, 741 at 1728 and 933 at 1920. The layout the probe measured at 1440 had a 100 px inspector and a 586 px canvas, and the visible together check was made on that layout. This needs a decision on default panel states for small windows (open question 13). The order itself is not affected.
- Detaching a panel to a second monitor is unverified and depends on the desktop shell.

## 15. VibeStack integration findings

Detail: `VIBESTACK_INTEGRATION.md`.

- Confirmed by running: it has no agent of its own; its command line with `--json` is a workable seam; sign-off on gives the gate the product wants; worktrees work.
- New: the repository has moved to another owner's account; pin by tarball address; scaffold outside any other repository; install before starting an agent; override its merge instructions; keep engines out of its lint.
- The generated application's dev preview can be embedded. The deployed one forbids it.

## 16. Motion and node architecture findings

Detail: `MOTION_AND_NODES.md`.

- No audited project supplies a motion engine that fits one shared document. The model is the product's own.
- The fixed order base, keyframes, driver, expression is workable and testable, and makes "what decides this value" a thing the inspector can show.
- A typed node engine with a cache is small. The hard parts are still ahead: geometry and image sockets, GPU evaluation, subgraphs, a previous-frame node, large graphs.
- CanvasKit already gives path morphing, trim, dash, video frames as textures, Lottie playback and programmable shaders. It gives no codecs, no tracking and no 3D.

## 17. Security implications

- **Agents: the allow list is not a closed list.** Of 33 shell commands, 9 were on the host's list, 10 were refused, and 14 ran although they were not on the list: twelve reads and listings, one file written by shell redirection and one `mv`. The driver treats read-only commands as safe and, in its accept-edits mode, permits file changes inside its working folder. No edit, write or shell redirection by the agent in the event stream targeted a path outside the worktree or a tool-owned file (read from the stream after the run). The host's own check was `git status` inside the worktree: it looked at nothing outside the worktree and cannot see the git-ignored folders `gen/`, `.spec-cache/` and `.studio/`. No write outside the worktree was attempted, so the boundary is unverified. The list did not hold. A real boundary needs an operating system sandbox or a stricter permission mode. Neither was tested.
- **Repository content runs code.** `claude -p` loads a repository's hooks and MCP servers without a trust prompt. The probe shut out the user's own settings and every MCP server but kept the project's settings on, because the project was one it had just scaffolded and VibeStack's guard hooks were wanted. For a repository from anyone else, project settings must be read and approved first, or switched off.
- **Scaffolders have side effects** outside their folder (hooks, caches). Run them in their own repository (decision 38).
- **Expressions** cannot reach the host: there is no evaluation of JavaScript and no name for anything outside the list. Limit: the hostile inputs ran with a stand-in for `prop`; the real property link is unverified.
- **Preview.** The embedded application runs in an iframe from another origin. It should also be sandboxed, which was not tested.
- **Secrets.** None were read or written. No API key was in the environment; the agent ran on the subscription login. The logs in the repository have home folder paths replaced by `<project>` and `<home>`; the raw agent event stream, which holds real paths, is kept out of git.
- **Prompt injection** through repository or web content is not solved by any audited harness. The run denied web tools.

## 18. Remaining blockers

Nothing blocks Phase 1 technically. These block specific later work, or need a person:

1. Josie's review of this report and of decisions 23 to 40.
2. Default panel states on small windows (open question 13).
3. Terms for driving a designer's Claude login (open question 5). Blocks shipping agents to other people, not development.
4. The desktop shell choice, which decides detached panels.
5. The product licence.
6. Libraries still to be proven for glyph outlines, PDF, SVG files, color management and Simplify.

## 19. Revised roadmap

`ROADMAP.md`: nineteen phases. Phases 0 to 12 keep their numbers and criteria. Phase 1 is now the workspace foundation with the full approved shell. Phase 2 follows the amendment's scenario from research page to drift detection. Phases 13 to 18 add motion, nodes and expressions, compositing, media, tracking and 3D, and collaboration.

## 20. Decisions requiring approval

1. Build strategy A with replaceable engines (decision 30).
2. CanvasKit as the first renderer, with the stated gaps filled by other libraries (decisions 8, 9, 39).
3. The animation model and its resolution order (decision 27), the product's own node engine (28) and expression language (29).
4. The thin agent host with Claude Code first and MCP for tools (decision 31), and the default approval policy table (32).
5. Sign-off on by default in generated projects (decision 16).
6. Only the behavioural core checked by VibeStack (decision 40).
7. Generated applications in their own repositories (decision 38).
8. Default panel states on small windows (open question 13).
9. Whether the local infrastructure audit is shared (open question 14).
10. Whether the unrun items (baseline test, layout engine, merge probe, shell spike) must be done before Phase 1 or may run beside it.
11. The interface framework. React is assumed and is to be confirmed before Phase 1 (open question 15 in `DECISIONS.md`).
12. The other open questions in `DECISIONS.md` that change the plan: 1 (name, home and licence), 4 (platform and shell), 5 (agents, accounts and cost), 7 (generated app targets), 8 (fidelity contract), 11 (print depth), 12 (sign-off default), 16 (expression syntax) and 17 (design choices).

## Recheck

Run this phase's probes again when VibeStack, CanvasKit or Claude Code moves a major version, when the reference machine changes, and before any number here is quoted as a product claim.
