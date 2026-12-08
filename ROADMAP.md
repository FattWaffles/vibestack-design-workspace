# Roadmap

Nineteen phases, 0 to 18. Each has a goal, a scope taken from `FEATURE_REGISTRY.md`, and acceptance criteria that can be measured and run.
A phase is done when every criterion has been run and recorded, and the capabilities it delivered are marked Verified in the registry.

There are no dates here. Dates need the team and the pace, which is open question 3 in `DECISIONS.md`.

Order of work: the VibeStack integration, the approved workspace and one working flow from research to running application come first (Phases 0 to 2). The geometry, appearance and editing engines are built and verified next (Phases 3 and 4). Advanced effects come only after them (Phase 7). Motion, nodes, compositing, media and 3D follow (Phases 13 to 17), on a document that carries their data from Phase 1. The product is designed for the whole vision and built and verified one phase at a time.

Phases 0 to 12 keep the numbers and acceptance criteria they had before the master amendment of 2026-12-07. The amendment renamed Phase 1, widened Phases 1, 2, 5, 6 and 9, added capabilities to Phases 3, 4, 7, 10 and 12, and added Phases 13 to 18. The capabilities added to Phases 3 to 7, 10 and 12 are counted in the table at the top of `FEATURE_REGISTRY.md`. They belong to the scope of their phase and are accepted by the acceptance text of their registry rows, also where a scope paragraph below does not name them. Criterion 6 of Phase 10 was widened from three evaluations to five and criterion 7 was added to it. Criterion 7 of Phase 5 and criteria 8 to 13 of Phase 6 were added and are marked as proposed.

Numeric targets below are proposals. They are confirmed or changed on a named reference machine, and the change is logged in `DECISIONS.md`.

**Status on 2026-12-07: Phase 0 has been run and waits for Josie's review (`PHASE_0_REPORT.md`). No product code is written. Phase 1 does not start before the review.**

| Phase | Name | Capabilities first delivered |
|---:|---|---:|
| 0 | Verification | 0 |
| 1 | Workspace foundation | 173 |
| 2 | End-to-end proof of concept | 129 |
| 3 | Geometry and vector editing | 75 |
| 4 | Appearance | 52 |
| 5 | Interface design, components, layout, design systems | 51 |
| 6 | Agents and visual version control | 70 |
| 7 | Effects and dithering | 68 |
| 8 | Typography | 13 |
| 9 | Research, prototype and test workspaces | 46 |
| 10 | Color, import and export, interoperability | 31 |
| 11 | Advanced creative tools, charts and 3D | 30 |
| 12 | Desktop shell, deployment, shared libraries | 8 |
| 13 | Motion foundation: compositions, timeline, keyframes, graph editor | 79 |
| 14 | Node editor, expressions, synchronized motion editing | 158 |
| 15 | Motion effects, compositing, shape and type animation | 112 |
| 16 | Media: audio, video, render queue, video export | 62 |
| 17 | Tracking, 2.5D, 3D and materials | 41 |
| 18 | Collaboration | 1 |
| | Total | 1,199 |

The counts come from `FEATURE_REGISTRY.md` as generated on 2026-12-07: 412 capabilities from before the master amendment, all kept, and 787 added by it.

## Phase 0: verification

**Goal.** Turn every "pending spike" decision and every "unverified" finding into a fact, by running it. Throwaway probes only. No product code. The master amendment added repository audits, a local infrastructure audit, an agent harness audit and seventeen points to verify by experiment.

**Result, 2026-12-07.** Run on one Apple M3 Pro with 18 GB. The full account, with failed experiments, is `PHASE_0_REPORT.md`. Evidence is under `experiments/phase0/`.

The seventeen points of the amendment:

