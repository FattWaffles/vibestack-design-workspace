# Repository audit

A source-level audit of the open-source creative applications, vector engines, motion tools, node graph libraries, collaboration stores and media libraries named in the amendment of 2026-12-07, plus the extra candidates the evidence pointed at. It is evidence, not a requirement: `PRODUCT_SPEC.md` says what the product must be, and nothing here changes that. The agent harness candidates have their own file, `AGENT_HARNESS_AUDIT.md`.

## Date and method

- Date: 2026-12-07.
- What was done: each named repository was checked for existence, moves, licence text, last commit and release cadence, then read as a shallow clone at the commit named in its record. Additional candidates were read at the level of registry metadata, licence file, readme and directory listing, and say so.
- What was not done: nothing from any audited repository was installed, built or run for this audit. Separately, the Phase 0 experiments installed and ran three packages that also appear here (`canvaskit-wasm` 0.42.0, `dockview-core` 8.11.1, `zod`); their results are in `experiments/phase0/results/` and are cited where they bear on a finding.
- Rules of evidence: every finding carries a status word. Demonstrated means read in source, a licence file or registry metadata, or measured in a Phase 0 experiment. Suspected means an inference from what was read. Unverified means a claim that was not confirmed. No numeric scores. Popularity, stars and marketing language were not used.
- Classes, exactly one per candidate: Potential application foundation, Reusable engine, Reusable library, Reusable agent subsystem, Integration candidate, Architectural reference, Competitive reference, Unsuitable.
- Reuse modes: importing a dependency, reusing compatible source code, forking, extending through plugins, integrating through APIs, adapting architectural patterns, independent implementation.
- Licence readings are an engineer's reading of the texts, not legal advice. The product licence is not decided, so every copyleft finding should be read again when it is.

## Overall verdict

### 1. What is it?

Fourteen named candidates, three extra ones with full records and about thirty additional ones with short records, read to answer one question: should the workspace be an independent application built from replaceable engines, an extension of an existing creative application, or a shell around several engines. Status: demonstrated for the named candidates at their commits, suspected for the additional ones.

### 2. What is genuinely good or original?

- Graphite: one message path for menus, shortcuts, panels and tools; inspector controls generated from node signatures; appearance and effects as ordered lists. demonstrated.
- Penpot: the most complete open model of components, variants, flex and grid layout and design tokens, with every edit an operation record that is validated, repaired and migrated. demonstrated.
- paper.js: curve-preserving booleans, offset and stroke outlining on plain path data, in TypeScript. demonstrated in source, not run.
- kurbo and linesweeper: the geometry Graphite actually relies on, importable without Graphite. demonstrated.
- xyflow: a complete node editor interface that leaves the graph data and its evaluation to the application. demonstrated.
- Glaxnimate and Natron: a keyframed document with persistent identifiers and undo commands, and a real node compositor with curves and expressions. demonstrated, both under the GPL.
- Babylon.js: typed node editors for materials, geometry and render graphs, with server packages that open those editors to agents. demonstrated by listing.
- Mediabunny with WebCodecs: reads and writes the common video containers while the platform supplies the encoders. demonstrated in documentation.
- dockview core: floating panels and popout windows in an MIT package with no dependencies. demonstrated in source; the layout was built and driven in the Phase 0 layout probe.

### 3. What did the investigation uncover that is not obvious?

- Graphite does not own its hardest geometry and its crates are unpublished at version 0.0.0. Its route for agents is pointer automation with screenshots, not commands. demonstrated.
- Penpot wrote its own shape booleans and uses Skia PathOps only for strokes. That is a caution for the plan to rely on PathOps alone. demonstrated in Penpot's source; what it means for this product is suspected.
- paper.js was nearly silent for four years, then produced a TypeScript rewrite and a release candidate in about ten weeks under one author. demonstrated.
- tldraw needs a paid key in production; without one the editor hides itself, and the licence check sends the page address to the vendor. demonstrated.
- motion-canvas is MIT, but its FFmpeg package declares GPLv3. rete is MIT, but its nesting plugin is non-commercial. Theatre.js core is Apache-2.0, but its editor is AGPL and public work has stopped. Remotion is source-available with a paid company licence. `@ffmpeg/core` and `@imgly/background-removal` are GPL and AGPL. demonstrated.
- dockview now has a proprietary enterprise package; floating and popout remain in the MIT core. Lumino has neither. demonstrated.
- lottie-web runs expressions with `eval`, so an untrusted Lottie file is code. demonstrated.
- Glaxnimate moved to KDE; the GitHub address in the amendment is gone. linesweeper moved off GitHub. Natron took over 2,500 single-author commits since 2026-11-01 and has had no stable release since 2022. demonstrated.
- CanvasKit, measured in Phase 0, has no PDF, no SVG file reader or writer, no glyph outlines, no CMYK or ICC handling and no point-reducing simplify, and its type file lists two path methods the shipped build lacks. demonstrated in `experiments/phase0/results/render-probe.json`.

The three tests:

- **Baseline test.** Not run for any audited repository, because the audit was read-only and only paper.js, xyflow, dockview core and Mediabunny are headed for an install verdict. The Phase 0 probe gives the baseline they must beat or match: Skia PathOps booleans agreed with point membership on 12,700 samples per operation with no disagreement, on one simple pair of shapes. A comparison of PathOps, `paper/boolean` and linesweeper on a hard test set has not been run. Status: unverified.
- **Falsifiability test.** The recommendation below is wrong if any of these is shown: the Graphite node runtime embedded in a TypeScript host with an acceptable module size and a command-level editing interface; Penpot's frontend running against a local file store with no backend; a maintained, permissively licensed TypeScript or WebAssembly library that keeps keyframes as data with stable identifiers and evaluates them outside any editor; a typed evaluation engine inside xyflow or rete. None exists at the commits read. Status: demonstrated for the named candidates.
- **Contradiction test.** Three claims were traced. Graphite's engine as a reusable library: contradicted, the crates are unpublished and pull in text and image dependencies. xyflow as free to use: holds, the licence is plain MIT and the subscription is a request. motion-canvas as MIT: one counterexample, its FFmpeg package. The plan's own claim that Skia PathOps is enough for booleans has one counterexample in practice, Penpot's choice not to rely on it. Status: demonstrated for the three, suspected for the last.

### 4. What could it improve in this project?

VibeStack Design Workspace:

- Geometry: put `paper/boolean` and `paper/offset`, and later kurbo and linesweeper, behind the geometry interface as second backends, and choose a default only after a comparison on the workspace's own test set.
- Design systems: model components, variants, layout and tokens after Penpot's, written new, and exchange tokens in the Design Tokens Community Group format.
- Commands for agents: copy splinely's agent-facing command line pattern (guide, schema, check, batch) and Graphite's single message path.
- Motion: write the animation model inside the product document; use Lottie as the exchange format and CanvasKit's Lottie player as a check on exports.
- Node editor: xyflow for the interface, the product's own typed engine underneath (decision 28).
- Collaboration later: follow the ten document rules in the collaboration answer below; choose no library now (decision 26).
- Media: WebCodecs with Mediabunny; FFmpeg only as a separate LGPL process (decision 33).
- Tracking and 3D: separate engines, OpenCV and MediaPipe, three.js or Babylon.js (decision 34).
- Panels: dockview core, MIT packages only (decision 35).

### 5. Install, extract ideas, keep as reference, or ignore?

- **Install**, each pinned behind an interface and only when its phase arrives: paper.js (after the comparison test), xyflow, dockview core, Mediabunny, OpenCV, MediaPipe, three.js or Babylon.js, and later yjs or Loro.
- **Extract ideas**: Graphite, Penpot, Glaxnimate, Natron, splinely, Babylon.js, Lumino's command package, Theatre.js core, BaklavaJS, rete.
- **Keep as reference**: Inkscape (and only ever as a separate optional converter process), excalidraw, kurbo, vello, linesweeper, ThorVG, the Rive runtimes, the Lottie format.
- **Ignore**: tldraw, nemo, Remotion, Friction as code sources; `ffmpeg.wasm`, `@imgly/background-removal`, Golden Layout, mp4-muxer and webm-muxer.

No candidate is a Potential application foundation. That is the finding that decides the build strategy.

### Conclusion in four parts

- **Observation.** No audited application can carry the approved product: each brings its own document model, its own interface and, for the data-driven motion tools, the GPL. The reusable value sits in libraries and in designs.
- **Source.** The per-candidate records below, read at the commits named, and the Phase 0 results in `experiments/phase0/results/`.
- **Interpretation.** Build an independent application with replaceable engines behind interfaces (decision 30). Reuse libraries where they fit and designs where they do not.
- **What would disprove it.** Any of the four results named under the falsifiability test, or a Phase 1 finding that the product's own document, command and motion code grows beyond what a small team can keep correct.
- **Status.** Suspected. The source readings are demonstrated; the judgement that the independent route is the cheaper one over the life of the product is an estimate.

**Recheck trigger.** Graphite publishes versioned engine crates or ships its timeline; Penpot ships a local mode without servers; paper.js reaches 1.0.0 or stalls for three months; the product licence is chosen; the plan changes from TypeScript first to a Rust core.

## Combined summary table

| Candidate | Commit or version | Licence | Classification | Reuse mode | One-line reason |
|---|---|---|---|---|---|
| Graphite | `258e4bc` | MIT or Apache-2.0 | Architectural reference | Adapting architectural patterns | Document is one node graph; crates unpublished; geometry comes from kurbo and linesweeper |
| Penpot | `d31e951` | MPL-2.0 | Architectural reference | Adapting architectural patterns | Needs its server stack; ClojureScript; best open model of components, variants, layout, tokens |
| Inkscape | `6b9e28a` | GPL-2.0-or-later source | Integration candidate | Integrating through APIs | Only as a separate optional converter process; never linked |
| paper.js | `9b2be4f` | MIT | Reusable library | Importing a dependency | TypeScript booleans, offset and outline on plain path data; one maintainer |
| tldraw | `6b76370` | tldraw licence (source-available) | Competitive reference | Independent implementation | Paid production key; reports the page address |
| excalidraw | `c22fb79` | MIT | Reusable library | Reusing compatible source code | Hand-drawn shape generation and file format |
| nemo | `382eb0d` | GPL-3.0-or-later | Competitive reference | Independent implementation | A motion editor on vendored Paper.js; booleans flatten curves |
| splinely | `6d5aa65` | MIT | Architectural reference | Adapting architectural patterns | Agent-facing command line pattern |
| kurbo | `968c53d` | Apache-2.0 or MIT | Reusable library | Importing a dependency | Stroke outlining, offset, simplify, fitting; Rust |
| vello | `05cae3a` | Apache-2.0 or MIT | Reusable engine | Importing a dependency | Possible second renderer; breaks roughly monthly |
| linesweeper | `73b00f2` | MIT or Apache-2.0 | Reusable library | Importing a dependency | Curve-preserving booleans; early beta |
| motion-canvas | `7b91435c` | MIT; FFmpeg package GPLv3 | Architectural reference | Adapting architectural patterns | Animation is code, not data |
| Glaxnimate | `e930acb9` (KDE) | GPL-3.0-or-later | Architectural reference | Adapting architectural patterns | Data-driven keyframe document; C++ and Qt |
| Natron | `6087562e` | GPL-2.0-or-later | Architectural reference | Adapting architectural patterns | Real node compositor; no stable release since 2022 |
| xyflow | `be5dc66a`, `@xyflow/react` 13.0.3 | MIT | Reusable library | Importing a dependency | Node editor interface only |
| rete | `2aae1995`, engine `b43af764` | MIT; scopes plugin CC-BY-NC-SA-4.0 | Architectural reference | Adapting architectural patterns | Small kernel, untyped engine, one maintainer |
| yjs | `15b0a622`, stable 13.6.33 | MIT | Reusable library | Importing a dependency, later | Fits flat maps keyed by identifier; no tree move |
| Theatre.js | core 0.7.2 | Apache-2.0 core; AGPL-3.0 editor | Architectural reference | Adapting architectural patterns | Keyframes as data; public work stopped |
| Remotion | 4.0.549 | Remotion License | Unsuitable | Independent implementation | Paid company licence; code-first |
| Revideo | 0.11.0 | MIT | Architectural reference | Adapting architectural patterns | Code-first; ships telemetry |
| lottie-web | 5.13.0 | MIT | Integration candidate | Integrating through APIs | Player; expressions run with `eval` |
| Lottie format | specification | Community Specification License 1.0 | Integration candidate | Integrating through APIs | Exchange format for vector animation |
| ThorVG | 1.1.4 | MIT | Reusable library | Importing a dependency | Only if CanvasKit is rejected |
| Rive runtimes | 2.58.0 | MIT | Integration candidate | Integrating through APIs | Possible export target; the editor is closed |
| Friction | 1.0.0 | GPL-3.0-only | Competitive reference | Independent implementation | Desktop motion program; GPL |
| WebCodecs | platform interface | not applicable | Integration candidate | Integrating through APIs | The platform ships the encoders |
| Mediabunny | 1.66.5 | MPL-2.0 | Reusable library | Importing a dependency | Reads and writes MP4, MOV, WebM and more |
| mp4-muxer, webm-muxer | 5.2.2, 5.1.4 | MIT | Unsuitable | None | Superseded by Mediabunny |
| FFmpeg | `e2fd0aa0` | LGPL-2.1-or-later by default | Integration candidate | Integrating through APIs | Separate process, LGPL build only |
| ffmpeg.wasm | 0.12.15, core 0.12.10 | MIT wrapper, GPL core | Unsuitable | None | GPL core and software encoders inside the product |
| libav.js | 6.11.9 | LGPL-2.1 | Integration candidate | Integrating through APIs | Possible software fallback |
| OpenCV | 5.1.0 | Apache-2.0 | Reusable library | Importing a dependency | Optical flow, homography, corner detection |
| MediaPipe | tasks-vision 1.3.0 | Apache-2.0 | Reusable library | Importing a dependency | Segmenters and landmarkers; model terms unread |
| Segment Anything 2 | repository | Apache-2.0 | Integration candidate | Integrating through APIs | Assisted rotoscoping; unverified |
| `@imgly/background-removal` | 1.7.0 | AGPL-3.0 | Unsuitable | None | AGPL |
| three.js | r187 | MIT | Reusable engine | Importing a dependency | WebGL and WebGPU; node materials |
| Babylon.js | 9.38.1 | Apache-2.0 | Reusable engine | Importing a dependency | TypeScript; typed node editors; agent servers |
| Filament | 1.81.1 | Apache-2.0 | Reusable engine | Importing a dependency | Native first; web package stale |
| LiteGraph.js | 0.7.18 | MIT | Architectural reference | Adapting architectural patterns | Dormant; the maintained fork went into a GPL repository |
| BaklavaJS | 2.8.1 | MIT | Architectural reference | Adapting architectural patterns | Core, engine and types split; Vue renderer only |
| Loro | 1.20.0 | MIT | Reusable library | Importing a dependency, later | Lists a movable tree type; source not read |
| Automerge | 3.5.0 | MIT | Reusable library | Importing a dependency, later | Move operation not checked |
| dockview | 8.11.1 | MIT core; enterprise package proprietary | Reusable library | Importing a dependency | Floating and popout in the MIT core; used in the Phase 0 layout probe |
| FlexLayout | 0.11.2 | MIT | Reusable library | Importing a dependency | React only; popout needs a second page |
| rc-dock | 5.0.0 | Apache-2.0 | Reusable library | Importing a dependency | React only |
| Lumino | 2.11.0 | BSD-3-Clause | Architectural reference | Adapting architectural patterns | No floating panels, no popout |
| Golden Layout | 2.6.0 | MIT | Unsuitable | None | No release in four years |
| VibeStack | `1d96f16d`, release v0.4.0 | MIT | Integration candidate | Importing a dependency | Pinned release driven through its command line behind one adapter (decision 1). Its record is `VIBESTACK_INTEGRATION.md`: source read and v0.4.0 run on 2026-12-07 |
| The Network issue 1678 (`eliza-research/thenetwork`) | an issue, not code | not applicable | Architectural reference | Adapting architectural patterns | Named by the amendment as a conceptual reference, not a dependency. Unverified: no record in this repository shows that the issue was opened or read on 2026-12-07, so nothing is claimed from it |

## Repositories that moved, were renamed or closed

| Address given | State on 2026-12-07 | Status |
|---|---|---|
| `lalalune/vibestack` | Resolves to `SlopDotCash/vibestack`. The release address under the old name still serves the v0.4.0 tarballs, which is how Phase 0 installed it | demonstrated |
| `Glaxnimate/glaxnimate` on GitHub | Gone. The project lives at `invent.kde.org/graphics/glaxnimate` | demonstrated |
| `All-Hands-AI/OpenHands` | Now `OpenHands/OpenHands`, and a different program: a control center in TypeScript. The agent moved to `OpenHands/software-agent-sdk` (see `AGENT_HARNESS_AUDIT.md`) | demonstrated |
| `anomalyco/opencode` | Current home; `sst/opencode` redirects to it (see `AGENT_HARNESS_AUDIT.md`) | demonstrated |
| `microsoft/autogen` | Archived, no security fixes (see `AGENT_HARNESS_AUDIT.md`) | demonstrated |
| `mathuo/dockview` | Moved to `dockview/dockview` | demonstrated |
| `redotvideo/revideo` | Renamed to `midrender/revideo` | demonstrated |
| linesweeper on GitHub | Archived there because it moved to another host | demonstrated |
| Theatre.js public repository | No commit since 2024-04-11; its readme says work moved to a private repository | demonstrated |

All eight creative candidates and the other five named motion, node and collaboration candidates exist at the addresses given.

## Three build strategies compared

- **Strategy A.** An independent application built from modular libraries and engines, each behind an interface the product owns.
- **Strategy B.** Extend an existing creative application (Graphite or Penpot) with the unified document, specification and agent infrastructure.
- **Strategy C.** A unified shell that integrates several creative engines and agent subsystems, some of them whole programs.

| Point | Strategy A | Strategy B | Strategy C |
|---|---|---|---|
| Product compatibility | Full. One document with persistent identifiers holds research, vector art, frames, compositions and node graphs, because the product owns it. The Phase 0 probe showed such a schema serialising, restoring and linking (demonstrated at sketch size) | Poor. Graphite's document is one node graph with no pages, components, variants, layout or tokens. Penpot has no illustration-grade appearance stack, no motion, no node graphs, no research boards, and needs its servers. Either the host's document is replaced, which is most of the work, or approved functionality is dropped (suspected) | Full only if the engines hold no document of their own. Where an engine keeps its own state, copy and paste of editable objects between pages and shared identifiers break (suspected) |
| Interface compatibility | Full. The shell is the product's. The approved six columns, top bars and bottom tab group were built with dockview core in the layout probe (demonstrated) | Poor. Graphite's panel tree is owned by its Rust editor and Svelte frontend; changing it means forking both. Penpot's interface is ClojureScript. The fixed workspace would be rebuilt inside a foreign stack (demonstrated for where the layout lives) | Full for the shell. An embedded program's own windows (Inkscape, Natron) cannot be placed in the layout, so only headless use is possible (suspected) |
| Engineering complexity | The most new code: document store, commands, tools, appearance, motion model, node engine, expressions. Each piece is small and testable; the probe covers schema, commands, motion, graph and expressions in under a thousand lines at sketch level (demonstrated for the sketch, suspected for the full product) | Less at first for vector tools (Graphite) or design systems (Penpot). Then more: a second language, a replaced document model, a command-level interface for agents that Graphite lacks, and upstream that is still alpha (suspected) | The most glue: data conversion at every seam, process management, and undo and identity across engines that do not share a model (suspected) |
| Reusable functionality | CanvasKit for rendering, path operations, paragraph layout, Lottie playback and runtime shaders; paper.js or kurbo and linesweeper for geometry gaps; xyflow; dockview core; WebCodecs and Mediabunny; three.js; OpenCV and MediaPipe; the Model Context Protocol and a Claude Code driver; VibeStack | Graphite: vector tools, node engine, appearance lists. Penpot: components, variants, flex and grid layout, tokens, a plugin interface | The same libraries as A, plus whole programs out of process: Inkscape as a converter, FFmpeg as an encoder |
| Missing functionality | Everything the libraries do not give: the document, tools, appearance engine, motion and node engines, research objects, SVG and PDF writing, glyph outlines glue, point-reducing simplify | Graphite: timeline, keyframes, mature raster, PDF, text on a path, pages, components, variants, layout, tokens, research, agents, command-level editing. Penpot: illustration tools beyond booleans, appearance stacks, effects, motion, nodes, research, local-first use | Nothing beyond A in features. Identity, undo and versioning across engines would have to be invented |
| Licensing implications | Permissive candidates throughout (BSD-3-Clause, MIT, Apache-2.0). Mediabunny is MPL-2.0, used unmodified. No GPL or AGPL code is linked. The product licence stays open | Graphite permits a fork. Penpot's MPL-2.0 keeps every copied or ported file under MPL, with its source published | GPL programs only as separate optional processes; FFmpeg only in an LGPL build. Each boundary needs a legal reading before distribution |
| Maintenance burden | The product's own code, plus pinned libraries each behind an interface | A fork of an alpha project with three active maintainers and unpublished crates, or of a large multi-language server product; either merge upstream forever or diverge | Several release cycles and several running programs to keep working together |
| Performance | Measured in Phase 0 on one machine: 1,000 curved shapes redraw in 17.5 ms on the GPU and 125 ms on the CPU; 10,000 need 171 ms, so pan and zoom must use cached tiles, which cost under 0.1 ms to move; a union of two 500 point shapes takes 3 ms (demonstrated) | Not stated in either repository and not measured. Penpot runs Skia in WebAssembly in production (suspected to be adequate) | A copy across a process or engine boundary per frame; not measured (unverified) |
| Extensibility | One command registry and one interface per engine; any engine can be replaced | Bound to the host's extension points: broad and sandboxed in Penpot, none stable in Graphite | Good at the seams between engines, poor inside them |
| Long-term dependency risk | Spread and bounded: CanvasKit (its type file and shipped build disagree in 0.42), paper.js and Mediabunny each with one main author, dockview with a paid tier, VibeStack 25 days old. Each sits behind an interface | The whole product rides on one upstream project | Many upstream projects, with licence boundaries that can be disputed |
| Migration risk | Low between libraries. The document format is the product's own and is versioned from the first file | The highest. Leaving the host application later means rewriting everything built on its document | Medium. It grows with the amount of state that lives inside an engine |

