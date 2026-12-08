# Architecture

How the product is built: the modules, the canonical data model, the command system, the rendering engine, versions, and the standards for tests and Git.
It is designed for the whole product in `PRODUCT_SPEC.md` and built in the phases of `ROADMAP.md`. Every choice here is a proposal until reviewed; the reasons are in `DECISIONS.md`.

## 1. Shape of the system

Three layers. The interface never touches files, git or processes. The engines never know about VibeStack. One adapter knows VibeStack.

```mermaid
flowchart TB
  subgraph UI["Workspace interface (browser page, later a desktop shell)"]
    menus["Menus, toolbars, palette, context menus, shortcuts"]
    canvas["Canvas view"]
    panels["Left panels, inspector, bottom drawer"]
  end
  subgraph CORE["Core (runs in the page and headless in Node)"]
    cmd["Command registry and dispatcher"]
    doc["Document store: nodes, transactions, undo"]
    eng["Engines: geometry, appearance, effects, text, layout, color"]
    ren["Renderer"]
    trace["Trace graph"]
  end
  subgraph HOST["Local host process (Node)"]
    vcs["Git: branches, worktrees, snapshots, merge"]
    agents["Agent runs and drivers"]
    adapter["VibeStack adapter"]
    prev["Preview servers"]
  end
  menus --> cmd
  panels --> cmd
  canvas --> cmd
  cmd --> doc
  doc --> eng --> ren --> canvas
  doc --> trace
  cmd <--> HOST
  agents --> cmd
  adapter --> VS["vibestack command line, spec files, tokens, catalog, prototype"]
  agents --> CLI["claude or codex command line, in a worktree"]
```

## 2. Modules

Each is a workspace package with one job and a narrow interface. Listed with the phase that first needs it.

| Package | Job | Phase |
|---|---|---:|
| `packages/document` | Schema, persistent IDs, the node store, transactions, undo and redo, deterministic save and load, structural diff and merge | 1 |
| `packages/commands` | The command registry, parameter validation, dispatch, permissions, the menu and shortcut model | 1 |
| `packages/geometry` | Path model and the kernel interface: stroke to outline, offset, Booleans, simplify, hit testing, bounds | 1, 3 |
| `packages/render` | Renderer interface, the CanvasKit backend, the reference CPU path, tiles and caches | 1 |
| `packages/appearance` | Resolves an appearance stack into drawing operations; Expand Appearance | 4 |
| `packages/effects` | Effect registry, vector effects, raster effects, dithering | 7 |
| `packages/text` | Fonts, shaping, layout of point, area, path and vertical text, outlines | 1, 8 |
| `packages/layout` | Auto layout, constraints, grids | 5 |
| `packages/color` | Color spaces, conversion, swatches, harmonies, profile handling | 1, 10 |
| `packages/tools` | Interactive tools as small state machines that end in commands | 1 |
| `packages/io` | Import and export codecs | 2, 3, 10 |
| `packages/trace` | The trace graph, link upkeep, staleness | 2 |
| `packages/vibestack-adapter` | The only code that names VibeStack (`VIBESTACK_INTEGRATION.md`, "The adapter") | 2 |
| `packages/agents` | Runs, drivers, context packs, proposals, the agent tool server | 2, 6 |
| `packages/vcs` | Git operations, snapshots, branches, structural merge, visual diff | 2, 6 |
| `packages/host` | The local Node process: files, git, child processes, preview servers, events to the page | 2 |
| `packages/cli` | Headless command line: run a command, render, export, validate | 1 |
| `packages/ui`, `packages/design-system` | The workspace's own components and tokens (`DESIGN_SYSTEM.md`) | 1 |
| `apps/workspace` | The interface: shell, canvas view, panels, inspector, drawer | 1 |
| `spec/` | The product's own behavioural specs, proved with VibeStack: transactions, run life cycle, acceptance, capability status | 1 |

Rules between modules:

- `apps/workspace` changes the document only by dispatching a command.
- Engines are pure: data in, data out. They hold no interface state and call no network.
- Only `packages/host` starts processes or touches git. Only `packages/vibestack-adapter` is called for anything VibeStack.
- Every module that runs in the page also runs in Node, so agents and tests use the same code headless.

## 3. Canonical data model

One model for all six modes. Every entity has a persistent ID that never changes and is never reused: a type word and a sortable unique string, for example `node_01JE...`.

### Entities

