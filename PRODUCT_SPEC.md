# Product specification

The master specification. It consolidates the four briefs Josie gave on 2026-12-07 and the master product amendment she gave the same day into one document.
Nothing in those briefs or in the amendment has been removed, merged away or replaced with a placeholder. The itemised list of every capability, with its status, is `FEATURE_REGISTRY.md`. If the two files disagree, this file wins and the registry is corrected in the same change.

The amendment expands and clarifies the first briefs. It does not replace the original product vision. Where it changes an earlier statement, the earlier statement is kept here, marked as superseded, with the decision number and the reason.

External repository research may change how the product is built. It does not change what is being built.

Working title: VibeStack Design Workspace (name not decided, see `DECISIONS.md`, open question 1).

Section numbers 1 to 15 are the ones of the first consolidation. Sections 16 to 31 were added by the amendment. Section 16 maps every part of the amendment to its place in this file.

## 1. What this is

A visual, specification-driven, agentic software development environment for designers.

It began with Shaw's suggestion to build a Figma-like interface using VibeStack and to integrate VibeStack into the interface itself, so that a person can visually design an application, define user stories, and generate functional software.

References: https://github.com/lalalune/vibestack (on 2026-12-07 this address resolves to https://github.com/SlopDotCash/vibestack) and https://github.com/eliza-research/thenetwork/issues/1678. The issue is a conceptual reference, not an executable dependency.

It combines the creative tooling of Adobe Illustrator with the structured interface design of Figma, and uses VibeStack as its specification and application development engine. The objective is a unified creative development environment with professional manual design capabilities and an integrated agentic engineering system.

### Vision, as amended

A unified professional creative development environment that combines the functionality and interaction paradigms of:

- Adobe Illustrator,
- Figma,
- FigJam,
- Adobe After Effects,
- Blender's node-based editors,
- VibeStack,
- Git,
- autonomous multi-agent orchestration.

These are functional and interaction references. They are not requirements to reproduce proprietary source code or branding.

The application must work on its own as professional creative software, without AI. The creative application is the product. AI extends what it can do.

A person should eventually be able to conduct research, develop brand identities, create illustrations, design interfaces, produce motion graphics, build functional applications and manage software implementation within one project.

## 2. Core principle

Design, specification and implementation exist within a single connected environment. Design artifacts do not become disconnected from the underlying software.

Priorities, in every trade-off: extensibility, human creative control, traceability, verified functionality.

The non-negotiable principles of the amendment are section 31.

## 3. What this is not

- Not a superficial Figma clone.
- Not a generic chatbot with a canvas.
- Not a wireframing tool, and not only an AI application generator. It is a professional creative design environment.
- Not an AI-generated interface preview. The designer directly manipulates visual elements and creates original vector artwork.
- Not built from proprietary Adobe or Figma source code, assets or branding. Illustrator and Figma are interaction references only. The software is original and uses familiar professional conventions. The same holds for FigJam, After Effects and Blender.
- Not a set of separate applications. A person is never forced to switch between applications to reach research, design, motion, nodes, build or agents.
- Not a tool whose motion design stops at application transitions or simple animated SVGs.
- Not a tool with decorative nodes, decorative menus or any other control that looks finished and does nothing.

## 4. Product pillars

The long-term product combines all eleven:

1. FigJam-style research and ideation.
2. Figma-style visual design.
3. Component libraries and design systems.
4. User stories and behavioral specifications.
5. Agent orchestration.
6. Parallel implementation and iteration.
7. Visual version control.
8. Functional application previews.
9. Testing and verification.
10. Git integration.
11. Deployment.

The amendment adds three: Illustrator-level illustration and brand identity work (already the creative engine of section 7), After Effects level motion graphics, animation and compositing (section 19), and functional Blender-inspired node editing (section 20).

## 5. Workspace interface

The arrangement below is an approved product requirement in the amendment's own words (its section 2). These documents file it under the class approved interface requirement, because it says how the workspace is arranged (decision 23). The class does not lower its force: the arrangement is fixed and only Josie changes it. The full requirement for every panel, with its docking rules and what Phase 0 demonstrated, is `WORKSPACE_SPEC.md`. If that file and this one disagree, this one wins.

### 5.1 The fixed default arrangement

Horizontal order, left to right:

1. Retractable project explorer.
2. Illustrator-style creative toolbar.
3. Figma-style layers, components and assets panel.
4. Central infinite canvas.
5. Figma-style property inspector.
6. Dedicated agent management window.

Top: an Illustrator-inspired traditional application menu and a contextual toolbar.

Bottom: an After Effects-inspired timeline and graph editor, with access to Blender-inspired node editing, version history and technical tools.

- All major panels must eventually support independent resizing, collapsing, docking and detaching.
- A person must be able to show the canvas, the property inspector, the timeline and the agent window at the same time.
- A person is not forced to switch between separate applications to reach these capabilities.
- External engines and libraries adapt to this workspace. They do not dictate its interface.

What the first briefs said, kept and brought up to date:

- Traditional top application menus, Illustrator-inspired. The first list was File, Edit, Object, Type, Select, Effect, View, Window, Agents, Help. The amendment makes it thirteen: File, Edit, Object, Type, Select, Composition, Layer, Effect, Animation, View, Window, Agents, Help. Menus provide nested dropdowns, contextual commands, searchable commands and customizable keyboard shortcuts.
- A context-sensitive horizontal control toolbar.
- A far-left vertical creative toolbar with nested tool flyouts. Superseded in one respect (decision 23): the project explorer is now the outermost panel on the left, and the creative toolbar comes immediately after it.
- A secondary left panel for layers, pages, components, assets and research. Superseded in one respect (decision 23): pages and project organization move to the project explorer; layers, components and assets stay in the contextual panel, which comes immediately after the creative toolbar and is independent of the explorer. Research material stays reachable from this panel.
- An infinite, zoomable central canvas.
- A Figma-inspired right inspector for geometry, typography, grids, auto layout, constraints, appearance, behaviors and specifications.
- A collapsible bottom drawer for agents, Git branches, version history, terminal output and testing. Superseded (decision 23, amendment sections 2 and 9): agents move to a dedicated, independently dockable window on the far right. The bottom area holds the timeline, the graph editor, the node editor, version history and the technical tools (Git branches, terminal output, testing).
- Resizable, dockable and collapsible panels, now also detachable.
- Customizable workspaces and keyboard shortcuts.
- A command palette exposing all registered application operations.
- Context-sensitive right-click menus.