Where strategy B would remove approved functionality, said plainly: unified pages and copy of editable objects between them, the fixed default workspace, the shared command registry that agents use, local-first ownership (Penpot), non-destructive appearance stacks (Penpot), and professional motion (both). None of these may be dropped, so strategy B fails the amendment's own rule.

### The four questions

1. **Could Graphite replace significant portions of the proposed creative engine?** No, not as the engine is specified. Its document, command path and interface come as one piece, and its geometry can be imported from the libraries it depends on. It becomes a fork candidate only if the core moves to Rust. Status: suspected. Detail in "Can Graphite replace the creative engine?" below.
2. **Could Penpot infrastructure support product design and design systems?** Not as embedded infrastructure: it needs its servers and its own stack. Yes as the reference model for components, variants, layout and tokens, and as a neighbour to exchange files and tokens with. Status: suspected. Detail in "Can Penpot support product design and design systems?" below.
3. **Could existing motion applications or libraries support the animation and compositing engine?** No candidate supplies the engine. The data-driven ones are C++ under the GPL; the TypeScript ones are code-first. Parts are reusable: Lottie for exchange, CanvasKit's Lottie player for checks, WebCodecs with Mediabunny for encoding, OpenCV and MediaPipe for tracking and masks. The Phase 0 probe showed that the model itself is small: channels, nested compositions, a typed graph and expressions passed their tests. Status: demonstrated for the six named candidates and for the probe, suspected for the additional candidates.
4. **Could existing agent harnesses provide the majority of the orchestration infrastructure?** For one run, yes: a driver such as Claude Code supplies the loop, context, tools, permissions, logs and resume, and Phase 0 ran one real story to a passing check through it. For the product, no: visual comparison, person-gated merge, the design-document branch and cost across vendors are in no candidate. Evidence and the coverage table are in `AGENT_HARNESS_AUDIT.md`. Status: demonstrated for one run, suspected for the rest.

### Recommendation

Strategy A, with the out-of-process seams of strategy C where a licence or the weight of a program requires them: agent drivers, a media encoder if FFmpeg is ever needed, and an optional Inkscape converter. This is decision 30 in `DECISIONS.md`.

| Part of the recommendation | Evidence | Assumption |
|---|---|---|
| No existing application can be the foundation | Source read at the named commits (demonstrated) | That none of the projects changes course soon |
| The product's own document, commands, motion model, node engine and expression language are feasible | 16 passing tests and 5 caught code breaks in `experiments/phase0/` (demonstrated at sketch size) | That they stay small and correct at full size |
| CanvasKit can carry the foundational drawing and path operations | 16 of 20 probe checks pass; the 4 failures are named gaps (demonstrated) | That PathOps is robust on hard cases, which Penpot's choice puts in doubt; that the gaps are closed by a font library, an SVG and PDF writer and a color library |
| Interaction speed is reachable | Measured frame times and the cached-image result (demonstrated on one machine) | That a tile cache behaves at document scale as the single cached image did |
| The approved workspace can be built | The layout probe (demonstrated, popout windows excepted) | That popout works in an ordinary browser and in the desktop shell |
| Libraries can be swapped later | Each sits behind an interface in `ARCHITECTURE.md` (a design, not a test) | That the interfaces are drawn in the right places |

---

The two source audits follow unchanged in substance. Part 1 covers creative engines and vector libraries; part 2 covers motion, node graphs, collaboration, media and panel libraries.

## Part 1. Creative engines and vector libraries: source audit

Reviewed 2026-12-07 for the VibeStack Design Workspace (project folder `12-2026-VibeStack-Design-Workspace`). Research only: nothing from these repositories was installed, built or run. Sources were shallow clones read at the commit named for each candidate, plus the GitHub and GitLab APIs for metadata.

**Decision this review changes.** Whether any open-source editor or engine should replace, supply parts of, or only inform the planned creative engine (TypeScript first, CanvasKit behind a renderer interface, Skia PathOps behind a geometry interface), and which licence obligations each choice would bring.

**Status words.** Every finding carries one.

- demonstrated: read in the source, the licence file or repository metadata at the commit named. It does not mean it was run.
- suspected: an inference from what was read, or a statement about run-time behaviour that only running would confirm.
- unverified: a claim from a readme, a document or general knowledge that was not confirmed in source.

No numeric scores are used. Numbers in this file are measurements (lines, test annotations, commits) taken with `wc`, `grep` and the hosting APIs on 2026-12-07.

**Classifications** (exactly one per candidate): Potential application foundation, Reusable engine, Reusable library, Reusable agent subsystem, Integration candidate, Architectural reference, Competitive reference, Unsuitable.

### Summary table

| Candidate | Commit read | Licence (from the licence file) | Classification | Reuse mode | One-line reason |
|---|---|---|---|---|---|
| Graphite | `258e4bc` (2026-12-07) | MIT or Apache-2.0, dual | Architectural reference | Adapting architectural patterns | Its document is one node graph and its crates are unpublished at version 0.0.0; the geometry it relies on comes from kurbo and linesweeper, which can be imported directly. |
| Penpot | `d31e951` (2026-12-07) | MPL-2.0 | Architectural reference | Adapting architectural patterns | Needs its server stack and is written in ClojureScript; its component, variant, layout and token models are the best open reference; file-level copyleft on any copied or ported file. |
| Inkscape | `6b9e28a` (2026-12-06) | GPL-2.0-or-later source, binaries GPL-3.0-or-later | Integration candidate | Integrating through APIs | Useful only as a separate, optional process for import, export and path actions; linking or copying would force GPL on the product. |
| paper.js | `9b2be4f` (2026-12-05) | MIT | Reusable library | Importing a dependency | `paper/boolean` and `paper/offset` return curve-preserving editable paths from plain data, in TypeScript; the rewrite is weeks old and has one maintainer. |
| tldraw | `6b76370` (2026-12-07) | tldraw licence (custom, source-available); three packages MIT | Competitive reference | Independent implementation | Production use needs a paid key; without one the editor hides itself and reports the page address to tldraw. |
| excalidraw | `c22fb79` (2026-12-07) | MIT | Reusable library | Reusing compatible source code | Hand-drawn shape generation and the `.excalidraw` format are reusable; the editor brings its own state, renderer and interface. |
| nemo | `382eb0d` (2026-10-10) | GPL-3.0-or-later | Competitive reference | Independent implementation | A real motion editor in plain JavaScript on vendored Paper.js; copyleft; its booleans flatten curves. |
| splinely | `6d5aa65` (2026-12-07) | MIT | Architectural reference | Adapting architectural patterns | Eight weeks old with one author; its agent-facing command line (guide, schema, check, batch) is the part worth copying. |
| kurbo (extra) | `968c53d` (2026-12-07) | Apache-2.0 or MIT, dual | Reusable library | Importing a dependency | Stroke outlining, curve offset, simplify and fitting; what Graphite uses for Outline Stroke and Offset Path. |
| vello (extra) | `05cae3a` (2026-12-08 UTC) | Apache-2.0 or MIT, dual | Reusable engine | Importing a dependency | Candidate second renderer behind the renderer interface; releases break roughly monthly and the GPU renderer calls itself less mature than the CPU one. |
| linesweeper (extra) | `73b00f2` (2026-10-04) | MIT or Apache-2.0, dual | Reusable library | Importing a dependency | Curve-preserving booleans used by Graphite; early beta, one maintainer, moved off GitHub to Radicle. |

All eight named candidates exist and none is empty. None was renamed. One extra candidate (linesweeper) is archived on GitHub because it moved hosts.

### 1. Graphite

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/GraphiteEditor/Graphite. Exists, not archived, not renamed. Default branch `master`. | demonstrated |
| Commit read | `258e4bc9deab834af6f738ebbed980976f30e620`, committed 2026-12-07. | demonstrated |
| Licence file text | Two files: `LICENSE-APACHE` (Apache License 2.0, 201 lines) and `LICENSE-MIT` (MIT, copyright "Graphite contributors"). `Cargo.toml` sets `license = "MIT OR Apache-2.0"` for the workspace. The GitHub API field reports only Apache-2.0, which understates it. `website/content/license.md` says dual licence unless a file notes otherwise. | demonstrated |
| Last commit | 2026-12-07. | demonstrated |
| Release cadence | One GitHub release entry, `latest-stable`, a prerelease dated 2022-02-04. No versioned tags. Workspace version is `0.0.0` with `publish = false`. The project calls itself alpha. | demonstrated |
| Contributor concentration | API commit counts: Keavon 1,503, TrueDoctor 452, 0HyperCube 375, timon-schelling 271, then 55 and below. In the 30 days to 2026-12-07 three people wrote 136 of 141 commits. | demonstrated |

#### Record

| Field | Finding | Status |
|---|---|---|
| Actual implemented functionality | A vector editor with a node graph core. Thirteen tools in `editor/src/messages/tool/tool_messages/` (artboard, brush, eyedropper, fill, freehand, gradient, navigate, path, pen, select, shape, spline, text). A node runtime (`node-graph/graph-craft`, `node-graph/interpreted-executor`) with node crates for vector, raster, text, blending, math, repeat, vectorize and brush under `node-graph/nodes/`. A document format with history and peer sync (`document/`). A command line exporter (`node-graph/graphene-cli`). About 368,000 lines of Rust and 24,800 lines of TypeScript and Svelte. | demonstrated |
| Advertised versus demonstrated | The readme and `website/content/features.md` say alpha, vector first, raster "limited, experimental", keyframe animation still to come. The source matches that modest description. The roadmap marks "More robust path boolean operations" as complete, while `node-graph/nodes/path-bool/src/lib.rs` still opens with a note that boolean operations assume a single item and need fixing, and holds 2 tests. | demonstrated |
| Architecture | Rust core compiled to WebAssembly. `editor/` holds a message dispatcher; `frontend/` is a Svelte interface; `frontend/wrapper/` is the `wasm-bindgen` bridge; `desktop/` wraps the same interface in the Chromium Embedded Framework with `winit` and `wgpu`. | demonstrated |
| Document model | A node graph, not a tree of typed objects. `node-graph/rfcs/document-format.md` describes the `.gdd` format as a flat registry of nodes plus a tree of operation deltas (a conflict-free replicated data type) that drives history, undo, sync and migrations. The Layers panel is a second view of the same graph. Node, point and segment identifiers persist (`NodeId`, `PointId`, `SegmentId`). There are artboards but no pages, components, variants, auto layout or tokens. | demonstrated |
| Rendering engine | Two outputs in `node-graph/libraries/rendering/src/renderer.rs`: `Svg` and `Vello`. The live view uses `vello_gpu` 0.3 through `wgpu`, on WebGL2 in the browser; `frontend/wrapper/src/editor_wrapper.rs` refuses to start without WebGL2. The crate is pulled from a personal fork (`Keavon/vello` at a pinned revision) with a note to remove it once fixes are upstream. SVG is used for export and an SVG preview mode. | demonstrated |
| Geometry engine | Booleans: `node-graph/nodes/path-bool/src/lib.rs` (400 lines) calls the external crate `linesweeper` 0.5.0. Outline Stroke: the `solidify_stroke` node in `node-graph/nodes/vector/src/vector_nodes.rs` calls `kurbo::stroke`; a note says it ignores stroke alignment. Offset Path: the `offset_path` node in the same file calls `node-graph/libraries/vector-types/src/vector/algorithms/offset_bezpath.rs` (170 lines), which uses `kurbo::offset::offset_cubic` and `lyon_geom` for clipping. Path editing: `editor/src/messages/tool/tool_messages/path_tool.rs` (4,684 lines), `pen_tool.rs` (3,827), `tool/common_functionality/shape_editor.rs` (2,336) and `vector-types/src/vector/vector_modification.rs` (1,953). | demonstrated |
| Appearance stacks | `node-graph/libraries/graphic-types/src/appearance.rs` defines `Appearance` as an ordered list of paint passes (fills and strokes); `effects.rs` defines an ordered `Effects` list (blur, shadow, glow, mask and others). Whether the Inspector exposes them fully was not checked. | demonstrated for the types |
| Motion or animation | Procedural only: time-driven nodes and an `AnimationMessage` with play, restart and set-time. `node-graph/libraries/animation/src/lib.rs` (250 lines) defines keyframes and curves, but no timeline panel exists in `frontend/src/components/panels/` (the seven panels are Collaboration, Data, Document, History, Inspector, Layers, Welcome). The roadmap lists the timeline as ongoing. | demonstrated |
| Node architecture | The strongest part. Nodes are Rust functions annotated with a macro (`node-graph/node-macro`) that generates the node definition and its Inspector controls from the function signature; see `node-graph/README.md`. The graph view is an overlay inside the Document panel. | demonstrated |
| Command interfaces and agent driving | (1) Every input is a serialisable `Message` (20 child message families in `editor/src/messages/message.rs`); `Editor::handle_message` in `editor/src/application.rs` returns the frontend messages. (2) `frontend/wrapper/src/editor_commands.rs` maps JavaScript calls to messages. (3) `graphene-cli` exports a document to SVG, PNG and other formats, lists nodes, and hosts or joins a sync session; its typed commands are only `set`, `retire`, `show`, `history`, `quit`. (4) `tools/web-editor-driver` with `libraries/control-protocol` drives the web editor for scripts and agents, but with real mouse and keyboard input and screenshots, through its own Chromium. (5) A native message harness exists but only for tests (`editor/src/test_utils.rs` behind `cfg(test)`). No documented, validated command interface for agents was observed. | demonstrated |
| Extensibility | New nodes by writing Rust in the workspace. No plugin system observed. Custom nodes and a marketplace are roadmap items for later versions. | demonstrated |
| Licence and redistribution | Permissive. Keep copyright and licence notices; Apache-2.0 adds a patent grant and a requirement to state changes. `deny.toml` allows MPL-2.0 among dependency licences, so a build can contain file-level copyleft crates. | demonstrated |
| Dependency risks | A forked renderer pinned by revision; patched forks of `rfd` and `fastnoise-lite`; `winit` 0.31 beta; `wasm-bindgen` pinned to one exact version; minimum Rust 1.98; booleans depend on a single-maintainer crate. | demonstrated |
| Technical documentation | `node-graph/README.md`, four design documents in `node-graph/rfcs/`, `frontend/README.md`, `tools/web-editor-driver/README.md`. | demonstrated |
| Test coverage | 3,444 test annotations in Rust: `editor` 900, `document` 487, `node-graph/libraries/vector-types` 285, `node-graph/libraries/rendering` 151, `node-graph/nodes/vector` 131, `node-graph/nodes/path-bool` 2. `.github/workflows/check.yml` runs `cargo test --workspace --all-features`; the Check workflow concluded success on `master` on 2026-12-06 and 2026-12-07. Boolean correctness is mostly tested upstream in linesweeper. | demonstrated |
| Performance evidence | Benchmark code exists (`node-graph/interpreted-executor/benches`, `node-graph/graph-craft/benches`, `libraries/snapping/benches`) and a profiling workflow runs on changes. No recorded numbers were read. WebAssembly build size is not stated anywhere in the repository. | demonstrated that none is stated |
| Platform compatibility | Browser with WebGL2; desktop shells for Linux, macOS and Windows under `desktop/platform/`. | demonstrated |
| Integration complexity | High. The crates are not published and have no stable interface; using the engine means a git dependency on a moving workspace, a Rust to WebAssembly build, and accepting its node graph as the document. | suspected |
| Security notes | An advisory check on dependencies runs in `.github/workflows/cargo-deny.yml`, and `deny.toml` holds a licence allow list. The web editor driver downloads its own Chromium. Sync uses a signalling server with a built-in default address. | demonstrated |
| Compatibility with fixed requirements | Unified document model: conflicts, since its model is one node graph without pages or components. Shared command registry: the message system has the same spirit, but messages are not validated commands and agents get a pointer-level driver. Fixed layout: conflicts, since panels are a user-dockable tree owned by the Rust editor (`PanelType` in `editor/src/messages/portfolio/utility_types.rs`, `WorkspaceMessage`) and drawn by `frontend/src/components/window/MainWindow.svelte`. Editable geometry and appearance stacks: compatible. | suspected |

#### Roadmap: what is not done

From `website/content/features.md` at this commit, milestone "Alpha 5" (2026). Status: demonstrated as the project's own statement.

| State in the roadmap | Items |
|---|---|
| Ongoing | Next-generation imaging data model; automatic image trace; timeline panel for animation curves; physical measurement units; basic PDF export; access to local system fonts; document history management; offline edit resolution; multiplayer editing; new brush tool; stylus pressure and tilt; desktop release candidates. |
| Not started | Context menus; simplified properties panel; colour palette panel; per-glyph text styles; text on a path; non-destructive shape builder; path editing polish; desktop release and 1.0 launch. |
| Planned for 1.0 Beta (2027) or later | Command palette and custom key bindings; complete SVG import; CMYK, spot colour and colour profiles; advanced typesetting; nested documents as custom nodes; selection and masking tools; variables and live swatches; onion skinning; import of PDF, EPS, AI, DXF and PSD (listed under 2.0). |

#### Verdict

1. **What is it?** An alpha, permissively licensed vector editor built as a node graph engine in Rust, with a Svelte interface and a WebAssembly bridge. demonstrated.
2. **What is genuinely good or original?** One representation serves undo, sync, migration and recompilation; nodes declare their own Inspector controls from a function signature; appearance and effects are ordered lists; every input travels as a serialisable message. demonstrated.
3. **What did the investigation uncover that is not obvious?** Graphite does not own its hardest geometry: booleans are linesweeper, stroke outlining and offset are kurbo, rendering is a fork of Vello. Its crates cannot be consumed as a library today. Its agent route is screen and pointer automation, not commands. Baseline test: not run, because nothing may be installed in this audit and it is not headed for an install verdict. Falsifiability test: the "robust booleans" claim would be wrong if a set of overlapping, tangent or coincident paths produced holes or missing pieces; the repository holds 2 tests at the node level, so the claim rests on upstream tests. Contradiction test: three claims traced. "Animation" in the description: only procedural, timeline ongoing (consistent with its own roadmap). "Stable document format" complete: supported by the `document/` crates and 487 tests. "More robust boolean operations" complete: contradicted in part by the open fix-me note in the boolean node. suspected overall.
4. **What could it improve in the VibeStack Design Workspace?** Command registry: copy the single message path for menus, shortcuts, panels and tools. Node editor: copy the idea of generating inspector controls from node signatures. Document model: copy the ordered appearance and effects lists. Geometry interface: evaluate kurbo and linesweeper directly as a second backend beside Skia PathOps.
5. **Install, extract ideas, keep as reference, or ignore?** Extract ideas.

**Conclusion.** Observation: Graphite's document is a node registry, its crates are unpublished, and its boolean, stroke and offset code are thin layers over kurbo and linesweeper. Source: `node-graph/rfcs/document-format.md`, `Cargo.toml`, `node-graph/nodes/path-bool/src/lib.rs`, `node-graph/nodes/vector/src/vector_nodes.rs` at `258e4bc`. Interpretation: adopting Graphite means adopting its document and interface, while its geometry value can be had from its dependencies. What would disprove it: a published, versioned engine crate with a documented interface, or a headless command interface that accepts validated edits. Status: suspected.

**Classification:** Architectural reference. **Reuse mode:** adapting architectural patterns; a few permissively licensed files (for example `offset_bezpath.rs`) could be reused as compatible source if a Rust geometry module is ever built.

**Recheck trigger:** Graphite publishes its engine crates with version numbers, ships the timeline panel, or the workspace plan changes from TypeScript first to a Rust core.

### 2. Penpot

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/penpot/penpot. Exists, not archived, not renamed. Default branch `develop`. | demonstrated |
| Commit read | `d31e951739e2a1d084dc4202d260a7a904584ea5`, committed 2026-12-07. | demonstrated |
| Licence file text | `LICENSE` is the Mozilla Public License 2.0 (373 lines). 183 of 191 files in `common/src` carry the Exhibit A notice. None of the 106 Rust files in `render-wasm/src` carries it, but `render-wasm/Cargo.toml` points to the root licence file, and Exhibit A allows the notice to live in a licence file in the directory. `plugins/LICENSE` is also MPL-2.0. | demonstrated |
| Last commit | 2026-12-07. | demonstrated |
| Release cadence | Eight releases between 2026-11-04 (2.18.6) and 2026-11-24 (2.19.5); a `2.20.0-RC6` tag exists. | demonstrated |
| Contributor concentration | API commit counts: niwinz 10,229, Alotor 2,740, superalex 2,665, EvaMarco 1,249, hirunatan 1,143, pabloalba 972. One company employs the core team. | demonstrated for counts, unverified for employment |