| Point | Result |
|---|---|
| 1. VibeStack v0.4.0 runs locally | Demonstrated. Doctor exit 0 with one advisory and, in a second run, one warning about the worktree hook, first full check all green in 69.5 s |
| 2. A minimal specification can be generated and verified | Demonstrated. One story became eight rules with a model; nine proof obligations proved |
| 3. An external coding agent can implement it | Demonstrated. Claude Code headless, 346 s, 81 turns |
| 4. Implementation runs in an isolated worktree | Demonstrated for running in a worktree. No write by the agent in the event stream targeted a path outside it; the boundary itself is unverified, because no write outside was attempted and the host did not check outside |
| 5. The application can be previewed | Demonstrated. Ran in a browser, behaved as the rules say in the cases tried by hand (five notes added, a sixth refused, one removed), and embedded in the canvas panel |
| 6. Rendering supports the foundational creative operations | Demonstrated for 16 checks. Four gaps in CanvasKit need other libraries |
| 7. Design objects serialize and restore | Demonstrated |
| 8. Persistent relationships connect design, specification and code | Demonstrated, in the probe and on the real agent output |
| 9. Agent execution does not block the creative interface | Demonstrated in the host process and, with a synthetic stream, in a browser. Not yet in one integrated application |
| 10. Research and design objects share a document schema | Demonstrated |
| 11. Animation properties exist without their editor | Demonstrated |
| 12. The document holds compositions and nested timelines | Demonstrated |
| 13. A typed node graph evaluates a simple animation | Demonstrated |
| 14. Timeline and node editing work on compatible data | Demonstrated at the data level. No editors exist yet |
| 15. Existing agent infrastructure can be reused | Demonstrated for Claude Code as a driver. Reuse of Josie's own code is identified, not run |
| 16. The architecture supports the approved layout | Demonstrated, except detaching a panel to its own window |
| 17. The architecture does not prevent future professional capabilities | An assessment, not an experiment. Suspected. Reasons in the report |

The eleven criteria written before the amendment:

| Criterion | Result |
|---|---|
| 1. On the reference Mac, with VibeStack pinned to an exact release: `vibestack doctor` reports nothing missing, and `pnpm check` ends `next: all green` on a fresh `create-vibestack` project. Versions and time recorded. | Demonstrated |
| 2. An agent run in a worktree: a new story is added to the template spec, the agent is started headless the way Studio starts it, no terminal input is given, and `vibestack check --json` run afterwards ends with `ok: true` or with review items only. | Demonstrated |
| 3. The baseline test from the research standards: five change requests, each done once with VibeStack's rules and check loop and once without. The defects each lets through are recorded. | Not run |
| 4. A contract test for the `check --json` result shape passes against the pinned release. | Partly. The shape was read by the host on three runs; no standing test exists yet |
| 5. CanvasKit probe, in the browser and headless in Node: (a) outline of a stroked path returns a path whose anchor points can be read and moved; (b) union of two overlapping circles has an area within 0.1 percent of the exact value; (c) an ordered-dither shader runs on a 2000 by 2000 layer at 30 frames a second or better; (d) a paragraph is shaped with a variable font and one OpenType feature switched on. | Partly. Outline and Booleans demonstrated (Booleans by point membership, not by area). The dither shader matched the reference but its frame rate on a large layer was not measured. Paragraph shaping ran; variable fonts and OpenType features were not tried |
| 6. Lint spike: a workspace package that uses `requestAnimationFrame` sits beside a VibeStack-checked app with `pnpm check` and `pnpm lint` both green. If not, the two-workspace fallback is adopted and logged. | Partly. The conflict is demonstrated: the lint refused canvas code. Coexistence in separate packages is not tested. Decision 40 follows |
| 7. Layout engine: Taffy and Yoga each lay out a set of 50 flexbox and grid cases; the one closer to Chromium is chosen and the result logged. | Not run |
| 8. An inline SVG with literal colors is added to the template app; what the lint does is recorded. | Partly. A literal color in a style was refused; an inline SVG was not tried |
| 9. Structural merge probe: two branches that edit different nodes merge with no conflict; two that edit the same property of the same node report exactly one conflict. | Not run |
| 10. `CLAUDE.md` is still tracked by git after `vibestack link`. | Partly. See decision 20 |
| 11. Every decision marked "Pending spike" in `DECISIONS.md` is Accepted or Replaced, with the evidence. | Partly. 8 and 9 are candidates with evidence, 13 is replaced by 40, 11 is still pending |

