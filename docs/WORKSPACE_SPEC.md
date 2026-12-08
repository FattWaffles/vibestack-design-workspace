# Workspace specification

The approved workspace arrangement and the requirements of every panel in it.

Class: approved interface requirement (decision 23, from sections 2 to 9 and 20 of the master amendment of 2026-12-07). Second in the document hierarchy: `PRODUCT_SPEC.md` wins over this file, and this file wins over `DESIGN_SYSTEM.md` for what goes where. Sizes, proportions and visual treatment are in `DESIGN_SYSTEM.md`. Every capability named here has a row and a status in `FEATURE_REGISTRY.md`.

Status on 2026-12-07: nothing here is built. A throwaway layout probe exists under `experiments/phase0/layout/`. Sections 12 and 13 say what it showed and what it did not. Section 14 holds proposals that wait for Josie's approval; they are marked as proposals and are not requirements.

## 1. The fixed default arrangement

Horizontal order, left to right:

1. Retractable project explorer.
2. Illustrator-style creative toolbar (the tool rail).
3. Figma-style layers, components and assets panel.
4. Central infinite canvas.
5. Figma-style property inspector.
6. Dedicated agent management window.

Top: the application menu bar, then the contextual toolbar under it.

Bottom, under the canvas: the timeline and graph editor, with the node editor, version history and technical tools.

```
+--------------------------------------------------------------------------------------------+
| File Edit Object Type Select Composition Layer Effect Animation View Window Agents Help    |
+--------------------------------------------------------------------------------------------+
| Contextual toolbar: follows the selection and the active tool                              |
+----------+------+------------+------------------------------+------------+-----------------+
| Project  | Tool | Layers     |                              | Inspector  | Agent window    |
| explorer | rail | Components |       Infinite canvas        |            |                 |
|          |      | Assets     |                              |            |                 |
| (or its  |      |            +------------------------------+            |                 |
|  rail)   |      |            | Timeline | Graph editor |    |            |                 |
|          |      |            | Node editor | Versions | ... |            |                 |
+----------+------+------------+------------------------------+------------+-----------------+
```

Rules for the whole workspace:

- All major panels must eventually support independent resizing, collapsing, docking and detaching.
- A person must be able to show the canvas, the property inspector, the timeline and the agent window at the same time.
- A person is never forced to switch between separate applications to reach these capabilities.
- External engines and libraries adapt to this workspace. They do not dictate its interface.
- The approved default arrangement is always available, whatever presets and custom workspaces exist. One command restores it.
- Panel positions, sizes, collapsed states and detached windows are remembered between sessions.
- Every panel, menu and control is built from the command registry. Interface code never changes the document directly.
- No control is shown as working before its capability has the status Implemented or Verified in `FEATURE_REGISTRY.md`. A planned control is hidden, or shown disabled with its status. It never looks finished and does nothing.

## 2. Application menus

An Illustrator-inspired traditional application menu, at the top.

The thirteen menus, in order: File, Edit, Object, Type, Select, Composition, Layer, Effect, Animation, View, Window, Agents, Help.

Requirements:

- Nested dropdowns.
- Contextual commands: an item is enabled only when it applies to the selection and the active page.
- Searchable commands.
- Customizable keyboard shortcuts, shown beside each item.
- Every item is a registered command. The same command is reachable from the command palette, from a shortcut and from an agent tool.
- The Effect menu holds the dedicated Dither submenu.
- The Window menu lists every panel and every workspace preset, and holds the command that restores the default arrangement.
- The Agents menu reaches agent creation, assignment, the agent window and run review.

Never: a menu item that opens nothing. An item whose command is not Implemented is hidden or disabled with its status.

## 3. Contextual toolbar

Under the menu bar. It follows the selection and the active tool: the fields a person needs most for what they hold. It holds the workspace preset switch.

It stays in place in every preset. It is not dockable elsewhere in the default arrangement.

## 4. Project explorer