#### Record

| Field | Finding | Status |
|---|---|---|
| Actual implemented functionality | A browser design tool with boards, components, variants, flex and grid layout, design tokens, prototyping interactions, comments, libraries, a plugin system, an exporter and a Model Context Protocol server. | demonstrated in source structure, not run |
| Advertised versus demonstrated | The readme calls it an open-source design platform for teams. The source supports the feature list. What the readme does not say plainly is that the editor depends on the server stack. `docs/technical-guide/developer/architecture/index.md` still says the exporter drives a browser with puppeteer, while `exporter/package.json` depends on Playwright 1.65.1: the document is stale. | demonstrated |
| Languages and architecture | Frontend: ClojureScript with React, about 193,000 lines in `frontend/src`. Backend: Clojure on the Java virtual machine, about 59,000 lines in `backend/src`, with PostgreSQL and Valkey. Shared code: `common/src`, about 62,600 lines used by both sides. Exporter: ClojureScript on Node with Playwright. Plugins and the Model Context Protocol server: TypeScript. | demonstrated |
| Newer renderer | `render-wasm/`: Rust compiled for `wasm32-unknown-emscripten`, about 52,400 lines, built on `skia-safe` 0.153.3 (the rust-skia bindings) with custom Skia binaries from a Penpot repository, drawing to WebGL. A second build target, tuned for size, serves the exporter and draws to a Skia PDF canvas for true vector export (`render-wasm/docs/rendering_architecture.md`). It is Skia, but not CanvasKit. | demonstrated |
| Runs without its server stack | Not observed. The architecture document describes a single-page application that calls the backend through a remote procedure call interface and a websocket; `docker/images/docker-compose.yaml` lists frontend, backend, exporter, PostgreSQL and Valkey. Two parts do run alone: `library/` (the `@penpot/library` package builds `.penpot` files in memory) and the renderer module. | suspected |
| File and data model | `common/src/app/common/types/shape.cljc`: nine shape types (frame, group, bool, rect, path, text, circle, svg-raw, image) with schema definitions. Files hold pages, each with a map of objects keyed by persistent unique identifiers. Components: `types/component.cljc`, `logic/libraries.cljc` (3,574 lines). Variants: `types/variant.cljc`, `logic/variants.cljc`, `logic/variant_properties.cljc`. Edits are operation records applied by about forty `process-change` methods in `common/src/app/common/files/changes.cljc` (add, modify, delete and move objects, components, tokens, pages); the same records drive undo and sync. Validation, repair and migrations sit beside them (`files/validate.cljc`, `repair.cljc`, `migrations.cljc`). | demonstrated |
| Layout engines | Flex: `common/src/app/common/geom/shapes/flex_layout/` (six files) and `render-wasm/src/shapes/modifiers/flex_layout.rs` (800 lines). Grid: `common/src/app/common/geom/shapes/grid_layout/` (five files) and `render-wasm/src/shapes/modifiers/grid_layout.rs` (990 lines). Constraints: `render-wasm/src/shapes/modifiers/constraints.rs`. Two implementations exist side by side, one in Clojure and one in Rust. | demonstrated |
| Rendering engine | Skia through rust-skia in WebAssembly (above). The `textlayout` feature of the Skia bindings is enabled for text. | demonstrated |
| Geometry engine | Shape booleans are Penpot's own code in `render-wasm/src/math/bools.rs` (segment splitting and stitching on the `bezier-rs` 0.4.0 crate, which originated in Graphite). Skia PathOps is used for stroke geometry: `render-wasm/src/shapes/stroke_paths.rs` calls `simplify` and `skia::PathOp` for inner, outer and centred strokes. | demonstrated |
| Design tokens format | `common/src/app/common/types/tokens_lib.cljc` (2,156 lines) reads and writes the Design Tokens Community Group JSON format (`export-dtcg-json`, `parse-multi-set-dtcg-json`), with token sets and themes. It relies on `penpot/tokenscript-interpreter` (a git dependency in `common/deps.edn`); the frontend also depends on `@tokens-studio/sd-transforms` 2.0.3. | demonstrated |
| Motion or animation | Prototype transitions only (dissolve, slide, push appear in the plugin types). No timeline. | demonstrated |
| Node architecture | None observed. | demonstrated as not observed |
| Plugin interface | `plugins/libs/plugin-types/index.d.ts`, 6,269 lines, covers shapes, boards, paths, text, flex and grid layout, library components and variants, token catalogue, sets and themes, history, fonts, comments, flows and export. Plugins run in a sandbox built on the `ses` package (Secure ECMAScript) in `plugins/libs/plugins-runtime`. | demonstrated |
| Command interfaces and agent driving | Three routes. The plugin interface, inside a running Penpot. The official Model Context Protocol server in `mcp/`, which lets a model run code against the plugin interface through a plugin connected by websocket; it needs a running Penpot in a browser. `@penpot/library`, which builds files without a server but exposes a limited set of features by its own description. | demonstrated |
| Extensibility | Plugins and webhooks. No way to replace the interface or the document store was observed. | suspected |
| Licence and redistribution | See the answer section below for what file-level copyleft forces. | demonstrated |
| Maintenance history | Daily commits; frequent patch releases; a company-backed team. | demonstrated |
| Dependency risks | Custom Skia binaries, the Emscripten toolchain, the Java virtual machine, PostgreSQL, Valkey, a git-pinned token interpreter. | demonstrated |
| Technical documentation | `docs/technical-guide/developer/` (architecture, data model, subsystems), seven documents in `render-wasm/docs/`, plugin documentation, a large set of agent memory notes in `.serena/`. | demonstrated |
| Test coverage | Test definitions counted: `common/test` 1,922, `frontend/test` 3,110, `backend/test` 2,649, `render-wasm/src` 431 Rust tests, 46 specification files in `plugins/`. Workflows for common, backend and end-to-end tests exist; the library, exporter and end-to-end workflows concluded success on `develop` on 2026-12-07. | demonstrated |
| Performance evidence | `frontend/test/performance_tests/render_wasm/` and a profiling build profile in `render-wasm/Cargo.toml` exist. No recorded numbers were read. Build size of the renderer module is not stated. | demonstrated that none is stated |
| Platform compatibility | Browser client; server stack in containers. No desktop application observed. | demonstrated as not observed |
| Integration complexity | High for embedding (different language, server dependency, own interface). Low for exchanging token files. Moderate for reading or writing `.penpot` files. | suspected |
| Security notes | Plugins are sandboxed; the Model Context Protocol route executes model-written code in the plugin environment by design. `SECURITY.md` exists. | demonstrated |
| Compatibility with fixed requirements | Unified document model: its model is design-only (no vector illustration appearance stacks, no compositions, no node graphs). Command registry: its change records are close in spirit, but they are Clojure data, not a registry this product could share. Fixed layout: its interface is its own. Local-first single user: conflicts with the server design. | suspected |

#### Verdict

1. **What is it?** A mature, team-oriented browser design tool with a Clojure server stack and a new Skia renderer in WebAssembly, under MPL-2.0. demonstrated.
2. **What is genuinely good or original?** A complete open model of components, variants, flex and grid layout and tokens, with schemas, validation, repair and migrations; a typed plugin interface that already covers variants and tokens; a production renderer on Skia in WebAssembly with a separate vector path for PDF. demonstrated.
3. **What did the investigation uncover that is not obvious?** Penpot uses Skia PathOps for stroke geometry but wrote its own boolean code for shapes, which is evidence that PathOps alone was not enough for them. It uses rust-skia, not CanvasKit. The layout engines exist twice. The Rust files carry no licence header yet are still covered. Baseline test: not run, nothing may be installed. Falsifiability test: the claim that Penpot could serve as local infrastructure would be proven if the frontend ran against a local store with no backend; that was not observed and not attempted. Contradiction test: three claims traced. Tokens follow the community format: confirmed in `tokens_lib.cljc`. Plugins can reach variants and tokens: confirmed in the type file. The exporter uses puppeteer: contradicted by `exporter/package.json`. suspected overall.
4. **What could it improve in the VibeStack Design Workspace?** Design system model: use its shape, component and variant schemas as the checklist for this product's own model. Tokens: adopt the same community JSON format so token files move both ways. Auto layout: use the two Rust layout files as a reading reference for scope. Renderer plan: treat Penpot as evidence that Skia in WebAssembly carries a full design tool.
5. **Install, extract ideas, keep as reference, or ignore?** Extract ideas.

**Conclusion.** Observation: Penpot's design-system features are real and well structured, but they live in ClojureScript and Rust files under file-level copyleft and inside an application that expects its server. Source: `common/src/app/common/types/`, `common/src/app/common/files/changes.cljc`, `render-wasm/src/shapes/modifiers/`, `docker/images/docker-compose.yaml`, `LICENSE` at `d31e951`. Interpretation: learn the model and keep format compatibility; do not embed. What would disprove it: an official offline or embedded mode, or a relicensed, published layout or model package. Status: suspected.

**Classification:** Architectural reference. **Reuse mode:** adapting architectural patterns, with independent implementation of layout and components; integrating through APIs (token files, `.penpot` files) is a possible second step.

**Recheck trigger:** Penpot ships a desktop or offline mode, publishes its layout or renderer as a separate package, or changes licence.

### 3. Inkscape

| Item | Finding | Status |
|---|---|---|
| Repository | https://gitlab.com/inkscape/inkscape. Exists, not archived, not moved. Default branch `master`. | demonstrated |
| Commit read | `6b9e28a78b80e3869b1dfaea44d5cee792a3ce3a`, committed 2026-12-06. Sparse clone: file lists, seven source headers, the manual page, three readmes and the licence files were read, not the whole tree. | demonstrated |
| Licence file text | `COPYING`: most source is GPL-2.0-or-later; some bundled libraries are LGPL or MPL; the complete binaries are covered by GPL-3.0-or-later. Each file carries an identifier line. `LICENSES/` holds GPL, LGPL, MPL-1.1 and OFL texts. | demonstrated |
| Last commit and releases | Last commit 2026-12-06. Tags: 1.4 (2024-10), 1.4.1 (2025-03), 1.4.2 (2025-05), 1.4.3 (2025-12), 1.4.4 (2026-05), and a 1.5 alpha tag dated 2026-11-26. | demonstrated |
| Contributor concentration | The GitLab contributors endpoint returned a short list that looks incomplete for a project of this age (top entry 303 commits). | unverified |

#### Record