Of what was not run, the baseline test, the Taffy against Yoga comparison, the structural merge probe and the coexistence part of the lint spike are open tasks in `HANDOFF.md`. These items from the two tables above and from `PHASE_0_REPORT.md`, sections 3 and 17, have no task there yet and wait for Josie's decision to run them or move them: `vibestack init` on a throwaway existing repository outside this one, including what it does to a tracked `CLAUDE.md` (criterion 10); a standing contract test for `check --json` (criterion 4); the Boolean area comparison and the dither shader's frame rate on a large layer (criterion 5); a paragraph shaped in CanvasKit with a variable font and one OpenType feature (criterion 5), which the glyph outlines task touches only as a comparison; an inline SVG with literal colors under the lint (criterion 8); audio, tracking and 3D of any kind; the driver's operating system sandbox or a stricter permission mode; a sandboxed preview iframe; a run of Josie's own reusable code (point 15). Phase 0 closes when Josie has reviewed the report and the open items are either run or moved, by her decision, into a later phase.

## Phase 1: workspace foundation

**Goal.** The spine: one document model, one command system, a canvas a designer can draw on by hand, and a shell whose every control goes through the registry.

**Renamed and widened 2026-12-07.** Was "document, commands, minimal canvas". The amendment asks for the approved application shell in this phase: top menus, contextual toolbar, retractable project explorer, creative tool rail, layers and components panel, canvas, inspector, agent window, bottom timeline and node workspace, project persistence and the shared command infrastructure. Panels whose capabilities come later are present, labelled with their status, and show no working-looking controls. The document schema carries animation channels, compositions, node graphs and research objects from the start, as data, so later phases add editors, not a new format.

**Scope.** Shell (menus, control toolbar, tool rail with flyouts, layers and pages panels, inspector for geometry and single fill and stroke, command palette, context menus, resizable, dockable, collapsible panels). Tools: selection, direct selection, multi-selection, pen, line, rectangle, rounded rectangle, ellipse, move, rotate, scale, hand, zoom, point text. Frames and nested frames. Group, arrange, align, lock, hide. Undo and redo, transactions, persistent IDs, native project files, headless command line.

**Acceptance.**

1. A static test finds no code in `apps/workspace` that changes the document except by dispatching a command.
2. For every implemented command, over 1,000 random command sequences: apply then undo returns a document whose saved bytes equal the original.
3. Save then load then save gives identical bytes. The same document always saves to the same bytes.
4. IDs are unique, survive save and load, and a copy gets new IDs. Tested.
5. Every enabled menu item, shortcut and palette entry maps to a command that has tests. A test walks them all. Planned menu items, shortcuts and palette entries appear only under View, Show planned features. The approved panels and the bottom tabs are always present in the default arrangement and show their status (criterion 16).
6. On a 5,000-node document, pan and zoom hold a frame time of 20 milliseconds or less at the 95th percentile on the reference machine.
7. Zoom from 1 percent to 6,400 percent with no drawn position off by more than half a pixel.
8. Each command run through `packages/cli` gives the same document as the same command run in the interface.
9. Panel sizes, docking and collapsed state survive a restart.
10. The product's own `spec/` (transactions and undo) passes `vibestack check --frozen` in CI.
11. At window widths of 1440, 1728 and 1920 the columns sit in the approved order (explorer, tool rail, layers, canvas, inspector, agent window), menus and contextual toolbar on top, the bottom area under the canvas. A test reads the positions.
12. With the explorer collapsed to its rail the tool rail is still visible and usable. Tested.
13. Canvas, inspector, timeline and agent window are visible together at 1440 by 900. Tested.
14. Crash recovery: the process is killed at random during 1,000 edits; after restart no acknowledged transaction is missing.
15. Autosave never blocks drawing: frame time at the 95th percentile is the same with autosave on and off, within 2 milliseconds.
16. A test walks every panel and menu: a control is enabled only if its capability is Implemented or Verified; everything else shows its status.
17. A project file that holds animation channels, a composition, a node graph and research objects loads and saves to identical bytes, although no editor for them exists yet.
18. Projects, nested folders and pages can be created, renamed, reordered, duplicated and searched in the explorer, and the state of the explorer survives a restart.

## Phase 2: end-to-end proof of concept