Position: the outermost panel on the left, before the creative toolbar. It is not the same panel as the contextual layers and components panel.

Purpose: it combines the organizational capabilities of a desktop file manager, an IDE project explorer and Figma's project organization.

Support:

- Multiple projects.
- Nested folders.
- Expandable folder trees.
- Collapsible folder trees.
- Independent panel collapse.
- Retractable drawer behavior.
- Adjustable width.
- Persistent panel preferences.
- Drag-and-drop organization.
- Custom ordering.
- Sorting by name, modification date and type.
- Search.
- Filtering.
- Favorites.
- Pinned pages.
- Recently opened projects.
- Multiple open document tabs.
- Project-level agent indicators.
- Version indicators.
- Unsaved-change indicators.
- Contextual menus.
- Page duplication.
- Project duplication.
- Import and export.

What it lists: projects, their folders and their pages (`PRODUCT_SPEC.md`, section 17). Folder categories such as Research, Brand, Product, Motion and Development are conventions, not document types.

Docking, resizing, collapsing, detaching:

- Collapses independently of every other panel.
- When collapsed it keeps a minimal navigation rail or an accessible expansion control.
- Its width is adjustable and remembered.
- In the default arrangement it stays at the left edge. Detaching and docking it elsewhere belong to the full dock system that all major panels must eventually have.

Never:

- It never obscures or replaces the creative toolbar. The creative toolbar stays visible and usable when the explorer is collapsed and when it is open.
- It never doubles as the layers panel.

## 5. Creative toolbar

Position: immediately after the project explorer.

Professional tools and flyouts for:

- Selection and direct selection.
- Group selection.
- Magic wand and lasso.
- Pen and curvature tools.
- Anchor-point editing.
- Pencil and smooth tools.
- Paintbrush and blob brush.
- Shape creation.
- Shape builder.
- Line and arc tools.
- Spiral tools.
- Grid tools.
- Typography.
- Area type.
- Type on a path.
- Eyedropper.
- Gradient editing.
- Mesh editing.
- Width tools.
- Rotation and reflection.
- Scaling and shearing.
- Free transformation.
- Perspective transformation.
- Warp and distortion.
- Scissors.
- Knife.
- Eraser.
- Artboards.
- Hand and zoom.
- Research objects.
- Animation tools.

The complete tool registry behind these groups is `PRODUCT_SPEC.md`, section 7.1.

Behaviour: one button per tool group; a flyout shows the group's other tools; the last used tool of a group stays on the button. A workspace preset may change which groups show. A tool whose capability is not Implemented does not appear as a working tool.

Docking: in the default arrangement the rail keeps its place between the explorer and the layers panel at every explorer width. Detaching and docking it elsewhere belong to the full dock system.

Never: hidden or pushed off screen by the project explorer.

## 6. Layers, components and assets panel

Position: immediately after the creative toolbar. Independent of the project explorer. It reflects the active page and the selection.

Support:

- Layer hierarchy.
- Nested groups.
- Frames.
- Components.
- Component instances.
- Component variants.
- Component properties.
- Component libraries.
- Assets.
- Design tokens.
- Variables.
- Styles.
- Media.
- Saved selections.
- Visibility.
- Locking.
- Layer search.
- Drag-and-drop reordering.
- Agent-generated alternatives.

Research material stays reachable from this panel, as the first briefs required of the secondary left panel.

Docking: resizes, collapses, docks and detaches as a major panel.

Never: it never becomes the project organizer. Pages and folders belong to the explorer.

## 7. Canvas

Position: the centre.

Provide:

- Infinite canvas.
- Artboards.
- Frames.
- Multiple compositions.
- Direct manipulation.
- Pan and zoom.
- Rulers.
- Guides.
- Snapping.
- Layout grids.
- Alignment guides.
- Pixel preview.
- Outline preview.
- Motion preview.
- Application preview.
- Research objects.
- Visual comparisons.
- Branch comparisons.
- Object annotations.
- Agent activity overlays.

