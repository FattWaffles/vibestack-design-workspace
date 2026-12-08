# Product specification

The master specification. It consolidates the four briefs Josie gave on 2026-12-07 into one document.
Nothing in those briefs has been removed, merged away or replaced with a placeholder. The itemised list of every capability, with its status, is `FEATURE_REGISTRY.md`. If the two files disagree, this file wins and the registry is corrected in the same change.

Working title: VibeStack Design Workspace (name not decided, see `DECISIONS.md`, open question 1).

## 1. What this is

A visual, specification-driven, agentic software development environment for designers.

It began with Shaw's suggestion to build a Figma-like interface using VibeStack and to integrate VibeStack into the interface itself, so that a person can visually design an application, define user stories, and generate functional software.

References: https://github.com/lalalune/vibestack and https://github.com/eliza-research/thenetwork/issues/1678.

It combines the creative tooling of Adobe Illustrator with the structured interface design of Figma, and uses VibeStack as its specification and application development engine. The objective is a unified creative development environment with professional manual design capabilities and an integrated agentic engineering system.

## 2. Core principle

Design, specification and implementation exist within a single connected environment. Design artifacts do not become disconnected from the underlying software.

Priorities, in every trade-off: extensibility, human creative control, traceability, verified functionality.

## 3. What this is not

- Not a superficial Figma clone.
- Not a generic chatbot with a canvas.
- Not a wireframing tool, and not only an AI application generator. It is a professional creative design environment.
- Not an AI-generated interface preview. The designer directly manipulates visual elements and creates original vector artwork.
- Not built from proprietary Adobe or Figma source code, assets or branding. Illustrator and Figma are interaction references only. The software is original and uses familiar professional conventions.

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

## 5. Workspace interface

A desktop-oriented workspace with:

- Traditional top application menus, Illustrator-inspired: File, Edit, Object, Type, Select, Effect, View, Window, Agents, Help.
- A context-sensitive horizontal control toolbar.
- A far-left vertical creative toolbar with nested tool flyouts.
- A secondary left panel for layers, pages, components, assets and research.
- An infinite, zoomable central canvas.
- A Figma-inspired right inspector for geometry, typography, grids, auto layout, constraints, appearance, behaviors and specifications.
- A collapsible bottom drawer for agents, Git branches, version history, terminal output and testing.
- Resizable, dockable and collapsible panels.
- Customizable workspaces and keyboard shortcuts.
- A command palette exposing all registered application operations.
- Context-sensitive right-click menus.

## 6. Workspace modes

Research, Design, Prototype, Motion, Build and Test. They share one canonical project data model. They are not disconnected applications.

## 7. Creative engine

Adobe Illustrator is the reference for creative capabilities; Figma is the reference for structured interface design, component management and property inspection. Official creative capability reference: https://helpx.adobe.com/illustrator/desktop/get-started/learn-the-basics/illustrator-tools-reference.html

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

### 7.2 Object menu operations

Command families: transform; arrange and stacking order; align and distribute; group and ungroup; lock, unlock, hide and reveal; expand; expand appearance; flatten transparency; rasterize; outline stroke; offset path; join and average paths; simplify paths; add, remove and convert anchor points; reverse path direction; unite, subtract, intersect and exclude; divide, trim, merge, crop and outline; blend objects and expand blends; envelope distortion; clipping masks; opacity masks; compound paths; image tracing; gradient mesh creation; pattern creation; radial, grid and mirrored repetition; objects distributed along paths.

Two hard requirements:

- **Outline Stroke generates editable vector geometry.** It does not merely simulate an outlined appearance.
- **Expand Appearance converts supported procedural appearances into editable geometry or raster data, as appropriate.**

### 7.3 Appearance and rendering engine

Ordered, non-destructive appearance stacks at the object, group, fill and stroke levels.

Appearance properties: multiple fills and strokes; stroke alignment; caps, joins and miter limits; dashed strokes; arrowheads; variable stroke widths; brush profiles; opacity; blend modes; clipping and opacity masks; gradients and patterns; reusable graphic styles.

Gradient capabilities: linear; radial; conic; freeform; mesh; gradient strokes; multiple color and opacity stops; RGB and perceptual interpolation; adjustable gradient dithering.

### 7.4 Effects engine

A modular effect system supporting both vector and raster processing.