**Goal.** The proof the brief asks for: a designer creates or modifies a visual interface, attaches a user story, invokes VibeStack to implement it, previews the resulting application, and the relationship between design and implementation is preserved.

**Scenario.** Widened 2026-12-07 to the amendment's section 33. The generated application is its own repository made from the VibeStack starter template (decision 38).

1. The designer creates a project and organizes its folders in the explorer.
2. She creates a research page and puts notes, a connector and one piece of evidence on it.
3. She creates a design page and copies the research objects onto it. They stay editable.
4. She draws an application frame by hand and changes one color token in the inspector.
5. She attaches a user story to the frame: an existing one, or a new one typed in the inspector, which is written into `spec/`. She links the evidence to the story.
6. She assigns an agent to the frame from the agent window. A run starts in its own worktree. The agent window shows state, tool activity, check stages, tokens and cost.
7. She keeps designing on the canvas while the agent works.
8. When the run stops, the host runs the check itself and starts the preview. The running application appears beside the frame.
9. She inspects the changes. Selecting the frame shows its story, the rules under it with their status, the evidence, the files that implement it, the run and the commit. Selecting the story highlights the frame.
10. She accepts, or rejects.
11. She then moves an element in the frame. The frame is marked as ahead of its implementation.

**Acceptance.**

1. Steps 1 to 11 are completed without typing in a terminal.
2. The frame in step 4 is made by direct manipulation. During a build run no file under `design/` is changed by the agent; a test asserts it.
3. After acceptance, `vibestack check --frozen` exits 0 on `main`.
4. After acceptance, the trace graph holds at least one link of each kind: frame to story, story to rule, rule to check, story to code, node to code. Each link opens the thing it points to.
5. After a rejection, the commit of `main` is unchanged and `git status` is clean. Tested.
6. Editing a linked node after acceptance marks its implementation link stale within one second, and the mark clears after a new accepted run.
7. A token change in the inspector is refused with the reason when it breaks contrast, and otherwise appears in the running preview without a rebuild.
8. Every rule shown in the interface carries one of: proved, simulated, assumed, failing. The word "verified" is never shown for a rule that was only simulated.
9. An agent's attempt to edit `spec/lock.json` or to run accept is undone or blocked, and the run is marked failed. Tested with a scripted fake agent.
10. The whole flow is covered by one browser journey that cites its story.
11. The research objects copied in step 3 have new ids, record where they came from, and their text can still be edited. Tested.
12. During the run of step 6, sixty designer commands a second keep the 99th percentile of command time under 5 milliseconds and the 95th percentile of frame time under 20 milliseconds, measured in the one integrated application. Phase 0 measured 0.42 and 25 milliseconds in separate probes.
13. The run can be started, watched and stopped from the agent window, and its state is still there after a restart.
14. The evidence linked in step 5 is listed under the story and under the frame, marked as observed or inferred.
15. A change made to the code after acceptance marks the frame's implementation link stale, and the designer's frame is not changed.

## Phase 3: geometry engine

**Goal.** Real vector editing. Everything that returns geometry returns geometry a person can edit.

**Scope.** Registry sections 3 to 6 and 9 and the geometry rows of section 11: the remaining selection and drawing tools, reflect, shear, free and perspective transform, reshape, eraser, scissors, knife, shape builder, join, split, compound paths, the four Booleans and the five pathfinder operations, simplify, offset, outline stroke, anchor commands, rulers, guides, smart guides, snapping, measurement, SVG import and export.

**Acceptance.**

1. Outline Stroke returns path nodes that the direct selection tool edits. Over a corpus covering every cap, join, miter limit and dash, the outlined area differs from a high-resolution rendering of the stroke by 0.5 percent or less.
2. Booleans, over 10,000 random pairs of shapes: area of union equals area of A plus area of B minus area of intersection, within 0.1 percent; results have no self-intersection; the same input gives the same output.
3. Offset Path: over the corpus, no point of the result is further than 0.25 units from the true offset curve.
4. Simplify: the result never deviates from the input by more than the given tolerance and never has more anchors.
5. SVG export then import returns every anchor within 0.001 units.
6. Every command in scope passes the Phase 1 undo and headless tests.
7. Snapping and smart guides place an object exactly on its target, to zero error, in the test set.