A person can keep editing the canvas while agents perform isolated background tasks.

Docking: the canvas takes the width and height the other panels leave. Proposal, not a requirement (section 14.4): it is the one area that is never collapsed. Several open pages show as document tabs.

Never: a proposal from an agent never appears as real artwork before it is accepted.

## 8. Property inspector

Position: immediately to the right of the canvas.

Contextual sections for:

- Position.
- Dimensions.
- Rotation.
- Anchor points.
- Geometry.
- Typography.
- Auto layout.
- Flexbox.
- Grid layout.
- Constraints.
- Responsive behavior.
- Layout grids.
- Spacing.
- Alignment.
- Fill.
- Stroke.
- Appearance.
- Effects.
- Variables.
- Design tokens.
- Component properties.
- Materials.
- Animation.
- Expressions.
- Interactions.
- Application states.
- User stories.
- Acceptance criteria.
- Research evidence.
- Implementation references.
- Agent assignments.

Requirements:

- Collapsible sections and context-sensitive controls: a section shows only when it applies to the selection.
- Multi-selection editing and mixed property values.
- Where a property is animated, the inspector shows the value that results and what decides it: the stored value, keyframes, a node graph or an expression (`MOTION_AND_NODES.md`).

Docking: resizes, collapses, docks and detaches as a major panel.

Never: the inspector is never replaced by an agent chat window.

## 9. Agent window

Position: on the far right, after the property inspector.

It is an independently dockable panel. It is not exclusively a bottom drawer or a modal.

Support:

- Independent collapse and expansion.
- Adjustable width.
- Detachment.
- Second-monitor placement.
- Persistent layout preferences.
- Individual agent conversations.
- Team conversations.
- Agent creation.
- Agent configuration.
- Model selection.
- Provider selection.
- Model stacking.
- Task assignment.
- Task queues.
- Active and idle agent states.
- Parallel execution.
- Execution progress.
- Tool activity.
- Context inspection.
- Permission configuration.
- Token and cost monitoring.
- Error reporting.
- Cancellation.
- Pause and resume.
- Checkpoint recovery.
- Branch management.
- Version comparison.
- Selective acceptance.
- Rejection.
- Merging.

Requirements:

- A person can assign agents to selected objects, layers, frames, pages, compositions, node graphs, components, specifications or entire projects.
- Agent outputs stay editable.
- The panel exposes execution state and meaningful results, not only conversational responses.
- When the window is collapsed, running agents stay visible as indicators, and in the project explorer as project-level agent indicators.

Never: a chat box that hides what the agent is doing. Never the only place a run can be reviewed: comparisons also show on the canvas.

The protocol behind it is `AGENT_PROTOCOL.md`.

## 10. Bottom area

Position: under the canvas. An After Effects-inspired timeline and graph editor, with access to Blender-inspired node editing, version history and technical tools.

Tabs in the default arrangement:

- **Timeline.** Dockable beneath the central canvas. Its requirements are `PRODUCT_SPEC.md`, section 19: layers, trimming, splitting, sequencing, markers, parenting, the layer kinds, track mattes, solo and visibility, time stretching, time remapping, nested timelines.
- **Graph editor.** Value graphs, speed graphs, editable Bézier handles, velocity controls, influence controls, spring curves, multiple property comparison, graph navigation.
- **Node editor.** Reachable from the bottom area and independently detachable. An infinite node canvas with typed sockets and a real evaluation engine (`PRODUCT_SPEC.md`, section 20).
- **Version history.** Named snapshots, branches, visual diffs, agent-generated alternatives.
- **Technical tools.** Git branches, terminal output, testing and check results, the render queue.

Docking: the area resizes in height and collapses to its tab strip. Each tab can be detached on its own. The node editor in particular must be usable as its own window beside the canvas.

