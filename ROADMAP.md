# Roadmap

Thirteen phases. Each has a goal, a scope taken from `FEATURE_REGISTRY.md`, and acceptance criteria that can be measured and run.
A phase is done when every criterion has been run and recorded, and the capabilities it delivered are marked Verified in the registry.

There are no dates here. Dates need the team and the pace, which is open question 3 in `DECISIONS.md`.

Order of work follows the brief: the VibeStack integration and one working design-to-application flow come first (Phases 0 to 2); the geometry, appearance and editing engines are built and verified next (Phases 3 and 4); advanced effects come only after them (Phase 7).

Numeric targets below are proposals. They are confirmed or changed in Phase 0 on a named reference machine, and the change is logged in `DECISIONS.md`.

**Status on 2026-12-07: planning complete, awaiting review. No application code written. Phase 0 has not started.**

| Phase | Name | Capabilities first delivered |
|---:|---|---:|
| 0 | Verification spikes | 0 |
| 1 | Document, commands, minimal canvas | 69 |
| 2 | End-to-end proof of concept | 46 |
| 3 | Geometry engine | 60 |
| 4 | Appearance engine | 48 |
| 5 | Interface design | 22 |
| 6 | Agents and visual version control | 18 |
| 7 | Effects engine and dithering | 63 |
| 8 | Typography | 13 |
| 9 | Research, Prototype, Motion and Test modes | 16 |
| 10 | Color management, import and export | 24 |
| 11 | Advanced creative tools, charts and 3D | 29 |
| 12 | Desktop shell, deployment, shared libraries | 4 |

## Phase 0: verification spikes

**Goal.** Turn every "pending spike" decision and every "unverified" finding into a fact, by running it. Throwaway probes only. No product code.

**Acceptance.**

1. On the reference Mac, with VibeStack pinned to an exact release: `vibestack doctor` reports nothing missing, and `pnpm check` ends `next: all green` on a fresh `create-vibestack` project. Versions and time recorded.
2. An agent run in a worktree: a new story is added to the template spec, the agent is started headless the way Studio starts it, no terminal input is given, and `vibestack check --json` run afterwards ends with `ok: true` or with review items only.
3. The baseline test from the research standards: five change requests, each done once with VibeStack's rules and check loop and once without. The defects each lets through are recorded.
4. A contract test for the `check --json` result shape passes against the pinned release.
5. CanvasKit probe, in the browser and headless in Node: (a) outline of a stroked path returns a path whose anchor points can be read and moved; (b) union of two overlapping circles has an area within 0.1 percent of the exact value; (c) an ordered-dither shader runs on a 2000 by 2000 layer at 30 frames a second or better; (d) a paragraph is shaped with a variable font and one OpenType feature switched on.
6. Lint spike: a workspace package that uses `requestAnimationFrame` sits beside a VibeStack-checked app with `pnpm check` and `pnpm lint` both green. If not, the two-workspace fallback is adopted and logged.
7. Layout engine: Taffy and Yoga each lay out a set of 50 flexbox and grid cases; the one closer to Chromium is chosen and the result logged.
8. An inline SVG with literal colors is added to the template app; what the lint does is recorded.
9. Structural merge probe: two branches that edit different nodes merge with no conflict; two that edit the same property of the same node report exactly one conflict.
10. `CLAUDE.md` is still tracked by git after `vibestack link`.
11. Every decision marked "Pending spike" in `DECISIONS.md` is Accepted or Replaced, with the evidence.

## Phase 1: document, commands, minimal canvas

**Goal.** The spine: one document model, one command system, a canvas a designer can draw on by hand, and a shell whose every control goes through the registry.

**Scope.** Shell (menus, control toolbar, tool rail with flyouts, layers and pages panels, inspector for geometry and single fill and stroke, command palette, context menus, resizable, dockable, collapsible panels). Tools: selection, direct selection, multi-selection, pen, line, rectangle, rounded rectangle, ellipse, move, rotate, scale, hand, zoom, point text. Frames and nested frames. Group, arrange, align, lock, hide. Undo and redo, transactions, persistent IDs, native project files, headless command line.

**Acceptance.**

1. A static test finds no code in `apps/workspace` that changes the document except by dispatching a command.
2. For every implemented command, over 1,000 random command sequences: apply then undo returns a document whose saved bytes equal the original.
3. Save then load then save gives identical bytes. The same document always saves to the same bytes.
4. IDs are unique, survive save and load, and a copy gets new IDs. Tested.
5. Every enabled menu item, shortcut and palette entry maps to a command that has tests. A test walks them all. Planned capabilities appear only under View, Show planned features.
6. On a 5,000-node document, pan and zoom hold a frame time of 20 milliseconds or less at the 95th percentile on the reference machine.
7. Zoom from 1 percent to 6,400 percent with no drawn position off by more than half a pixel.
8. Each command run through `packages/cli` gives the same document as the same command run in the interface.
9. Panel sizes, docking and collapsed state survive a restart.
10. The product's own `spec/` (transactions and undo) passes `vibestack check --frozen` in CI.

## Phase 2: end-to-end proof of concept

**Goal.** The proof the brief asks for: a designer creates or modifies a visual interface, attaches a user story, invokes VibeStack to implement it, previews the resulting application, and the relationship between design and implementation is preserved.

**Scenario.** A project made from the VibeStack starter template.