## Phase 4: appearance engine

**Goal.** Ordered, non-destructive appearance at object, group, fill and stroke level, and the commands that expand it.

**Scope.** Registry section 12, and from section 11: expand, expand appearance, rasterize, masks, blends, pattern and gradient mesh creation; brushes, eyedropper, width tool, graphic styles.

**Acceptance.**

1. A node with three fills and two strokes renders in stack order and matches its reference image within the stated tolerance.
2. Stroke alignment, caps, joins, miter limit, dashes and arrowheads each match reference images across the corpus.
3. Expand Appearance on each supported appearance leaves no live appearance item, returns only plain paths or images, and renders within tolerance of the live original.
4. Linear, radial, conic, freeform and mesh gradients render; each supports many color and opacity stops; RGB and perceptual interpolation give measurably different, correct midpoints against computed values.
5. Removing every appearance item returns the node to its original rendering exactly.
6. A graphic style applied to ten objects updates all ten when edited.

## Phase 5: interface design

**Goal.** The structured side: layout, components, variables, tokens.

**Scope.** Registry section 15 except shared libraries, interactive states and prototype connections; assets panel; customizable workspaces and shortcuts. Widened 2026-12-07: responsive layouts, and the Phase 5 rows of registry sections 22 (explorer sorting, filtering, favorites, pinned pages, project duplication), 26 (components, instances, variants, component properties, libraries, assets, variables and styles in the layers panel), 28 (inspector sections for auto layout, flexbox, grid, constraints, responsive behavior, layout grids, spacing, variables and component properties) and 56.

**Acceptance.**

1. Auto layout: over a corpus of 200 frames exported to HTML, every node's position in Chromium is within 1 pixel of its position on the canvas.
2. An override on an instance survives a change to the main component. A variant switch keeps overrides that still apply. Tested.
3. Every component in `catalog.json` appears in the Components panel with its props; binding a design component to one creates a trace link.
4. A variable or token change updates every bound node in one transaction and one undo step.
5. A path drawn inside a component is still editable with the direct selection tool inside an instance's main component.
6. A saved workspace restores panels exactly; a changed shortcut works and is shown in menus.
7. Responsive behavior (proposed 2026-12-07): a frame resized to three stated widths keeps every constraint and auto layout rule, and each node's position matches the same layout in Chromium within 1 pixel at each width.

## Phase 6: agents and visual version control

**Goal.** Agents at scale, and versions a designer can see.

**Scope.** Design runs through agent tools, object, component and application scopes, parallel attempts, selective acceptance, conflicts, visual diff, object history, branch tools, counterexample view, pinned notes. Widened 2026-12-07: the Phase 6 rows of registry sections 29, 59, 60 and 61: task delegation and dependencies, task queues, model routing and stacking, a second provider adapter, project and scoped memory, tool registration, MCP integration, skills and plugins, checkpointing, pause, resumption and checkpoint recovery, error recovery, evaluation, visual output comparison, agent creation and configuration, team conversations, the roles first delivered here, and configurable approval policies.

**Acceptance.**

1. Three parallel attempts at one story give three previews at once, and accepting one leaves the other two removable with no effect on `main`.
2. A design run can call only permitted commands; an attempt outside its permissions is refused and logged. Tested.
3. Every object an agent returns can be edited by hand with the ordinary tools. No flattened results.
4. Selective acceptance: accepting two of five changed objects merges exactly those two, and a check runs on the result.
5. The merge corpus (50 cases) reports every true conflict and no false one.
6. Any two commits of a frame can be shown side by side, overlaid, and as a list of changed properties.
7. Every transaction in the journal names its actor, command and, for agents, its run.
8. Proposed 2026-12-07. A queue of five tasks with stated dependencies starts each task only after the tasks it depends on have finished, and a failed task holds back only the tasks that depend on it. Tested with a scripted fake agent.
9. Proposed 2026-12-07. A run uses the model its role or assignment names, a stacked run uses two models in their stated parts, and the run record names every model used. A second provider's driver passes the same driver contract tests as the first.
10. Proposed 2026-12-07. A run that is paused and resumed, and a run recovered from a checkpoint after its process is killed, each reach review without repeating work done before the pause or checkpoint. Tested.
11. Proposed 2026-12-07. Each role first delivered in this phase is a saved configuration; a run in that role on its reference task is refused every command outside the role's allowed commands, and its output is editable.
12. Proposed 2026-12-07. A policy changed by a person (a class set to ask or to refuse) takes effect on the next run, and an agent's attempt to change a policy is refused. Tested.
13. Proposed 2026-12-07. Memory written by one run is available to a later run in the same scope and to no run outside that scope. Tested.

