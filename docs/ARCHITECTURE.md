# Architecture

How the product is built: the build strategy, the modules, the canonical data model, storage, the command system, the rendering engine, security, and the standards for tests and Git.

It is designed for the whole product in `PRODUCT_SPEC.md` and `WORKSPACE_SPEC.md` and built in the phases of `ROADMAP.md`. Motion, the node engine, expressions and media are detailed in the supporting document `MOTION_AND_NODES.md`. Reasons are in `DECISIONS.md`. Evidence is in `PHASE_0_REPORT.md`, `REPOSITORY_AUDIT.md`, `AGENT_HARNESS_AUDIT.md` and `experiments/phase0/`.

Revised 2026-12-07 for Josie's master amendment and the Phase 0 experiments. Every choice here is a proposal until she has reviewed Phase 0. Nothing here is a verified implementation: Phase 0 produced probes, which are experimental infrastructure, not product code. Status words: demonstrated, suspected, unverified.

## 1. Shape of the system

Three layers. The interface never touches files, git or processes. The engines never know about VibeStack. One adapter knows VibeStack. Agents are outside programs that reach the document only through commands.

```mermaid
flowchart TB
  subgraph UI["Workspace interface (browser page, later a desktop shell)"]
    top["Menus and contextual toolbar"]
    explorer["Project explorer"]
    rail["Creative tool rail"]
    layers["Layers, components, assets"]
    canvas["Canvas"]
    inspector["Inspector"]
    agentwin["Agent window"]
    bottom["Timeline, graph editor, node editor, versions"]
  end
  subgraph CORE["Core (runs in the page and headless in Node)"]
    cmd["Command registry and dispatcher"]
    doc["Document store: nodes, channels, links, transactions, undo"]
    eng["Engines: geometry, appearance, effects, text, layout, color"]
    mot["Motion evaluation, node evaluation, expressions"]
    ren["Renderer"]
    trace["Trace graph"]
  end
  subgraph HOST["Local host process (Node)"]
    store["Storage: operation log, snapshots, autosave, recovery"]
    vcs["Git: checkpoints, branches, worktrees, merge"]
    agents["Agent host and drivers"]
    tools["Command tool server (Model Context Protocol)"]
    adapter["VibeStack adapter"]
    media["Media: decode, cache, render queue, export"]
    prev["Preview servers"]
  end
  top --> cmd
  explorer --> cmd
  rail --> cmd
  layers --> cmd
  canvas --> cmd
  inspector --> cmd
  bottom --> cmd
  agentwin --> agents
  cmd --> doc
  doc --> eng --> ren --> canvas
  doc --> mot --> ren
  doc --> trace
  doc <--> store
  store --> vcs
  agents --> tools --> cmd
  agents --> CLI["Coding agent command line, in a worktree"]
  adapter --> VS["vibestack command line, spec files, tokens, catalog, prototype"]
  media --> ren
```

## 2. Build strategy (decision 30)

Three strategies were compared in `REPOSITORY_AUDIT.md`, "Three build strategies compared", against product compatibility, interface compatibility, engineering complexity, reusable functionality, missing functionality, licensing, maintenance, performance, extensibility, long-term dependency risk and migration risk.

| Strategy | Result |
|---|---|
| A. An independent application built from modular libraries and engines | **Recommended.** The product owns the document, the commands and the shell, which no existing program can supply, and takes rendering, path operations, layout, codecs and panels from libraries behind interfaces |
| B. Extend Graphite or Penpot | Rejected. Each brings its own document model, interface and language. Keeping the approved workspace, unified pages, the shared command registry and local-first ownership would mean replacing most of the host. Both stay architectural references |
| C. A shell around several engines and agent subsystems | Used in part. Where a licence or the weight of a program requires it, an engine runs out of process: agent drivers, a media encoder, an optional converter. No engine is allowed to hold a document of its own |

Evidence: source readings of the candidates (demonstrated), and Phase 0 tests showing the product's own document, command, motion, node and expression code is feasible at sketch size (demonstrated). Assumption: that this code stays small and correct at full size (suspected).

## 3. Modules

Each is a workspace package with one job, a narrow interface and contract tests, so that it can be replaced without touching the others. Listed with the phase that first needs it.

| Package | Job | Phase |
|---|---|---:|
| `packages/document` | Schema, persistent identifiers, the node store, channels and links tables, structured operations, transactions, undo and redo, deterministic files, structural diff and merge | 1 |
| `packages/storage` | The operation log, snapshots, autosave, crash recovery, the storage interface a shared store can later replace | 1 |
| `packages/project` | Projects, folders, pages, tabs, favourites, recents: the model behind the project explorer | 1 |
| `packages/commands` | The command registry, parameter validation, dispatch, permissions, the menu and shortcut model | 1 |
| `packages/geometry` | The path model and the kernel interface: stroke to outline, offset, Booleans, simplify, hit testing, bounds | 1, 3 |
| `packages/render` | Renderer interface, the CanvasKit backend, the reference CPU path, tiles and caches | 1 |
| `packages/appearance` | Resolves an appearance stack into drawing operations; Expand Appearance | 4 |
| `packages/effects` | Effect registry, vector effects, raster effects, dithering, motion and compositing effects | 7, 15 |
| `packages/text` | Fonts, shaping, layout of point, area, path and vertical text, outlines | 1, 8 |
| `packages/layout` | Auto layout, flexbox, grid, constraints, layout grids | 5 |
| `packages/color` | Color spaces, conversion, swatches, harmonies, profile handling | 1, 10 |
| `packages/tools` | Interactive tools as small state machines that end in commands | 1 |
| `packages/research` | Research object kinds, evidence and its provenance, synthesis helpers | 2, 9 |
| `packages/motion` | Channels, keyframe sampling, the resolution order, compositions and time mapping | 1 (data), 13 |
| `packages/nodes` | The typed node evaluation engine: socket types, validation, order, cache | 1 (data), 14 |
| `packages/expr` | The constrained expression language | 14 |
| `packages/media` | Decode, frame cache for decoded media (the cache of rendered composition frames that temporal effects read arrives in Phase 15 with the effects), proxies, audio analysis, render queue, video export | 16 |
| `packages/tracking`, `packages/three` | Adapters to the tracking engine and the 3D engine | 11 (`packages/three`, for the nine 3D rows of registry section 13, if they need the engine; proposed 2026-12-07), 17 |
| `packages/io` | Import and export codecs | 2, 3, 10 |
| `packages/trace` | The trace graph, link upkeep, staleness | 2 |
| `packages/vibestack-adapter` | The only code that names VibeStack (`VIBESTACK_INTEGRATION.md`, "The adapter") | 2 |
| `packages/agents` | The agent host: runs, drivers, context packs, proposals, permissions, budgets, the command tool server | 2, 6 |
| `packages/vcs` | Git checkpoints, named snapshots, branches, structural merge, visual diff | 2, 6 |
| `packages/host` | The local Node process: files, git, child processes, preview servers, events to the page | 1 (files, storage, events), 2 (git, child processes, preview servers) |
| `packages/cli` | Headless command line: run a command, render, export, validate | 1 |
| `packages/ui`, `packages/design-system` | The workspace's own components and tokens (`DESIGN_SYSTEM.md`) | 1 |
| `apps/workspace` | The interface: shell, dock layout, workspace presets, canvas view, panels | 1 |
| `spec/` | The behavioural core, checked with VibeStack: transactions and undo, the run life cycle, permissions, trace link states, capability status (decision 40) | 1 |