- **Vector effects:** offset paths, outline strokes, transform effects, roughen, zigzag, twist, pucker and bloat, rounded corners, warp, distortion, repetition, procedural geometry.
- **Raster effects:** Gaussian blur, motion blur, radial blur, sharpening, grain, noise, pixelation, color halftone, posterization, threshold, color quantization, chromatic aberration, displacement, glitch effects, texture overlays, drop shadows, inner and outer glow.
- **Dithering:** a dedicated Effect, Dither submenu and an editable effect inspector. Support: ordered Bayer dithering, Floyd-Steinberg error diffusion, Atkinson dithering, random dithering, blue-noise dithering, monochromatic and multicolor palettes, custom palette mapping, adjustable bit depth, pixel size, threshold, intensity, seed, pattern scale, live preview. Dithering must be usable as a non-destructive effect on vector objects, images, gradients, groups and complete artboards.
- **3D and materials:** architect support for extrusion, beveling, revolving, inflation, lighting, material properties, texture mapping, camera positioning and perspective.

### 7.5 Color management

RGB, HSL, HSV, HEX, CMYK, Lab and perceptual color spaces where technically appropriate. Include: global swatches, color libraries, design tokens, semantic colors, color harmonies, recolor artwork, palette extraction, spot color architecture, ICC color-profile architecture, print and screen preview modes.

### 7.6 Figma-style interface design capabilities

Frames, nested frames, responsive layouts, auto layout, grids, constraints, reusable components, variants, component properties, variables, tokens, themes, overrides, shared libraries, interactive states and prototype connections.

Vector artwork must be usable inside interface components without losing editability.

## 8. Agents

- Agents receive assignments scoped to individual objects, components, frames, user stories or entire applications.
- They support isolated execution, parallel iterations, traceable changes and human-controlled acceptance or rejection.
- Every implemented creative operation exposes a structured, validated command interface. The human-facing menus, keyboard shortcuts, property inspector and agent tools invoke the same underlying command system.
- Example command identifiers: `path.outlineStroke`, `path.offset`, `path.simplify`, `shape.booleanUnion`, `text.createOutlines`, `effect.dither.apply`, `effect.dither.update`, `gradient.createMesh`, `appearance.expand`, `component.createVariant`, `layout.applyAutoLayout`, `agent.createBranch`.
- Agents can inspect objects, execute permitted commands, generate alternative versions, modify parameters and return editable results.
- Agent changes are traceable, reversible and isolated until accepted by the user.
- The designer's creative authority is preserved. The protocol is `AGENT_PROTOCOL.md`.

## 9. Document and version architecture

Persistent identifiers for every object, layer, component, user story, specification and implementation artifact.

Support: undo and redo; transaction-based editing; named snapshots; branches; visual diffs; object-level change history; selective acceptance of agent changes; conflict detection; reproducible procedural effects; design-to-code traceability; Git integration.

A canonical data model connects visual elements, components, user stories, specifications, generated code and versions. It is defined in `ARCHITECTURE.md`.

## 10. Import and export

Architect support for SVG, PDF, PNG, JPEG, WebP, TIFF, EPS, CSS, HTML, React components, design tokens and native project files.

Evaluate AI, PSD and Figma interoperability separately, based on documented format availability, licensing and technical feasibility.

Support artboard export, batch export, multiple resolutions, transparent backgrounds and editable vector output.

## 11. VibeStack

VibeStack is the specification-driven application development integration. It is used to build this product and then powers application generation within it.

- Every integration assumption is verified against the actual repository before an adapter is designed. No capability is assumed.
- The audit, the integration points, the limitations and the missing capabilities are in `VIBESTACK_INTEGRATION.md`.
- The architecture is modular and does not duplicate what VibeStack already does.

## 12. Proof of concept

The first proof of concept must demonstrate that a designer can:

1. create or modify a visual interface,
2. attach a user story,
3. invoke VibeStack to implement it,
4. preview the resulting application, and
5. preserve the relationship between the design and the implementation.

Its definition and acceptance criteria are Phase 2 in `ROADMAP.md`.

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

## 14. Source of truth

Nine documents remain the source of truth throughout development: `PRODUCT_SPEC.md`, `ARCHITECTURE.md`, `FEATURE_REGISTRY.md`, `ROADMAP.md`, `DESIGN_SYSTEM.md`, `AGENT_PROTOCOL.md`, `VIBESTACK_INTEGRATION.md`, `DECISIONS.md`, `CLAUDE.md`.

A requirement changes only when Josie asks for the change. The change is made here first, dated, then carried into the other files in the same commit.

## 15. Where the briefs left room

Stated here so that nothing is filled in by guesswork. Each is an open question in `DECISIONS.md`.

- Motion mode is named and not described.
- Research mode is described only as FigJam-style research and ideation.
- The product name, the platform, the licence and the team are not stated.
- Whether more than one person edits a project at the same time is not stated.

## Change log

- 2026-12-07: first consolidation of the four briefs. No requirement removed.