## Phase 7: effects engine and dithering

**Goal.** The modular effect system, after the engines beneath it are verified.

**Scope.** Registry section 13 except 3D; repetition and objects along a path; gradient dithering.

**Acceptance.**

1. Each effect can be added, reordered, hidden and removed; removing it restores the original rendering exactly.
2. The same parameters and seed give identical pixels on the CPU reference path on two different machines.
3. Each dithering algorithm (Bayer, Floyd-Steinberg, Atkinson, random, blue-noise) matches a reference implementation pixel for pixel on the CPU path for a set of test images.
4. Dithering applies, without changing the object, to a vector object, an image, a gradient, a group and a whole artboard. One test each.
5. Live preview: Bayer, blue-noise and random hold 30 frames a second on a 2000 by 2000 layer; Floyd-Steinberg and Atkinson update within 150 milliseconds.
6. Palette controls work: monochrome, multicolor, custom mapping, bit depth, pixel size, threshold, intensity, seed, pattern scale. One test each.
7. `effect.dither.apply` and `effect.dither.update` are callable by an agent and by a person and give the same result.
8. Expand Appearance on a dithered object returns an image at the chosen resolution.

## Phase 8: typography

**Scope.** Registry section 8 beyond point text.

**Acceptance.**

1. Area text, vertical text and text on a path lay out and reflow on edit.
2. Variable font axes and OpenType features can be set per range; ligatures, kerning, tracking and leading change measured glyph positions as the font tables say.
3. Text threads across three frames and reflows when the first is resized.
4. Text wraps around an object.
5. `text.createOutlines` returns paths that match the glyph outlines exactly and are editable.

## Phase 9: research, prototype and test workspaces

**Changed 2026-12-07.** Modes are now workspace presets (decision 24). Motion moved to Phases 13 to 16, where the amendment gives it its full scope. Research is widened to the amendment's section 10.

**Scope.** The research and prototype rows of the registry, interactive states and prototype connections, behaviors in the inspector, state graph, device preview, journeys by story. Research: whiteboarding, sticky notes, connectors, mind maps, flowcharts, affinity mapping, user journeys, service blueprints, personas, information architecture, competitive analysis, interview notes, transcripts, repositories, evidence, citations, synthesis, hypotheses, prioritization, voting, annotations.

**Acceptance.**

1. A research note can be linked to a story and is listed under that story as evidence.
2. A prototype flow of five frames plays in the workspace; an interaction bound to a specified event is enabled only when the application's rules allow that event.
3. Motion criteria are in Phases 13 to 16.
4. Test mode lists every story with its journeys, check stages and last result.
5. Every workspace preset shows the same document: a change made under one is there under the others with no export or sync step, and the default layout can be restored from any preset.
6. Evidence carries its source, locator and quote, and is marked observed or inferred. A research agent's output is refused by the command if it has no source. Tested.
7. Every research object type in the scope can be created on any page, including a production design page, and copied between pages. Tested for each type.
8. From a story, the designer reaches its evidence, its frames, its code, its tests and the last check result in one step each.

## Phase 10: color management, import and export

**Scope.** Registry sections 14 and 20 not yet delivered, and the rows of section 55 placed in Phase 10: the AEP and Blender evaluations, the three export kinds and the rule against promising lossless conversion.

**Acceptance.**