| Entity | Holds | Source of truth |
|---|---|---|
| Project | Settings, schema version, pages | `design/project.json` |
| Page | An ordered set of top-level nodes; a board in Research mode is a page | `design/pages/` |
| Node | One object on the canvas (see kinds below) | `design/pages/<page>/<frame>.json` |
| Component | A reusable definition with variants and properties, and an optional link to a coded component | `design/components/` |
| Style | Swatch, graphic style, text style, brush, pattern, gradient, grid | `design/styles/` |
| Token | A named design value | `packages/design-system/tokens.json` (VibeStack); design-only variables in `design/variables.json` |
| Story | A user story | `spec/**/*.md`; our record keeps ID and pointer |
| Rule | A behavioural specification under a story, with its status: proved, simulated, assumed, failing | `spec/**/*.md` and the last check |
| Interaction | Trigger on a node, action, target; may name an event of the app's state machine | node file |
| Artifact | A piece of implementation: component, screen, test, generated module, deployment | the code, indexed in `design/trace.json` |
| Trace link | A typed link between any two entities | `design/trace.json` |
| Run | One agent assignment and its life | host state, summarised in `design/runs/<run>.json` |
| Proposal | What a run offers: design changes, code changes, spec changes, check results | derived from the run's branch |
| Check | One `vibestack check` result: stages, rules concerned, verdict, commit | `design/runs/` |
| Version | A commit. A named snapshot is a tag. A branch is a branch | git |
| Capability | A row of `FEATURE_REGISTRY.md` | that file |
| Command | A registered operation | code, listed against capabilities |

### Node kinds

`frame` (a top-level frame is an artboard), `group`, `path`, `shape` (rectangle, ellipse, polygon, star, line and the other live shapes, which keep their parameters until expanded), `text`, `image`, `instance` (of a component or symbol), `boolean` (a live compound shape), `compoundPath`, `mask`, `blend`, `repeat`, `chart`, `guide`, and the research kinds `note`, `connector`, `section`.

Every node carries: `id`, `name`, `parent` and order, `transform` (a 2 by 3 matrix), `size`, `visible`, `locked`, `opacity`, `blendMode`, `appearance`, `effects`, `layout`, `constraints`, `tokenBindings`, `export`, and `origin` (who made it: a person, or a run ID).

### Appearance

```ts
type Appearance = { items: AppearanceItem[] }           // ordered, bottom to top
type AppearanceItem =
  | { kind: "fill";   id: Id; paint: Paint; opacity: number; blend: BlendMode; effects: Effect[] }
  | { kind: "stroke"; id: Id; paint: Paint; width: number | WidthProfile; align: "center" | "inside" | "outside";
      cap: Cap; join: Join; miterLimit: number; dash?: Dash; arrows?: Arrows; brush?: Ref; opacity: number;
      blend: BlendMode; effects: Effect[] }
  | { kind: "effect"; effect: Effect }                   // object-level effect, in stack order
type Paint  = Color | Gradient | PatternRef | ImageRef
type Color  = { space: ColorSpace; coords: number[]; alpha: number; spot?: SpotRef } | { token: string } | { swatch: Id }
type Effect = { id: Id; type: string; params: unknown; seed?: number; visible: boolean }  // type is a registry ID, params validated by its schema
```

Groups and frames carry the same structure, which gives the brief's four stack levels: object, group, fill, stroke.

### Trace links

```ts
type TraceLink = {
  id: Id
  from: { type: EntityType; id: Id }
  to:   { type: EntityType; id: Id }
  relation: "specifies" | "implements" | "verifies" | "derivedFrom" | "instantiates" | "binds" | "evidenceFor"
  origin: { by: "person" | "run" | "import"; run?: Id }
  evidence?: { commit: string; check?: Id; file?: string; line?: number }
  state: "current" | "stale" | "broken"
}
```

How each link is made and kept true:

| Link | Made by | Kept true by |
|---|---|---|
| node or component to story (`specifies`) | The designer attaches a story | Heading renames rewrite the pointer; a deleted story marks the link broken |
| story to rule | Read from the spec: a rule sits under its story | Each read of the spec |
| story or rule to code and test (`implements`, `verifies`) | Read from VibeStack citations and the component catalog | Each check; VibeStack already reports dangling citations |
| node to code (`implements`) | The run records the files it changed for the frame; implemented elements carry a `data-design-id` attribute naming the node | A node edited after the linked commit marks the link stale |
| design component to coded component (`binds`) | Matched from `catalog.json` by name and package, confirmed by the designer | Catalog reads |
| rule to check (`verifies`) | The `rules` field of each stage result | Each check |
| research item to story (`evidenceFor`) | The designer | none needed |