The independently replaceable modules the amendment names, and where each lives:

| Named module | Packages |
|---|---|
| Document management | `packages/document`, `packages/storage`, `packages/project` |
| Rendering | `packages/render` |
| Geometry | `packages/geometry` |
| Motion | `packages/motion` |
| Node evaluation | `packages/nodes`, `packages/expr` |
| Media processing | `packages/media` |
| Command execution | `packages/commands` |
| Agent orchestration | `packages/agents` |
| Research | `packages/research` |
| Versioning | `packages/vcs`, with `packages/storage` |
| VibeStack integration | `packages/vibestack-adapter` |
| Project explorer and workspace shell | `packages/project`, `apps/workspace` |

Rules between modules:

- `apps/workspace` changes the document only by dispatching a command.
- Engines are pure: data in, data out. They hold no interface state and call no network.
- Only `packages/host` starts processes or touches git. Only `packages/vibestack-adapter` is called for anything VibeStack.
- Every module that runs in the page also runs in Node, so agents and tests use the same code headless.
- An outside engine adapts to these interfaces and to the workspace. It never dictates the document or the interface.

## 4. Canonical data model (decision 25)

One model for every page and every workspace preset. Research, illustration, interface design, motion and node graphs are not separate document systems. Every entity has a persistent identifier that never changes and is never reused: a type word and a unique string made on the device, for example `node_01JE...`. An identifier never encodes position or order.

### Entities

| Entity | Holds | Source of truth |
|---|---|---|
| Project | Settings, schema version, folder tree, page order | `design/project.json` |
| Folder | A place in the explorer tree. Research, Brand, Product, Motion and Development are conventions, not types | `design/project.json` |
| Page | A root node of kind `page`. Any page can hold any compatible object | `design/pages/` |
| Node | One object (see kinds below) | `design/pages/<page id>/` |
| Component | A reusable definition with variants and properties, and an optional link to a coded component | `design/components/` |
| Style | Swatch, graphic style, text style, brush, pattern, gradient, grid, appearance preset | `design/styles/` |
| Token | A named design value | `packages/design-system/tokens.json` (VibeStack); design-only variables in `design/variables.json` |
| Channel | The animation of one property of one node (`MOTION_AND_NODES.md`, section 2) | with the page that holds the target node |
| Story | A user story | `spec/**/*.md`; our record keeps identifier and pointer |
| Rule | A behavioural specification under a story, with its status: proved, simulated, assumed, failing | `spec/**/*.md` and the last check |
| Interaction | Trigger on a node, action, target; may name an event of the app's state machine | node file |
| Artifact | A piece of implementation: component, screen, test, generated module, deployment | the code, indexed in `design/trace.json` |
| Trace link | A typed link between any two entities | `design/trace.json` |
| Run | One agent assignment and its life | host state, summarised in `design/runs/<run>.json` |
| Proposal | What a run offers: design changes, code changes, spec changes, check results | derived from the run's branch |
| Check | One `vibestack check` result: stages, rules concerned, verdict, commit | `design/runs/` |
| Version | A checkpoint commit. A named snapshot is a tag. A branch is a branch | git |
| Capability | A row of `FEATURE_REGISTRY.md` | the registry data in the repository |
| Command | A registered operation | code, listed against capabilities |

### Node kinds

One table of nodes. A kind decides which fields a node carries, not which page it may live on.

| Family | Kinds |
|---|---|
| Structure | `page`, `frame` (a top-level frame is an artboard or an application frame), `group`, `section` |
| Vector | `path`, `shape` (rectangle, ellipse, polygon, star, line and the other live shapes, which keep their parameters until expanded), `boolean` (a live compound shape), `compoundPath`, `mask`, `blend`, `repeat`, `chart`, `guide` |
| Text and media | `text`, `image`, `video`, `audio` |
| Components | `component`, `instance` (of a component or symbol) |
| Research | `note` (a sticky note), `connector`, `evidence` (a claim, whether it was observed or inferred, and its source with locator and quote), `annotation`, and the diagram shapes, which are ordinary vector nodes |
| Motion | `composition` (size, frame rate, duration, layers); later `solid`, `null`, `adjustment`, `camera`, `light` |
| Procedural | `nodeGraph` (nodes, connections, declared inputs and outputs) |

Every node carries: `id`, `kind`, `name`, `parent` and an order key, `transform` (a 2 by 3 matrix), `size`, `visible`, `locked`, `opacity`, `blendMode`, `appearance`, `effects`, `layout`, `constraints`, `tokenBindings`, `export`, and `provenance`: who made it (a person, an agent run, or an import), the run identifier, and for a copy the identifier it was derived from.

Rules the amendment sets, and how the model meets them:

- **Moving an object keeps its identifier and relationships.** A move is one operation on the parent field. Links point at identifiers, so they follow.
- **Duplicating gives new identifiers and keeps provenance.** Every copy records `derivedFrom`. Connections and channels inside the copied set are re-pointed to the copies.
- **A composition is a reusable object.** It is a node, so it can be placed, copied, linked and used as a layer.
- **Deleting never drops a link silently.** The link stays and its state becomes broken.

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
type Effect = { id: Id; type: string; params: unknown; seed?: number; visible: boolean }  // type is a registry identifier, params validated by its schema
```

Groups and frames carry the same structure, which gives the four stack levels: object, group, fill, stroke. A color picked freely is stored as a color. Creative work is never limited to tokens; only what reaches generated code must be a token.

### Trace links

```ts
type TraceLink = {
  id: Id
  from: { type: EntityType; id: Id }
  to:   { type: EntityType; id: Id }
  relation: "specifies" | "implements" | "verifies" | "derivedFrom" | "instantiates" | "binds" | "evidenceFor"
  origin: { by: "person" | "run" | "import"; run?: Id }
  evidence: { fromHash: string; toHash: string; commit?: string; check?: Id; file?: string; line?: number }
  state: "current" | "stale" | "broken"
}
```

Each link stores a content hash of both ends at the time it was made. A refresh compares hashes: a changed end makes the link stale, a missing end makes it broken.

| Link | Made by | Kept true by |
|---|---|---|
| node or component to story (`specifies`) | The designer attaches a story | Heading renames rewrite the pointer; a deleted story marks the link broken |
| story to rule | Read from the spec: a rule sits under its story | Each read of the spec |
| story or rule to code and test (`implements`, `verifies`) | Read from VibeStack citations and the component catalog | Each check; VibeStack already reports dangling citations |
| node to code (`implements`) | The run records the files it changed for the frame; implemented elements carry a `data-design-id` attribute naming the node | A node edited after the linked commit marks the link stale; so does a changed file |
| design component to coded component (`binds`) | Matched from `catalog.json` by name and package, confirmed by the designer | Catalog reads |
| rule to check (`verifies`) | The `rules` field of each stage result | Each check |
| evidence to a node, story, artifact or test result (`evidenceFor`) | The designer or a research agent, which must keep the source and say whether the claim was observed or inferred | Hash comparison |

Staleness is what detects drift between design and code after the first build, in both directions. Drift is shown; creative work is never overwritten when the implementation changes.

### What the probe tested

`experiments/phase0/src/doc.ts` is a 225 line sketch of this model with a strict schema: 14 node kinds including research objects, compositions and node graphs, a channels table, a links table, provenance and a schema version. Demonstrated by `experiments/phase0/test/document.test.ts`:

- a document serialises to files and restores to an equal document, and writing it again gives the same bytes;
- an edit on one page changes only that page's file;
- a file that breaks the schema is refused whole;
- research objects and design objects sit in one schema and on any page; a sticky note can be created inside an application frame;
- research copied onto a design page gets new identifiers, keeps `derivedFrom`, stays editable text, and its connector follows the copies;
- links connect evidence, a frame, a story and code, survive a move between pages, turn stale on a design edit and on a code change, and turn broken when an end is deleted.

On real output: a coding agent put `data-design-id` with the frame's identifier on the element it built and cited the story in five files; the links were current after linking, stale after a design edit, and stale on the code link after a simulated code change, a different file hash supplied by the host (`experiments/phase0/results/agent-run-run-notes.json`).

Differences between the sketch and this design, known and deliberate: the sketch stores children as lists and keyframes as arrays, uses one file per page and one animation file per project, and has no components, styles or tokens.

## 5. Project on disk and local-first storage (decision 26)

A project is one git repository of the user's: design, specification and code together. The scaffolder creates that repository from the VibeStack starter template, as its own repository and never inside another one, and the workspace adds `design/` to it, so the generated application, its specification and its design share one repository (decisions 3 and 38, both Proposed; adding `design/` to a scaffolded repository is unverified). VibeStack is never scaffolded inside this product's own repository.

```
<project>/
  design/
    project.json                          settings, schema version, folders, page order
    pages/<page id>/index.json            order and names
    pages/<page id>/<frame id>.json       one file per top-level frame or object group
    pages/<page id>/animation.json        channels whose targets live on this page
    components/<component id>.json
    styles/  variables.json  assets/
    trace.json                            identifiers to spec headings, and all trace links
    runs/<run id>.json                    assignment, verdict, cost, outcome
  spec/                                   VibeStack: stories, rules, Quint
  prototype/                              VibeStack: frame exports, .notes.json
  apps/app/                               the implementation
  packages/design-system/tokens.json      VibeStack: token values
  packages/ui/                            coded components
  vibestack.json                          "signOff": true
  .workspace/                             local only, ignored by git
    journal/                              the operation log
    snapshots/                            periodic full documents
    cache/                                tiles, frames, proxies