### 5.2 Project explorer

The outermost panel on the left, before the creative toolbar. It is not the same panel as the contextual layers and components panel. It combines the organizational capabilities of a desktop file manager, an IDE project explorer and Figma's project organization.

Support: multiple projects, nested folders, expandable folder trees, collapsible folder trees, independent panel collapse, retractable drawer behavior, adjustable width, persistent panel preferences, drag-and-drop organization, custom ordering, sorting by name, modification date and type, search, filtering, favorites, pinned pages, recently opened projects, multiple open document tabs, project-level agent indicators, version indicators, unsaved-change indicators, contextual menus, page duplication, project duplication, import and export.

When collapsed it keeps a minimal navigation rail or an accessible expansion control. The creative toolbar stays visible and usable when the explorer is collapsed. The explorer never obscures or replaces the creative toolbar.

### 5.3 Creative toolbar

Immediately after the project explorer. Professional tools and flyouts for: selection and direct selection, group selection, magic wand and lasso, pen and curvature tools, anchor-point editing, pencil and smooth tools, paintbrush and blob brush, shape creation, shape builder, line and arc tools, spiral tools, grid tools, typography, area type, type on a path, eyedropper, gradient editing, mesh editing, width tools, rotation and reflection, scaling and shearing, free transformation, perspective transformation, warp and distortion, scissors, knife, eraser, artboards, hand and zoom, research objects, animation tools.

The complete tool registry is section 7.1.

### 5.4 Layers, components and assets panel

Immediately after the creative toolbar, independent of the project explorer. It reflects the active page and the selection.

Support: layer hierarchy, nested groups, frames, components, component instances, component variants, component properties, component libraries, assets, design tokens, variables, styles, media, saved selections, visibility, locking, layer search, drag-and-drop reordering, agent-generated alternatives.

### 5.5 Canvas

Provide: infinite canvas, artboards, frames, multiple compositions, direct manipulation, pan and zoom, rulers, guides, snapping, layout grids, alignment guides, pixel preview, outline preview, motion preview, application preview, research objects, visual comparisons, branch comparisons, object annotations, agent activity overlays.

A person can keep editing the canvas while agents perform isolated background tasks.

### 5.6 Property inspector

Immediately to the right of the canvas. Contextual sections for: position, dimensions, rotation, anchor points, geometry, typography, auto layout, flexbox, grid layout, constraints, responsive behavior, layout grids, spacing, alignment, fill, stroke, appearance, effects, variables, design tokens, component properties, materials, animation, expressions, interactions, application states, user stories, acceptance criteria, research evidence, implementation references, agent assignments.

Collapsible sections and context-sensitive controls. Multi-selection editing and mixed property values. The inspector is never replaced by an agent chat window.

### 5.7 Agent window

On the far right, after the property inspector. An independently dockable panel, not exclusively a bottom drawer or a modal.

Support: independent collapse and expansion, adjustable width, detachment, second-monitor placement, persistent layout preferences, individual agent conversations, team conversations, agent creation, agent configuration, model selection, provider selection, model stacking, task assignment, task queues, active and idle agent states, parallel execution, execution progress, tool activity, context inspection, permission configuration, token and cost monitoring, error reporting, cancellation, pause and resume, checkpoint recovery, branch management, version comparison, selective acceptance, rejection, merging.

A person can assign agents to selected objects, layers, frames, pages, compositions, node graphs, components, specifications or entire projects. Agent outputs stay editable. The panel exposes execution state and meaningful results, not only conversational responses.

### 5.8 Bottom area

The timeline is dockable beneath the central canvas (section 19). The graph editor sits with it. The node editor is reachable from the bottom area and independently detachable (section 20). Version history and the technical tools live here too.

## 6. Workspace presets, formerly workspace modes

**Superseded statement, kept for the record.** The first briefs said: "Research, Design, Prototype, Motion, Build and Test. They share one canonical project data model. They are not disconnected applications."

**As amended (decision 24).** The six modes become customizable workspace presets. Reason: the amendment (sections 4 and 20) requires that every page of a project uses one document format and that a preset changes the visible tools and the panel arrangement, never the document. The second sentence of the old statement stands unchanged: every preset works on the same project data model, and none is a disconnected application.

Presets: Research, Graphic design, Illustration, UI design, Design systems, Prototyping, Motion graphics, Compositing, Procedural design, Development, Testing.

What each former mode was for, and the presets that carry it:

| Former mode | Presets |
|---|---|
| Research | Research |
| Design | Graphic design, Illustration, UI design, Design systems |
| Prototype | Prototyping |
| Motion | Motion graphics, Compositing, Procedural design |
| Build | Development |
| Test | Testing |

Rules:

- Presets may change visible tools and panel arrangements.
- The approved default workspace layout of section 5.1 always remains available.
- All presets operate on the same underlying project architecture.
- Presets are customizable.

## 7. Creative engine

Adobe Illustrator is the reference for creative capabilities; Figma is the reference for structured interface design, component management and property inspection. Official creative capability reference: https://helpx.adobe.com/illustrator/desktop/get-started/learn-the-basics/illustrator-tools-reference.html

All previously specified Illustrator capabilities are preserved. The amendment's lists are added under each heading.

### 7.1 Creative tool registry