Staleness is what preserves the relationship after the first build: change a frame, and its implementation link shows as stale until a run brings the code back in step or the designer dismisses it.

## 4. Project on disk

A project is one git repository. It is a VibeStack workspace with one extra folder, `design/`.

```
<project>/
  design/
    project.json
    pages/<page id>/index.json            order and names
    pages/<page id>/<frame id>.json       one file per top-level frame
    components/<component id>.json
    styles/  variables.json  assets/
    trace.json                            IDs to spec headings, and all trace links
    runs/<run id>.json                    assignment, verdict, cost, outcome
  spec/                                   VibeStack: stories, rules, Quint
  prototype/                              VibeStack: frame exports, .notes.json
  apps/app/                               the implementation
  packages/design-system/tokens.json      VibeStack: token values
  packages/ui/                            coded components
  vibestack.json                          "signOff": true
```

File rules: UTF-8 JSON, keys in a fixed order, numbers rounded to a fixed precision, one node per object keyed by ID, so the same document always gives the same bytes and a small edit gives a small diff. Binary assets are stored once by content hash.

## 5. Command system

One registry. Every surface goes through it.

```ts
defineCommand({
  id: "path.outlineStroke",
  title: "Outline Stroke",
  capability: "path.outlineStroke",           // row in FEATURE_REGISTRY.md
  params: schema,                              // validated before run, also the agent tool schema
  when: (ctx) => ctx.selection.some(hasStroke),// enabled or not, shown in menus
  permission: "geometry",                      // family an agent must hold
  run: (ctx, params) => Transaction,           // pure description of changes
})
```

- **Transaction.** A command returns a transaction: a list of changes to nodes by ID, with the inverse of each. Commit applies it, pushes it on the undo stack, and writes a journal entry: transaction ID, command ID, parameters, actor (person or run), time, IDs touched. Undo applies the inverse.
- **Surfaces.** Menus, the control toolbar, tool flyouts, shortcuts, the command palette, context menus and every inspector field dispatch commands. So does `packages/cli` and the agent tool server. The palette lists the registry.
- **Tools.** A tool (pen, selection, shape builder) is a small state machine over pointer and key events. It previews freely and ends by dispatching one command, so a whole drag is one undo step.
- **Honesty rule.** A menu item is enabled only if its capability is Implemented or Verified. A test walks every menu and fails on an enabled item without a tested command.
- **Proved core.** The transaction and undo rules ("undo after commit restores the previous document", "a run's transactions never reach main without acceptance") are written as rules in this product's own `spec/` and proved with VibeStack.

## 6. Rendering engine

Pipeline, each stage cached by the IDs it depends on:

1. **Resolve.** Instances take their component and overrides; token bindings take token values; auto layout and constraints give final positions.
2. **Appearance.** Each node's stack becomes drawing operations: geometry, paint, blend, with effects in order.
3. **Effects.** Vector effects change geometry before painting. Raster effects render the item to an offscreen layer at the needed resolution and run a filter or shader on it.
4. **Draw.** Visible tiles are drawn at the current zoom. Layers with raster effects are cached as textures and redrawn only when their inputs change.

Design points:

- **Backend.** Skia through CanvasKit, behind `Renderer` (decision 8). A reference CPU path gives the same result on every machine for tests and export.
- **Precision.** Document coordinates are 64-bit floats. The view draws relative to the viewport origin so deep zoom stays exact.
- **Hit testing.** Done on geometry in the kernel, not on pixels, so it matches selection outlines at any zoom.
- **Color.** Colors are stored with their space. Rendering converts to a working space; gradient interpolation runs in sRGB or a perceptual space per gradient. Profile conversion has a reserved stage from Phase 1 and is built in Phase 10.
- **Raster effects and dithering.** Each is a registered effect with a parameter schema, a GPU program for live preview where the algorithm allows, and a CPU reference. Ordered Bayer, blue-noise and random dithering run per pixel on the GPU. Floyd-Steinberg and Atkinson carry error from pixel to pixel, so they run on the CPU in a worker and are cached. Because an effect acts on a rendered layer, the same dither applies to a vector object, an image, a gradient, a group or a whole artboard.
- **3D.** The render interface accepts an offscreen layer from any producer, which leaves room for extrusion, revolve and materials in Phase 11 without changing the pipeline.

## 7. Geometry kernel

The path model is cubic Béziers in subpaths, open or closed, with corner and smooth anchors, as designers expect. The kernel interface:

```ts
interface GeometryKernel {
  outlineStroke(path, stroke): Path[]      // real, editable geometry
  offset(path, distance, join): Path[]
  boolean(op, a, b): Path[]                // unite, subtract, intersect, exclude, divide, trim, merge, crop, outline
  simplify(path, tolerance): Path
  flatten, bounds, length, pointAt, nearest, contains, intersections ...
}
```

Outline Stroke and Expand Appearance return ordinary path nodes that the direct selection tool edits. That is the brief's hard requirement, and it is an acceptance test in Phase 3 and Phase 4.

First implementation: Skia PathOps and stroker through CanvasKit (decision 9). Correctness is defined by property tests, so a second implementation can replace it.

## 8. Text, layout, color

- **Text.** Shaping by HarfBuzz (through CanvasKit's paragraph module or `harfbuzzjs`), with font tables read by `fontkit` or `opentype.js` for outlines, variable axes and OpenType features. Point text in Phase 1; the rest in Phase 8.
- **Layout.** Auto layout maps to flexbox and grid, computed by Taffy or Yoga (decision 11), so a frame lays out the way its generated code will in a browser.
- **Color.** Conversions by `culori` or Color.js. Tokens are `oklch()` values in VibeStack's file. A color picked freely on the canvas can be promoted to a token; only tokens reach code.

## 9. Modes over one model

A mode is a saved arrangement of tools, panels and overlays over the same document. No mode has its own file.

| Mode | Shows | Edits |
|---|---|---|
| Research | Boards: notes, connectors, sections | Research nodes; evidence links to stories |
| Design | Frames, vector artwork, components | Nodes, appearance, layout, tokens |
| Prototype | Connections and states over frames | Interactions; bindings to specified events |
| Motion | A timeline over the selected frame | Keyframes on node properties |
| Build | Stories, rules, runs, branches, preview | Stories; assignments; acceptance |
| Test | Check stages, journeys, design against build | Nothing in the document; sign-off of rules |

## 10. Versions and Git

| Product term | Git | Notes |
|---|---|---|
| Version | commit | Design, spec and code together |
| Named snapshot | annotated tag | |
| Branch | branch | A run branch is `run/<run id>` |
| Isolated agent work | worktree | Made with `vibestack worktrees add` |
| Accept a run | merge | Structural merge for `design/`, git merge for code, then a fresh check |
| Reject a run | remove worktree and branch | Main is untouched |
| Object-level history | structural diff between commits, by node ID, joined with the journal | Computed on demand and cached |
| Visual diff | both versions of a frame rendered, shown side by side, overlaid and as a list of changed properties | |
| Conflict | the same property of the same node changed on both sides | Shown per object; the designer picks |
| Selective acceptance | per-object choice in the structural merge | Followed by a check on the result |

## 11. Agents

Summary; the protocol is `AGENT_PROTOCOL.md`. A run is an assignment with a scope (object, component, frame, story or application), executed by an outside coding agent in its own worktree. Build runs change spec and code and loop on `vibestack check`. Design runs change the design only through commands. Nothing reaches main without the designer's acceptance.

## 12. Testing standards

| What | Standard |
|---|---|
| Every command | Schema test for valid and invalid input; a property test that apply then undo restores the document byte for byte; the same test run headless |
| Geometry | Property-based tests on random input (fast-check) and a fixed corpus; every defect found becomes a corpus case |
| Renderer and effects | Reference-image tests on the CPU path with stated tolerances; these live in the engine packages, outside the VibeStack-checked packages, because VibeStack's rule forbids picture comparison in its tests |
| Behavioural core | Rules in `spec/` proved; `vibestack check --frozen` in CI |
| VibeStack adapter | Contract tests against the pinned release; a scheduled job runs them against the newest release and reports, without failing the build |
| End to end | Browser journeys with Playwright, each citing the story it walks, as VibeStack requires |
| Performance | Budgets in `ROADMAP.md` run as tests on a named reference machine |
| Status | A capability is not Implemented without its tests, and not Verified without a recorded run of its acceptance criteria |

Real services are run, not mocked, except one that costs money or cannot be reset locally (an agent call is recorded once and replayed in CI).

## 13. Git standards

- `main` always passes its checks. Work happens on branches and merges by pull request or reviewed merge.
- Small commits. A commit that changes a capability's status changes its code, its tests and `FEATURE_REGISTRY.md` together.
- Commit messages name the capability IDs they touch.
- Agent work is on `run/<run id>` branches, never on `main`. No force push. No push without Josie's word.
- Snapshots are annotated tags.
- Secrets and local settings are never committed (`.gitignore`).

## 14. Conflicts and limits

| Conflict or limit | Where it bites | Resolution |
|---|---|---|
| VibeStack lint forbids timers, effect hooks and `requestAnimationFrame` | The canvas engine | Engines sit outside that lint scope (decision 13, pending spike) |
| VibeStack forbids picture comparison in tests | Renderer tests, fidelity checks | Reference-image tests live in engine packages; fidelity is a report (decision 17) |
| VibeStack identifies stories by heading | Trace links | ID map in `design/trace.json` |
| Tokens are the only path from design to code | Free colors, exact artwork | Promote to token; export artwork as SVG assets |
| No floating point in specs | Proving geometry | Geometry is tested by properties, not proved |
| Error-diffusion dithering is sequential | Live preview speed | CPU worker with caching; GPU for ordered, blue-noise and random |
| GPU output differs slightly between machines | Reproducible effects | The CPU reference is the definition; export uses it |
| Checks take seconds to minutes | Feedback while drawing | Checks belong to runs; the canvas shows the last verdict and staleness |
| AI, PSD and Figma formats are proprietary or undocumented in part | Import | Evaluated in Phase 10 before any promise |
| EPS tools are mostly GPL | Export | Written directly or by way of PDF |

## 15. Libraries

Licences were looked up through the GitHub API on 2026-12-07. Fit is **unverified** for every row until its Phase 0 probe or first use; only the licence is demonstrated. No library is chosen on popularity.

| Role | Library | Licence | Note |
|---|---|---|---|
| Rendering | CanvasKit (`google/skia`) | BSD-3-Clause | Proposed backend, decision 8 |
| Rendering, alternative | Vello (`linebender/vello`) | Apache-2.0 | WebGPU; fallback if the probe fails |
| Curve math | kurbo (`linebender/kurbo`) | Apache-2.0 | Offset, fit, simplify; Rust to WebAssembly |
| Booleans, second opinion | Paper.js | MIT | Geometry only, not its renderer |
| Booleans, polygon | Clipper2 | BSL-1.0 | The repository showed as archived on the lookup date; avoid |
| Auto layout | Taffy (`DioxusLabs/taffy`) | MIT | Flexbox and grid |
| Auto layout | Yoga (`facebook/yoga`) | MIT | Flexbox |
| Shaping | `harfbuzzjs` | MIT | |
| Font tables | `fontkit`, `opentype.js` | MIT, MIT | |
| Color | `culori`, Color.js | MIT, MIT | |
| Color profiles | Little CMS (`mm2/Little-CMS`) | MIT | Phase 10 |
| Panels | FlexLayout (`caplin/FlexLayout`) | MIT | |
| Panels | dockview | varies by package | Check the package before use |
| Command palette | `cmdk` | MIT | Last push 2025-10 |
| Interface primitives | Radix, shadcn/ui | MIT, MIT | Already VibeStack's choice |
| Validation | Zod | MIT | Command parameter schemas |
| Property tests | fast-check | MIT | |
| Tests | Vitest, Playwright | MIT, Apache-2.0 | Already VibeStack's choice |
| SVG | SVGO | MIT | Clean-up on export |
| PDF | PDFKit, pdf.js, pdf-lib | MIT, Apache-2.0, MIT | pdf-lib last push 2024-07 |
| PSD evaluation | `ag-psd` | MIT | |
| TIFF | UTIF.js | MIT | |
| Image tracing | VTracer, ImageTracer | MIT, Unlicense | ImageTracer last push 2023-11 |
| 3D | three.js, Manifold | MIT, Apache-2.0 | Phase 11 |
| Motion export | Lottie Web, Rive | MIT, MIT | If open question 9 confirms |
| Collaboration, if ever | Loro, Automerge, Yjs | MIT, MIT, MIT | Decision 5 |
| Desktop shell | Electron, Tauri | MIT, Apache-2.0 | Decision 12 |
| Reference only | Graphite, Penpot, Excalidraw | Apache-2.0, MPL-2.0, MIT | Read for behaviour; no code taken |
| Not used | tldraw, Ghostscript, potrace | own licence, GPL family, GPL | Decision 18 |

VibeStack's own stack, for completeness: Quint (Apache-2.0), Dafny (MIT), LemmaScript (MIT), VibeLang (MIT), Effect (MIT), Bombadil (MIT), Alchemy (Apache-2.0), Storybook (MIT).