1. Conversions among RGB, HSL, HSV, HEX, CMYK, Lab and OKLCH round-trip within stated tolerances against reference values.
2. Recolor, harmonies and palette extraction each pass a test set.
3. A document carries a color profile; print and screen previews differ as the profiles predict.
4. Each export format opens in a reference reader; PNG, JPEG, WebP and TIFF at 1x, 2x and 3x; transparent backgrounds preserved; batch export of 50 artboards completes.
5. PDF and SVG output keep vectors editable.
6. Five written evaluations exist, for AI, PSD, AEP, Figma and Blender, each stating format availability, licensing, feasibility and a recommendation.
7. Every export names its kind (editable export, rendered output or executable application) and states before it runs what it cannot carry. The full table per format and platform follows in Phase 16.

## Phase 11: advanced creative tools, charts and 3D

**Scope.** Liquify tools, puppet warp, envelope, live paint, image trace, shaper, flare, perspective grid, dimensioning, symbol tools, charts, and the nine 3D rows of registry section 13 as effects on vector objects (extrusion, beveling, revolving, inflation, lighting, material properties, texture mapping, camera positioning, perspective). The 3D engine, scenes and imported assets are Phase 17. Whether these nine effects need the separate engine of decision 34 is unverified. The written evaluation `three.evaluateSeparateEngine` settles it: the registry moved that row from Phase 17 to this phase on 2026-12-07 so that it comes before the first 3D rows (decision 34).

Proposed 2026-12-07, waiting for Josie's review like decision 34 itself: if the nine effects do need that engine, its adapter (`packages/three`) is brought forward to this phase, and the wider 2.5D, 3D and materials work stays in Phase 17. The procedural graphics of the amendment's section 33 are delivered by the procedural geometry nodes of Phase 14 and the procedural effects of Phase 15.

**Acceptance.** Written per tool when the phase is planned in detail. Each tool meets the Phase 1 command standards and returns editable results.

## Phase 12: desktop shell, deployment, shared libraries

**Scope.** Desktop application, deployment plan and run, remote boxes, shared libraries.

**Acceptance.**

1. The desktop application installs and opens a project on the supported systems, with rendering identical to the reference images.
2. Deployment is started by a person, shows the plan first, and reports the live address.
3. A library published from one project updates instances in another after the designer accepts the update.

## Phase 13: motion foundation

**Goal.** Compositions, a layer timeline, keyframes and a graph editor, as editors over the animation data the document has carried since Phase 1.

**Scope.** The composition, timeline, keyframe and graph editor sections of the registry. The timeline docks under the canvas.

**Acceptance.**

1. A composition with 100 layers and 1,000 keyframes plays in the canvas at 30 frames a second with at most 1 percent of frames late on the reference machine.
2. A property keyed from the inspector and the same property keyed from the timeline give identical saved bytes.
3. For 1,000 random combinations of layer start, stretch and time remap across three levels of nesting, sampled values equal the reference evaluator within one part in a billion.
4. Editing a curve in the graph editor and reading the keyframe back gives the same curve; the speed graph equals the numeric derivative of the value graph within 0.1 percent.
5. Trim, split, duplicate and sequence: each followed by undo returns identical saved bytes.
6. Scrubbing the 100 layer composition shows the new frame within 50 milliseconds at the 95th percentile.
7. Linear, Bezier, hold, automatic Bezier and roving interpolation each have property tests; moving a motion path point on the canvas changes the spatial keyframe and nothing else.
8. A composition placed on another page, or inside another composition, keeps its id and plays the same.

## Phase 14: node editor, expressions, synchronized motion editing

**Goal.** A node editor with a real engine, a safe expression language, and four editors that never overwrite each other.

**Scope.** The node editor, node category, node engine, expression and synchronized editing sections of the registry.

**Acceptance.**

1. For 10,000 random valid graphs the engine's result equals a reference interpreter. No random invalid connection (wrong type, second connection into one input, cycle) is ever accepted.
2. In 1,000 random graphs, changing one parameter re-evaluates only the nodes downstream of it, by count.
3. A 1,000 node graph answers one changed input in 4 milliseconds or less on the reference machine.
4. Every node in the Add Node menu is Implemented, has a test, and has a command. A test walks the menu.
5. A fuzz of 100,000 expressions never reaches a host object, a file, the network or a process, and none runs past its cost limit.
6. Wiggle, loop, value at time, linear interpolation, easing, property linking, conditional behavior and seeded randomness each have a test and, where feasible, a node equivalent with the same output.
7. The scenario of the amendment's section 13 passes as one journey: create a keyframe, ease it in the graph editor, drive the property through nodes, modify it by an expression, inspect the value, preview, assign an agent, review its alternative. The saved file still holds every source.
8. Every command that edits a value another source overrides returns that fact, and the inspector names the source that decides. Tested for each pair of sources.
9. A graph with a cycle is refused with the cycle shown, unless the cycle passes through a previous-frame node.