A centralized registry of creative tools and commands.

- **Selection:** selection, direct selection, group selection, magic wand, lasso, artboard selection, multi-selection, selection by shared attributes, saved selections.
- **Drawing:** pen, curvature, pencil, brush, blob brush, anchor-point editing, smooth, join, path eraser, shaper, line, arc, spiral, rectangle, rounded rectangle, ellipse, polygon, star, flare, rectangular grid, polar grid.
- **Transformation:** move, rotate, reflect, scale, shear, free transform, perspective transform, reshape, variable-width stroke, warp, twirl, pucker, bloat, scallop, crystallize, wrinkle, puppet warp.
- **Cutting and geometry:** eraser, scissors, knife, shape builder, path joining, path splitting, compound paths, Boolean operations, path simplification, offset paths, stroke outlining.
- **Painting and appearance:** eyedropper, fill, stroke, gradient, gradient mesh, live paint, blend, custom brushes, patterns, symbols, graphic styles.
- **Typography:** point text, area text, vertical text, text on a path, individual glyph manipulation, variable fonts, OpenType features, kerning, tracking, leading, ligatures, text wrapping, text threading, conversion to outlines.
- **Navigation and precision:** hand, zoom, rotate canvas, rulers, guides, smart guides, snapping, measurement, dimensioning, perspective grids, artboard management.
- **Symbols and data visualization:** reusable symbols, symbol distribution, symbol transformations, editable charts, data-driven graphics, graph generation.
- **Added by the amendment:** research object tools and animation tools in the creative toolbar. The toolbar groups of section 5.3 are the approved arrangement of this registry in the interface.

### 7.2 Object menu operations

Command families: transform; arrange and stacking order; align and distribute; group and ungroup; lock, unlock, hide and reveal; expand; expand appearance; flatten transparency; rasterize; outline stroke; offset path; join and average paths; simplify paths; add, remove and convert anchor points; reverse path direction; unite, subtract, intersect and exclude; divide, trim, merge, crop and outline; blend objects and expand blends; envelope distortion; clipping masks; opacity masks; compound paths; image tracing; gradient mesh creation; pattern creation; radial, grid and mirrored repetition; objects distributed along paths.

The amendment's list of object and path operations, all included: outline stroke, offset path, simplify path, join and average, reverse path direction, expand, expand appearance, compound paths, clipping masks, opacity masks, Boolean operations, Pathfinder-style operations, blend operations, repetition, pattern creation, envelope distortion, live shape modification, alignment, distribution, grouping and isolation, text outlining.

Two hard requirements:

- **Outline Stroke generates editable vector geometry.** It does not merely simulate an outlined appearance.
- **Expand Appearance converts supported procedural appearances into editable geometry or raster data, as appropriate.**

### 7.3 Appearance and rendering engine

Ordered, non-destructive appearance stacks at the object, group, fill and stroke levels.

Appearance properties: multiple fills and strokes; stroke alignment; caps, joins and miter limits; dashed strokes; arrowheads; variable stroke widths; brush profiles; opacity; blend modes; clipping and opacity masks; gradients and patterns; reusable graphic styles.

Gradient capabilities: linear; radial; conic; freeform; mesh; gradient strokes; multiple color and opacity stops; RGB and perceptual interpolation; adjustable gradient dithering.

The amendment's appearance list, all included: multiple fills, multiple strokes, non-destructive appearance stacks, gradient fills and strokes, gradient meshes, patterns, textures, blend modes, transparency, variable-width strokes, dashed strokes, brushes, graphic styles, reusable appearance presets, RGB and CMYK workflows where technically feasible, color profiles, swatches and palettes.

Artistic freedom is preserved. Creative exploration is not restricted to predefined design tokens.

### 7.4 Effects engine

A modular effect system supporting both vector and raster processing. Effects are reachable through traditional dropdown menus, property controls and compatible node graphs.

- **Vector effects:** offset paths, outline strokes, transform effects, roughen, zigzag, twist, pucker and bloat, rounded corners, warp, distortion, repetition, procedural geometry.
- **Raster effects:** Gaussian blur, motion blur, radial blur, sharpening, grain, noise, pixelation, color halftone, posterization, threshold, color quantization, chromatic aberration, displacement, glitch effects, texture overlays, drop shadows, inner and outer glow.
- **Dithering:** a dedicated Effect, Dither submenu and an editable effect inspector. Support: ordered Bayer dithering, Floyd-Steinberg error diffusion, Atkinson dithering, random dithering, blue-noise dithering, monochromatic and multicolor palettes, custom palette mapping, adjustable bit depth, pixel size, threshold, intensity, seed, pattern scale, live preview. Dithering must be usable as a non-destructive effect on vector objects, images, gradients, groups and complete artboards. The amendment restates it as an editable, non-destructive effect with ordered dithering, Bayer matrices, Floyd-Steinberg, Atkinson, random dithering, blue-noise dithering, adjustable palettes, bit depth, scale, intensity, seed and live preview.
- **3D and materials:** architect support for extrusion, beveling, revolving, inflation, lighting, material properties, texture mapping, camera positioning and perspective. Extended by section 25.

The effect registry is expanded for motion and compositing work in section 23.

### 7.5 Color management

RGB, HSL, HSV, HEX, CMYK, Lab and perceptual color spaces where technically appropriate. Include: global swatches, color libraries, design tokens, semantic colors, color harmonies, recolor artwork, palette extraction, spot color architecture, ICC color-profile architecture, print and screen preview modes.

### 7.6 Figma-style interface design capabilities

Frames, nested frames, responsive layouts, auto layout, grids, constraints, reusable components, variants, component properties, variables, tokens, themes, overrides, shared libraries, interactive states and prototype connections.

Vector artwork must be usable inside interface components without losing editability.

The panel that shows these is section 5.4. The inspector sections that edit them are section 5.6.

## 8. Agents