1. The designer draws or edits a frame by hand and changes one color token in the inspector.
2. She attaches a user story to the frame: an existing one, or a new one typed in the inspector, which is written into `spec/`.
3. She chooses Implement. A run starts in its own worktree. The drawer shows the agent's log and each check stage.
4. When the run stops, the host runs the check itself and starts the preview. The running app appears beside the frame.
5. Selecting the frame shows its story, the rules under it with their status, the files that implement it, the run and the commit. Selecting the story highlights the frame.
6. She accepts, or rejects.
7. She then moves an element in the frame. The frame is marked as ahead of its implementation.

**Acceptance.**

1. Steps 1 to 7 are completed without typing in a terminal.
2. The frame in step 1 is made by direct manipulation. During a build run no file under `design/` is changed by the agent; a test asserts it.
3. After acceptance, `vibestack check --frozen` exits 0 on `main`.
4. After acceptance, the trace graph holds at least one link of each kind: frame to story, story to rule, rule to check, story to code, node to code. Each link opens the thing it points to.
5. After a rejection, the commit of `main` is unchanged and `git status` is clean. Tested.
6. Editing a linked node after acceptance marks its implementation link stale within one second, and the mark clears after a new accepted run.
7. A token change in the inspector is refused with the reason when it breaks contrast, and otherwise appears in the running preview without a rebuild.
8. Every rule shown in the interface carries one of: proved, simulated, assumed, failing. The word "verified" is never shown for a rule that was only simulated.
9. An agent's attempt to edit `spec/lock.json` or to run accept is undone or blocked, and the run is marked failed. Tested with a scripted fake agent.
10. The whole flow is covered by one browser journey that cites its story.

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

**Scope.** Registry section 15 except shared libraries, interactive states and prototype connections; assets panel; customizable workspaces and shortcuts.

**Acceptance.**

1. Auto layout: over a corpus of 200 frames exported to HTML, every node's position in Chromium is within 1 pixel of its position on the canvas.
2. An override on an instance survives a change to the main component. A variant switch keeps overrides that still apply. Tested.
3. Every component in `catalog.json` appears in the Components panel with its props; binding a design component to one creates a trace link.
4. A variable or token change updates every bound node in one transaction and one undo step.
5. A path drawn inside a component is still editable with the direct selection tool inside an instance's main component.
6. A saved workspace restores panels exactly; a changed shortcut works and is shown in menus.

## Phase 6: agents and visual version control

**Goal.** Agents at scale, and versions a designer can see.

**Scope.** Design runs through agent tools, object, component and application scopes, parallel attempts, selective acceptance, conflicts, visual diff, object history, branch tools, counterexample view, pinned notes.

**Acceptance.**

1. Three parallel attempts at one story give three previews at once, and accepting one leaves the other two removable with no effect on `main`.
2. A design run can call only permitted commands; an attempt outside its permissions is refused and logged. Tested.
3. Every object an agent returns can be edited by hand with the ordinary tools. No flattened results.
4. Selective acceptance: accepting two of five changed objects merges exactly those two, and a check runs on the result.
5. The merge corpus (50 cases) reports every true conflict and no false one.
6. Any two commits of a frame can be shown side by side, overlaid, and as a list of changed properties.
7. Every transaction in the journal names its actor, command and, for agents, its run.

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

## Phase 9: Research, Prototype, Motion and Test modes

**Scope.** Registry section 19, interactive states and prototype connections, behaviors in the inspector, state graph, device preview, journeys by story. Research and Motion scopes are confirmed first (open questions 9 and 10).

**Acceptance.**

1. A research note can be linked to a story and is listed under that story as evidence.
2. A prototype flow of five frames plays in the workspace; an interaction bound to a specified event is enabled only when the application's rules allow that event.
3. Motion criteria are written when the scope is confirmed.
4. Test mode lists every story with its journeys, check stages and last result.
5. The same six modes show the same document: a change in one is visible in the others with no export or sync step.

## Phase 10: color management, import and export

**Scope.** Registry sections 14 and 20 not yet delivered.

**Acceptance.**

1. Conversions among RGB, HSL, HSV, HEX, CMYK, Lab and OKLCH round-trip within stated tolerances against reference values.
2. Recolor, harmonies and palette extraction each pass a test set.
3. A document carries a color profile; print and screen previews differ as the profiles predict.
4. Each export format opens in a reference reader; PNG, JPEG, WebP and TIFF at 1x, 2x and 3x; transparent backgrounds preserved; batch export of 50 artboards completes.
5. PDF and SVG output keep vectors editable.
6. Three written evaluations exist, for AI, PSD and Figma, each stating format availability, licensing, feasibility and a recommendation.

## Phase 11: advanced creative tools, charts and 3D

**Scope.** Liquify tools, puppet warp, envelope, live paint, image trace, shaper, flare, perspective grid, dimensioning, symbol tools, charts, 3D and materials.

**Acceptance.** Written per tool when the phase is planned in detail. Each tool meets the Phase 1 command standards and returns editable results.

## Phase 12: desktop shell, deployment, shared libraries

**Scope.** Desktop application, deployment plan and run, remote boxes, shared libraries.

**Acceptance.**

1. The desktop application installs and opens a project on the supported systems, with rendering identical to the reference images.
2. Deployment is started by a person, shows the plan first, and reports the live address.
3. A library published from one project updates instances in another after the designer accepts the update.

## Changing this roadmap

A capability moves between phases only with a dated line in `DECISIONS.md` and the matching change in `FEATURE_REGISTRY.md`. Nothing is dropped from a phase silently.