```

File rules: UTF-8 JSON, keys in a fixed order, numbers rounded to a fixed precision, one node per object keyed by identifier, so the same document always gives the same bytes and a small edit gives a small diff. Binary assets are stored once by content hash, outside the document.

### Interactive editing does not go through git

| Need | Mechanism |
|---|---|
| Undo and redo | Each command commits one transaction of small operations with their inverses. Undo applies the inverses in reverse |
| Autosave | Every committed transaction is appended to the operation log in `.workspace/journal/`. There is no save button to forget |
| Crash recovery | On opening, the last snapshot is loaded and the log after it is replayed. A torn last record is dropped |
| Object-level history | An index from each identifier to the transactions that touched it, with who or what issued each |
| Named snapshots | A checkpoint commit with an annotated tag |
| Checkpoints | The deterministic files under `design/` are written from the current document and committed: when the user names a version, before a run starts so that its worktree has a base, when a run is accepted, and on a cadence the user sets |
| Branches and agent alternatives | Git branches and worktrees. An agent's proposal is a branch |
| Visual diff, selective acceptance, conflict resolution, restoration | Structural comparison of two checkpoints by identifier (section 13) |
| Reproducible procedural effects | Seeds are stored in the document; evaluation is pure |

Why git is not the mechanism for every canvas operation: an interactive session produces operations far faster than commits can be made, and undo steps are not versions. In Phase 0 a host process dispatched 20,976 document commands at 60 a second while an agent ran, with a median of 0.085 ms a command (demonstrated). A commit writes objects, a tree and a reference each time; its cost was not measured, and it is the wrong unit in any case.

Demonstrated in the probe: operations with inverses, atomic transactions with rollback, undo and redo, object-level history, and a random session of 300 steps, more than 200 of them committed commands, undone back to the exact starting document. Designed but untested: the log on disk, snapshots, replay after a crash, and the checkpoint writer.

### Keeping the document ready for collaboration

The first product is single-user and local-first. No shared store is chosen. These rules, from the collaboration answer in `REPOSITORY_AUDIT.md`, keep a later move open:

| Rule | State |
|---|---|
| 1. Every node, keyframe, effect, graph node, connection and asset has a persistent identifier made on the device, globally unique, never encoding position or order | Designed; nodes, channels and links demonstrated in the probe |
| 2. The tree is a flat map from identifier to node. Each node holds its parent and an order key that can be placed between two neighbours without renumbering | Flat map demonstrated; the probe uses child lists, not order keys |
| 3. Keyframes are records keyed by identifier, not array positions | Designed; the probe uses arrays |
| 4. Every change is a small operation on one node or one property: create, delete, set, move. No command replaces the whole document or a subtree as one value | Demonstrated |
| 5. All changes go through the command registry and record who or what issued them, so undo can later act per author | Demonstrated |
| 6. Selection, viewport, playhead and panel state stay out of the document | Designed |
| 7. A validation pass repairs a document after a merge: a missing parent, a cycle of parents, equal order keys, a link to a deleted socket | Designed |
| 8. Large binary assets live outside the document, referenced by content hash | Designed |
| 9. A storage interface sits between the document and whatever saves it | Designed |
| 10. The schema is versioned from the first saved file | Demonstrated |

## 6. Command system

One registry. Every surface goes through it: menus, the contextual toolbar, tool flyouts, shortcuts, the command palette, context menus, every inspector field, the timeline, the graph editor, the node editor, the headless command line, and the tool server that agents use. There is no hidden editing path for agents.

```ts
defineCommand({
  id: "path.outlineStroke",
  version: 1,
  title: "Outline Stroke",
  capability: "path.outlineStroke",           // row in FEATURE_REGISTRY.md
  params: schema,                              // validated before run, also the agent tool schema
  when: (ctx) => ctx.selection.some(hasStroke),// enabled or not, shown in menus
  permission: "geometry",                      // what an origin must hold
  run: (ctx, params) => Operations,            // a description of changes, applied by the store
})
```

### The command contract

Every command defines all ten parts. The last column is what the Phase 0 probe does (`experiments/phase0/src/commands.ts`, 20 commands, exercised by 16 tests).

| Part | Contract | In the probe |
|---|---|---|
| Input schema | A strict schema per command, published as JSON Schema so the same definition is the agent tool definition | Every command publishes its schema; a test checks all of them |
| Validation | Parameters are parsed before the command runs; unknown fields are refused. The command then checks meaning (a graph stays valid, an expression parses). A refused command changes nothing | `invalid_params` and `failed` results; refused graph edits leave the graph valid |
| Permissions | A command names one permission. The origin of a dispatch carries its grants, set by the host from the assignment. The dispatcher checks, not the command, and an origin cannot add to its own grants | An agent origin without `document.delete` is refused with `denied` |
| Affected identifiers | Derived from the operations, returned with the result and stored with the transaction | Returned and tested |
| Transaction boundaries | One dispatch is one transaction, all or nothing. A drag by a tool ends in one command, so it is one undo step | A move that fails halfway rolls back completely |
| Undo behaviour | The store records the inverse of each operation as it applies it. Undo applies inverses in reverse order; redo applies the operations again | Apply then undo restores the exact document, over a random session of 300 steps, more than 200 of them committed commands |
| Error handling | A typed result, never an exception across the boundary: unknown command, invalid parameters, denied, failed, each with a readable message | Invalid parameters, denied and failed are tested. Unknown command is returned by the probe but has no test |
| Execution results | Success carries the transaction, affected identifiers, a value and warnings. A read-only command returns a value and no transaction | Warnings used for shadowed animation values; `graph.evaluate` is read-only |
| Provenance | The transaction records who issued it: a person, or an agent with its name and run. Created nodes carry provenance | Stored and tested |
| Version compatibility | Each command has a version; the log records it. Files carry the schema version. A newer reader migrates older files and replays older log entries | Versions recorded; migration designed, not built |

Further rules, kept from the first design:

- **Tools.** A tool (pen, selection, shape builder) is a small state machine over pointer and key events. It previews freely and ends by dispatching one command.
- **Honesty rule.** A menu item, panel control or node is enabled only if its capability is Implemented or Verified. A test walks every menu and fails on an enabled item without a tested command.
- **Proved core.** The transaction and undo rules and the rule that a run's work never reaches main without acceptance are written as rules in this product's own `spec/` and checked with VibeStack (decision 40).
- **Routine operations need no approval.** Inside an approved scope a command runs at once. The approval policy and autonomy classes are in `AGENT_PROTOCOL.md` (decision 32).

## 7. Rendering engine

Rendering is one job among five that must stay separate:

| Job | Module | The renderer's part |
|---|---|---|
| Rendering | `packages/render` | Draws resolved geometry, paint, text and images |
| Geometry editing | `packages/geometry` | None. The document's path model is the truth; the renderer's path type is an exchange format |
| Motion evaluation | `packages/motion`, `packages/nodes`, `packages/expr` | None. It is handed values for a time |
| Compositing | `packages/effects` with the renderer's layers, filters and shaders | Offscreen layers, blend modes, image filters, runtime shaders |
| Media processing | `packages/media` | Accepts decoded frames as textures; encodes still images only |

### Pipeline

Each stage is cached by the identifiers it depends on.

1. **Resolve.** Instances take their component and overrides; token bindings take token values; auto layout and constraints give final positions; channels give animated values for the current time.
2. **Appearance.** Each node's stack becomes drawing operations: geometry, paint, blend, with effects in order.
3. **Effects.** Vector effects change geometry before painting. Raster effects render the item to an offscreen layer at the needed resolution and run a filter or shader on it.
4. **Draw.** Visible tiles are drawn at the current zoom. Layers with raster effects are cached as textures and redrawn only when their inputs change.

### Design points

- **Backend.** Skia through CanvasKit, behind `Renderer` (decision 8). It passed the foundational probe and remains a candidate until Phase 0 is reviewed. A reference CPU path gives the same result on every machine for tests and export.
- **Precision.** Document coordinates are 64-bit floats. The view draws relative to the viewport origin so deep zoom stays exact.
- **Hit testing.** Done on geometry, not on pixels, so it matches selection outlines at any zoom. A spatial index narrows candidates first.
- **Color.** Colors are stored with their space. Rendering converts to a working space; gradient interpolation runs in sRGB or a perceptual space per gradient. sRGB, Display P3 and Adobe RGB surfaces exist in the backend. CMYK and profile conversion are a separate library and are built in Phase 10.
- **Raster effects and dithering.** Each is a registered effect with a parameter schema, a GPU program for live preview where the algorithm allows, and a CPU reference. Ordered Bayer, blue-noise and random dithering run per pixel on the GPU. Floyd-Steinberg and Atkinson carry error from pixel to pixel, so they run on the CPU in a worker and are cached. Because an effect acts on a rendered layer, the same dither applies to a vector object, an image, a gradient, a group or a whole artboard.
- **3D.** The render interface accepts an offscreen layer from any producer, which is how a separate 3D engine contributes (decision 34).

### Performance approach (decision 39)

Measured in Phase 0 on one Apple M3 Pro with 18 GB, each shape a closed path of eight cubic segments, filled and stroked, on a 2048 by 2048 surface, redrawn from scratch every frame:

| Scene | GPU (WebGL through ANGLE Metal) | CPU raster, one thread |
|---|---:|---:|
| 1,000 shapes, full frame | 17.5 ms | 125 ms |
| 10,000 shapes, full frame | 171 ms | 703 ms |
| 50,000 shapes, full frame | 847 ms | 2,279 ms |
| 10,000 shapes, zoomed in so most fall outside the view | 9.2 ms | 132 ms |
| Pan a cached image of the 10,000 or 50,000 shape scene | under 0.1 ms | not measured |

Sources: `experiments/phase0/results/layout-probe.json` and `experiments/phase0/results/render-bench.json`. Status: demonstrated on one machine. The first GPU run was in a hidden browser pane; the 1,000 shape figure repeated at 17.6 ms in a visible one.

What follows:

- The GPU surface carries interaction. The CPU path is the reference for tests and for export, where time matters less than sameness.
- Redrawing everything every frame holds a 60 frames a second budget only up to about a thousand complex visible shapes. Beyond that, pan and zoom must move cached tiles or recorded pictures and redraw only what changed. A recorded picture replays to identical pixels (demonstrated). That a tile cache behaves at document scale as one cached image did is suspected.
- Culling by bounds before drawing is required; the zoomed-in figures show its effect.
- Budgets are written into `ROADMAP.md` and run as tests on a named reference machine.

### Technical verification of the renderer candidate

Every item the amendment lists, with its Phase 0 status. Evidence files are under `experiments/phase0/results/`.

| Item | Status | What was seen | Evidence |
|---|---|---|---|
| Rendering performance | Demonstrated | The table above | `layout-probe.json`, `render-bench.json` |
| Large-document performance | Partly | Full redraw is too slow at 10,000 shapes; a cached image pans in under 0.1 ms. No tile cache was built | same |
| Memory consumption | Partly | Node process 106 MB after start-up, 315 MB after the 50,000 shape scenes; WebAssembly heap 184 MB. GPU memory not measured | `render-bench.json` |
| GPU acceleration | Demonstrated | A WebGL surface rendered through ANGLE Metal. The WebGPU surface function is absent from the published 0.42 build | `layout-probe.json`, `render-probe.json` |
| WebAssembly overhead | Partly | Start-up 23 ms in Node in the recorded run; module 8.2 MB in the full build, 7.3 MB in the default. Download and compile time in a browser and the cost per call were not isolated | `render-probe.json` |
| Bezier editing | Partly | Path commands were read, one control point moved, and the path rebuilt. No editing tool exists | `render-probe.json` |
| Boolean operations | Demonstrated on a simple pair | Union, difference, intersection and exclusion agreed with point membership on 12,700 samples each, with no disagreement; 3 ms for two 500 point shapes. Hard cases are unverified | `render-probe.json`, `render-bench.json` |
| Stroke outlining | Demonstrated | A stroked curve became fill geometry with round caps and joins and editable points; 0.16 ms for 500 points | same |
| Offset paths | Demonstrated | Outward and inward offset built from stroke plus boolean, exact to 0.01 on a square; a round offset of a star drawn | `render-probe.json`, `render-probe.png` |
| Hit testing | Demonstrated | 0.17 microseconds a test on a curved path; 1,000 pointer tests against 10,000 shapes in 55 ms with a bounds check first | same |
| Selection | Not tested | Marquee, outlines and handles are interface work on top of hit testing | none |
| Text shaping | Demonstrated | A paragraph wrapped over three lines; Arabic shaped right to left. Vertical text and OpenType features not tested | `render-probe.json`, `render-probe.png` |
| Font handling | Partly | A font loaded from data gave glyph identifiers, widths and bounds. Glyph outlines are not provided. Variable fonts and fallback not tested | `render-probe.json` |
| Gradients | Demonstrated | Linear checked by pixel; radial and sweep drawn. Mesh and freeform gradients not tested | same |
| Masks | Demonstrated | An opacity mask through an offscreen layer, checked by pixel | same |
| Clipping | Demonstrated | A clip to a circle, checked by pixel | same |
| Appearance stacks | Demonstrated | Two fills, two strokes and a blurred shadow on one path, in order, checked by pixel | same |
| Raster effects | Partly | Blur as an image filter and one runtime shader. The rest of the effect list is untested | same |
| Dithering | Demonstrated | Ordered, Floyd-Steinberg, Atkinson and seeded random: two-level output, source untouched, repeatable; the shader version equal to the reference on all 16,384 pixels. Blue noise not tested | same |
| SVG interoperability | Partly | Path data strings convert both ways. The writer turns a circle into many quadratic curves and adds a closing segment. Whole SVG files are not provided | same |
| High-DPI rendering | Partly | The layout probe ran at device pixel ratio 2 with the surface sized in device pixels. No visual acceptance test | `layout-probe.json` |
| Accessibility | Not tested | A canvas exposes no accessibility tree. Panels are ordinary page elements; the canvas needs a parallel accessible description of its objects | none |
| Desktop packaging | Not tested | A browser page and a local host ran. Tauri and Electron were not tried; popout windows are unverified | `layout-probe.json` |
| Animation playback | Partly | The interface held 16.7 ms frame intervals (99th percentile 25.1 ms) redrawing 1,000 shapes each frame while a synthetic stream of about 200 events a second arrived. The Lottie player is present, not exercised | `layout-probe.json` |
| Video compositing | Not tested | The interface for video frames as textures is present. Nothing was decoded | `render-probe.json` |
| Frame caching | Partly | Picture record and replay, and the cached image. No frame cache was built | `render-probe.json`, `layout-probe.json` |
| Node evaluation | Demonstrated outside the renderer | The product's own engine passed its tests. The renderer evaluates nothing | `experiments/phase0/test/motion.test.ts` |
| Future 3D integration | Not tested | No scene, light or depth interface in the 2D renderer. A separate engine is planned | `REPOSITORY_AUDIT.md` |

Sixteen probe checks passed and four failed; the four are real gaps, recorded on purpose. A library's own claim never counted as verification here.

### Capabilities that need a separate library or the product's own code

| Capability | Why | Candidates |
|---|---|---|
| Glyph outlines (Create Outlines, some type animation) | Not provided by CanvasKit 0.42 | `fontkit`, `opentype.js`, `harfbuzzjs` |
| PDF export and import | Not provided | PDFKit or pdf-lib for writing, pdf.js for reading |
| SVG files | Only path strings convert, and the writer changes structure | The product's own reader and writer; SVGO for clean-up |
| CMYK and ICC profiles | Not provided | Little CMS compiled to WebAssembly |
| Point-reducing Simplify | Not provided | The product's own curve fitting; kurbo's fitting; a routine in Josie's own font engine, noted in the local audit |
| The document's path model | Skia's path type loses anchor intent and rewrites arcs | The product's own |
| Blue-noise dithering | Needs a generated threshold texture | The product's own |
| Video and audio decode and encode | Not a renderer's job | WebCodecs with Mediabunny; FFmpeg as a separate LGPL process only if needed |
| GIF and APNG | No encoder | Small MIT writers, or the product's own |
| Tracking, stabilisation, segmentation | Not provided | OpenCV, MediaPipe |
| 3D scenes, lights, materials | Not provided | three.js or Babylon.js |
| Particles | Absent from the 0.42 full build | The node engine, or the 3D engine |

One more finding to carry: the type file of `canvaskit-wasm` 0.42 lists `makeSimplified` and `makeCombined` on paths, and the shipped build has neither. The adapter is written against what runs, with a contract test.

## 8. Geometry kernel

The path model is the product's own: cubic Bezier segments in subpaths, open or closed, with corner and smooth anchors, as designers expect. It is what is stored and edited. Engine path types are converted to and from it.

```ts
interface GeometryKernel {
  outlineStroke(path, stroke): Path[]      // real, editable geometry
  offset(path, distance, join): Path[]
  boolean(op, a, b): Path[]                // unite, subtract, intersect, exclude, divide, trim, merge, crop, outline
  simplify(path, tolerance): Path
  flatten, bounds, length, pointAt, nearest, contains, intersections ...
}
```

Outline Stroke and Expand Appearance return ordinary path nodes that the direct selection tool edits. That is a hard requirement, and it is an acceptance test in Phase 3 and Phase 4.

Candidates after the audit (decision 9):

| Backend | State | Note |
|---|---|---|
| Skia PathOps and stroker through CanvasKit | First implementation. Passed the probe for booleans, outline and offset | Penpot uses PathOps only for strokes and wrote its own shape booleans, so robustness on hard cases must be tested before it is the only backend |
| paper.js `paper/boolean` and `paper/offset` | Second backend to compare | TypeScript, MIT, curve-preserving on plain path data. One maintainer; the rewrite is weeks old. Not run |
| kurbo and linesweeper | Later, if a Rust module is built | What Graphite relies on. Not run |
| Clipper2 | Avoid | Polygon only, and the repository showed as archived |
| Inkscape's geometry | Never linked | GPL family |

Correctness is defined by property tests and a corpus, so backends can be compared on the same cases and swapped.

## 9. Text, layout, color

- **Text.** Shaping and paragraph layout by the renderer's paragraph module (demonstrated for Latin and Arabic) or `harfbuzzjs`; font tables read by `fontkit` or `opentype.js` for outlines, variable axes and OpenType features. Point text in Phase 1; the rest in Phase 8.
- **Layout.** Auto layout maps to flexbox and grid, computed by Taffy or Yoga (decision 11), so a frame lays out the way its generated code will in a browser. The choice was not tested in Phase 0 and is still open.
- **Color.** Conversions by `culori` or Color.js. Tokens are `oklch()` values in VibeStack's file. A color picked freely on the canvas stays a color and can be promoted to a token; only tokens reach code.

## 10. Workspace shell, panels and presets (decisions 23, 24, 35)

The approved arrangement is specified in `WORKSPACE_SPEC.md`: project explorer, creative tool rail, layers and components panel, canvas, inspector and agent window from left to right; menus and the contextual toolbar on top; timeline, graph editor, node editor and versions at the bottom under the canvas.

- **Structure.** The explorer and the tool rail sit outside the dock area, so that collapsing the explorer can never push the tool rail away or cover it. Everything to their right is a dock layout: layers, canvas, bottom tab group, inspector, agent window.
- **Panel system.** A dock layout library behind an interface. The candidate is `dockview-core`, MIT, with no dependencies; its paid enterprise package is not used. Behaviours that sit in the paid package, such as groups that hide to an edge, are written by the product.
- **Workspace presets replace modes.** A preset is a saved layout plus a set of visible tools. It never changes the document format. The approved default is always available.
- **Persistence.** A layout is a small JSON value, saved per user and per preset.
- **State.** Panel arrangement, selection, viewport and playhead are interface state, not document data.

Demonstrated in the layout probe (`experiments/phase0/results/layout-probe.json`): the six columns in the approved order at 1440 by 900, the top bars, the bottom tab group under the canvas, canvas, inspector, timeline and agent window visible together; the explorer collapsing to a 34 px rail with the tool rail still present; independent resizing; a panel floating inside the window; a saved layout restored after reload; the generated application's dev preview embedded in the canvas panel.

Not demonstrated: popout to a separate window, which the browser pane used for the test could not open; behaviour in a desktop shell; placement on a second monitor.

One finding for `WORKSPACE_SPEC.md` to settle: computed, not measured, with the explorer, layers, inspector and agent window at 233 px and the tool rail at 55 px, the canvas is 453 px wide in a 1440 px window, 741 at 1728 and 933 at 1920. The probe measured a 586 px canvas and a 100 px inspector at 1440.

## 11. Motion, nodes, expressions and media

Summary; the detail is `MOTION_AND_NODES.md`.

- **Animation data** lives in the document as one channel per animated property. A channel can hold keyframes, a node graph driver and an expression together. The value is resolved in a fixed order: base, keyframes, driver, expression, then interactive state. Switching editors deletes nothing. Converting to keyframes is an explicit command (decision 27). Demonstrated.
- **Compositions** are nodes with layers. A nested composition is sampled on its own clock. Demonstrated.
- **The node engine** is the product's own: typed sockets, no implicit conversion, validation on every edit, cycles refused unless through a previous frame node, topological order, a cache keyed on resolved inputs (decision 28). Demonstrated except the previous frame node.
- **Expressions** use a constrained language with no JavaScript evaluation (decision 29). Demonstrated with a hostile-input suite.
- **The timeline, graph editor, node editor and inspector** are four views of the same records, all writing through commands.
- **Media** is a separate pipeline through platform codecs (decision 33). Tracking and 3D are separate engines (decision 34). Designed, not tested.

## 12. Agents

Summary; the protocol is `AGENT_PROTOCOL.md` and the evidence is `AGENT_HARNESS_AUDIT.md`.

- A thin host owned by the product starts each agent as a child process that streams JSON events, behind a driver interface (decision 31). Claude Code is the first driver and ran one real story in Phase 0. No whole framework is adopted.
- Agents reach the document only through the command registry, exposed as tools over the Model Context Protocol. Build runs work in their own git worktree and loop on `vibestack check`.
- The interface is not blocked by a run. The host stayed responsive while an agent worked (median 0.085 ms a command, event loop delay 6.35 ms at the 99th percentile), and the page held its frame rate while a synthetic stream of events arrived (demonstrated).
- Nothing reaches main without a person. Approval is needed only for the classes in decision 32.

## 13. Versions and Git

| Product term | Mechanism | Notes |
|---|---|---|
| Undo step | A transaction in the operation log | Not a commit |
| Version | A checkpoint commit | Design, spec and code together |
| Named snapshot | An annotated tag on a checkpoint | |
| Branch | A git branch | A run branch is `run/<run id>` |
| Isolated agent work | A git worktree | Made with `vibestack worktrees add`; it needs its dependencies installed before the agent starts |
| Accept a run | Merge | Structural merge for `design/`, git merge for code, then a fresh check |
| Reject a run | Remove worktree and branch | Main is untouched |
| Object-level history | The log index for the current session and beyond; structural diff between checkpoints by identifier | |
| Visual diff | Both versions of a frame rendered, shown side by side, overlaid and as a list of changed properties | |
| Conflict | The same property of the same node changed on both sides | Shown per object; the designer picks |
| Selective acceptance | Per-object choice in the structural merge | Followed by a check on the result |
| Restoration | Check out a checkpoint into the working document as a new transaction | So restoring is itself undoable |

Structural merge of two branches of a design document was not tested in Phase 0. It is an open spike.

## 14. Security

| Area | Risk | Design |
|---|---|---|
| Expressions | Code execution through animation data | The product's own language with fixed names and functions, a length cap and a step budget. No JavaScript evaluation. Demonstrated against sixteen hostile inputs with a stand-in property link; the real property link is unverified |
| Imported files | Lottie expressions are code in the common player; SVG can carry scripts | Imported expressions are translated to the product's language or dropped with a report, never evaluated. Scripts are stripped. Files are parsed in a worker |
| Node graphs | A graph as a way to run code | Graphs are data. Node types are registered by the product. Third-party node types would need their own sandbox and are not planned yet |
| Agent permissions | An agent doing more than assigned | Its own worktree; an allowed tool list; denied commands; grants set by the host and checked in the dispatcher; budgets. In the Phase 0 run, of 24 shell commands that were not on the host's allow list, 10 were refused and 14 ran (12 reads and listings, one file written by redirection, one `mv`), so the list is not a closed list and did not confine the shell (demonstrated). The agent's own edits, writes and shell redirections in the event stream targeted no tool-owned file (read from the stream after the run). Enforcement needs a host-owned guard and a sandbox or a stricter permission mode (unverified, not tested) |
| Agent instructions from the repository | VibeStack's generated `AGENTS.md` tells agents to merge to main and push | The host's prompt overrides it and git commit, merge and push are denied. The prompt held in one run (demonstrated). The agent attempted none of the denied commands, so that the deny list stops an attempt is unverified; the rule must be enforced by permissions, not by wording |
| Repository hooks under a headless agent | `claude -p` shows no trust dialog: hooks, environment and helper commands in a project's settings are used, and its listed tool servers are connected. An agent that can write those files could give itself a hook (from `AGENT_HARNESS_AUDIT.md`, demonstrated in documentation) | Start the driver with project settings off or supplied by the host, with a strict tool server list and a spend cap; deny writes to `.claude/`, `.mcp.json` and git hooks. The Phase 0 run loaded the project's settings on purpose to exercise VibeStack's guard; the product must not rely on that. Unverified |
| Content as instructions | Text in repositories, web pages, research documents and imported files addressed to an agent | Treated as data. Research agents keep source provenance and mark claims observed or inferred |
| Preview | Generated application code reaching the workspace | The preview runs on its own loopback origin and is embedded in a sandboxed iframe. The host's interface is loopback only, checks origin and needs a session token. Embedding works because the dev server sends no frame headers (demonstrated); the deployed app sets `X-Frame-Options: DENY`, so only the dev preview embeds |
| Scaffolder side effects | The VibeStack scaffolder wrote a hook file and a hook section into the git settings of the repository it ran inside, and caches into the home folder | Never scaffold inside another repository (decision 38). The adapter runs it in a fresh folder and reports what it wrote. Demonstrated and undone |
| Secrets | Keys in documents, logs or agent context | Never stored in the document. `.env` files are not read into a run's context. The operation log, run logs and raw experiment logs stay local and are not committed |
| Supply chain | A changed dependency | Pinned versions with integrity hashes. VibeStack pinned by release tarball address (decision 1), because its version flag resolves to an unrelated npm package |
| Models for tracking and segmentation | Images leaving the machine | Models are stored and run locally |

## 15. Testing standards

| What | Standard |
|---|---|
| Every command | Schema test for valid and invalid input; a property test that apply then undo restores the document byte for byte; the same test run headless; a permission test |
| Document and storage | Save and restore give an equal document and equal bytes; a broken file is refused whole; replaying the log from a snapshot equals the live document; a process killed during a write reopens cleanly |
| Geometry | Property-based tests on random input (fast-check) and a fixed corpus; every defect found becomes a corpus case; each backend runs the same cases |
| Renderer and effects | Reference-image tests on the CPU path with stated tolerances; these live in the engine packages, outside the VibeStack-checked packages, because VibeStack's rule forbids picture comparison in its tests |
| Motion | Sampling exact at keys and clamped outside them; time mapping for nested compositions; every conflict rule in `MOTION_AND_NODES.md` as a test |
| Node engine | Every validation case; evaluation against a plain reference evaluator on random graphs; cache counts asserted; the same result for the same seed |
| Expressions | A hostile-input corpus that only grows; the step budget; fuzzing of the parser |
| Media | Decode and encode round trips on small fixtures; the render queue on the CPU path gives the same frames on every machine |
| Behavioural core | Rules in `spec/` proved; `vibestack check --frozen` in CI |
| VibeStack adapter | Contract tests against the pinned release, including the shape of `check --json`; a scheduled job runs them against the newest release and reports, without failing the build |
| Renderer adapter | Contract tests against the functions that actually exist in the shipped build |
| End to end | Browser journeys with Playwright, each citing the story it walks, as VibeStack requires |
| Performance | Budgets in `ROADMAP.md` run as tests on a named reference machine, in a visible window |
| Tests that can fail | For core packages, break the code on purpose and see the test fail. In Phase 0 five deliberate breaks were each caught; the breaks and the failing output were not recorded |
| Status | A capability is not Implemented without its tests, and not Verified without a recorded run of its acceptance criteria. A probe never changes a status |

Real services are run, not mocked, except one that costs money or cannot be reset locally (an agent call is recorded once and replayed in CI).

## 16. Git standards

- `main` always passes its checks. Work happens on branches and merges by pull request or reviewed merge.
- Small commits. A commit that changes a capability's status changes its code, its tests and the registry together.
- Commit messages name the capability identifiers they touch.
- Agent work is on `run/<run id>` branches, never on `main`. Run commits carry trailers naming the run and the design nodes. No force push. No push without Josie's word.
- Spikes live in `experiments/<short-name>/` on `spike/<short-name>` branches.
- Snapshots are annotated tags.
- Secrets, local settings, the operation log and raw logs are never committed (`.gitignore`).

## 17. Conflicts and limits

| Conflict or limit | Where it bites | Resolution | Status |
|---|---|---|---|
| VibeStack lint forbids effect hooks, timers, animation frames and literal colors | The canvas, the interface | Only the behavioural core is a VibeStack-checked spec; engines and interface live outside its lint (decision 40) | Demonstrated: six lint errors on a small canvas component |
| The same lint applies to generated applications | Exported JavaScript animation, interactive animation and node-driven application behaviour | A spike exports one animation into a VibeStack project and runs the check | Unverified |
| VibeStack's generated agent instructions ask agents to merge and push | Every build run | Host prompt and denied git commands | The prompt held in one run (demonstrated). The deny list was never triggered (unverified) |
| The scaffolder registers a hook in the repository it runs inside | Any attempt to scaffold inside an existing repository, this product's own included | Generated applications are their own repositories (decision 38) | Demonstrated |
| A new worktree has no dependencies and no agent settings | The start of every run | The host installs first; 7.3 s in the probe | Demonstrated |
| The scaffolder's version flag resolves to an unrelated npm package | Pinning | Pin by release tarball address (decision 1) | Demonstrated |
| VibeStack forbids picture comparison in tests | Renderer tests, fidelity checks | Reference-image tests live in engine packages; fidelity is a report (decision 17) | Design |
| VibeStack identifies stories by heading | Trace links | Identifier map in `design/trace.json` | Design |
| Tokens are the only path from design to code | Free colors, exact artwork | Promote to token; export artwork as SVG assets. Creative work itself is never limited to tokens | Design |
| No floating point in specs | Proving geometry | Geometry is tested by properties, not proved | Design |
| CanvasKit lacks PDF, SVG files, glyph outlines, CMYK and ICC, point-reducing simplify | Export, Create Outlines, print, Simplify | Separate libraries or the product's own code (section 7) | Demonstrated |
| CanvasKit's type file names path methods the build lacks | The renderer adapter | Contract tests against the running build | Demonstrated |
| Skia rewrites arcs and adds a closing segment in SVG path strings | Storage and SVG export | The product's own path model and SVG writer | Demonstrated |
| Full redraw is too slow beyond about a thousand complex visible shapes | Large documents | Tile and picture caches, culling (decision 39) | Demonstrated for the problem, suspected for the cure |
| Error-diffusion dithering is sequential | Live preview speed | CPU worker with caching; GPU for ordered, blue-noise and random | Design; both paths ran in the probe |
| GPU output differs slightly between machines | Reproducible effects | The CPU reference is the definition; export uses it | Design |
| Six open columns leave a narrow canvas on small windows | The default workspace at 1440 px wide | A rule in `WORKSPACE_SPEC.md` for what starts collapsed, for Josie to approve | Computed from the intended widths; the probe measured a 586 px canvas and a 100 px inspector at 1440 |
| Popout windows need a second page and a real window | Detaching panels, second monitor | Test in an ordinary browser and in the desktop shell | Unverified |
| Checks take seconds to minutes | Feedback while drawing | Checks belong to runs; the canvas shows the last verdict and staleness. The first full check took 69.5 s; a cached repeat under 1 s | Demonstrated |
| Auto layout engine not chosen | Phase 5 | Taffy against Yoga spike | Not tested |
| AI, PSD, AEP, Figma and Blender formats are proprietary or undocumented in part | Import and export | Each evaluated separately in Phase 10 before any promise; no lossless conversion is promised | Design |
| EPS tools are mostly GPL | Export | Written directly or by way of PDF | Design |
| Data-driven motion tools are C++ under the GPL | Reuse for motion | Read as references only; the model is the product's own | Demonstrated by reading the licence texts (`REPOSITORY_AUDIT.md`), nothing run |
| Platform codecs differ per device; patent duties unsettled | Video export | Ask the platform at run time; fall back to WebM or image sequences; legal reading before distribution | Suspected, unverified |

## 18. Dependency map

Every entry is a candidate until its phase, and each sits behind an interface. Class is one of the seven requirement classes; evidence says what stands behind the row. No library is chosen on popularity.

| Purpose | Candidate | Licence | Class | Evidence |
|---|---|---|---|---|
| Specification and verification | VibeStack 0.4.0, pinned by tarball address | MIT | Architectural requirement for the dependency behind its adapter; the pinned release is the candidate version | Run in Phase 0: scaffold, check, worktree, agent run |
| First agent driver | Claude Code headless mode | Proprietary, Anthropic commercial terms | Candidate dependency | Run in Phase 0. Whether a product may drive a designer's login is unverified |
| Second agent driver | OpenAI Codex command line | Apache-2.0 | Candidate dependency | Source read; not installed |
| Tools for agents | Model Context Protocol TypeScript SDK | Apache-2.0 for new work, MIT for older contributions | Candidate dependency | Source read |
| Rendering | CanvasKit (`canvaskit-wasm` 0.42.0) | BSD-3-Clause | Candidate dependency | Run in Phase 0: 16 of 20 checks |
| Rendering, alternative | Vello | Apache-2.0 or MIT | Candidate dependency | Source read |
| Geometry, first | Skia PathOps and stroker, in CanvasKit | BSD-3-Clause | Candidate dependency | Run in Phase 0 |
| Geometry, second | paper.js | MIT | Candidate dependency | Source read |
| Curve math, later | kurbo, linesweeper | Apache-2.0 or MIT | Candidate dependency | Readme and manifest read |
| Booleans, polygon | Clipper2 | BSL-1.0 | None: excluded | Repository archived on the lookup date |
| Schema validation | Zod | MIT | Candidate dependency | Run in Phase 0 |
| Panels | `dockview-core` 8.11.1 | MIT; the enterprise package is proprietary and not used | Candidate dependency | Run in Phase 0 |
| Panels, alternatives | FlexLayout, rc-dock | MIT, Apache-2.0 | Candidate dependency | Readme read; both React only |
| Node editor interface | xyflow | MIT | Candidate dependency | Source read |
| Auto layout | Taffy, Yoga | MIT, MIT | Candidate dependency | Licence only |
| Shaping | `harfbuzzjs` | MIT | Candidate dependency | Licence only |
| Font tables and outlines | `fontkit`, `opentype.js` | MIT, MIT | Candidate dependency | Licence only |
| Color | `culori`, Color.js | MIT, MIT | Candidate dependency | Licence only |
| Color profiles | Little CMS | MIT | Candidate dependency | Licence only |
| Command palette | `cmdk` | MIT | Candidate dependency | Licence only |
| Interface primitives | Radix, shadcn/ui | MIT, MIT | Candidate dependency | Already VibeStack's choice |
| Property tests | fast-check | MIT | Candidate dependency | Licence only |
| Tests | Vitest, Playwright | MIT, Apache-2.0 | Candidate dependency | Already VibeStack's choice |
| SVG clean-up | SVGO | MIT | Candidate dependency | Licence only |
| PDF | PDFKit, pdf.js, pdf-lib | MIT, Apache-2.0, MIT | Candidate dependency | Licence only |
| PSD evaluation | `ag-psd` | MIT | Candidate dependency | Licence only |
| TIFF | UTIF.js | MIT | Candidate dependency | Licence only |
| Image tracing | VTracer, ImageTracer | MIT, Unlicense | Candidate dependency | Licence only |
| Video and audio containers | Mediabunny | MPL-2.0, used unmodified | Candidate dependency | Documentation read |
| Codecs | WebCodecs | Platform interface | Candidate dependency | Compatibility data read |
| Encoder fallback | FFmpeg as a separate process | LGPL-2.1-or-later build only | Candidate dependency | Licence file read |
| Animation exchange | Lottie format; CanvasKit's Lottie player | Community Specification License 1.0; BSD-3-Clause | Candidate dependency | Player present in the build |
| Runtime export target | Rive runtimes | MIT | Candidate dependency | Licence read |
| Tracking and stabilisation | OpenCV | Apache-2.0 | Candidate dependency | Build configuration read |
| Segmentation and landmarks | MediaPipe | Apache-2.0; model terms unread | Candidate dependency | Task list read |
| 3D | three.js or Babylon.js; Manifold for solids | MIT, Apache-2.0, Apache-2.0 | Candidate dependency | Listing read |
| Collaboration, later | yjs, Loro, Automerge | MIT, MIT, MIT | Candidate dependency | yjs source read; others readme |
| Desktop shell | Tauri, Electron | Apache-2.0, MIT | Candidate dependency | Not tested. A Tauri prototype of Josie's own exists, noted in the local audit |
| Optional converter | Inkscape, as a separate process the user installs | GPL family | Candidate dependency | File lists and licence read; never linked |
| Reference only | Graphite, Penpot, Glaxnimate, Natron, excalidraw, splinely, Lumino, Theatre.js core, BaklavaJS, rete | various | None: reference only | `REPOSITORY_AUDIT.md` |
| Not used | tldraw, nemo, Remotion, Friction, `ffmpeg.wasm`, `@imgly/background-removal`, Golden Layout, AutoGen, Ghostscript, potrace | own licence, GPL family, AGPL, or unmaintained | None: excluded | Decision 18, `REPOSITORY_AUDIT.md`, `AGENT_HARNESS_AUDIT.md` |

VibeStack's own stack, for completeness: Quint (Apache-2.0), Dafny (MIT), LemmaScript (MIT), VibeLang (MIT), Effect (MIT), Bombadil (MIT), Alchemy (Apache-2.0), Storybook (MIT).