## Phase 15: motion effects, compositing, shape and type animation

**Goal.** The effect families of the amendment's section 15, compositing, and procedural shape and text animation, each also reachable as nodes.

**Scope.** The effects and compositing, shape animation and type animation sections of the registry.

**Acceptance.**

1. Every effect has a reference image test on the CPU path, and its GPU result differs by a barely visible amount or less on at least 99.9 percent of pixels.
2. Every effect parameter can be animated through a channel, and the effect gives identical output as a stack item and as a node.
3. Track mattes, adjustment layers and feathered animated masks each have reference tests.
4. Every shape animation operator returns editable geometry at any time, and the result at a time can be expanded to plain paths.
5. Changing the text of a layer with per-character animation keeps the animation; the text is still text. Tested.
6. No effect is dropped on export or implementation without a line in the export report. Tested with one unsupported effect per exporter.

## Phase 16: media, audio, render queue and video export

**Goal.** Bring audio and video in, analyse them, and render compositions out, without blocking the interface.

**Scope.** The audio and media and the rendering and export sections of the registry. Codec routes follow decision 33.

**Acceptance.**

1. For three reference clips, 1,000 random seeks each return exactly the requested frame.
2. Waveforms line up with audio within one frame; audio scrubs.
3. A batch of three compositions renders in the background while the designer edits: frame time at the 95th percentile stays under 20 milliseconds, a cancel takes effect within one second, and a log is kept for each job.
4. Rendering a deterministic composition twice gives identical frames, by hash.
5. A published table lists every format of the amendment's section 19 for each platform as editable export, rendered output or executable application, with what is lost. Nothing is called lossless that is not.
6. The same audio file always produces the same amplitude and frequency band channels, and a property driven by them plays in time.
7. The media cache stays under its set size, proxies are generated in the background, and a moved file can be relinked.
8. A written codec evaluation exists: the licence and patent position of each codec, a tested table of what each platform and shell offers, the fallback, and the legal reading done before any build is distributed.

## Phase 17: tracking, 2.5D, 3D and materials

**Goal.** Motion tracking and a 3D engine beside the 2D renderer, behind their own interfaces (decision 34).

**Scope.** The tracking and video processing and the 2.5D, 3D and materials sections of the registry. Full Blender modeling and simulation parity is not an MVP requirement.

**Acceptance.**

1. Point and planar tracks on three reference clips stay within 2 pixels root mean square of the known positions.
2. A tracked position can drive any compatible property through a channel, and tracked data can be exported.
3. 2.5D layers under an animated camera match the analytic projection within half a pixel.
4. An imported glTF asset renders with a material whose roughness and metallic values are driven by a node graph, and the result is a layer in a 2D composition.
5. Extruding, bevelling or revolving a vector path gives a mesh that follows later edits to the path.
6. The cost of passing a frame between the 3D engine and the 2D renderer is measured and stated.

## Phase 18: collaboration

**Goal.** More than one person in the same project, on the local-first document.

**Scope.** The collaboration rows of the registry. The storage rules of decision 26 were kept from Phase 1 so that this phase adds a layer and does not replace the document.

**Acceptance.**

1. For 10,000 random interleavings of edits by two clients, both end with identical saved bytes.
2. Two edits of the same property at once resolve by one stated rule, and both people are shown what happened.
3. No interleaving of moves in the tree produces a cycle or loses a node.
4. Edits made offline merge on reconnection; undo affects only the person's own edits.
5. A project made before this phase opens and saves without change.

## Changing this roadmap

A capability moves between phases only with a dated line in `DECISIONS.md` and the matching change in `FEATURE_REGISTRY.md`. Nothing is dropped from a phase silently.