Never: the timeline, the graph editor, the node editor and the inspector never keep separate copies of animation data. They edit the same data (`PRODUCT_SPEC.md`, section 21).

## 11. Workspace presets

Customizable workspace presets for: Research, Graphic design, Illustration, UI design, Design systems, Prototyping, Motion graphics, Compositing, Procedural design, Development, Testing.

- A preset may change visible tools and panel arrangements.
- A preset never changes the document format. All presets operate on the same underlying project architecture.
- The approved default workspace layout remains available.
- A person can change a preset and save their own.

Presets replace the six workspace modes of the first briefs (decision 24). `PRODUCT_SPEC.md`, section 6, maps each former mode to its presets.

## 12. What Phase 0 demonstrated

A layout probe built the arrangement of section 1 with a dock layout library (dockview-core 8.11.1, MIT core, a candidate dependency under decision 35) and a GPU canvas (CanvasKit over WebGL, a candidate dependency under decision 8). Panels were empty placeholders. It ran in a browser pane on one Apple M3 Pro. The record is `experiments/phase0/results/layout-probe.json`. Status of each line: demonstrated, in that probe only.

| Requirement | What was seen |
|---|---|
| Fixed order, left to right | At 1440 by 900: explorer at 0, tool rail at 233, layers at 288, canvas at 521, inspector at 1107, agent window at 1207 |
| Top and bottom areas | Menu bar and contextual toolbar, 34 px each, at the top. A tab group with Timeline, Graph editor, Node editor and Versions under the canvas, as wide as the canvas |
| Canvas, inspector, timeline and agent window together | All four visible at once at 1440 by 900, with the inspector 100 px wide and the canvas 586 px wide in that run. All four together with the inspector at its intended 233 px: unverified |
| Explorer collapses, tool rail stays | Explorer went to a 34 px rail; the tool rail moved to 34 px from the left and stayed visible |
| Independent resizing | The agent window was set to 377 px and the bottom area to 342 px high |
| Detaching inside the window | The node editor tab became a floating panel over the canvas |
| Persistent layout | A saved layout (1,287 bytes) restored the 377 px agent window and the 342 px bottom area after a reload |
| The interface while agents work | With a synthetic stream of about 200 events a second standing in for agent events (demonstrated for the synthetic stream only, not for a real agent run), the canvas redrew 1,000 shapes every frame at 16.7 ms a frame (99th percentile 25.1 ms). The longest main thread pause was 6.4 ms with the stream and 5.9 ms without |
| Application preview on the canvas | The generated application's development preview showed inside the canvas panel through an embedded frame |

Canvas width left by the side panels, calculated from the intended starting widths (explorer 233, tool rail 55, layers 233, inspector 233, agent window 233). These figures are arithmetic, not measurements. Measured in the probe at 1440 by 900 (demonstrated): the inspector was 100 px wide (1107 to 1207), the canvas 586 px wide (521 to 1107) and the bottom area 198 px high, although the probe page asked for 233 for each. Suspected cause: the dock library took the agent window's width from the inspector first, as the note under the table describes. A run with a saved layout at the intended widths, repeating the visible together check, is still open:

| Window width | All six open | Explorer collapsed to its rail | Agent window at 377 |
|---:|---:|---:|---:|
| 1440 | 453 | 652 | 309 |
| 1728 | 741 | 940 | 597 |
| 1920 | 933 | 1132 | 789 |
| 2560 | 1573 | 1772 | 1429 |

One note for whoever builds the shell: in the probe, setting one panel's size took the space from its neighbour before it took it from the canvas. Default sizes are better written as one saved layout than as a series of size changes.

## 13. What is unverified