- Agents receive assignments scoped to individual objects, components, frames, user stories or entire applications. As amended: to selected objects, layers, frames, pages, compositions, node graphs, components, specifications or entire projects.
- They support isolated execution, parallel iterations, traceable changes and human-controlled acceptance or rejection.
- Every implemented creative operation exposes a structured, validated command interface. The human-facing menus, keyboard shortcuts, property inspector and agent tools invoke the same underlying command system.
- Example command identifiers: `path.outlineStroke`, `path.offset`, `path.simplify`, `shape.booleanUnion`, `text.createOutlines`, `effect.dither.apply`, `effect.dither.update`, `gradient.createMesh`, `appearance.expand`, `component.createVariant`, `layout.applyAutoLayout`, `agent.createBranch`. The amendment's longer list is in section 28.
- Agents can inspect objects, execute permitted commands, generate alternative versions, modify parameters and return editable results.
- Agent changes are traceable, reversible and isolated until accepted by the user.
- The designer's creative authority is preserved. The protocol is `AGENT_PROTOCOL.md`.
- The agent window is section 5.7. The harness requirements, the roles, the permissions and the autonomy rules are section 29.

## 9. Document and version architecture

Persistent identifiers for every object, layer, component, user story, specification and implementation artifact.

Support: undo and redo; transaction-based editing; named snapshots; branches; visual diffs; object-level change history; selective acceptance of agent changes; conflict detection; reproducible procedural effects; design-to-code traceability; Git integration.

A canonical data model connects visual elements, components, user stories, specifications, generated code and versions. It is defined in `ARCHITECTURE.md`.

Pages and project documents are section 17. Local-first storage and versioning are section 30.

## 10. Import and export

Architect support for SVG, PDF, PNG, JPEG, WebP, TIFF, EPS, CSS, HTML, React components, design tokens and native project files.

Evaluate AI, PSD and Figma interoperability separately, based on documented format availability, licensing and technical feasibility.

Support artboard export, batch export, multiple resolutions, transparent backgrounds and editable vector output.

Rendering, the render queue, motion formats and further interoperability are section 27.

## 11. VibeStack

VibeStack is the specification-driven application development integration. It is used to build this product and then powers application generation within it.

- Every integration assumption is verified against the actual repository before an adapter is designed. No capability is assumed.
- The audit, the integration points, the limitations and the missing capabilities are in `VIBESTACK_INTEGRATION.md`.
- The architecture is modular and does not duplicate what VibeStack already does.

### Product independence, as amended

- This is a separate product with VibeStack as a modular dependency.
- VibeStack v0.4.0 is pinned first, subject to Phase 0 verification. Phase 0 ran it on 2026-12-07; the result is in `VIBESTACK_INTEGRATION.md`.
- The integration is isolated behind a versioned adapter.
- VibeStack provides specification and verification infrastructure. It does not provide its own autonomous agent runtime. This understanding came from the source audit and was to be verified by actual execution; that run is recorded in `VIBESTACK_INTEGRATION.md` and `PHASE_0_REPORT.md`.
- This application provides or integrates the orchestration layer.
- It is not assumed that VibeStack Studio can be embedded.
- Compatible formats, infrastructure and architectural patterns are reused where appropriate.
- "Used to build this product" is narrowed by decision 40: only the behavioural core of this product is a VibeStack-checked specification. The engines and the interface are built outside VibeStack's lint.

Independently replaceable modules are maintained for: document management, rendering, geometry, motion, node evaluation, media processing, command execution, agent orchestration, research, versioning, VibeStack integration.

## 12. Proof of concept

The first proof of concept must demonstrate that a designer can:

1. create or modify a visual interface,
2. attach a user story,
3. invoke VibeStack to implement it,
4. preview the resulting application, and
5. preserve the relationship between the design and the implementation.

As amended, the end-to-end proof of concept demonstrates that a person can:

1. create a project,
2. organize project folders,
3. create a research page,
4. create a design page,
5. copy editable research objects onto the design page,
6. draw an application frame,
7. attach a user story,
8. assign an agent from the dedicated agent window,
9. generate a functional application,
10. continue designing during agent execution,
11. preview the generated application,
12. inspect changes,
13. detect design-to-code drift,
14. accept or reject the result.

Its definition and acceptance criteria are Phase 2 in `ROADMAP.md`. The shell it runs in is Phase 1, the workspace foundation: traditional top menus, contextual toolbar, retractable outermost project explorer, Illustrator-style creative toolbar, layers and components panel, central canvas, Figma-style property inspector, dedicated agent window, bottom timeline and node workspace, project persistence, shared command infrastructure.

## 13. Implementation rules

- Architect the system for the complete product vision, and implement it incrementally.
- Establish the VibeStack integration and a working end-to-end design-to-application workflow before attempting full feature parity with existing design software.
- Do not attempt to implement every capability in a single generation pass.
- First establish the complete capability registry, document schema, rendering architecture, command system and implementation roadmap.
- Every capability has an explicit status: Planned, In development, Implemented, Verified, Blocked.
- Do not present nonfunctional menu items as completed features.
- Build and verify the foundational geometry, appearance and editing engines before implementing advanced effects.
- Use existing compatible open-source libraries where appropriate. Audit their licensing, performance and integration constraints.
- Do not silently remove features, substitute functional requirements with visual placeholders, or change the product direction.
- Before writing application code: consolidate the requirements, audit VibeStack, inventory every feature, identify dependencies, conflicts and limits, establish the rendering engine, document model, command registry and agent architecture, write a phased roadmap with measurable acceptance criteria, identify open-source libraries, and establish Git version control, testing standards and persistent project documentation.
- The architecture and implementation plan are presented for review before the build begins.

Added by the amendment:

- The nine committed documents and the 412-capability registry are the baseline. Previously established functionality is not removed.
- Every capability in the registry has: unique identifier, description, category, dependencies, implementation phase, acceptance criteria, verification method, status, known limitations. Overlapping entries are deduplicated without removing their functional requirements.
- Before an independent graphics engine or agent harness is committed to, a comparative audit is made of external repositories (`REPOSITORY_AUDIT.md`), agent harnesses (`AGENT_HARNESS_AUDIT.md`) and Josie's existing local infrastructure (`LOCAL_INFRASTRUCTURE_AUDIT.md`). Candidates are judged by what they actually implement, not by popularity, stars, marketing language or demonstrations.
- At least three build strategies are compared: an independent application on modular libraries and engines, an extension of an existing creative application, and a unified shell that integrates several engines and agent subsystems. No strategy may silently remove approved functionality or alter the approved workspace layout. Any proposed product-level compromise is documented and submitted for review.
- Existing infrastructure is reused wherever it gives demonstrable engineering value. Engines, libraries, compatible source code and agent harnesses may be borrowed without surrendering the approved product design. Incompatible or proprietary source code is never copied.
- A candidate rendering library stays a candidate until its evaluation is reviewed. Rendering is kept distinct from geometry editing, motion evaluation, compositing and media processing, and capabilities that need separate engines are named.
- Nothing is marked verified merely because a library claims to support it. Every recommendation separates verified evidence from assumption. Test results are never fabricated; failed experiments are reported.
- Phase 0 is research and technical verification with minimal experiments. It does not attempt professional feature parity. External costs, published repositories, exposed credentials and public deployment need authorization. External repositories are not substantially forked or integrated before the comparative architecture review.
- Full production implementation does not begin before the Phase 0 findings have been reviewed. The findings are `PHASE_0_REPORT.md`.
- Unimplemented controls are not represented as working functionality.
- One authoritative specification hierarchy is kept. No conflicting versions of the same requirement are created.

## 14. Source of truth

The first consolidation named nine documents. The amendment extends them into one hierarchy, in this order of authority:

1. `PRODUCT_SPEC.md`: what the product must be. Wins over every other file.
2. `WORKSPACE_SPEC.md`: the approved workspace arrangement and every panel's requirements.
3. `FEATURE_REGISTRY.md`: every capability, generated by `tools/build_registry.py` from registry data kept in the repository.
4. `ARCHITECTURE.md`: how it is built. Its supporting document `MOTION_AND_NODES.md` holds the motion engine, the node engine, expressions, the synchronized editing rules and the media pipeline.
5. `AGENT_PROTOCOL.md`, `VIBESTACK_INTEGRATION.md`, `DESIGN_SYSTEM.md`.
6. `ROADMAP.md`, `DECISIONS.md`.
7. Evidence, not requirements: `REPOSITORY_AUDIT.md`, `AGENT_HARNESS_AUDIT.md`, `LOCAL_INFRASTRUCTURE_AUDIT.md` (kept on Josie's machine, not in the shared repository), `PHASE_0_REPORT.md`, and the probes under `experiments/phase0/`.
8. `CLAUDE.md` (instructions for agents) and `HANDOFF.md` (status and open tasks for other developers).

A requirement changes only when Josie asks for the change. The change is made here first, dated, then carried into the other files in the same commit.

## 15. Where the briefs left room

Stated here so that nothing is filled in by guesswork. Each is an open question in `DECISIONS.md`.

- Motion mode was named and not described. Answered by the amendment: section 19.
- Research mode was described only as FigJam-style research and ideation. Answered by the amendment: section 18.
- The product name, the platform, the licence and the team are not stated. Still open. The amendment adds that the product starts as a single-user, local-first workspace.
- Whether more than one person edits a project at the same time was not stated. Answered by the amendment: single user first, with an architecture that allows collaboration later (section 30).

Left open by the amendment itself, and raised as proposals rather than filled in:

- Which panels start open on a small window. With all six columns open, the canvas is narrow on a 1440 pixel wide window. The options are in `WORKSPACE_SPEC.md`.
- How a product may drive a designer's own model account. See `AGENT_HARNESS_AUDIT.md` and `DECISIONS.md`.

## 16. Requirement classes and the amendment map

Every requirement and every dependency carries one of seven labels (decision 36):

| Class | Meaning | Where it applies in this file |
|---|---|---|
| Approved product requirement | What the product must do | Sections 1 to 4, 7 to 10, 12, 17 to 27, 31 |
| Approved interface requirement | How the workspace is arranged | Sections 5 and 6, and `WORKSPACE_SPEC.md` |
| Architectural requirement | A property the build must have | Section 11 (independence, adapter, replaceable modules), section 21 (one animation data model), the evaluation engine of section 20, sections 28 to 30 |
| Candidate dependency | A library or engine under evaluation | None in this file. Candidates are named in `ARCHITECTURE.md`, `DECISIONS.md`, `REPOSITORY_AUDIT.md` and `AGENT_HARNESS_AUDIT.md` |
| Experimental infrastructure | Throwaway probes | `experiments/phase0/` |
| Future capability | Something the product is architected for and builds later | Tracking and video processing (24), 2.5D, 3D and materials (25), the rotoscoping and optical-flow architectures in section 23, collaboration (30), the interoperability evaluations of section 27, the eventual agent roles of section 29 |
| Verified implementation | Built, tested and checked against its acceptance criteria | Nothing yet. Phase 0 produced probes, not product code. Every registry status is Planned |

Where each part of the amendment lives:

| Amendment section | In this file |
|---|---|
| Instructions and precedence | Opening paragraphs, sections 13 and 16 |
| 1 Product vision | Section 1 |
| 2 Fixed workspace layout | Section 5.1 |
| 3 Retractable project explorer | Section 5.2 |
| 4 Unified pages and project documents | Section 17 |
| 5 Illustrator-inspired menus and creative tools | Sections 5.1, 5.3 and 7 |
| 6 Figma-inspired layers and components | Sections 5.4 and 7.6 |
| 7 Central infinite canvas | Section 5.5 |
| 8 Figma-inspired right property inspector | Section 5.6 |
| 9 Dedicated agent window | Sections 5.7 and 8 |
| 10 FigJam-inspired research capabilities | Section 18 |
| 11 After Effects-level motion design | Section 19 |
| 12 Blender-inspired node editor | Section 20 |
| 13 Synchronized motion editing | Section 21 |
| 14 Expressions | Section 22 |
| 15 Effects and compositing | Section 23 |
| 16 Tracking and video processing | Section 24 |
| 17 2.5D, 3D and materials | Section 25 |
| 18 Audio and media | Section 26 |
| 19 Rendering, export and interoperability | Section 27 |
| 20 Workspace presets | Section 6 |
| 21 Product independence and VibeStack | Section 11 |
| 22 Shared command architecture | Section 28 |
| 23 Agent harness requirements | Section 29 |
| 24 Agent permissions and autonomy | Section 29 |
| 25 Versioning and local-first architecture | Section 30 |
| 26 to 30 Audits, methodology, strategies, technical verification | Section 13; the audit documents; `ARCHITECTURE.md` |
| 31 Feature registry and documentation | Sections 13 and 14 |
| 32 Phase 0 authorization, 34 Required Phase 0 report | Section 13; `PHASE_0_REPORT.md` |
| 33 Implementation roadmap | Section 12; `ROADMAP.md` |
| 35 Non-negotiable product principles | Section 31 |

## 17. Pages and project documents

There are no fundamentally separate document systems for research, illustration, UI design and motion graphics (decision 25).

Every project contains pages organized within folders. Example:

```
Project
  Research
    Research board
    Interviews
    Affinity mapping
    User journeys
  Brand
    Logo exploration
    Typography
    Visual identity
  Product
    Design system
    Application UI
    Prototypes
  Motion
    Hero animation
    Sizzle reel
    Motion studies
  Development
    Specifications
    Implementation
    Testing
```

These categories are organizational conventions. They are not restrictive document types.

Every page supports compatible object types, including: sticky notes, research evidence, diagrams, connectors, vector artwork, typography, images, video, components, application frames, animation objects, compositions, node graphs, specifications, annotations.

Rules:

- A person can copy and paste editable objects between pages, including copying FigJam-style research directly onto production design pages.
- Moving objects preserves persistent identifiers and relationships.
- Duplicating objects generates appropriate new identities while preserving provenance.
- Compositions may contain specialized timing and rendering information, and remain reusable objects within the shared project architecture.
- Workspace presets change available tools and panel arrangements, not the fundamental document format.

## 18. Research

Research is a first-class product capability, FigJam-inspired.

Include: freeform whiteboarding, sticky notes, connectors, mind maps, flowcharts, affinity mapping, user journeys, service blueprints, personas, information architecture, competitive analysis, interview notes, transcripts, research repositories, evidence management, citations, research synthesis, behavioral hypotheses, user stories, acceptance criteria, prioritization, voting, annotations, research-to-design traceability.

Rules:

- Research objects are editable on any compatible project page.
- Evidence can be linked directly to design decisions, components, user stories, implementation artifacts and test results.
- Research agents preserve source provenance and distinguish observed evidence from inferred findings.

## 19. Motion design

Motion design is not reduced to application transitions or simple animated SVGs. The long-term target is professional motion graphics, animation and compositing at the level of After Effects.

A person should eventually be able to produce: brand films, sizzle reels, animated identities, kinetic typography, motion graphics advertisements, title sequences, explainer videos, experimental graphics, product demonstrations, interactive animations, video composites.

- **Compositions:** nested compositions, precompositions, composition dimensions, frame rates, duration, timecode, work areas, markers, multiple composition viewers, composition dependencies, proxy assets, preview quality, resolution controls.
- **Timeline:** dockable beneath the central canvas. Multiple layers, layer ordering, layer trimming, layer splitting, layer duplication, layer sequencing, layer markers, parenting, null objects, adjustment layers, shape layers, text layers, image layers, video layers, audio layers, solid layers, camera layers, light layers, track mattes, guide layers, layer locking, solo and visibility, time stretching, time remapping, nested timelines.
- **Keyframes:** animation of all compatible properties. Linear interpolation, Bézier interpolation, hold keyframes, spatial interpolation, temporal interpolation, custom easing, automatic Bézier handles, keyframe copying, keyframe sequencing, staggering, looping, animation presets, motion paths, roving keyframes where applicable.
- **Graph editor:** value graphs, speed graphs, editable Bézier handles, velocity controls, influence controls, spring curves, multiple property comparison, graph navigation.
- **Shape animation:** trim paths, repeaters, merge paths, offset paths, round corners, pucker and bloat, twist, wiggle paths, wiggle transforms, zigzag, path morphing, animated stroke widths, animated dash patterns, animated gradients.
- **Typography animation:** per-character animation, per-word animation, per-line animation, range selectors, randomized selectors, expression-driven selectors, tracking, baseline animation, text on paths, character rotation, character scaling, character opacity, glyph manipulation, variable font animation, text reveals. Editable text is preserved wherever possible.

## 20. Node editor

A functional visual programming system inspired by Blender's Geometry Nodes, Shader Editor and Compositor. It is reachable from the bottom workspace area and independently detachable. A person clicks, drags, connects and configures nodes through dropdowns and editable controls.

- **Interaction:** infinite node canvas, draggable nodes, typed sockets, drag-to-connect edges, searchable Add Node menus, contextual dropdowns, inline parameters, color pickers, numeric fields, sliders, live previews, node duplication, node grouping, nested subgraphs, reusable node groups, node libraries, presets, frames, comments, rerouting, muting, bypassing, graph validation, error visualization, dependency tracking, undo and redo.

Node categories:

- **Events:** click, hover, scroll, drag, keyboard, pointer movement, page load, component state changes, timeline events, data changes.
- **Transform:** position, rotation, scale, skew, perspective, coordinate transformation.
- **Geometry:** shape generation, path manipulation, Boolean operations, extrusion, morphing, repetition, deformation, displacement, procedural geometry.
- **Appearance:** color, opacity, fill, stroke, gradients, patterns, textures, materials, blur, dither, noise, blending.
- **Timing:** time, delay, duration, loops, sequences, stagger, time remapping, frame sampling.
- **Physics:** springs, bounce, elasticity, inertia, gravity, friction, damping.
- **Mathematics:** arithmetic, trigonometry, noise, random values, interpolation, normalization, range mapping, vector operations.
- **Logic:** conditions, comparisons, switches, Boolean logic, state machines, event routing.
- **Data:** variables, design tokens, component properties, application state, authorized external data.
- **Compositing:** image inputs, masks, alpha channels, blend operations, color correction, channel manipulation, render passes.
- **Outputs:** object properties, geometry, materials, animation channels, component states, rendered frames, application behaviors.

The node editor has a real evaluation engine. It defines typed data flow, evaluation order, caching, dependency tracking, validation and explicit feedback-loop rules. Decorative nodes without functional behavior are not implemented. The engine is defined in `MOTION_AND_NODES.md`.

## 21. Synchronized motion editing

The timeline, the graph editor, the node editor and the property inspector operate on compatible underlying animation data.

A person can:

1. create a keyframe manually,
2. adjust its easing in the graph editor,
3. drive a compatible property through nodes,
4. modify a property through an expression,
5. inspect the resulting value,
6. preview the animation,
7. assign an agent to improve it,
8. review alternative versions.

Explicit rules are defined for conflicts between keyframes, expressions, procedural nodes and interactive state. Existing animation data is never silently overwritten when a person switches editing paradigms. The rules are in `MOTION_AND_NODES.md` (decision 27).

## 22. Expressions

A secure After Effects-inspired expression system.

Properties can be driven by: time, mathematics, variables, other object properties, component states, random values, noise, audio amplitude, keyframes, data inputs.

Equivalents are included for: wiggle, loop, value at time, linear interpolation, easing, property linking, conditional behavior, seeded randomness.

Visual node equivalents are provided where feasible.

Expressions run in a constrained environment without unrestricted filesystem access, network access or arbitrary system commands (decision 29).

## 23. Effects and compositing

The existing effect registry (section 7.4) is expanded to include professional motion and compositing workflows.

- **Blur and sharpening:** Gaussian blur, directional blur, radial blur, motion blur, lens blur, box blur, sharpening, unsharp masking.
- **Color correction:** levels, curves, exposure, brightness, contrast, hue, saturation, color balance, tint, tritone, vibrance, selective color, LUTs, color grading, channel mixing.
- **Distortion:** displacement maps, turbulent displacement, wave warp, mesh warp, liquify-style distortion, bulge, twirl, optics compensation, polar coordinates, corner pinning, perspective distortion.
- **Stylization:** glow, shadows, emboss, edge detection, posterization, threshold, mosaic, halftone, pixelation, chromatic aberration, glitch, scanlines, film grain, dithering, textures.
- **Procedural generation:** fractal noise, turbulent noise, gradient ramps, checkerboards, grids, radio waves, lightning-style effects, particles, procedural patterns, seeded randomness.
- **Keying and masking:** chroma key, luma key, color key, difference matte, alpha matte, luma matte, feathering, mask expansion, animated masks, mask tracking, edge refinement, spill suppression, rotoscoping architecture.
- **Temporal effects:** echo, frame blending, posterize time, freeze frame, time displacement, time remapping, motion trails, optical-flow architecture.
- **Channel operations:** alpha extraction, channel swapping, channel isolation, channel combining, premultiplication, matte manipulation.

Compatible effects support: non-destructive stacking, editable parameters, animation, node connections, reusable presets, agent-accessible commands.

## 24. Tracking and video processing

Architect eventual support for: point tracking, multi-point tracking, planar tracking, motion stabilization, camera tracking, object tracking, mask tracking, rotoscoping, background removal, perspective replacement, screen replacement, motion data export, tracked property linking.

Existing computer vision and video processing libraries are evaluated. It is not assumed that the primary canvas renderer provides these capabilities.

## 25. 2.5D, 3D and materials

Architect eventual support for: 2.5D layers, 3D transformations, cameras, perspective and orthographic projection, camera animation, depth of field, lights, shadows, extrusion, beveling, revolving, inflation, materials, texture mapping, environment lighting, reflections, normal maps, roughness, metallic materials, procedural materials, node-based material editing, imported 3D assets, 3D typography, particle systems, instancing, render passes.

Whether 3D rendering uses a separate modular engine is evaluated. Full Blender modeling and simulation parity is not an MVP requirement.

## 26. Audio and media

Support: audio import, video import, waveforms, audio scrubbing, playback, volume controls, audio keyframes, fade controls, markers, audio-reactive animation, frequency-band analysis, amplitude-driven animation, beat detection, audio synchronization, media trimming, media relinking, proxy generation, media caching, frame sequences.

Codec licensing and platform compatibility are evaluated.

## 27. Rendering, export and interoperability

A render queue supporting: multiple compositions, batch rendering, render presets, resolution, frame rates, frame ranges, quality settings, background rendering, progress reporting, cancellation, render logs, cache management.

Evaluate: SVG, PDF, PNG, JPEG, WebP, TIFF, GIF, APNG, image sequences, MP4, WebM, MOV, transparent video, Lottie, CSS animation, SVG animation, JavaScript animation specifications, React components, glTF and GLB, native project files.

Evaluate AI, PSD, AEP, Figma and Blender interoperability separately.

Rules:

- Editable exports, rendered outputs and executable applications are distinguished.
- Lossless conversion between incompatible formats is not promised.
- Unsupported creative effects are never silently discarded during export or implementation.

## 28. Shared command architecture

All implemented creative and engineering capabilities expose structured, validated commands. Human-facing menus, shortcuts, inspectors, timelines, nodes and agents use the same command infrastructure. There is no separate hidden editing system for agents.

Example commands: `page.create`, `page.moveObject`, `path.outlineStroke`, `path.offset`, `path.simplify`, `shape.booleanUnion`, `text.createOutlines`, `effect.dither.apply`, `appearance.expand`, `component.createVariant`, `layout.applyAutoLayout`, `research.linkEvidence`, `composition.create`, `layer.precompose`, `animation.addKeyframe`, `animation.setInterpolation`, `animation.applyExpression`, `graph.createNode`, `graph.connectSockets`, `graph.evaluate`, `render.queueComposition`, `agent.createBranch`.

Every command defines:

1. input schemas,
2. validation,
3. permissions,
4. affected identifiers,
5. transaction boundaries,
6. undo behavior,
7. error handling,
8. execution results,
9. provenance,
10. version compatibility.

## 29. Agent harness, roles, permissions and autonomy

### Harness

Before an agent harness is built from scratch, existing local and external agent infrastructure is audited. Compatible harnesses may be reused, extended or adapted. It is not assumed that an entire framework must be adopted; individual subsystems are evaluated for reuse. The audit is `AGENT_HARNESS_AUDIT.md`.

Required orchestration capabilities: agent lifecycle management, autonomous execution, parallel execution, task delegation, task dependencies, model routing, model stacking, provider adapters, context management, persistent project memory, scoped memory, tool registration, MCP integration, skills and plugins, permissions, execution budgets, token monitoring, cost monitoring, checkpointing, cancellation, resumption, error recovery, evaluation, verification, execution logs, isolated worktrees, visual output comparison, human-controlled merging.

### Roles

Support eventual roles including: UX researcher, graphic designer, illustrator, product designer, motion designer, creative director, design systems specialist, accessibility specialist, frontend engineer, backend engineer, testing specialist, performance specialist, documentation specialist.

- Agents can work independently while the person continues designing.
- Agents use the shared command registry to modify creative objects.
- A person is not required to approve every routine operation.

### Permissions and autonomy

Distinguish between: autonomous research, autonomous creative experimentation, autonomous implementation, autonomous testing, draft specification changes, changes to approved behavioral requirements, changes to shared design systems, destructive operations, external actions, deployment, merging into main.

- Routine operations within an approved scope execute without repeated approval interruptions.
- Human approval is required for material changes to approved requirements, destructive operations, merging into main and unauthorized external actions.
- Approval policies are configurable.
- An agent must not expand its own permissions.
- Agent-generated changes are reversible and attributable.

The protocol that implements this is `AGENT_PROTOCOL.md` (decisions 31 and 32).

## 30. Versioning and local-first architecture

The product begins as a single-user, local-first workspace.

It is architected for future collaboration using: persistent identifiers, structured operations, transactions, versioned schemas, conflict detection, object-level history, CRDT-compatible architecture where appropriate.

Git manages durable project checkpoints and implementation branches. Git is not the primary mechanism for every interactive canvas operation (decision 26).

Support: undo and redo, autosave, crash recovery, object-level history, named snapshots, visual diffs, branches, agent-generated alternatives, selective acceptance, conflict resolution, restoration, reproducible procedural effects.

Rules:

- Persistent relationships are maintained between research, designs, components, animation graphs, specifications, code, tests and agent actions.
- Design-to-code drift is detected.
- Creative work is never automatically overwritten when the implementation changes.

## 31. Non-negotiable product principles

- Human creative authority.
- Professional manual creative tools.
- Fixed default workspace architecture.
- Retractable project organization.
- Unified research and creative pages.
- Illustrator-level creative ambitions.
- Figma-level interface design ambitions.
- After Effects-level motion ambitions.
- Functional Blender-inspired node editing.
- Dedicated agent management.
- Autonomous execution within approved permissions.
- Editable outputs.
- Reversible operations.
- Traceable decisions.
- Research-to-design-to-code continuity.
- Local-first ownership.
- Modular infrastructure.
- Interoperability.
- Reproducible results.
- Transparent limitations.
- No fake functionality.
- No silent removal of requirements.
- No unnecessary approval interruptions.
- No proprietary source-code reproduction.

Existing infrastructure is reused wherever it provides demonstrable engineering value. Engines, libraries, compatible source code and agent harnesses may be borrowed without surrendering the approved product design.

## Change log

- 2026-12-07: first consolidation of the four briefs. No requirement removed.
- 2026-12-07: master product amendment, "Unified Creative Workspace and Agent Infrastructure", consolidated. No requirement removed. Added: the amended vision (section 1), the fixed default workspace and its panels (section 5), requirement classes and the amendment map (16), pages and project documents (17), research (18), motion design (19), the node editor (20), synchronized motion editing (21), expressions (22), effects and compositing (23), tracking (24), 2.5D, 3D and materials (25), audio and media (26), rendering, export and interoperability (27), the shared command architecture (28), the agent harness, roles, permissions and autonomy (29), versioning and local-first architecture (30), the non-negotiable principles (31). Superseded, with the earlier wording kept in place: the six workspace modes became workspace presets (section 6, decision 24); the bottom drawer for agents became a dedicated agent window on the far right, and the bottom area now holds the timeline, graph editor, node editor, version history and technical tools (section 5, decision 23); the creative toolbar is no longer the outermost left panel, the project explorer is (decision 23); pages moved from the secondary left panel to the project explorer (decision 23); the menu list grew from ten to thirteen with Composition, Layer and Animation; "VibeStack is used to build this product" was narrowed to the behavioural core (section 11, decision 40); the source of truth grew from nine documents to the hierarchy of section 14. Answered: the scope of motion, the scope of research, and single-user first.