| Field | Finding | Status |
|---|---|---|
| Actual implemented functionality | A full desktop SVG editor. Relevant here: 59 live path effect source files in `src/live_effects/`, one of them a test effect (offset, power stroke, boolean, fillet and chamfer, envelope, pattern along path and others); path actions in `src/actions/actions-paths.cpp` (union, difference, intersection, exclusion, division, cut, combine, break apart, offset, inset, simplify, reverse, flatten, fracture); 41 action source files. | demonstrated |
| Advertised versus demonstrated | The readme's feature list matches the source layout. Nothing was run. | suspected |
| Architecture and document model | C++ application. The document is the SVG tree itself, with object classes in `src/object/` and an XML layer in `src/xml/`. | demonstrated for layout, unverified for internals |
| Rendering engine | Own renderer in `src/display/`. Not read. | unverified |
| Geometry engine | Two layers. lib2geom, a separate repository pulled in as a submodule at `src/3rdparty/2geom` (commit `c7d8378`, last commit 2026-04-30, last tag 1.4 on 2024-06-08). And livarot in `src/livarot/`, whose own readme says Inkscape still relies on it for binary path operations and path offsetting and that the aim is to delete it. `src/path/path-boolop.cpp` includes both. | demonstrated |
| Is lib2geom separable, and under what licence | Yes, it is its own library, dual licensed LGPL-2.1 or MPL-1.1 (`LICENSE.md` in that repository). But its `CMakeLists.txt` marks the GNU Scientific Library as required, along with Boost, glib and double-conversion; the GNU Scientific Library is GPL. Its readme says its boolean operations do not handle degenerate cases. So lib2geom alone does not give Inkscape-grade booleans or offsets, and a build that links the GNU Scientific Library would be bound by GPL. | demonstrated for the build requirement, unverified for the GNU Scientific Library licence |
| Are live path effects separable | No. The sampled files (`lpe-offset.cpp`, `lpe-powerstroke.cpp`, `effect.cpp`) are GPL-2.0-or-later and include Inkscape's object, knot and interface headers. | demonstrated for the sample, suspected for all |
| Motion, node architecture | None observed. | demonstrated as not observed |
| Command interfaces and agent driving | `man/inkscape.pod.in` documents `--actions`, `--actions-file`, `--action-list`, `--batch-process`, `--shell` (a long-lived process reading actions line by line), `--export-type` (svg, png, ps, eps, pdf, emf, wmf and any export extension) and matching export actions. An agent could drive it as a subprocess. | demonstrated in the manual, not run |
| Extensibility | Python extensions in a separate submodule (`share/extensions`). | demonstrated |
| Licence and redistribution | Linking Inkscape code, or copying any of it, would require the whole product to be distributed under GPL-3.0-or-later terms. Calling an Inkscape that the user installed, as a separate process with files or pipes between them, does not combine the works; shipping Inkscape inside the installer would add the duty to pass on its licence and source offer for Inkscape itself. | suspected (an engineer's reading, not legal advice) |
| Contribution policy | `AI_POLICY.md` says nothing produced by a generative system may be submitted to the project. Fixes written by coding agents could not be sent upstream. | demonstrated |
| Dependency risks | A large native application with many system libraries; start-up time per call unless `--shell` is used. | suspected |
| Technical documentation | Manual pages in eleven languages, `doc/`, readmes per directory. | demonstrated |
| Test coverage | `testfiles/` holds 683 files: 392 under `cli_tests`, 121 under `src`, plus live path effect, rendering and store integrity tests. Whether they pass was not checked. | demonstrated that they exist |
| Performance evidence | None read. | demonstrated as not observed |
| Platform compatibility | Linux, macOS, Windows desktop builds. | unverified at this commit |
| Integration complexity | Low to moderate as an optional converter process; not feasible as a linked library without GPL. | suspected |
| Security notes | It would parse untrusted SVG, PDF and other files in a native process; run it with a time limit and without network access. | suspected |
| Compatibility with fixed requirements | It stays outside the document model and the command registry, which is acceptable only for import and export. Converted geometry arrives as SVG paths, so it is editable. | suspected |

#### Verdict

1. **What is it?** The reference open-source SVG editor, GPL, with a scriptable command line. demonstrated.
2. **What is genuinely good or original?** The breadth of live path effects and path actions, and a command line that exposes them without a window. demonstrated in the manual.
3. **What did the investigation uncover that is not obvious?** The geometry library people point to (lib2geom) is not where Inkscape's booleans and offsets come from, and it needs a GPL library to build. The project bans generated contributions. Baseline test: not run. Falsifiability test: the converter idea fails if `--shell` cannot run path actions and exports without a display on macOS; not tested. Contradiction test: claim that lib2geom is LGPL or MPL (confirmed), that it has exact booleans (its own readme adds a caveat), that Inkscape has moved to lib2geom (contradicted by the livarot readme). suspected overall.
4. **What could it improve in the VibeStack Design Workspace?** Import and export: an optional "convert with Inkscape" route for formats the workspace does not read itself (EPS, EMF, some PDF). Geometry tests: use Inkscape's path actions as an outside oracle when testing the workspace's own booleans and offsets.
5. **Install, extract ideas, keep as reference, or ignore?** Keep as reference, with an optional process integration later.

**Conclusion.** Observation: all useful geometry in Inkscape is GPL or depends on GPL parts, while its command line is complete enough to act as a converter. Source: `COPYING`, `src/livarot/README`, `man/inkscape.pod.in`, lib2geom `CMakeLists.txt` and `LICENSE.md` at the commits above. Interpretation: process boundary only. What would disprove it: a lib2geom build without the GNU Scientific Library that also covers robust booleans and offsets. Status: suspected.

**Classification:** Integration candidate. **Reuse mode:** integrating through APIs (a separate command line process), never linking.

**Recheck trigger:** the product licence is decided (a GPL product could link it), or lib2geom drops its GPL build requirement.

### 4. paper.js

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/paperjs/paper.js. Exists, not archived, not renamed. Default branch `main`. | demonstrated |
| Commit read | `9b2be4f650cf8cfe420724377cf54ecb6507ba29`, committed 2026-12-05. | demonstrated |
| Licence file text | `LICENSE.txt`: a copyright line with "All rights reserved", then the full MIT text. The extra line is why the GitHub API cannot classify it. `package.json` says MIT. | demonstrated |
| Release cadence | Dormant for years (0.12.15 in 2021), then 0.12.16 to 0.12.20 on 2026-10-18, 0.13.0 to 0.17.0 between 2026-10-19 and 2026-11-03, and 1.0.0-rc.1 on 2026-12-04. | demonstrated |
| Contributor concentration | 29 commits from 2022 to 2025, none in the first nine months of 2026, then 775 between 2026-10-01 and 2026-12-08. Of the latest 100 commits, 99 are by one author. | demonstrated |

#### Record

| Field | Finding | Status |
|---|---|---|
| Actual implemented functionality | A vector scene library, rewritten in TypeScript as modules (about 57,000 lines in `src/`). Separate entry points in `package.json`: `paper/core`, `paper/boolean`, `paper/offset`, `paper/smoothing`, `paper/svg`, `paper/node`, `paper/hosted`, `paper/paperscript`. | demonstrated |
| Boolean operations and path maths | `src/boolean/` (graph 1,293 lines, operations, split): unite, subtract, intersect and exclude on plain data (segments with handles, closed flag, fill rule), keeping curves and returning segments with handles. `src/offset/` (offset, outline, curves, profile, pen, round, sweep; about 3,450 lines): region offset with join styles, stroke outline with caps, and variable-width stroke profiles. `src/item/expand.ts`: `expand()` turns strokes, effects and symbols into plain items. Curve intersections, flattening, smoothing and hit testing are in `src/path/`. | demonstrated |
| Advertised versus demonstrated | `CHANGELOG.md` says outlines and offsets are faster and more robust; no numbers are given. Test data exists: 357 boolean baseline cases and 93 cases taken from reported issues in `test/booleans/`, 54 offset cases and a fuzz script in `test/offsetting/`. The list of known offset failures is empty, which may mean none or none recorded. | demonstrated for the data, unverified for the claim |
| Architecture and document model | Project, layers, groups, paths, compound paths, shapes, text, rasters and symbols, serialisable to JSON. New: `src/hosted/Hosting.ts` (1,488 lines) lets an application back a project with its own document, so items are shells created from the host's records. | demonstrated |
| Rendering engine | Canvas 2D (`src/view/CanvasView.ts`, `src/canvas/`); on Node through an optional peer package. Not needed when only the geometry entries are used. | demonstrated |
| Appearance model | One fill and one stroke per item (`src/style/Style.ts`), plus live effects: `src/item/Effect.ts` describes an effect that changes what is drawn without changing the item. No multiple fills or strokes. | demonstrated |
| Motion, node architecture | A small tween helper (`src/anim/Tween.ts`). No timeline, no nodes. | demonstrated |
| Command interfaces and agent driving | A plain programming interface that runs in Node, so an agent can call it headlessly. No command registry or undo of its own. | demonstrated |
| Extensibility | Custom effects, item subclasses, hosted projects. | demonstrated |
| Licence and redistribution | MIT: keep the notice. No copyleft. | demonstrated |
| Dependency risks | One runtime dependency (`acorn`, for its script dialect). The risk is the project itself: one maintainer, a release candidate, and an interface rewritten in ten weeks. Needs Node 22.22 or later. | demonstrated |
| Technical documentation | `MIGRATION.md`, `CHANGELOG.md`, generated reference documentation, typed declarations. | demonstrated |
| Test coverage | 64 test files with about 1,470 test calls in `test/`; screenshot tests; the workflow concluded success on `main` on 2026-12-04 and 2026-12-05. | demonstrated |
| Performance evidence | None reproducible. | demonstrated as not observed |
| Platform compatibility | Browsers and Node. | demonstrated |
| Integration complexity | Low for the geometry entries: plain data in, plain data out, same language as the plan. | suspected |
| Security notes | The script dialect evaluates code; do not expose it to untrusted input. The geometry entries do not need it. | suspected |
| Compatibility with fixed requirements | Fits behind the planned geometry interface without touching the document model, command registry or layout. Outputs are editable curves. | suspected |

#### Verdict

1. **What is it?** A long-standing vector scripting library that has just been rewritten in TypeScript, with its boolean and offset code now usable on plain path data. demonstrated.
2. **What is genuinely good or original?** Curve-preserving booleans, stroke outlining, offset and variable-width profiles in the product's own language, with no native build. The hosted mode is designed for an application that owns its document. demonstrated in source.
3. **What did the investigation uncover that is not obvious?** The project was nearly silent for four years and then produced a full rewrite and a release candidate in about ten weeks under one author. Baseline test: not run. Falsifiability test: the robustness claim is wrong if the 93 issue cases or a fuzz run produce broken results; the cases exist but were not run here. Contradiction test: plain-data booleans (confirmed in `src/boolean/index.ts`), plain-data offset and outline (confirmed in `src/offset/index.ts`), "much more robust" (no numbers; unverified). suspected overall.
4. **What could it improve in the VibeStack Design Workspace?** Geometry interface: add `paper/boolean` and `paper/offset` as a second backend next to Skia PathOps and compare both on the same test set before choosing a default for Booleans, Outline Stroke, Offset Path and Expand Appearance.
5. **Install, extract ideas, keep as reference, or ignore?** Install, but only as a pinned geometry dependency after a comparison test.

**Conclusion.** Observation: `paper/boolean` and `paper/offset` work on plain path data in TypeScript and keep curves. Source: `src/boolean/index.ts`, `src/offset/index.ts`, `package.json`, `CHANGELOG.md` at `9b2be4f`. Interpretation: the closest fit to the TypeScript-first plan for editable geometry. What would disprove it: failures on the workspace's own boolean and offset test set, or a stalled project after the release candidate. Status: suspected.

**Classification:** Reusable library. **Reuse mode:** importing a dependency (geometry entries only), pinned to an exact version behind the geometry interface.

**Recheck trigger:** the 1.0.0 final release, or three months without commits.

### 5. tldraw

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/tldraw/tldraw. Exists, not archived, not renamed. Default branch `main`. | demonstrated |
| Commit read | `6b7637072200627835c3dcb5f8d078d904f3c034`, committed 2026-12-07. Sparse clone: licence files, six packages' manifests, the schema, store, driver and licence code. | demonstrated |
| Licence file text | `LICENSE.md` is the tldraw licence, a custom text. It is not an open-source licence. Per-package files differ: `packages/editor`, `packages/tldraw` and `packages/driver` point to the tldraw licence; `packages/store`, `packages/tlschema` and `packages/state` are MIT; the starter kits in `templates/` are MIT. | demonstrated |
| Release cadence | v5.5.0 on 2026-09-30 to v5.7.0 on 2026-12-02, with patch releases between. | demonstrated |
| Contributor concentration | steveruizok 2,910, then four accounts between 335 and 818. Company owned; contributors sign an agreement (`CLA.md`). | demonstrated |

#### What the tldraw licence requires

Read from `LICENSE.md` at `6b76370`. Status: demonstrated for the text, suspected for how it applies to this product.

| Topic | What it says, in plain words |
|---|---|
| Allowed without a key | Use in development environments (internal, not reachable by end users), modifying it, bundling it into your own project, sending changes back. |
| Not allowed without a key | Any production use, defined broadly as a deployment that gives functionality to end users, customers or the public. A shipped desktop application is very likely production under that wording. |
| Getting production rights | A trial key for a set period, or a commercial agreement with a key. Prices and terms are not in the repository. |
| Enforcement | You may not disable, change or interfere with the key checks. The software detects its environment, checks the key, shows a watermark where required, and may collect and send usage data. |
| Distribution | Only as part of another application, never as a standalone product; a verbatim copy of the licence must be included; notices must stay; you may not offer it under terms that negate the licence. |
| Trademarks | A separate policy (`TRADEMARKS.md`) restricts the name and logo. |
| Termination | Automatic on any breach, or if you bring an intellectual property claim against tldraw or its users. |
| Law | Delaware. |

What the code does (`packages/editor/src/lib/license/LicenseManager.ts`, `LicenseProvider.tsx`): development is detected from plain http, loopback hosts or a non-production build flag. In a production build with no valid key the state becomes `unlicensed-production`, and the provider hides the editor after a five second timer. A tracking request goes to tldraw's content delivery host carrying the library version, licence type and the full page address. Collaboration, commenting and libraries are switched per licence flag. Status: demonstrated in source, not run.

#### Record

| Field | Finding | Status |
|---|---|---|
| Actual implemented functionality | An infinite canvas editor for React. Default shapes in `packages/tldraw/src/lib/shapes/`: arrow, bookmark, draw, embed, frame, geo, highlight, image, line, note, text, video. Arrow bindings, snapping, tools, rich text, sync, comments. | demonstrated in the file tree |
| Advertised versus demonstrated | The readme lists self-hostable collaboration as a feature; in production it is gated by a licence flag. | demonstrated |
| Architecture and document model | A reactive record store (`packages/store`) with a typed schema and migrations (`packages/tlschema`: shape, page, binding, asset, camera, instance, presence, comment and library records). Records have persistent identifiers. | demonstrated |
| Rendering engine | The browser's own elements and SVG through React, by the readme's description. | unverified in source |
| Geometry engine | Shape geometry and arrow routing only; no boolean or offset operations observed in the parts read. | suspected |
| Motion, node architecture | None; a workflow starter kit shows node-style connections built from shapes and bindings. | unverified |
| Command interfaces and agent driving | The Editor programming interface; `packages/driver` (pointer, key and selection actions for scripts and tests); an agent starter kit (MIT) and an app in `apps/mcp-app` that runs model-written JavaScript against a live editor. All need a running editor in a browser context. | demonstrated in readmes and manifests |
| Extensibility | Custom shapes, tools, bindings, interface components and side effects. | unverified beyond the readme |
| Licence and redistribution | See the table above. The MIT packages (`store`, `tlschema`, `state`) and the starter kits can be used freely with notices kept. | demonstrated |
| Dependency risks | A vendor decides price, terms and what the key check does; React is required; the rich text editor comes from a third-party package. | demonstrated |
| Technical documentation | A documentation site in `apps/docs`, generated interface reports per package. | demonstrated in the file tree |
| Test coverage | 708 test files and 59 end-to-end specification files in the tree. An end-to-end performance workflow concluded success on 2026-12-07. | demonstrated |
| Performance evidence | None read. | demonstrated as not observed |
| Platform compatibility | Browsers; the licence code has explicit cases for Tauri and editor extensions. | demonstrated |
| Integration complexity | Moderate technically, high in obligations: a second document store, a second renderer, a commercial contract and an outbound request from a local-first application. | suspected |
| Security and privacy notes | The licence check sends the page address to the vendor. For a local-first tool that is a data flow the user has not asked for. | demonstrated in source |
| Compatibility with fixed requirements | Conflicts with one unified document model (its own store), one command registry (its own editor interface and history) and a product-chosen renderer. | suspected |

#### Verdict

1. **What is it?** A commercial, source-available canvas kit for React with a small MIT core (store, schema, signals). demonstrated.
2. **What is genuinely good or original?** The record store with typed migrations, the binding model for connectors, and a scripted driver for tests. demonstrated in structure.
3. **What did the investigation uncover that is not obvious?** The GitHub licence field is empty, the readme reads like an open project, and the enforcement is in the code: hide after five seconds, and a request that carries the page address. Baseline test: not run. Falsifiability test: this reading is wrong if a production desktop build with no key keeps the editor visible and sends nothing; not tested. Contradiction test: "self-hostable collaboration" (licence gated), "MIT starter kits" (confirmed for two), "development is free" (confirmed in the licence and in the detection code). suspected overall.
4. **What could it improve in the VibeStack Design Workspace?** Research boards: use its shape list (notes, frames, arrows with bindings, highlights, embeds) as the feature checklist. Document model: study the MIT store and schema packages as one way to do records with migrations.
5. **Install, extract ideas, keep as reference, or ignore?** Keep as reference.

**Conclusion.** Observation: production use requires a paid key, the code enforces it, and the check phones home. Source: `LICENSE.md`, `packages/editor/src/lib/license/LicenseManager.ts`, `LicenseProvider.tsx` at `6b76370`. Interpretation: embedding it would put a vendor contract and an outbound request inside a local-first product and add a second document model. What would disprove it: a written licence grant from tldraw that fits the product, with tracking disabled by agreement. Status: suspected.

**Classification:** Competitive reference. **Reuse mode:** independent implementation of whiteboard objects; the MIT packages may be read as reference.

**Recheck trigger:** the product decides to buy a commercial licence, or tldraw changes its licence text.

### 6. excalidraw

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/excalidraw/excalidraw. Exists, not archived, not renamed. Default branch `master`. | demonstrated |
| Commit read | `c22fb7990998bc16cc5643b5e91f071032e25fb2`, committed 2026-12-07. | demonstrated |
| Licence file text | `LICENSE`: MIT, copyright 2020 Excalidraw. Package manifests say MIT. | demonstrated |
| Release cadence | Daily commits, but package releases are rare: v0.18.0 on 2025-03-11, v0.18.1 on 2026-04-21. | demonstrated |
| Contributor concentration | dwelle 964, ad1992 501, lipis 284, then long tail; two automation accounts hold about 840 between them. | demonstrated |

#### Record

| Field | Finding | Status |
|---|---|---|
| Actual implemented functionality | A whiteboard with a hand-drawn look. Element types in `packages/element/src/types.ts`: generic shapes, sticky note, text, line, arrow (including elbow arrows), free draw, image, frame, embedded page. Conversion from Mermaid diagrams through a separate package. | demonstrated |
| Advertised versus demonstrated | The description is modest and matches the source. | demonstrated |
| Architecture | A React component (`packages/excalidraw`, about 182,000 lines including tests and locale files) over smaller packages: `element` (about 42,000 lines), `math`, `common`, `history`, `sloppy` (hand-drawn shape generation, described as a port of roughjs), `laser-pointer`, `fractional-indexing`, `utils`. | demonstrated |
| Document model | A flat list of elements with string identifiers, ordered by fractional index, saved as JSON (`.excalidraw`). Frames group by reference. No pages, components or layers. | demonstrated |
| Rendering engine | Canvas 2D (`packages/excalidraw/renderer/`). | demonstrated |
| Geometry engine | Point, line and curve helpers in `packages/math`; binding and routing for arrows. No booleans or offsets observed. | suspected |
| Motion, node architecture | None. | demonstrated as not observed |
| Command interfaces and agent driving | An action manager with `registerAction` and `executeAction` (`packages/excalidraw/actions/manager.tsx`, 50 files in that directory) and an imperative handle (`updateScene`, `getSceneElements` and others in `packages/excalidraw/types.ts`). It needs a mounted React component. | demonstrated |
| Extensibility | Props, render hooks and the imperative handle; no plugin system observed. | suspected |
| Licence and redistribution | MIT. Fonts shipped with it were not checked. | demonstrated for code |
| Dependency risks | Slow package releases mean recent features live only on the main branch. | demonstrated |
| Technical documentation | `dev-docs/`, package readmes. | demonstrated |
| Test coverage | 164 test files with about 2,650 test calls; the Tests workflow concluded success on `master` on 2026-12-07. | demonstrated |
| Performance evidence | A statistics workflow runs on the main branch; no numbers read. | demonstrated as not observed |
| Platform compatibility | Browsers. | demonstrated |
| Integration complexity | Low for the file format and the hand-drawn generator; high for the editor, which brings its own state and interface. | suspected |
| Security notes | Embedded pages and link previews load outside content. | suspected |
| Compatibility with fixed requirements | The editor conflicts with the unified document model and the fixed layout. The format and the generator do not. | suspected |

#### Verdict

1. **What is it?** An MIT whiteboard component known for its sketch style. demonstrated.
2. **What is genuinely good or original?** A compact element format, fractional ordering, and a self-contained hand-drawn shape generator. demonstrated.
3. **What did the investigation uncover that is not obvious?** The hand-drawn generator has been pulled into its own package, and sticky notes are now a first-class element. Baseline test: not run. Falsifiability test: the reuse idea fails if the generator cannot run apart from the element package; not tested. Contradiction test: MIT (confirmed), hand-drawn rendering is separable (package exists; independence not tested), maintained (daily commits, yet slow releases). suspected overall.
4. **What could it improve in the VibeStack Design Workspace?** Research boards: import and export of `.excalidraw` files. Appearance stack: a "sketch" live effect built on the hand-drawn generator. Agents: Mermaid text to diagram objects.
5. **Install, extract ideas, keep as reference, or ignore?** Extract ideas, and reuse the small MIT parts.

**Conclusion.** Observation: the reusable value is in two small pieces, not the editor. Source: `packages/sloppy/package.json`, `packages/element/src/types.ts`, `LICENSE` at `c22fb79`. Interpretation: take the format and the sketch generator; build boards natively. What would disprove it: the generator proving inseparable from the editor's element code. Status: suspected.

**Classification:** Reusable library. **Reuse mode:** reusing compatible source code (hand-drawn generation, file format reader and writer).

**Recheck trigger:** a new package release that publishes the generator separately.

### 7. nemo

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/mysteropodes/nemo. Exists, not archived, not empty. Default branch `main`. Created 2026-07-13. | demonstrated |
| Commit read | `382eb0d9a2348d28a3b734df19562e6882cf3ea4`, committed 2026-10-10. The repository was pushed to as late as 2026-11-26 on other branches (71 branches); those were not read. | demonstrated |
| Licence file text | `LICENSE` is the GNU General Public License version 3; `package.json` and the Rust manifests say GPL-3.0-or-later. | demonstrated |
| Release cadence | Tags `v0.7.0-alpha.1` to `v0.7.0-alpha.4`; no published releases; the readme says packaged builds are not published. | demonstrated |
| Contributor concentration | mysteropodes 1,626, ivg-design 432, and 9 from an account named claude. Merge commits name agent branches. | demonstrated |

#### Record

| Field | Finding | Status |
|---|---|---|
| What it actually is | A desktop (Tauri) and browser application for motion design and frame-by-frame animation. About 112,600 lines of plain JavaScript in `src/js/` (largest files: `motion.js` 13,955 lines, `timeline.js` 11,872, `tools.js` 8,643), drawing and editing on a vendored, minified Paper.js (`src/paper-full.min.js`). A Rust module compiled to WebAssembly (`geometry-wasm/`, about 9,100 lines) adds a Vello renderer over WebGPU, shader effects, tween matching, erasing and fill detection. `src-tauri/` holds about 9,900 lines of Rust for the desktop shell. | demonstrated |
| Advertised versus demonstrated | The readme claims a full keyframe motion editor with easing curves, parenting, 3D layers, rigging and GPU effects. Large modules with those names exist; nothing was run. `docs/FUNCTIONAL_GAPS.md` (in French) admits its earlier status document had been wrong for months and lists remaining gaps. The readme badge still shows alpha 1 while the manifest says alpha 4. `native-engine/README.md` says the crate has no run-time behaviour, while `native-engine/src/` holds about 6,700 lines; that code handles one property only (opacity). | demonstrated for the mismatch, suspected for features |
| Document model | Application state in JavaScript objects (layers, strokes, keyframes) saved as JSON project files (`src/js/project.js`). A typed native document is being started, for opacity only. | suspected |
| Rendering engine | Paper.js on a canvas for editing, with a Vello canvas stacked on top as a mirror that is taking over step by step (`src/js/engine-bridge.js`). | demonstrated in comments |
| Geometry engine | Booleans in `geometry-wasm/src/lib.rs` use the `geo-booleanop` crate on polygons; curves are flattened to line segments before the call, by the file's own comment. Results are polygons, not curves. | demonstrated |
| Motion or animation | The main purpose. Timeline, keyframes, tweens, rig, camera, effects, video handling in the desktop shell through a committed ffmpeg binary (`src-tauri/src/video_decode.rs`, `media_probe.rs`), and an export module for a third-party animation format. | demonstrated as modules, not run |
| Node architecture | Not observed as a general system. | suspected |
| Command interfaces and agent driving | `nemo-mcp/` is a Model Context Protocol transport (about 4,700 lines of Rust). It registers three capability descriptors: opacity, export job and timelapse. | demonstrated |
| Extensibility | A scripting file (`src/js/nemo-script.js`); no plugin system observed. | suspected |
| Licence and redistribution | Strong copyleft. Copying any code would require the product to be distributed under GPL-3.0-or-later. Reading it for ideas creates no obligation. | demonstrated for the licence, suspected for the reading |
| Dependency risks | A 22 megabyte ffmpeg binary is committed in `src-tauri/binaries/`; a vendored minified library; one main author. | demonstrated |
| Technical documentation | 248 planning files in `engineering/`, the gaps document, third-party notices. | demonstrated |
| Test coverage | 102 test scripts under `tests/` plus a browser test configuration. Recent workflow runs on `main` were deployments and a pull request policy check, not tests. | demonstrated |
| Performance evidence | None read. | demonstrated as not observed |
| Platform compatibility | Desktop through Tauri; browsers with WebGPU. | unverified |
| Integration complexity | Not applicable: global-state JavaScript, not a library. | suspected |
| Security notes | An in-app comment button files an issue with a screenshot, so data leaves the machine when used. | unverified beyond the readme |
| Compatibility with fixed requirements | Not a component; licence incompatible unless the product is GPL. Its booleans would not meet the editable-curve requirement. | suspected |

#### Verdict

1. **What is it?** A five-month-old GPL motion design application, mostly plain JavaScript on Paper.js, developed with heavy use of coding agents. demonstrated.
2. **What is genuinely good or original?** An honest gaps document, capability descriptors that drive both validation and discovery for agents, and a renderer migration done as a mirror first. demonstrated.
3. **What did the investigation uncover that is not obvious?** The agent interface exposes three capabilities, not the editor. The native engine covers one property. Booleans flatten curves. Baseline test: not run. Falsifiability test: the motion claims are wrong if the timeline cannot keyframe and ease a property end to end; not run. Contradiction test: readme version (stale), native engine readme (stale in the cautious direction), "automatic inbetweening" (modules exist, not run). suspected overall.
4. **What could it improve in the VibeStack Design Workspace?** Motion planning: use its gaps document as a checklist of what an After Effects class timeline needs. Agent protocol: consider feature-owned capability descriptors.
5. **Install, extract ideas, keep as reference, or ignore?** Keep as reference.

**Conclusion.** Observation: nemo is an application, not an engine, under strong copyleft. Source: `LICENSE`, `src/js/`, `geometry-wasm/src/lib.rs`, `nemo-mcp/src/capabilities.rs` at `382eb0d`. Interpretation: learn from its feature map only. What would disprove it: a separately licensed engine crate with general document commands. Status: suspected.

**Classification:** Competitive reference. **Reuse mode:** independent implementation.

**Recheck trigger:** the native engine covers general document editing, or the licence changes.

### 8. splinely

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/Muffin-loci/splinely. Exists, not archived, not empty. Default branch `main`. Created 2026-10-14. | demonstrated |
| Commit read | `6d5aa65648180f33dc8e24243bd9217cac4eee7c`, committed 2026-12-07. | demonstrated |
| Licence file text | `LICENSE`: MIT, one named copyright holder. The workspace manifest says MIT. | demonstrated |
| Release cadence | Thirteen releases from v0.1.0 on 2026-10-14 to v0.8.0 on 2026-12-03; five of them in the first two days. | demonstrated |
| Contributor concentration | 67 commits: 65 by one author, 2 by an account named Claude. | demonstrated |

#### Record

| Field | Finding | Status |
|---|---|---|
| What it actually is | A Rust workspace of six crates, about 89,600 lines. `splinely_document` (about 36,300 lines): a JSON document model, SVG import through `usvg` and `resvg`, its own curve-preserving booleans (`boolean.rs`, 734 lines), path editing, keyframe animation, bones and inverse kinematics, state machines, blend trees. `splinely_editor` (about 32,000 lines): a desktop editor on `eframe` and `bevy_ecs`. `splinely_cli` (about 15,200 lines): a command line built for language models. Plus a runtime, a viewer and a native plugin crate. Output is one self-contained interactive SVG. | demonstrated |
| Advertised versus demonstrated | The description matches the crate contents. `INTEGRATION_REVIEW.md` lists open defects found by a reviewer, including that browser behaviour was not verified. | demonstrated |
| Document model | A project of nodes with string identifiers, clips, keyframes, state machines and assets; a text format and a binary format with migrations. | demonstrated |
| Rendering engine | `resvg` for previews; the interface toolkit's own painter in the editor. | suspected |
| Geometry engine | Its own boolean and path editing code. The boolean file documents the method: split at intersections, classify by winding, link rings, keep lines and cubic curves. Young and tested only by its own cases. | demonstrated |
| Motion or animation | Keyframes, easing, motion paths, bones, state machines, blend spaces. | demonstrated as modules |
| Node architecture | A state graph editor; no general node system. | demonstrated |
| Command interfaces and agent driving | The most relevant part. `LLM.md` and `CLI.md` describe commands `guide`, `schema`, `capabilities`, `check` (lint with fixes that can be run), `batch` (all steps or none), `validate`, `render`, `export`, and editing commands for nodes, keyframes, clips, bones and arrangement, with errors that carry a hint. Fully headless. | demonstrated in source and documents, not run |
| Undo | Whole-document snapshots (`history.rs`), not per-command inverses. | demonstrated |
| Extensibility | Plugin templates and a native plugin crate. | demonstrated in the tree |
| Licence and redistribution | MIT. | demonstrated |
| Dependency risks | One author, eight weeks of history, very fast growth. | demonstrated |
| Technical documentation | 28 files in `docs/` (several in German), plus interface documents at the root. | demonstrated |
| Test coverage | 742 test annotations across the crates. The workflow failed four times on 2026-11-28 and has passed since. | demonstrated |
| Performance evidence | None read. | demonstrated as not observed |
| Platform compatibility | Native desktop; browsers for the exported SVG. | unverified |
| Integration complexity | Not a fit as a component (different interface toolkit and document). | suspected |
| Security notes | Custom script in exported files is preserved but not executed by default, by its own review notes. | unverified |
| Compatibility with fixed requirements | Not a component. Its command line pattern supports the requirement that agents drive the editor headlessly through validated commands. | suspected |

#### Verdict

1. **What is it?** A very new, single-author vector animation editor in Rust with a command line designed for language models. demonstrated.
2. **What is genuinely good or original?** The agent-facing command surface: a guide command, a machine-readable schema and capability list, a checker that proposes runnable fixes, atomic batches, and error hints. demonstrated in documents.
3. **What did the investigation uncover that is not obvious?** The API field and the licence file agree (MIT), and the project publishes its own defect list. Its size against its age means most of it has had little use. Baseline test: not run. Falsifiability test: the "self-correcting errors" claim is wrong if a mistyped identifier returns no hint; not run. Contradiction test: curve-preserving booleans (described in `boolean.rs`), atomic batch (documented), browser output verified (its own review says not yet). suspected overall.
4. **What could it improve in the VibeStack Design Workspace?** Agent protocol and command registry: add a guide, a schema dump, a capability list, a check command with fixes, atomic batches and hinted errors to the headless command interface.
5. **Install, extract ideas, keep as reference, or ignore?** Extract ideas.

**Conclusion.** Observation: the transferable value is the shape of the command line for agents. Source: `LLM.md`, `CLI.md`, `crates/splinely_cli/src/main.rs`, `crates/splinely_document/src/history.rs` at `6d5aa65`. Interpretation: copy the pattern, not the code. What would disprove it: finding that the commands do not validate or that batches are not atomic when run. Status: suspected.

**Classification:** Architectural reference. **Reuse mode:** adapting architectural patterns.

**Recheck trigger:** six months of continued releases, or outside users reporting on it.

### 9. kurbo (extra candidate)

Added because Graphite's Outline Stroke and Offset Path are calls into it (see section 1).

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/linebender/kurbo. Exists, not archived. Default branch `main`. | demonstrated |
| Commit read | `968c53d48c38d0e765311603a5ce2aae49422db8`, committed 2026-12-07. | demonstrated |
| Licence file text | `LICENSE-APACHE` and `LICENSE-MIT` (copyright 2018 Raph Levien); source files carry `Apache-2.0 OR MIT` identifiers. | demonstrated |
| Release cadence | 0.11.3 (2025-07), 0.12.0 (2025-09), 0.13.0 (2025-11), 0.13.1 (2026-05-13). Unreleased work is on the main branch. | demonstrated |
| Contributor concentration | raphlinus 210, cmyr 83, waywardmonkeys 76, richard-uk1 65, tomcur 50, dfrg 35. Spread across several people. | demonstrated |

| Field | Finding | Status |
|---|---|---|
| Functionality | A 2D curve library, about 22,500 lines: paths, lines, quadratic and cubic curves, arcs, shapes, affine transforms, stroke expansion with joins, caps and dashes (`kurbo/src/stroke.rs`), curve offset (`offset.rs`), simplification (`simplify.rs`), curve fitting (`fit.rs`), nearest point, arc length, area and moments. No path boolean operations were observed in the module list. | demonstrated |
| Architecture, document model, rendering, motion, nodes, commands | A pure library: no document, renderer, animation, nodes or commands. | demonstrated |
| Advertised versus demonstrated | The changelog on the main branch describes a new offset method as 2.8 times as fast on a standard test drawing with fewer misses near cusps. That is the maintainers' number, not reproduced here. | unverified |
| Extensibility | Optional features for `serde`, schema generation and interop with other maths crates. | demonstrated |
| Licence and redistribution | Permissive, dual. | demonstrated |
| Dependency risks | Pre-1.0 version numbers; interface changes between minor versions. | demonstrated |
| Documentation and tests | Documented source; 227 test annotations; the workflow concluded success on `main` on 2026-12-06. | demonstrated |
| Platform compatibility | A `libm` feature allows builds without the standard library, which suits WebAssembly. | demonstrated in the manifest, not built |
| Integration complexity | Moderate: the workspace would need a small Rust to WebAssembly geometry module and a data bridge. | suspected |
| Security notes | None specific. | demonstrated as not observed |
| Compatibility with fixed requirements | Sits behind the geometry interface; outputs editable curves. | suspected |

**Verdict.** 1. What is it? The curve maths library under most of the Rust 2D ecosystem. 2. What is genuinely good or original? Stroke expansion and offset that return curves, maintained by several people. 3. What did the investigation uncover? It has no booleans, so it is half of a geometry backend; baseline test not run; falsifiability test: the offset claim fails if the workspace's cusp and tight-curve cases show visible error; contradiction test: stroke with dashes (present), offset (present), boolean operations (not present). 4. What could it improve in the VibeStack Design Workspace? A candidate backend for Outline Stroke and Offset Path if Skia PathOps or paper.js fall short. 5. Install, extract ideas, keep as reference, or ignore? Keep as reference until a comparison test is run. Status: suspected.

**Conclusion.** Observation: kurbo supplies stroke outlining and offset but not booleans. Source: `kurbo/src/` module list and `CHANGELOG.md` at `968c53d`. Interpretation: useful only together with a boolean library and a WebAssembly bridge. What would disprove it: boolean operations appearing in kurbo, or the bridge cost proving negligible. Status: suspected.

**Classification:** Reusable library. **Reuse mode:** importing a dependency. **Recheck trigger:** the release that contains the new offset method.

### 10. vello (extra candidate)

Added because it is Graphite's live renderer and the main open alternative to Skia in this set.

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/linebender/vello. Exists, not archived. Default branch `main`. | demonstrated |
| Commit read | `05cae3ae68b7541b58803a30b702e9cf5b528b8e`, committed 2026-12-08 UTC. Sparse clone: root documents and one package readme. | demonstrated |
| Licence file text | `LICENSE-APACHE` and `LICENSE-MIT` at the root; crates publish as `Apache-2.0 OR MIT`. | demonstrated |
| Release cadence | About monthly: 0.10.0 (2026-08-14), 0.11.0 (2026-10-02), 0.12.0 (2026-11-11), 0.12.1 (2026-12-07); `vello_gpu` went from 0.1.0 to 0.5.0 between 2026-08-26 and 2026-12-07. | demonstrated |
| Contributor concentration | raphlinus 502, LaurenzV 335, dfrg 199, DJMcNab 171, armansito 171, waywardmonkeys 163. Spread across several people. | demonstrated |

| Field | Finding | Status |
|---|---|---|
| Functionality | Three renderers by its readme: `vello_cpu` (processor only, called the most mature), `vello_gpu` (paths prepared on the processor, drawn on the graphics card, with a native WebGL2 backend and a `wgpu` backend), and the original compute renderer, now under `research/` and called experimental. | demonstrated as the project's statement |
| Architecture, document model, geometry, motion, nodes, commands | A renderer only. Geometry types come from kurbo. No document, animation, nodes or commands. | demonstrated |
| Advertised versus demonstrated | The readme is careful: it says the GPU renderer is meant to become the main one as it matures. Graphite pins it through a personal fork awaiting upstream fixes. | demonstrated |
| Licence and redistribution | Permissive, dual. | demonstrated |
| Dependency risks | Frequent breaking releases; text and filters depend on companion crates; feature parity with Skia (filters, text, PDF output) was not checked. | suspected |
| Documentation and tests | `ARCHITECTURE.md`, per-crate readmes and changelogs; 706 files under `vello_tests`; the workflow concluded success on `main` on 2026-12-07 and 2026-12-08. | demonstrated |
| Performance evidence | A benchmark crate exists (`vello_bench`); no numbers read. | demonstrated as not observed |
| Platform compatibility | Native and browser (WebGL2 or WebGPU); minimum Rust 1.89. | demonstrated as stated |
| Integration complexity | High: a Rust to WebAssembly renderer module and a scene bridge, where CanvasKit is ready-made for TypeScript. | suspected |
| Compatibility with fixed requirements | Could sit behind the renderer interface as a second backend. | suspected |

**Verdict.** 1. What is it? A family of open 2D renderers in Rust. 2. What is genuinely good or original? A GPU renderer that runs on WebGL2 without compute shaders, with a processor fallback sharing the same design. 3. What did the investigation uncover? The crate named `vello` is now the research renderer, and a real product (Graphite) needs a fork to ship it; baseline test not run; falsifiability test: it is not ready if a scene with blurs, text and gradients cannot match CanvasKit output; contradiction test: three renderers (confirmed in layout), WebGL2 support (stated, and used by Graphite), maturity (the readme itself ranks the GPU renderer below the CPU one). 4. What could it improve in the VibeStack Design Workspace? Nothing now; it is the reason to keep the renderer interface honest so a second backend stays possible. 5. Install, extract ideas, keep as reference, or ignore? Keep as reference. Status: suspected.

**Conclusion.** Observation: Vello is promising but moving monthly, and its one large adopter in this audit runs a fork. Source: `README.md`, registry versions, Graphite's `Cargo.toml` patch section. Interpretation: stay on CanvasKit for now and keep the interface clean. What would disprove it: a 1.0 release of `vello_gpu` with stated feature coverage. Status: suspected.

**Classification:** Reusable engine. **Reuse mode:** importing a dependency, later and behind the renderer interface. **Recheck trigger:** a 1.0 release of `vello_gpu`, or Graphite dropping its fork.

### 11. linesweeper (extra candidate)

Added because every boolean operation in Graphite goes through it.

| Item | Finding | Status |
|---|---|---|
| Repository | https://github.com/jneem/linesweeper is archived (last push 2026-01-25); its readme says the project moved to Radicle (repository identifier `rad:z2jbcL8tV3Fqqqk1yPyGkDTjgaTfH`). | demonstrated |
| Commit read | `73b00f27984bd3d324c034729228eeb4ec7c9bfc`, committed 2026-10-04, cloned from a Radicle seed. Its manifest says version 0.4.0. The registry lists 0.5.0, published 2026-10-05; that source was not read. | demonstrated |
| Licence file text | `LICENSE-APACHE` and `LICENSE-MIT`; manifest says `MIT OR Apache-2.0`. | demonstrated |
| Release cadence | 0.1.1 (2026-01), 0.2.0 and 0.3.0 (2026-02), 0.4.0 (2026-06-14), 0.5.0 (2026-10-05). | demonstrated |
| Contributor concentration | On the archived GitHub copy: one author with 383 commits, one other with 2. | demonstrated |

| Field | Finding | Status |
|---|---|---|
| Functionality | A sweep-line implementation for boolean operations on sets bounded by Bezier paths, taking and returning kurbo paths. About 11,600 lines. | demonstrated |
| Advertised versus demonstrated | Its readme calls it early beta. The 0.4.0 changelog says the default switched to an approximate output mode with weaker guarantees for speed, with the strict mode still available. | demonstrated |
| Architecture, document model, rendering, motion, nodes, commands | A pure library; none of these. | demonstrated |
| Dependency risks | One maintainer; hosting outside the usual platforms; early beta; a production editor already depends on it. | demonstrated |
| Documentation and tests | Readme and documented source; 63 test annotations plus snapshot tests, fuzz targets, font tests and a test file named after paper.js. Whether they run in a public workflow now was not checked. | demonstrated that they exist |
| Performance evidence | A `benches` directory exists; no numbers read. | demonstrated as not observed |
| Platform compatibility | Rust; WebAssembly suitability not checked. | unverified |
| Integration complexity | Moderate, and only together with kurbo and a WebAssembly bridge. | suspected |
| Compatibility with fixed requirements | Curve-preserving results, so outputs stay editable. | suspected |

**Verdict.** 1. What is it? A young Rust library for robust path booleans. 2. What is genuinely good or original? It works on curves directly and offers a strict mode with stated guarantees. 3. What did the investigation uncover? Graphite's "robust booleans" milestone rests on a single-maintainer beta crate that left GitHub; baseline test not run; falsifiability test: the robustness claim fails on any input where the strict mode returns a wrong region; contradiction test: curve output (confirmed in the readme example), guarantees (weakened by default since 0.4.0), maintained (active on Radicle to 2026-10, GitHub copy archived). 4. What could it improve in the VibeStack Design Workspace? A third boolean backend to compare against Skia PathOps and `paper/boolean`. 5. Install, extract ideas, keep as reference, or ignore? Keep as reference. Status: suspected.

**Conclusion.** Observation: linesweeper is capable but early and thinly maintained. Source: readme, `CHANGELOG.md`, `Cargo.toml` at `73b00f2`; registry metadata. Interpretation: do not make it the only boolean path. What would disprove it: a 1.0 release with more maintainers. Status: suspected.

**Classification:** Reusable library. **Reuse mode:** importing a dependency. **Recheck trigger:** a 1.0 release, or Graphite replacing it.

### Can Graphite replace the creative engine?

What the evidence supports.

| Question | Finding | Status |
|---|---|---|
| Is the document model node graph based? | Yes, entirely. The stored document is a flat registry of nodes with operation deltas. Layers are a view of it. | demonstrated |
| Where do booleans, stroke outlining, offset and path editing live? | Booleans: `node-graph/nodes/path-bool` over linesweeper. Outline Stroke and Offset Path: `node-graph/nodes/vector/src/vector_nodes.rs` and `node-graph/libraries/vector-types/src/vector/algorithms/offset_bezpath.rs` over kurbo. Path editing: `editor/src/messages/tool/tool_messages/path_tool.rs` and `vector-types/src/vector/vector_modification.rs`. | demonstrated |
| Which renderer, and in what state? | A fork of `vello_gpu` 0.3 on WebGL2 for the live view, SVG for export. Upstream is at 0.5.0. | demonstrated |
| Can the engine crates be used as a library without the editor? | The node runtime runs without the editor in `graphene-cli`. But every crate is unpublished at version 0.0.0 with no stable interface, and the geometry types pull in the core type crate with text and image dependencies. | demonstrated |
| How does the frontend talk to the core? | Generated WebAssembly bindings turn JavaScript calls into `Message` values; the dispatcher returns `FrontendMessage` values to Svelte stores. | demonstrated |
| Is there a headless or scripting entry point? | Export and sync from the command line, and a pointer-level driver with screenshots for agents. No command-level interface for edits. | demonstrated |
| How is the interface layout fixed in code? | It is not fixed: a dockable panel tree owned by the Rust editor, seven panel types, with the node graph as an overlay in the Document panel. Changing it means forking both the workspace handler and the Svelte frontend. | demonstrated |
| Geometry test coverage? | Good around vector data types (285 and 131 annotations), thin at the boolean node (2), with the rest upstream. Tests run in the Check workflow. | demonstrated |
| What is not done? | Timeline and keyframes, mature raster, PDF export, system fonts, text on a path, per-glyph styles, context menus, command palette, wider import formats. | demonstrated as the roadmap's statement |
| WebAssembly build size? | Not stated in the repository. | demonstrated as not stated |

Reading. Graphite would not slot in behind the planned renderer and geometry interfaces; it is a whole application whose document, command path and interface come as one piece. Taking it as the engine means either forking the application (and giving up the product's own unified document model, its fixed layout and the TypeScript-first plan) or lifting crates that are not packaged for reuse. The parts of real value are available more cleanly elsewhere: the geometry from kurbo and linesweeper, the renderer from Vello, and the designs by reading.

One condition would change this. The TypeScript, CanvasKit and PathOps plan is still under review. If that review moved the core to Rust, Graphite would become a serious fork candidate, because its licence permits it and its message system, appearance lists, effects lists and node engine already exist. That would be a decision to build on an alpha project with three active maintainers and a document model that has no pages, components, variants, layout or tokens.

**Plain answer: No. Graphite cannot replace significant portions of the planned creative engine as that engine is currently specified. It is best used as an architectural reference, and its geometry can be reached by importing the same libraries it depends on. Status: suspected** (source read at `258e4bc`; nothing built or run; boolean and offset quality not measured).

What would disprove it: a build showing the Graphite node runtime embedded in a TypeScript host with an acceptable module size and a command-level editing interface.

### Can Penpot support product design and design systems?

What the evidence supports.

| Question | Finding | Status |
|---|---|---|
| Languages and architecture? | ClojureScript frontend, Clojure backend with PostgreSQL and Valkey, a Node exporter with Playwright, TypeScript plugins, and a Rust renderer compiled with Emscripten on rust-skia. | demonstrated |
| Can it run without its server stack? | Not observed. Only the file-building library and the renderer module stand alone. | suspected |
| File and data model? | Typed shapes in pages keyed by persistent identifiers; components, variants and tokens as first-class data; every edit an operation record with validation, repair and migrations. | demonstrated |
| Layout engines? | Flex and grid, each implemented in Clojure (`common/src/app/common/geom/shapes/`) and in Rust (`render-wasm/src/shapes/modifiers/`). | demonstrated |
| Plugin interface? | Broad and typed (6,269 lines of declarations), sandboxed, covering variants and tokens. | demonstrated |
| Tokens format? | Design Tokens Community Group JSON, with sets and themes. | demonstrated |

What MPL-2.0 file-level copyleft means here. Status: suspected (an engineer's reading of the licence text, not legal advice).

| Action | Consequence |
|---|---|
| Reading Penpot's source to understand how components, variants, layout and tokens are modelled, then writing new code | No obligation. The licence governs copies and modifications of its files, not ideas or data formats. |
| Using an unmodified MPL package as a dependency (for example `@penpot/library`) inside a product under any licence | Allowed (section 3.3). You must tell recipients the package is MPL and where its source is. The rest of the product keeps its own licence. |
| Copying a Penpot file, or part of one, into the product | That file, and any new file that contains the copied code, stays MPL. If the product is distributed, the source of those files must be made available, including your changes to them. Other files are unaffected. |
| Porting a file line by line into TypeScript (for example the flex layout) | Treat the result as a modification of the original and therefore MPL. Keep ported files separate and published, or write from the specification of the behaviour instead. |
| Removing or changing licence notices | Not allowed (section 3.4). |
| Patents | A patent claim against contributors ends your rights (section 5.2). |

Reading. Penpot is infrastructure for a hosted team product. This workspace is local-first and single-user, with one document model that must also hold illustration, research, motion and node graphs. Running Penpot inside it would mean a second application with its own server, language, document store and interface. Its value is as the most complete open description of how a design tool models components, variants, auto layout and tokens, and as a neighbour to exchange files with. It also gives two pieces of evidence for the plan under review: Skia in WebAssembly carries a full design tool in production, and Skia PathOps was used for strokes but not trusted alone for shape booleans.

**Plain answer: No as embedded infrastructure; yes as the reference model and as an interchange target. Penpot's stack cannot run inside this product without its servers, but its component, variant, layout and token models should guide this product's own design, and its token format should be adopted for exchange. Status: suspected** (source and documents read at `d31e951`; nothing run; standalone operation not attempted).

What would disprove it: Penpot's frontend running against a local file store with no backend, or a separately published and permissively licensed layout or model package.

### Not checked

- Nothing was installed, built or run. No rendering or geometry output was produced or compared. The relative quality of Skia PathOps, `paper/boolean`, linesweeper and Penpot's own boolean code is unmeasured.
- Baseline tests were not run for any candidate, because the task forbade installing and no candidate except paper.js is headed for an install verdict. For paper.js the baseline is the comparison test named in its section.
- WebAssembly build sizes: not stated in the Graphite or Penpot repositories at the commits read, and not measured.
- Graphite: whether node output can be baked into a plain editable path from the interface; how far the Inspector exposes appearance and effects lists; how the web application is deployed; the state of desktop release candidates; what the Vello fork changes.
- Penpot: the backend code, the `.penpot` file layout, the Model Context Protocol server code, the plugin sandbox in depth, the licence of the token interpreter dependency, and whether the frontend can be pointed at anything other than its backend.
- Inkscape: only file lists, seven file headers, the manual page, three readmes and the licence files were read. The action list was not generated by running the program. lib2geom was read only through its readme, licence summary and build file. The licence of the GNU Scientific Library is from general knowledge. Contributor concentration could not be established from the GitLab endpoint.
- paper.js: stability of the 1.0.0-rc.1 interface, bundle sizes, and what the empty list of known offset failures means.
- tldraw: prices and terms of commercial and trial keys; licences of packages other than the six checked; the rendering path in source.
- excalidraw: whether the smaller packages are published separately; licences of the bundled fonts.
- nemo: the 70 other branches (activity continued to 2026-11-26), the 248 planning files, the build options and licence of the committed ffmpeg binary, and every feature claim at run time.
- splinely: the browser runtime, the German-language documents beyond their titles, and all behaviour at run time.
- kurbo, vello, linesweeper: readmes, manifests, module lists and changelogs only. The published linesweeper 0.5.0 source was not read; the copy read shows 0.4.0.
- Other engines named as possible extras (Blend2D, ThorVG, CanvasKit and Skia PathOps themselves) were not audited; the three extra places went to the libraries the evidence pointed at.
- Security: no advisory databases were queried and no dependency audit was run.
- Licence readings are an engineer's reading of the texts, not legal advice. The product licence is undecided, so every copyleft finding above (GPL for Inkscape and nemo, MPL for Penpot, LGPL or MPL for lib2geom, the custom tldraw licence) should be reviewed again when it is chosen.
- Embedded instructions: three repositories contain files addressed to software agents (`AI_POLICY.md` in Inkscape, `AGENTS.md` in Penpot and Vello). They were treated as data and not followed.

## Part 2. Motion, node graph, collaboration and media candidates: source audit

Date of audit: 2026-12-07. Read-only research. Nothing from any audited repository was installed, built or run. No test suite was run.

### How to read this file

- The decision this audit feeds: which parts of the motion, compositing, node graph, collaboration, export and panel layout work can lean on existing open source, and which must be written for this product.
- Status words follow the studio research standards. **Demonstrated** means the fact was read in source, a licence file or registry metadata during this audit. **Suspected** means it rests on a readme, a documentation page, a search result or reasoning from source that was not fully read. **Unverified** means it was not checked.
- No numeric scores are used. Counts and dates are measurements, not scores.
- Evidence sources: shallow clones of the six named repositories (commit hashes below), the GitHub API through `gh api`, the npm registry (`https://registry.npmjs.org/<package>`), MDN browser compatibility data at commit `d33c9d11` (2026-12-07), and the CanvasKit type definitions of `canvaskit-wasm` 0.42.0.
- The summary table covers the six named candidates. Additional candidates have their own tables, grouped by purpose, with the same columns.
- Classifications use the fixed list. No candidate qualified as a Potential application foundation or as a Reusable agent subsystem.

### Summary table (named candidates)

| Candidate | Version or commit read | Licence | Classification | Reuse mode | One-line reason |
|---|---|---|---|---|---|
| motion-canvas | `7b91435c` (2026-07-02); last stable v3.17.2 (2024-12-14) | MIT, except `@motion-canvas/ffmpeg` which declares GPLv3 | Architectural reference | Adapting architectural patterns | Animation is TypeScript generator code, not data; no keyframe store for a timeline or graph editor to edit; no feature commit since 2025-02-16 |
| Glaxnimate (moved to KDE) | `e930acb9` (2026-12-07) from `invent.kde.org/graphics/glaxnimate`; last tag v0.6.0 (2026-03-01) | GPL-3.0-or-later | Architectural reference | Adapting architectural patterns | Closest match to a data-driven keyframe document with persistent IDs and undo commands, but C++ and Qt under GPL; no expressions |
| Natron | `6087562e` on branch `RB-2.6` (2026-12-07); last stable v2.5.0 (2022-11-26) | GPL-2.0-or-later (binaries GPL 3.0 as a whole) | Architectural reference | Adapting architectural patterns | Real node compositor with OpenFX host, tracker and roto, but a C++ and Qt desktop program under GPL; no stable release in four years |
| xyflow (React Flow, Svelte Flow, Vue Flow) | `be5dc66a` (2026-12-07); `@xyflow/react` 13.0.3 | MIT, no paid or attribution term in the licence | Reusable library | Importing a dependency | Node editor interface only, no evaluation engine; fits as the view of a graph that lives in the product document |
| rete | `2aae1995` (2025-06-30) v2.0.6; engine `b43af764` v2.1.1 | MIT for core and engine; the scopes plugin is CC-BY-NC-SA-4.0 | Architectural reference | Adapting architectural patterns | Small graph kernel plus a small untyped dataflow engine in a separate package; nesting plugin is non-commercial; one maintainer |
| yjs | `15b0a622` (2026-11-23), version 14 release candidate line; stable `yjs` 13.6.33 | MIT | Reusable library | Importing a dependency, later; adapting patterns now | Sound base for later sync of maps and lists, but no move operation for trees and the main branch is mid-transition to version 14 |

### motion-canvas

Repository: https://github.com/motion-canvas/motion-canvas. Not archived, not moved, not renamed (demonstrated, GitHub API).

| Field | Finding | Status |
|---|---|---|
| Commit read | `7b91435c301d530351dcf5ebb91dd139c002e405`, 2026-07-02, a documentation domain change | Demonstrated |
| Maintenance | The commit before that is dated 2025-02-16. Last stable release v3.17.2 on 2024-12-14; v3.18.0-alpha.0 on 2025-02-16. Earlier cadence was a stable release every three to four months in 2024 (v3.16.0 on 2024-05-16, v3.17.0 on 2024-08-13, v3.17.2 on 2024-12-14) | Demonstrated |
| Contributor concentration | One author has 645 commits; the next human contributor has 24 | Demonstrated |
| Licence | Root `LICENSE` is MIT, copyright 2022 motion-canvas. `packages/core`, `packages/2d`, `packages/ui`, `packages/player`, `packages/vite-plugin`, `packages/create` declare MIT. `packages/ffmpeg/package.json` declares `GPLv3` and depends on `ffmpeg-ffprobe-static` and `fluent-ffmpeg`. That package has no licence file of its own | Demonstrated |
| Where the animation model lives | In user code. A scene is a generator function (`packages/core/src/scenes/GeneratorScene.ts`). A tween is a generator that loops once per frame and calls a callback (`packages/core/src/tweening/tween.ts`). Easing is a set of functions (`packages/core/src/tweening/timingFunctions.ts`, `spring.ts`). Sequencing is generator helpers (`packages/core/src/flow/`: all, chain, sequence, delay, loop). Values are reactive signals (`packages/core/src/signals/`) | Demonstrated |
| Data or code driven | Code driven, confirmed. The only animation timing stored as data is a list of named time events, each a name and a target time (`packages/core/src/scenes/timeEvents/SerializedTimeEvent.ts`), kept in a meta file | Demonstrated |
| Seeking | Seeking to an earlier frame resets the scene and replays it from its first frame, stepping one frame at a time (`packages/core/src/app/PlaybackManager.ts`, lines 83 to 108) | Demonstrated |
| Expressions | No expression language. Computed signals are ordinary functions (`packages/core/src/signals/createComputed.ts`) | Demonstrated |
| Rendering | Canvas 2D context (`packages/core/src/app/Stage.ts`, `packages/2d/src/lib/scenes/Scene2D.ts`), with WebGL 2 for shaders (`packages/core/src/app/SharedWebGLContext.ts`) | Demonstrated |
| Compositing | Per node: opacity, filters, shadow, cached off-screen canvas, composite flag and the Canvas composite operations, custom shaders (`packages/2d/src/lib/components/Node.ts`). No layer effect stack, no mattes as data | Demonstrated |
| Shapes and text | `packages/2d/src/lib/components/`: Rect, Circle, Line, Path, Spline, Polygon, Txt, Img, Video, Code, Latex, SVG, Camera, Layout | Demonstrated |
| Export | `packages/core/src/app/Exporter.ts` defines an exporter interface. The built-in exporter writes an image sequence from `canvas.toDataURL` (`packages/core/src/app/ImageExporter.ts`). MP4 comes only from the GPLv3 package, which pipes raw frames to an FFmpeg binary on the local development server (`packages/ffmpeg/server/FFmpegExporterServer.ts`) | Demonstrated |
| Editor | `packages/ui/src/components/timeline/` holds Timeline, SceneTrack, LabelTrack, SlideTrack, AudioTrack, Playhead and RangeSelector. There is no keyframe track and no graph editor | Demonstrated |
| Node architecture | None in the node graph sense. Scene nodes are a display tree | Demonstrated |
| Command interface, agent driving | No command registry and no undo for animation. An agent would drive it by writing TypeScript scene files | Demonstrated for the absence in `packages/core/src`; the agent route is interpretation |
| Extensibility | Plugin interface (`packages/core/src/plugin/Plugin.ts`), custom exporters, Vite plugin (`packages/vite-plugin`) | Demonstrated |
| Dependencies | Core depends on `chroma-js` only. The editor needs Vite. The FFmpeg package downloads static FFmpeg binaries | Demonstrated |
| Documentation | `packages/docs` (site source). Not read in depth | Unverified |
| Tests | 31 test files (Vitest) and `packages/e2e`; workflow `.github/workflows/verify.yml`. Not run | Demonstrated that they exist |
| Performance evidence | None found in the repository | Unverified |
| Platform | Browser plus a Node development server | Demonstrated |
| Security | Scene code is arbitrary TypeScript run in the page. The exporter runs on a local server that spawns FFmpeg | Demonstrated |

**Advertised versus demonstrated.** The repository describes itself as a way to visualise ideas with code. The source matches that. The editor is a previewer with a time ruler, not an animation editor.

**What code-first means for an editor with a timeline.** There is no keyframe list to draw, select, move or ease. A timeline over this engine can only move named time events. A graph editor has no curve data to bind to. Scrubbing backwards costs a replay from the scene start. Undo of an animation change would mean undo of a source file edit. This breaks the fixed requirement that animation data lives in the document and that timeline, graph editor, node editor and inspector edit the same data (demonstrated for the facts, the conclusion is interpretation).

**Could its model back a shared document.** No. The state of a scene is the paused state of running generator functions, which cannot be stored, merged or given persistent IDs (suspected, from the design; no counterexample found in `packages/core/src/scenes`).

**Tests before a verdict.**
- Baseline test: not run. The audit is read-only and this is not an install candidate.
- Falsifiability test: the finding would be wrong if a serialised keyframe store existed. `packages/core/src/scenes`, `packages/core/src/meta` and `packages/core/src/scenes/timeEvents` were listed and read; only time events and settings are serialised (demonstrated).
- Contradiction test: three claims traced. The MIT claim holds for every package but one: the FFmpeg exporter is GPLv3 (counterexample found). The claim of a timeline holds, but it carries scenes, labels, slides and audio only. The claim of video export holds only through the GPLv3 package; the core writes image sequences.

**Classification:** Architectural reference. **Reuse mode:** adapting architectural patterns (signals for derived values, the exporter interface, typed meta fields for settings). Studio verdict: keep as reference.

**Recheck trigger:** a release after v3.18.0-alpha.0, a statement of new maintainers, or a product decision to add a code scene mode beside the data timeline.

### Glaxnimate

The address in the brief, https://github.com/Glaxnimate/glaxnimate, returns Not Found (demonstrated). The project now lives on KDE infrastructure at https://invent.kde.org/graphics/glaxnimate, with a read-only mirror at https://github.com/KDE/glaxnimate whose homepage field points to the KDE address (demonstrated). The readme in the tree still gives an older GitLab clone address, so the readme is stale on this point (demonstrated).

| Field | Finding | Status |
|---|---|---|
| Commit read | `e930acb9ecaf756b921ab5f5da70b41a97447f03`, 2026-12-07, a translation sync, cloned from the KDE address | Demonstrated |
| Maintenance | Recent commits by people: 2026-11-17 (two fixes), 2026-10-25, 2026-09-16, 2026-08-04, 2026-07-15. Tags: v0.6.0 on 2026-03-01, v0.5.80 on 2025-02-03, 0.5.4 on 2023-09-09. `CHANGELOG.md` has an open 0.7.0 section | Demonstrated |
| Contributor concentration | One author has 2,704 commits; the next has 165 | Demonstrated |
| Licence | `COPYING` is GPL version 3. Source headers carry `GPL-3.0-or-later`. `REUSE.toml` lists documentation as CC-BY-SA-4.0, bundled potrace as GPL-2.0-or-later and translations as GPL-3.0-only or a KDE accepted version | Demonstrated |
| What the licence forces | Copying its source into the product, or linking it, makes the combined program GPL 3: full source of the product must be offered under GPL to everyone who receives it | Suspected (standard reading of the GPL, not legal advice) |
| Document model | `src/core/glaxnimate/model/document.hpp` and `document_node.hpp`. Every node has a UUID property and the document can look a node up by UUID. Compositions are assets (`model/assets/composition.hpp`) and can be nested through a precomposition layer (`model/shapes/composable/precomp_layer.hpp`) | Demonstrated |
| Animation model | Data driven. Animated properties with keyframes (`model/animation/animatable.hpp`, `keyframe_base.hpp`), easing as a cubic bezier per keyframe with hold (`model/animation/keyframe_transition.hpp`), animated bezier paths (`animatable_path.hpp`) | Demonstrated |
| Expressions | None. The word appears only in the After Effects project parser and the SVG parser | Demonstrated by search of `src` |
| Shapes | Rectangle, ellipse, star, path, text; modifiers trim, repeater, offset path, round corners, zig zag, inflate and deflate; fill, stroke, gradients (`model/shapes/`) | Demonstrated |
| Compositing | Masks (`model/mask_settings.hpp`); a blend mode property on layers and groups (`model/shapes/composable/composable.hpp`). The 0.7.0 changelog section lists blend modes and a luma mask mode as added. No effect stack found | Demonstrated for the files; absence of effects is suspected |
| Rendering | A renderer interface with a Qt painter surface (`src/core/glaxnimate/renderer/renderer.hpp`) and two more back ends, ThorVG and Cairo (`module/thorvg/thorvg_renderer.hpp`, `module/cairo/cairo_renderer.hpp`) | Demonstrated |
| Commands | Undo commands built on the Qt undo framework (`src/core/glaxnimate/command/`: animation, shape, structure, property commands); the document pushes commands (`Document::push_command`) | Demonstrated |
| Import and export | Own JSON format (`io/glaxnimate/glaxnimate_format.cpp`), Lottie both ways (`io/lottie/`), SVG (`io/svg/`), raster and sprite sheets, After Effects project import (`module/extraformats/aep/`), Rive (`module/extraformats/rive/`), Android vector drawable, Telegram stickers, PDF and PostScript through Cairo, video through libav (`module/video/video_format.cpp`) | Demonstrated that the code exists; fidelity unverified |
| Agent driving | Python scripting through pybind11 (`src/plugin/python/`), a script console, a command line (`src/cli_utils/`) | Demonstrated |
| Web build | `src/wasm/` builds a web library; its readme says it embeds and edits animations on web pages | Suspected (readme only) |
| Dependencies | Qt 6, KDE Frameworks 6, Python 3, potrace, libav, libarchive | Demonstrated (`README.md`) |
| Tests | `test/` holds 11 C++ test files (bezier maths, keyframe transition, trim path, property, animatable, parsers). Not run | Demonstrated that they exist |
| Performance evidence | None found | Unverified |
| Platform | Desktop on Linux, Windows, macOS; Android folder present | Suspected for the built targets |
| Security | Parsers for several binary formats, Python plugins that run arbitrary code, and a network downloader for assets (`model/assets/network_downloader.cpp`, not analysed) | Demonstrated that they exist |

**Advertised versus demonstrated.** The readme calls it a simple vector animation program. The source matches: vector shapes, keyframes, masks, import and export. It is not a compositor and has no expressions, no 3D and no tracking (demonstrated for expressions, suspected for the rest).

**Could its model back a shared document.** In design, yes: one document, persistent UUID per node, keyframes as data, every change an undo command. In practice no, because it is C++ on Qt under GPL, while the plan is TypeScript first with an undecided licence.

**Tests before a verdict.**
- Baseline test: not run, read-only audit.
- Falsifiability test: the finding that it has no expressions would be wrong if an expression evaluator existed in `src/core/glaxnimate/model`. A search of `src` found none.
- Contradiction test: three claims traced. The claim that it moved holds, to KDE. The readme clone address contradicts that, so the readme is out of date. The claim of blend modes holds in the current tree but only as part of the unreleased 0.7.0 section, not in the tagged v0.6.0 (suspected for v0.6.0, which was not checked out).

**Classification:** Architectural reference. **Reuse mode:** adapting architectural patterns: the animated property and keyframe transition model, UUID lookup, the mapping tables for Lottie and After Effects project import. No source may be copied unless the product licence becomes GPL-3.0-or-later. Studio verdict: extract ideas.

**Recheck trigger:** the product licence is decided; release 0.7.0; a change of licence at KDE.

### Natron

Repository: https://github.com/NatronGitHub/Natron. Not archived, not moved. Default branch is `RB-2.6` (demonstrated). Because of its size, the tree was read through a sparse, blob-free clone: file lists for every directory and the contents of selected headers.

| Field | Finding | Status |
|---|---|---|
| Commit read | `6087562eab1444ff98609a8ec781e4c403148e6c`, 2026-12-07, branch `RB-2.6` | Demonstrated |
| Releases | Last stable release v2.5.0 on 2022-11-26. A v2.5.1 pre-release on 2024-09-13, a v2.6.0-alpha1 tag, and weekly pre-release builds, the latest on 2026-12-01 | Demonstrated |
| Maintenance pattern | No commit on the default branch between 2025-07-02 and 2026-07-10. Since 2026-11-01 the branch has taken more than 2,500 commits, and the latest 100 are all by one author | Demonstrated (GitHub API) |
| What that pattern may mean | The tree holds `skills/natron-maintainer/SKILL.md`, which points to agent-assisted maintenance. Review depth of the recent burst is unknown | Suspected |
| Contributor concentration | Two authors hold 7,975 and 7,644 commits; the third has 536 | Demonstrated |
| Licence | Source is GPL-2.0-or-later (`LICENSE_SHORT.txt`, `LICENSE.txt`). The readme states the distributed binaries are GPL 3.0 as a whole because of bundled components | Demonstrated |
| What the licence forces | Linking or copying makes the product GPL. Running it as a separate program that the user installs does not, but shipping it inside an installer needs a legal check | Suspected |
| Architecture | `Engine/` (333 files), `Gui/` (719 files), `Renderer/` (headless render program), `App/`, `Tests/`, bundled `libs/` (OpenFX, ceres, libmv, Eigen, libtess) | Demonstrated |
| Node architecture | A graph of image effects: `Engine/Node.h`, `Engine/EffectInstance.h`, group nodes as subgraphs (`Engine/NodeGroup.h`), precomposition (`Engine/PrecompNode.h`), disk cache node, read and write nodes | Demonstrated (file list and headers) |
| Animation model | Parameters are typed objects called knobs (`Engine/Knob.h`, `Engine/KnobTypes.h`). Each animated dimension has a curve of keyframes holding time, value, left and right derivative and an interpolation type (`Engine/Curve.h`); the types are constant, linear, smooth, Catmull-Rom, cubic, horizontal, free and broken (`Global/Enums.h`) | Demonstrated |
| Expressions | Python expressions per parameter dimension (`Engine/Knob.h`, `Engine/PyExprUtils.h`), run by an embedded Python interpreter | Demonstrated |
| Effects | An OpenFX host (`Engine/OfxHost.h`, `Engine/OfxEffectInstance.h`, `Engine/OfxClipInstance.h`, `Engine/OfxParamInstance.h`). The readme says it implements the OpenFX 1.4 host interface and that most effects come from separate plugin repositories | Demonstrated for the host files; plugin content unverified |
| Rotoscoping and paint | `Engine/RotoContext.h`, `Engine/RotoPaint.h`, `Engine/RotoStrokeItem.h`, bezier serialisation files | Demonstrated |
| Tracking | `Engine/TrackerContext.h` and `Engine/TrackMarker.h` over bundled `libs/libmv` and `libs/ceres`; the tracker can solve a transform from markers (`solveTransformParams`). Tests `Tests/Tracker_Test.cpp` and `Tests/TrackerHeadless_Test.cpp` exist | Demonstrated |
| Rendering | Floating point image pipeline on the processor with a cache keyed by hashes (`Engine/Image.h`, `Engine/Cache.h`, `Engine/Hash64.h`), plus an OpenGL context pool (`Engine/GPUContextPool.h`) | Demonstrated for the files; pipeline behaviour suspected |
| Editor | Node graph, curve editor, dope sheet, viewer, tracker panel, script editor (`Gui/NodeGraph.h`, `Gui/CurveEditor.h`, `Gui/DopeSheet.h`, `Gui/ViewerGL.h`, `Gui/TrackerPanel.h`, `Gui/ScriptEditor.h`). No layer timeline in the After Effects sense | Demonstrated for the files; the absence is suspected |
| Document model | Serialisation classes per object (`Engine/ProjectSerialization.h`, `Engine/NodeSerialization.h`, `Engine/KnobSerialization.h`, `Engine/CurveSerialization.h`); the readme says project files are XML | Demonstrated for the files |
| Agent driving | A Python interface to nodes, parameters, tracker and roto (`Engine/PyNode.h`, `Engine/PyParameter.h`, `Engine/PyTracker.h`, `Engine/PyRoto.h`, `Engine/typesystem_engine.xml`) and a headless renderer (`Renderer/NatronRenderer_main.cpp`). An agent could drive Natron as an external program | Demonstrated for the files |
| Tests | 143 test source files in `Tests/` (curves, knobs, expressions, OpenFX host, roto, tracker, render threads) and workflows in `.github/workflows/` including `ci.yml` and `render_soak.yml`. Not run | Demonstrated that they exist |
| Performance evidence | The readme claims real-time playback from a memory and disk cache. No reproducible numbers were found | Unverified |
| Platform | Linux, macOS, Windows desktop; Qt 5 with Qt 6 support in progress (`README.md`) | Demonstrated (readme) |
| Security | A project file can carry Python expressions, so an untrusted project file is code | Demonstrated that expressions are Python; when they run on load is suspected |

**Advertised versus demonstrated.** The readme compares Natron with After Effects, Nuke and Fusion. The source shows a node graph compositor of the Nuke kind: effects graph, OpenFX host, curve editor, dope sheet, roto, tracker. It does not show a layer timeline, shape layers or per-character text animation (suspected from the file lists; text in Natron comes from a separate OpenFX plugin repository, unverified).

**Could its model back a shared document.** Not for this product. It is a C++ object graph tied to Qt and Python, and it cannot run inside a TypeScript web interface.

**Tests before a verdict.**
- Baseline test: not run, read-only audit.
- Falsifiability test: the claim that it is unsuitable as an embedded engine would be wrong if the engine built as a library without Qt. `Engine/` includes Qt and Python headers in its core parameter class (`Engine/Knob.h`), so it does not (demonstrated for that file).
- Contradiction test: three claims traced. Active maintenance: true by commit count, but with a one-year gap, one author and no stable release since 2022. Tracking and roto: true, in `Engine/`. After Effects likeness: only in outcome, not in model.

**Classification:** Architectural reference. **Reuse mode:** adapting architectural patterns: typed parameters with a curve per dimension, the keyframe record with two derivatives and an interpolation type, a render cache keyed by node hash, a tracker that solves a transform or corner pin from markers, and the OpenFX host as a future way to load third party effects. Studio verdict: keep as reference.

**Recheck trigger:** a stable 2.6 release, or a product decision to host OpenFX effects in the desktop shell.

### xyflow

Repository: https://github.com/xyflow/xyflow. Not archived, not moved (demonstrated). One repository now holds React Flow, Svelte Flow and Vue Flow.

| Field | Finding | Status |
|---|---|---|
| Commit read | `be5dc66a0918e1b8c0ab42cdf5b723eed4241036`, 2026-12-07 | Demonstrated |
| Versions | `@xyflow/react` 13.0.3, `@xyflow/svelte` 2.0.3, `@xyflow/vue` 2.0.3, `@xyflow/system` 1.0.1, all published 2026-11-23 | Demonstrated (package files and npm) |
| Release cadence | Releases on 2026-11-17 and 2026-11-23; commits on the day of the audit | Demonstrated |
| Contributor concentration | One author has 4,259 commits, the next three have 968, 253 and 251. The copyright holder is a company, webkid GmbH | Demonstrated |
| Licence | `LICENSE` is MIT, copyright 2019 to 2025 webkid GmbH. All four packages declare MIT | Demonstrated |
| Paid or attribution terms | None in the licence. The component draws a small link in a corner of the canvas (`packages/react/src/components/Attribution/index.tsx`). It can be switched off with the `proOptions.hideAttribution` setting. The readme asks those who hide it to subscribe and says in plain terms that this is a support expectation and not a legal requirement. In development builds a console message appears when the link is hidden (`packages/system/src/utils/attribution.ts`) | Demonstrated |
| Interface or engine | Interface only. `packages/system/src/` holds pan and zoom, drag, connection handles, minimap, resizer, edge path maths and graph helpers such as outgoing and incoming neighbours (`utils/graph.ts`). Nothing computes a node's output | Demonstrated by directory listing and by reading `utils/graph.ts` exports |
| Typed sockets | A handle has only a direction, source or target (`packages/system/src/types/handles.ts`). Data types are left to the application | Demonstrated |
| Validation | One callback, `isValidConnection`, decides whether a dragged connection becomes an edge (`packages/system/src/types/handles.ts`) | Demonstrated |
| Subgraphs | Child nodes inside a parent node for visual grouping (`packages/system/src/utils/subflows.ts`, the `parentId` field). No notion of a reusable subgraph that opens as its own graph | Demonstrated for the files; the absence is suspected |
| Rendering | Nodes are HTML elements, edges are SVG, both inside `div` containers (`packages/react/src/container/NodeRenderer/index.tsx`, `EdgeRenderer/index.tsx`) | Demonstrated |
| Large graphs | An option renders only visible elements (`onlyRenderVisibleElements` in `packages/react/src/types/component-props.ts`). No benchmark numbers in the repository | Demonstrated for the option; performance unverified |
| Framework coupling | React 18 or later, or Svelte, or Vue. `@xyflow/system` has no framework dependency, but it is a helper layer, not a complete editor | Demonstrated (package files) |
| Document model | The application passes in arrays of nodes and edges and receives change objects back (`packages/system/src/changes/`) | Demonstrated |
| Commands, agent driving | No command registry of its own. Because changes arrive as objects, the product can turn each into a registered command and feed the result back in. An agent would act on the product document, not on xyflow | Demonstrated for the change objects; the mapping is interpretation |
| Dependencies | `d3-drag`, `d3-zoom`, `d3-selection`, `d3-interpolate`, `zustand`, `classcat`, `react-compiler-runtime` | Demonstrated |
| Tests | 43 test files: Playwright suites in `tests/playwright` and unit tests such as `packages/system/src/utils/graph.test.ts`; workflow `.github/workflows/playwright.yml`. Not run | Demonstrated that they exist |
| Documentation | Separate website repositories. Not read | Unverified |
| Security and privacy | The attribution link points to the vendor site with a tracking query string in production builds. No search for dynamic code execution was made across the whole tree | Demonstrated for the link; the rest unverified |

**Advertised versus demonstrated.** The description promises libraries for node-based interfaces that work out of the box. That is what the source holds. It makes no claim to evaluate graphs, and it does not.

**Fit with the fixed requirements.** Good as a view. The graph stays in the product document with persistent IDs; xyflow draws it and reports gestures. It commits the node editor panel to React, Svelte or Vue. HTML node rendering suits graphs of hundreds of nodes; behaviour at thousands is untested here.

**Tests before a verdict.**
- Baseline test: not run. A fair one is a spike: the same typed graph of a set size drawn in xyflow and in a canvas-drawn editor, frame times recorded.
- Falsifiability test: the interface-only finding would be wrong if any package exported an execute or evaluate function. The listings of `packages/system/src` and `packages/react/src` show none.
- Contradiction test: three claims traced. MIT: true. Free to remove attribution: legally true, with a stated request to subscribe. Framework independent core: `@xyflow/system` has no framework dependency, but the editor itself exists only in the three framework packages (counterexample to reading the core as a full editor).

**Classification:** Reusable library. **Reuse mode:** importing a dependency. Studio verdict: install candidate for a Phase 0 spike, not yet a decision.

**Recheck trigger:** a change to `LICENSE` or to the attribution component so that it cannot be hidden; the interface framework for the product is chosen; the spike result.

### rete

Repository: https://github.com/retejs/rete. Not archived, not moved (demonstrated). The project is split across many repositories: the core, the engine and each plugin are separate.

| Field | Finding | Status |
|---|---|---|
| Commits read | Core `2aae19950180dc12725306f06c0440f64473bd21` (2025-06-30, v2.0.6). Engine `b43af76473c60c37b7a6f29b173aca6adaacd8bf` (2024-12-27, v2.1.1). Scopes plugin metadata at `606dd551` (2024-08-30) | Demonstrated |
| Maintenance | Core releases: v2.0.6 on 2025-06-30, v2.0.5 on 2024-08-30, v2.0.3 on 2024-01-27. Recent pushes to the core repository are dependency update branches, not changes to `main`. Area, React and history plugins had releases in 2026-07 | Demonstrated |
| Contributor concentration | One author has 555 commits in the core; the next has 5 | Demonstrated |
| Licence | Core, engine, area, connection, React, history and auto-arrange packages are MIT. `rete-scopes-plugin` 2.1.1 is CC-BY-NC-SA-4.0 in both its `package.json` and its licence file | Demonstrated |
| What the scopes licence forces | Non-commercial use only and share-alike. It cannot go into a commercial product. It is the plugin that provides nested nodes | Demonstrated for the licence; the consequence is a standard reading |
| Size | Core plus engine total 1,204 lines of TypeScript, of which the engine is 497 | Demonstrated |
| Core | `src/editor.ts` (add and remove nodes and connections), `src/scope.ts` (a chain of scopes where each plugin can inspect, change or stop a signal), `src/presets/classic.ts` (socket, input, output, control, node) | Demonstrated |
| Interface or engine | The core is a graph model with a plugin kernel. The interface comes from plugins per framework. An engine exists in the separate `rete-engine` package | Demonstrated |
| Engine | `src/dataflow-engine.ts`: a pull engine. Asking for a node's result calls the `data` function of each upstream node, with a cache per node and a reset that clears a node and the nodes that depend on it. `src/control-flow-engine.ts`: step execution. Values are untyped records | Demonstrated |
| Typed sockets | A socket is a class with a name and nothing else (`src/presets/classic.ts`). Compatibility rules are for the application to write | Demonstrated |
| Subgraphs | Nesting only through the non-commercial scopes plugin. Reusable subgraphs are not in the core | Demonstrated for the core; a documented recipe may exist, unverified |
| Validation | By stopping a signal in a scope pipe; no ready rules | Demonstrated for the mechanism |
| Large graphs | `test/index.perf.ts` adds and removes 5,000 nodes. No recorded timings | Demonstrated that the file exists; not run |
| Framework coupling | Core has none. Render plugins exist for React and others | Demonstrated for the React plugin metadata only |
| Commands, agent driving | Editor methods are asynchronous calls. A history plugin exists as a separate package (not read) | Demonstrated for the methods |
| Tests | Jest tests in core and engine. Not run | Demonstrated that they exist |
| Security | The core package runs `postinstall.js` on install. It prints a coloured banner with a political message and does nothing else | Demonstrated (file read) |

**Advertised versus demonstrated.** It calls itself a framework for visual programming. What exists is a small kernel, a small untyped engine and a set of plugins of uneven age. Typed sockets, validation and subgraphs, the parts a Blender-style graph needs, are left to the application or sit behind a non-commercial licence.

**Fit with the fixed requirements.** The kernel is framework free and its signal pipe could be bridged to a command registry. But its editor object would be a second copy of the graph beside the product document, to be kept in step.

**Tests before a verdict.**
- Baseline test: not run, read-only audit.
- Falsifiability test: the finding of an untyped engine would be wrong if the engine carried socket types into evaluation. `src/dataflow-engine.ts` types node data as records of any value (demonstrated).
- Contradiction test: three claims traced. MIT: true for the core, false for the scopes plugin (counterexample). Has an engine: true, in a separate package last released 2024-12-27. Active: the core has had one release in the last eighteen months.

**Classification:** Architectural reference. **Reuse mode:** adapting architectural patterns: the pipe where any listener can stop a graph change, and the pull engine with a cache per node and cancellation. The MIT source is small enough to reuse, but offers little beyond what a purpose-written engine needs. Studio verdict: extract ideas.

**Recheck trigger:** the scopes plugin moves to a permissive licence, or a typed engine is released.

### yjs

Repository: https://github.com/yjs/yjs. Not archived, not moved (demonstrated).

| Field | Finding | Status |
|---|---|---|
| Commit read | `15b0a622be2523d5060f78c57c4f7dba6a5e7132`, 2026-11-23, branch `main` | Demonstrated |
| Version state | `main` is the version 14 release candidate line: `package.json` names the package `@y/y` at 14.0.0-rc.30. The stable package on npm is `yjs` 13.6.33, published 2026-09-23. The npm latest tag of `@y/y` points at 14.0.0-rc.7 from 2026-03-27 | Demonstrated |
| Release cadence | Release candidates on 2026-09-03, 2026-09-07, 2026-09-29, 2026-10-15, 2026-11-14 | Demonstrated |
| Contributor concentration | One author has 2,057 commits; the next has 9. Of the latest 100 commits, 85 are by that author | Demonstrated |
| Licence | MIT (`LICENSE`). The readme asks commercial users to sponsor the project; that is a request, not a licence term | Demonstrated |
| Implemented | Document (`src/utils/Doc.js`), one unified shared type (`src/ynode.js`, 2,900 lines, exported as `Node`), items (`src/structs/Item.js`), undo manager (`src/utils/UndoManager.js`), snapshots (`src/utils/Snapshot.js`), relative positions, two update encodings, attribution and difference rendering (`src/utils/Renderer.js`) | Demonstrated |
| Change from version 13 | At this commit `src/index.js` exports the unified node type and no separate map, array or text classes. Code written for 13 will need migration | Demonstrated for the exports; the migration cost is suspected |
| Data model | `INTERNALS.md`: at heart a list structure; a map is a list of entries where the last entry per key wins | Demonstrated (document read) |
| Tree moves | No move operation. The readme points to a third party package for ordered trees with move | Demonstrated (readme) |
| Undo | An undo manager scoped by the origin of a transaction | Demonstrated that the file exists; behaviour suspected |
| Dependencies | `lib0`, by the same author | Demonstrated |
| Security | `THREAT_MODEL.md` and `SECURITY.md` exist; the threat model names a malicious peer that crafts update messages | Demonstrated |
| Tests | 16 test files in `tests/` (undo and redo, snapshots, encoding, compatibility, each type). Workflows `node.js.yml` and `scorecard.yml`. Not run | Demonstrated that they exist |
| Performance evidence | The readme links an external benchmark repository by the same author. Reproducible in principle; not run | Unverified |
| Platform | Any JavaScript runtime; ports in other languages are listed in the readme | Suspected |

**Advertised versus demonstrated.** The readme claims it scales to large documents and many users. Nothing here tests that. What is demonstrated is the feature set: shared map and list semantics, undo, snapshots, binary updates.

**Fit with the fixed requirements.** It can sit under a document later as a storage and sync layer, if the document is shaped for it now (see question 3). It should not become the document model itself: the product document must stay independent of any library type.

**Tests before a verdict.**
- Baseline test: not run. Not an install candidate in the single-user phase.
- Falsifiability test: the finding that it lacks tree moves would be wrong if the library exported a move operation. `src/index.js` exports none and the readme sends readers to a third party package (demonstrated).
- Contradiction test: three claims traced. MIT: true. Stable: the stable line is 13.6, while the default branch is a release candidate with a renamed package (counterexample to treating `main` as the stable source). Network agnostic: providers are separate packages, not read.

**Classification:** Reusable library. **Reuse mode:** importing a dependency in the collaboration phase; until then, adapting its constraints into the document design. Studio verdict: keep as reference until that phase.

**Recheck trigger:** version 14 is released as stable; the collaboration phase is scheduled.

### Additional candidates

Each record is short. Unless a row says otherwise, only registry metadata, the licence file, the readme and directory listings were read, so functional notes are suspected.

#### Animation engines and formats

| Candidate | Version, date, licence | Classification | Reuse mode | Note |
|---|---|---|---|---|
| Theatre.js (`theatre-js/theatre`) | `@theatre/core` 0.7.2, 2024-05-19, Apache-2.0. `@theatre/studio` 0.7.2, AGPL-3.0-only | Architectural reference | Adapting architectural patterns | Keyframe sequences stored as data and played by a small runtime, with a separate editor. The main branch of the public repository has no commit since 2024-04-11 and its readme says work moved to a private repository (demonstrated). The AGPL editor package would force the whole product open, including for network use |
| Remotion (`remotion-dev/remotion`) | 4.0.549, 2026-12-07, Remotion License (source available) | Unsuitable | Independent implementation | Free for individuals, organisations of up to three employees and non-profits; a paid company licence otherwise; selling or licensing a derivative is not allowed (demonstrated, `LICENSE.md`). Code-first React. The licence text announces a change for version 5.0, not read |
| Revideo (now `midrender/revideo`, renamed from `redotvideo/revideo`) | `@revideo/core` 0.11.0, 2026-07-10, MIT | Architectural reference | Adapting architectural patterns | A code-first engine with the same generator scene design as motion-canvas and a headless renderer that depends on Puppeteer (demonstrated). It has a telemetry package that depends on `posthog-node` (demonstrated), a privacy flag for a local-first tool |
| lottie-web (`airbnb/lottie-web`) | 5.13.0, 2025-05-21, MIT | Integration candidate | Integrating through APIs | Player for Lottie files. Expressions are run with `eval` (`player/js/utils/expressions/ExpressionManager.js`, demonstrated), so untrusted files are code. Last commit on its main branch 2024-11-19. Use as a check on exported files, not as the engine |
| Lottie format (`lottie/lottie-spec`) | Community Specification License 1.0 (demonstrated, `License.md`) | Integration candidate | Integrating through APIs | An open, documented exchange format for vector animation. Sensible as an import and export target. CanvasKit 0.42.0 already plays Lottie through its Skottie module (`MakeManagedAnimation` in its type definitions, demonstrated) |
| ThorVG (`thorvg/thorvg`) | 1.1.4, 2026-11-19, MIT | Reusable library | Importing a dependency | Small C++ vector renderer with processor and graphics card back ends (`src/renderer/cpu_engine`, `gpu_engine`, demonstrated) and a Lottie player on npm. Only worth a look if CanvasKit is rejected. Glaxnimate uses it as a renderer module (demonstrated) |
| Rive runtimes (`rive-app/rive-runtime`, `rive-app/rive-wasm`) | `@rive-app/canvas` 2.58.0, 2026-12-07, MIT; runtime licence MIT, copyright 2020 Rive (demonstrated) | Integration candidate | Integrating through APIs | The runtimes and the renderer directory are open. The editor is a closed product (suspected, not checked here). The runtime plays Rive files; it is a possible export target, not an authoring engine |
| Friction (`friction2d/friction`) | 1.0.0, 2026-11-09, GPL-3.0-only (readme, demonstrated) | Competitive reference | Independent implementation | Desktop motion graphics program in C++ on Qt, based on the earlier enve project. Two authors hold most commits. GPL rules out source reuse |

#### Video and audio pipeline

| Candidate | Version, date, licence | Classification | Reuse mode | Note |
|---|---|---|---|---|
| WebCodecs (platform interface) | Video encoder and decoder: Chrome and Edge 94, Firefox 130 on desktop, Safari 16.4. Audio encoder and decoder: Chrome and Edge 94, Firefox 130 on desktop, Safari 26. Not in Firefox for Android (demonstrated, MDN compatibility data at `d33c9d11`) | Integration candidate | Integrating through APIs | Encoders belong to the browser or operating system, so the product ships none. Which codecs are present differs per device and must be asked at run time |
| Mediabunny (`Vanilagy/mediabunny`) | 1.66.5, 2026-11-26, MPL-2.0 | Reusable library | Importing a dependency | TypeScript reader and writer for MP4, MOV, WebM, Matroska, WAV, Ogg and more, using WebCodecs for coding (demonstrated, `docs/guide/supported-formats-and-codecs.md`). One main author. MPL-2.0 is file-level copyleft: changes to its own files must be published, the rest of the product is not affected (suspected, standard reading). Extension packages add a ProRes decoder, an AAC encoder built from FFmpeg's encoder, and a server package that uses FFmpeg bindings |
| mp4-muxer, webm-muxer | 5.2.2 and 5.1.4, 2025-07-02, MIT | Unsuitable | None | Both are marked on npm as superseded by Mediabunny (demonstrated) |
| FFmpeg (`FFmpeg/FFmpeg`) | Read at `e2fd0aa0`, 2026-12-07. LGPL 2.1 or later by default; GPL 2 or later with `--enable-gpl` (demonstrated, `LICENSE.md`) | Integration candidate | Integrating through APIs | Best kept as a separate program or a dynamically linked LGPL build. Details under question 4 |
| ffmpeg.wasm (`ffmpegwasm/ffmpeg.wasm`) | `@ffmpeg/ffmpeg` 0.12.15, MIT; `@ffmpeg/core` 0.12.10, GPL-2.0-or-later; both 2025-01-07 (demonstrated, npm) | Unsuitable | None | The wrapper is MIT but the part that does the work is GPL. Shipping it puts a GPL component and software encoders for patented codecs inside the product. No release in nearly two years |
| libav.js | 6.11.9, 2026-11-16, LGPL-2.1 (demonstrated, npm) | Integration candidate | Integrating through APIs | An LGPL route to FFmpeg libraries in WebAssembly if a software fallback is ever needed. Not read further |

#### Computer vision

| Candidate | Version, date, licence | Classification | Reuse mode | Note |
|---|---|---|---|---|
| OpenCV and its JavaScript build (`opencv/opencv`) | 5.1.0, 2026-11-06, Apache-2.0 (demonstrated). Third party npm package `@techstark/opencv-js` 5.0.0-release.1, Apache-2.0 | Reusable library | Importing a dependency | The default JavaScript build exposes corner detection, pyramidal Lucas-Kanade optical flow, Farneback flow, homography and affine estimation, GrabCut and a background subtractor (`platforms/js/opencv_js.config.py`, demonstrated). One tracker class is listed there, but the line that exposes its start and update methods is commented out with a reference to an open issue, so it may not be usable (demonstrated for the config line, the effect is suspected). The stabilisation module and the wider tracker set live in the contrib repository, also Apache-2.0, and are not in the default JavaScript build (demonstrated) |
| MediaPipe (`google-ai-edge/mediapipe`) | `@mediapipe/tasks-vision` 1.3.0, 2026-12-03, Apache-2.0 | Reusable library | Importing a dependency | Web tasks include an image segmenter, an interactive segmenter and face, hand and pose landmarkers (`mediapipe/tasks/web/vision`, demonstrated). Model files have their own terms, not read. Models should be stored locally so that no image leaves the machine |
| Segment Anything 2 (`facebookresearch/sam2`) | Repository licence Apache-2.0, last push 2026-05-30 (demonstrated) | Integration candidate | Integrating through APIs | A candidate for assisted rotoscoping through a local inference runtime such as `onnxruntime-web` 1.31.1 (MIT). Model terms, export path and speed unverified |
| `@imgly/background-removal` | 1.7.0, 2025-07-18, AGPL-3.0 (demonstrated) | Unsuitable | None | The AGPL would force the whole product open |

#### 3D engines

| Candidate | Version, date, licence | Classification | Reuse mode | Note |
|---|---|---|---|---|
| three.js (`mrdoob/three.js`) | r187, 2026-10-30, MIT | Reusable engine | Importing a dependency | WebGL and WebGPU renderers and a node-based material system in `src/nodes` (demonstrated by listing) |
| Babylon.js (`BabylonJS/Babylon.js`) | 9.38.1, 2026-12-01, Apache-2.0 | Reusable engine | Importing a dependency | Written in TypeScript. The repository also holds node editors for materials, geometry, render graphs and flow graphs, and server packages that expose those editors to agents (`packages/tools`, demonstrated by listing). A useful reference for typed node graphs and for agent access |
| Filament (`google/filament`) | 1.81.1, 2026-12-04, Apache-2.0 | Reusable engine | Importing a dependency | Native first. The npm package `filament` is still 1.53.4 from 2024-08-09 (demonstrated), so the web build is not kept current. A later option for a native shell, not for the web interface |

#### Node graph editors and engines

| Candidate | Version, date, licence | Classification | Reuse mode | Note |
|---|---|---|---|---|
| LiteGraph.js (`jagenjo/litegraph.js`) | 0.7.18, 2024-01-08, MIT | Architectural reference | Adapting architectural patterns | Canvas-drawn editor with its own execution, in one large file (suspected, file not read). No commit to its main branch since 2024-01-08. The maintained fork (`Comfy-Org/litegraph.js`) was merged into the ComfyUI frontend on 2025-08-05, a GPL-3.0 repository, and its npm package is marked unsupported (demonstrated) |
| BaklavaJS (`newcat/baklavajs`) | 2.8.1, 2025-11-02, MIT | Architectural reference | Adapting architectural patterns | Separate packages for the graph core, an engine with topological sorting, interface types and a Vue renderer (`packages/core`, `packages/engine`, `packages/interface-types`, `packages/renderer-vue`, demonstrated by listing). The only renderer is Vue. One maintainer |
| Rete engine plugins | See the rete section | | | |

#### Stores for later collaboration

| Candidate | Version, date, licence | Classification | Reuse mode | Note |
|---|---|---|---|---|
| Loro (`loro-dev/loro`) | `loro-crdt` 1.20.0, 2026-12-04, MIT | Reusable library | Importing a dependency, later | Rust core compiled to WebAssembly. The readme lists a movable tree type, version history, time travel and shallow snapshots. Two main authors. Source not read |
| Automerge (`automerge/automerge`) | `@automerge/automerge` 3.5.0, 2026-09-16, MIT | Reusable library | Importing a dependency, later | Rust core compiled to WebAssembly, document shaped like JSON. Whether it has a move operation was not checked |

#### Dock layout libraries

| Candidate | Version, date, licence per package | Floating panels | Popout windows | Framework | Classification | Reuse mode | Note |
|---|---|---|---|---|---|---|---|
| dockview (moved from `mathuo/dockview` to `dockview/dockview`) | 8.11.1, 2026-12-03. `dockview-core`, `dockview`, `dockview-react`, `dockview-vue`, `dockview-angular`: MIT. `dockview-enterprise`: proprietary commercial licence from Dockview Ltd, version 1.5, effective 2026-07-22 (demonstrated, root `LICENCE.md` and package files) | Yes, in the MIT core (`packages/dockview-core/src/dockview/floatingGroupService.ts`, demonstrated) | Yes, in the MIT core (`packages/dockview-core/src/dockview/popoutWindowService.ts`, demonstrated) | None in the core; wrappers for three frameworks | Reusable library | Importing a dependency | The paid package holds, by file name, auto-hide edge groups, pinned tabs, multi-row tabs, layout history, keyboard docking and smart guides (demonstrated by listing). Panels that collapse to an edge may therefore sit behind the paid licence. One main author. The split between free and paid may move in later versions |
| FlexLayout (`caplin/FlexLayout`) | `flexlayout-react` 0.11.2, 2026-11-16, MIT | Yes (readme) | Yes, tabs render into separate browser windows; needs a second page served from the same place (`docs/popout-windows.md`, demonstrated) | React 18 or 19 only | Reusable library | Importing a dependency | One main author at a company. Code that touches the page document must use the popout's own document |
| rc-dock (`ticlo/rc-dock`) | 5.0.0, 2026-12-03, Apache-2.0 | Yes, a float box (readme) | Yes, a panel can open as a new browser window through the `rc-new-window` dependency (readme and `package.json`, demonstrated) | React only | Reusable library | Importing a dependency | One main author. Depends on `lodash` and three `@rc-component` packages |
| Lumino (`jupyterlab/lumino`) | `@lumino/widgets` 2.11.0, 2026-11-26, BSD-3-Clause | No (none in `packages/widgets/src/dockpanel.ts`, demonstrated) | No (same file, demonstrated) | None | Architectural reference | Adapting architectural patterns | Fails the detachable panel requirement as it stands. Its separate `commands` package is a worked example of one command registry feeding menus, shortcuts and palettes |
| Golden Layout (`golden-layout/golden-layout`) | 2.6.0, 2022-09-26, MIT | Not stated | Yes, native popup windows (readme) | None | Unsuitable | None | No release in four years; the readme describes an unstable branch for a version 3 that has not shipped |

Popout windows in all of these rely on the browser opening a second window. Whether that works inside the later desktop shell, and whether a window can be placed on a second monitor and restored there, was not tested.

### Question 1. Could an existing motion application or library supply the animation and compositing engine, or parts of it?

| Candidate | Animation model | Data or code | Compositing | Export | Could back a shared document |
|---|---|---|---|---|---|
| motion-canvas | Generator functions and signals in user code | Code | Per-node filters, composite operations, shaders | Image sequence; MP4 through a GPLv3 package | No |
| Glaxnimate | Keyframed properties with bezier easing, in a document with UUIDs | Data | Masks, blend modes in the unreleased tree | Lottie, SVG, Rive, video through libav | In design yes; blocked by language and GPL |
| Natron | Curves per parameter dimension, Python expressions | Data plus Python | Full node compositor with OpenFX effects | Through write nodes and a headless renderer | No; a C++ object graph tied to Qt |
| Theatre.js core | Keyframe sequences in a stored state | Data | None | None | Partly, but the public project is dormant |
| Remotion, Revideo | React components or generator functions | Code | Browser rendering | Headless browser plus FFmpeg | No |
| Friction | Keyframes and expressions in a desktop program | Data | Raster effects | FFmpeg | No; GPL-3.0-only, C++ |

- Observation: none of the motion candidates is both data driven and usable inside a TypeScript web interface under a licence that leaves the product licence open. The data-driven ones are C++ desktop programs under GPL. The TypeScript ones are code driven.
- Source: the six sections above, read at the stated commits, and the licence files of the additional candidates.
- Interpretation: the animation model (keyframes, easing, expressions, node-driven values) has to be written for this product, inside the unified document. Existing work helps in three narrower ways. As design references: Glaxnimate for the keyframe and easing record, Natron for curves with two derivatives and for parameter expressions, Theatre.js for sequences as stored data. As exchange formats: Lottie for import and export, with the Skottie module already inside CanvasKit for playback checks. As platform services: WebCodecs for coding.
- What would disprove it: a maintained, permissively licensed TypeScript or WebAssembly library that keeps keyframes as data with stable identifiers and evaluates them outside any editor. None was found among the candidates checked; the search was not exhaustive.

**Plain answer:** No candidate can supply the engine as a whole. Use them as references and as file formats, and write the animation and compositing model as part of the product document. Status: demonstrated for the six named candidates, suspected for the additional ones.

### Question 2. Do xyflow and rete provide only the interface, or also an evaluation engine?

| Point | xyflow | rete |
|---|---|---|
| Interface | Yes, complete, for React, Svelte or Vue | Yes, through separate plugins |
| Evaluation engine | None | A small pull engine and a step engine in `rete-engine`, untyped |
| Typed sockets | Direction only; types left to the application | A name only; rules left to the application |
| Subgraphs | Visual parent and child nodes | Nesting only through a non-commercial plugin |
| Validation | One callback per connection attempt | Stop a signal in a pipe |
| Large graphs | Option to draw only visible nodes; no numbers | A test file with 5,000 nodes; no numbers |
| Framework coupling | React, Svelte or Vue | None in the core |
| Licence | MIT; attribution link can be hidden, with a request to subscribe | MIT, except the scopes plugin |
| Maintenance | Daily commits, a company behind it | One maintainer, core released once in eighteen months |

- Observation: xyflow has no evaluation code. Rete has an engine of 497 lines that passes untyped records between nodes.
- Source: `packages/system/src` and `packages/react/src` in xyflow at `be5dc66a`; `src/presets/classic.ts` in rete at `2aae1995`; `src/dataflow-engine.ts` and `src/control-flow-engine.ts` in rete-engine at `b43af764`.
- Interpretation: neither gives the typed evaluation engine the product needs for geometry, shader and compositor graphs. That engine (socket types, type conversion rules, cycle checks, subgraphs with their own interfaces, caching, evaluation at a time for animation) is an independent implementation living beside the document. xyflow is a reasonable way to draw and edit the graph if the node editor panel may use React, Svelte or Vue. A canvas-drawn editor on the product's own renderer is the alternative if very large graphs or a single rendering path matter more.
- What would disprove it: an exported evaluate function in xyflow, or typed socket checking inside the rete engine. Neither exists at the commits read.

**Plain answer:** xyflow is interface only. Rete is a graph kernel with interface plugins and a small untyped engine. The typed evaluation engine must be written for the product. Status: demonstrated.

### Question 3. Fit of yjs and alternatives for a later move to collaborative editing

- Observation: yjs offers shared maps and lists that merge without conflict, undo scoped by origin, snapshots and compact binary updates. It has no move operation, so moving a layer to another parent is a delete and an insert, which loses edits made to that layer by someone else at the same moment and can duplicate it when two people move it. Loro's readme lists a movable tree type built for that case. Automerge was not checked on this point.
- Source: `src/index.js`, `INTERNALS.md` and `README.md` in yjs at `15b0a622`; the Loro readme at `17b4b406`.
- Interpretation: collaboration is a later phase, so no library needs to be chosen now. What matters now is that the document is shaped so that any of these can be put under it.
- What would disprove it: a move operation in a yjs release, or a source reading of Loro that shows its tree does not keep node identity across concurrent moves.

What the product must do now to stay compatible later:

1. Give every node, keyframe, effect, graph node, socket link and asset a persistent ID that is generated on the device, is globally unique, and never encodes position or order.
2. Store the tree as a flat map from ID to node. Each node holds its parent ID and an order key that can be placed between two neighbours without renumbering. Do not store children as nested arrays addressed by index.
3. Store keyframes as records keyed by ID, not as array positions.
4. Make every change a small operation on one node or one property: create, delete, set property, move. No command should replace the whole document or a whole subtree as one value.
5. Route all changes through the command registry and record who or what issued each one, a person or an agent, so that undo can later act per author.
6. Keep selection, viewport, playhead and panel state out of the document.
7. Write a validation pass that repairs a document after a merge: a parent that no longer exists, a cycle of parents, two nodes with the same order key, a link to a deleted socket.
8. Keep large binary assets outside the document, referenced by content hash.
9. Put a storage interface between the document and whatever saves it, so a shared store can replace the single-user store without touching commands.
10. Version the document schema from the first saved file.

**Plain answer:** yjs fits as a later sync layer for a document built on flat maps keyed by persistent ID; it does not solve tree moves, which Loro claims to. Choose nothing now and follow the ten rules above. Status: demonstrated for the yjs facts, suspected for Loro and for the sufficiency of the rules.

### Question 4. Codec licensing and platform compatibility

#### Routes that avoid shipping a patented encoder

| Output | Route | Notes | Status |
|---|---|---|---|
| MP4 with H.264 and AAC | WebCodecs encoders of the browser or system web view, written to MP4 by Mediabunny | The video encoder interface exists in Chrome and Edge 94, Firefox 130 on desktop and Safari 16.4; the audio encoder in Safari only from 26. Mediabunny's documentation says AAC encoding is missing in some browsers. Its fallback package compiles FFmpeg's AAC encoder to WebAssembly, which puts an encoder back inside the product | Demonstrated for the interface versions and the documentation; codec presence per device unverified |
| MP4 with H.265 | WebCodecs where the device and operating system provide an encoder | The registration document for this codec says implementers need not support it. A Chromium notice found by search reports platform encoding from version 130 | Suspected |
| WebM with VP9 or AV1 and Opus | WebCodecs, written by Mediabunny | These codecs are offered royalty free by their publishers. Claims by third party patent pools were not researched | Suspected |
| MOV | Mediabunny writes the QuickTime container with H.264, H.265, ProRes packets and uncompressed audio | Per its compatibility table | Demonstrated (documentation) |
| ProRes | No browser encoder. Mediabunny decodes it with a WebAssembly extension and encodes it only on a server runtime through FFmpeg bindings. On macOS the system frameworks can encode it, which a desktop shell could call | The terms Apple sets for ProRes encoders were not read | Demonstrated for the Mediabunny facts; the macOS route and the terms are unverified |
| Transparent video | WebM with an alpha channel: Mediabunny has an option to keep alpha as side data. A search found reports from 2025 that Chrome's WebCodecs encoder did not encode alpha. A PNG sequence always works, and CanvasKit encodes PNG. ProRes 4444 and H.265 with alpha need a native encoder | Treat alpha video in the browser as a gap until tested | Demonstrated for the option and for PNG; the gap is suspected |
| GIF | A JavaScript encoder: `gifenc` 1.0.3 (MIT, 2021), `modern-gif` 2.1.0 (MIT, 2026-04-16) or `gif.js` 0.2.0 (MIT, 2016). CanvasKit 0.42.0 encodes only PNG, JPEG and WebP | The compression patents on this format are widely reported as expired; not rechecked | Demonstrated for the packages and for CanvasKit; patents unverified |
| APNG | Write frames as PNG and assemble the file; `upng-js` 2.1.0 (MIT, 2017) exists but is old | Simple enough to write independently | Demonstrated for the package; the rest suspected |

The principle: when the browser or operating system does the encoding, its vendor is the party that ships the encoder. Whether any fee could still reach the product for H.264, H.265 or AAC output is a legal question that this audit did not settle (unverified). Always ask the platform at run time which codecs it can encode, and fall back to WebM or a PNG sequence.

#### What FFmpeg's licence modes require

| Build | What it includes | What it requires of a product that ships it |
|---|---|---|
| Default (LGPL 2.1 or later) | FFmpeg's own code, including its own AAC and ProRes encoders, and wrappers for operating system and hardware encoders | Link dynamically or run it as a separate program; keep the library replaceable; give the licence text, a notice and the exact source used |
| `--enable-gpl` (GPL 2 or later) | Adds x264, x265, the vidstab stabilisation library and a list of filters | A product linked to it becomes GPL. Shipping it only as a separate executable is argued to avoid that, but needs legal advice |
| `--enable-version3` | Needed to combine with Apache-2.0 libraries and LGPL 3 libraries | Raises the licence to LGPL 3 or GPL 3 |
| `--enable-nonfree` | Adds libraries such as the Fraunhofer AAC encoder | The binary may not be redistributed at all |

Source for the table: `LICENSE.md` in FFmpeg at `e2fd0aa0` (demonstrated for what each mode contains; the duties in the last column are the standard reading of those licences, suspected, not legal advice). FFmpeg's licence covers copyright only. It grants no patent rights for H.264, H.265 or AAC, so shipping any FFmpeg build with software encoders for those codecs carries the patent question into the product (suspected).

- Observation: the web platform now exposes encoders on all three browser engines for video, and Mediabunny writes every container on the list.
- Source: MDN compatibility data at `d33c9d11`, Mediabunny documentation at `4fc06795`, FFmpeg `LICENSE.md`.
- Interpretation: WebCodecs plus Mediabunny covers MP4, MOV and WebM without the product shipping an encoder. ProRes and transparent video are the two outputs that need a native route in the desktop shell.
- What would disprove it: a test matrix showing that H.264 or AAC encoding is absent in the chosen shell's web view on a target operating system.

**Plain answer:** Use the platform's encoders through WebCodecs with Mediabunny for MP4, MOV and WebM, JavaScript writers for GIF, APNG and PNG sequences, and keep FFmpeg, if used at all, as a separate LGPL build without the GPL or nonfree switches. ProRes and transparent video need native work later. Status: demonstrated for licence modes and interface support, suspected for per-device codec presence, unverified for patent duties.

### Question 5. Tracking, stabilisation, rotoscoping, background removal

| Need | Library and licence | What it gives | Status |
|---|---|---|---|
| Point and planar tracking | OpenCV JavaScript build, Apache-2.0 | Corner detection, pyramidal optical flow, homography and affine estimation, enough to build point tracks and corner pin solves | Demonstrated that the functions are in the default build |
| Stabilisation | Built from the same functions; OpenCV's ready stabilisation module is in the contrib repository and not in the default JavaScript build | A smoothing step over tracked motion has to be written, or a custom build made | Demonstrated for where the module lives |
| Object trackers | One tracker class is listed in the default JavaScript build with its start and update methods commented out; more trackers are in contrib | Plan on a custom build or on tracking from optical flow | Demonstrated for the config; usability suspected |
| Rotoscoping assist | MediaPipe interactive segmenter, Apache-2.0; Segment Anything 2, Apache-2.0 repository | A mask from clicks. Carrying it across frames needs tracking or the video mode of the model | Demonstrated that the tasks exist; quality and speed unverified |
| Background removal | MediaPipe image segmenter, Apache-2.0 | Person and background masks per frame | Demonstrated that the task exists |
| Face, hand, pose tracking | MediaPipe landmarkers, Apache-2.0 | Landmarks per frame | Demonstrated that the tasks exist |
| Reference design | Natron's tracker over libmv and ceres | How markers become a transform. GPL, so reference only | Demonstrated |
| To avoid | `@imgly/background-removal`, AGPL-3.0 | | Demonstrated |

The 2D renderer provides none of this. The type definitions of `canvaskit-wasm` 0.42.0 hold no optical flow, tracking, stabilisation or segmentation interface; the only matches for those words are unrelated text and path functions (demonstrated). CanvasKit does accept a video frame as a texture source, which is how frames from WebCodecs can reach it (demonstrated in the same file).

- Observation: tracking and segmentation come from OpenCV and MediaPipe, both Apache-2.0, both with web builds.
- Source: `platforms/js/opencv_js.config.py` in OpenCV, `mediapipe/tasks/web/vision` in MediaPipe, `types/index.d.ts` in `canvaskit-wasm` 0.42.0.
- Interpretation: these features are a separate subsystem that reads frames and writes keyframes and masks into the document through commands. Model files must be stored locally and their terms read before use.
- What would disprove it: a spike showing that the default OpenCV JavaScript build is too slow or too large, or a model licence that forbids commercial use.

**Plain answer:** OpenCV for tracking and stabilisation maths, MediaPipe (and possibly Segment Anything 2) for masks; all Apache-2.0 code, model terms still to be read. The 2D renderer provides none of it. Status: demonstrated for availability and licences of the code, unverified for model terms, quality and speed.

### Question 6. 3D: is a separate engine the sensible route?

- Observation: CanvasKit is a 2D renderer. Its type definitions include 4 by 4 matrix helpers, a camera record for building a perspective matrix and flat vertex meshes, so layers can be turned and placed in perspective. A search of the same file found no scene, light or depth buffer interface; the only light it knows is the one used for drop shadows (demonstrated for what is present; the absences are suspected, from a word search).
- Source: `types/index.d.ts` in `canvaskit-wasm` 0.42.0; repository listings of three.js, Babylon.js and Filament.
- Interpretation: 2.5D, flat layers moved in space with a camera, can stay in the 2D renderer if layers are sorted by depth and do not intersect. True 3D needs a separate engine whose output is composited as a layer. Of the candidates, three.js (MIT) is the smallest commitment and has both WebGL and WebGPU renderers. Babylon.js (Apache-2.0) is written in TypeScript and already contains typed node editors and agent-facing servers worth studying for the node system. Filament suits a native shell later; its web package is two years behind.
- What would disprove it: a spike showing that a 3D engine's output cannot be shared with CanvasKit's graphics context without a slow copy per frame.

**Plain answer:** Yes. Keep 2.5D in the 2D renderer and add a separate 3D engine, three.js or Babylon.js, chosen by a spike that tests sharing frames with CanvasKit. Status: suspected.

### Not checked

- Nothing was installed, built or run. No test suite, benchmark or example was executed. Every statement about tests means only that test files exist.
- No baseline test was run for any candidate, because the audit is read-only.
- Natron: only file lists and a handful of headers were read. The `Gui/` code, the render pipeline, the bundled library licences and the separate OpenFX plugin repositories were not read.
- Glaxnimate: the tagged v0.6.0 tree, the web build's editing ability, audio support and the behaviour of the asset downloader. Only the git tree and the GitHub mirror data were used; issues and merge requests on the KDE site were not read.
- motion-canvas: the documentation site and the issue tracker, including any statement about its future.
- xyflow: performance with large graphs; the terms of the paid examples; a full search for dynamic code execution.
- rete: every plugin other than the engine; the documentation site; whether a recipe for reusable subgraphs exists.
- yjs: the 13.x source, the sync and storage provider packages, and the benchmark results.
- Additional candidates: functional claims come from readmes and listings. Loro's tree, Automerge's move support, ThorVG's Lottie coverage, LiteGraph's engine and Rive's editor terms were not read in source.
- Codecs: no device was tested. Which encoders each browser or web view offers on Windows, macOS and Linux, encoding of alpha through WebCodecs, and behaviour inside a desktop shell are all untested. Patent pool terms, Apple's terms for ProRes and the legal position of an application that only calls a platform encoder were not researched and need legal advice.
- Model licences for MediaPipe, Segment Anything 2 and any background removal model.
- Dock libraries: popout windows inside a desktop shell, placement and restore on a second monitor, keyboard access and touch.
- Sharing a graphics context or frames between CanvasKit and a 3D engine.
- Dependency vulnerability scans, since nothing was installed.
- The announced Remotion 5.0 licence change and the full text and price of the dockview commercial licence.
- The studio checker `verdict_check.py` expects one verdict per file in a five-question layout. This file follows the layout set for this audit instead: status words, no scores, the three tests per named candidate, four-part conclusions per question, recheck triggers. The checker was run on this file on 2026-12-07. It found no numeric score and found the three tests, the four parts, a status word and a recheck trigger. It reported four failures, all of them the missing headings of the five-question layout, which was not forced onto a file that covers many candidates.