- **Detaching to its own window, and second-monitor placement.** Not verified. The dock library opens a separate page in a new window; the browser pane used for the probe has no separate windows and navigated the tab instead. It needs a test in an ordinary browser and inside the desktop shell.
- **Behaviour inside a desktop shell.** Not tested. No desktop shell exists yet (decision 12).
- **Docking the explorer and the tool rail elsewhere.** Not tested. The probe kept both outside the dock so that the explorer can never push the tool rail away.
- **Real panels.** Every panel in the probe was an empty placeholder. Nothing is known yet about how real layer trees, timelines or agent lists behave at these sizes.
- **Frame times** came from one machine and a canvas that redraws everything each frame. They are indicative.
- **The dock library itself** is a candidate. Its auto-hide edge groups are in a paid package that is not used (decision 35).

## 14. Proposals that need approval

These are not requirements. They are put forward because the probe exposed a choice the amendment leaves open. Josie decides.

### 14.1 Which panels start open on a small window

The calculation, not a measurement: with the explorer, layers panel, inspector and agent window open at 233 px and the tool rail at 55 px, the canvas is 453 px wide on a 1440 px window. That is 31 percent of the window. With the bottom area open at 233 px on a 900 px high window, the canvas is 599 px high (900 less the two 34 px bars and the bottom area, computed).

Every option keeps the approved order and keeps all six panels one click away. They differ only in the state a new project opens in.

| Option | Below 1728 px wide | Canvas at 1440 | From 1728 px wide | Canvas at 1728 | Canvas at 1920 |
|---|---|---:|---|---:|---:|
| A. Always all six open | All six at 233 | 453 | All six at 233 | 741 | 933 |
| B. Explorer starts as its rail | Explorer 34, the rest at 233 | 652 | All six at 233 | 741 | 933 |
| C. Explorer starts as its rail, agent window starts narrow | Explorer 34, agent window 144, the rest at 233 | 741 | All six at 233 | 741 | 933 |

Notes on the options:

- A is the literal reading of the fixed default. The canvas is small on a laptop.
- B uses the rail the amendment already asks for. The tool rail stays in place.
- C gives a 1440 px window the same canvas width a 1728 px window gets with everything open. An agent window at 144 px shows agent states and progress but is narrow for conversations.

The same question exists for height: whether the bottom area starts open at 233 px or collapsed to its tab strip in presets that are not about motion.

### 14.2 Minimum window size and what collapses first

Proposal: a minimum window of 987 by 610 px. At 987 px wide, the explorer as its rail (34), the tool rail (55), layers at 144, inspector at 233 and the agent window at 144 leave the canvas 377 px.

Proposal: the canvas is never narrower than 377 px. When a window cannot give it that, panels give way in a fixed order, each to its next stop and then to a rail: the project explorer first, then the agent window, then the layers panel. The inspector goes last. A person can reopen any of them at any time; the rule only sets what happens by itself.

At the browser pane's own narrow width the probe squeezed the canvas to 100 px, which is why a rule is needed.

### 14.3 Sizes

The starting sizes (explorer 233, rail 34, tool rail 55, layers 233, inspector 233, agent window 233 with stops at 144, 233 and 377, bottom area 233, bars 34) are in `DESIGN_SYSTEM.md`. They are starting values to judge on the first built shell.

### 14.4 Whether the canvas can be collapsed

The fact: the amendment lists the canvas as the fourth item of the panel order and says all major panels must eventually resize, collapse, dock and detach. It names no exception.

Proposal: the canvas is the one area that is never collapsed, because it takes the space the other panels leave. It still docks and detaches as the rule asks, for example to a second monitor. Until Josie approves this, the amendment's rule applies to the canvas as written.

## 15. Where this is built

Phase 1 of `ROADMAP.md`, the workspace foundation, builds this shell: traditional top menus, contextual toolbar, retractable outermost project explorer, Illustrator-style creative toolbar, layers and components panel, central canvas, Figma-style property inspector, dedicated agent window, bottom timeline and node workspace, project persistence, shared command infrastructure. Panels whose capabilities come in later phases appear empty and say so.

## Change log

- 2026-12-07: created from the master amendment, sections 2 to 9 and 20, and from the Phase 0 layout probe.
