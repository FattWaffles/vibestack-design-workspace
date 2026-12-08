# Feature registry

Every capability asked for in the briefs and in the master amendment, with one explicit status each. Nothing asked for is left out, and nothing here is a visual placeholder for a function.
The requirement text is `PRODUCT_SPEC.md`, with `WORKSPACE_SPEC.md` for the workspace; if this file disagrees with either, they win and this one is corrected in the same change.

## How this file is made

This file is generated. Do not edit it by hand. Edit the data in `registry/` and run `python3 tools/build_registry.py` (decision 37). The build refuses to write the file if an identifier is duplicated, if any of the 412 identifiers of the first registry is missing (`registry/baseline_ids.txt`), if a depends list names an identifier that does not exist or one that arrives in a later phase, if dependencies form a loop, or if a long dash appears.

## Status

| Status | Meaning | Evidence needed |
|---|---|---|
| Planned | Listed, no code | none |
| In development | Work has started | a branch |
| Implemented | The command exists, validates its input, can be undone, runs headless | passing tests, in the same commit |
| Verified | Its acceptance criteria were run and passed | date and commit recorded in the Note column |
| Blocked | Cannot proceed | the blocker named in the Note column |

A menu item is enabled only when its capability is Implemented or Verified (`DECISIONS.md`, decision 7).
Phase 0 built probes under `experiments/phase0/`, not product code, so it moved no status. Where a probe showed that something is feasible or found a limit, the row says so in Limits or Note.

## Reading a row

Every capability carries nine things: identifier, description (Capability), category (its section), dependencies, phase, acceptance criteria, verification method, status and known limitations.

- **Accept** and **Verify**: each section opens with the acceptance rule and the verification method that hold for every row in it. A row that reads "section rule" uses them as written. A row with its own text sharpens or replaces the rule for that capability.
- **Class** is the requirement class (decision 36) in one word: product (approved product requirement), interface (approved interface requirement), architectural (architectural requirement), future (future capability: the architecture must leave room, delivery is late). No row is a verified implementation yet. Candidate dependencies and experimental infrastructure are not capabilities and live in `ARCHITECTURE.md` and the audits.
- **Depends on** names the capabilities that must exist first.
- **Phase** is the phase of `ROADMAP.md` in which the capability is first delivered. A note says where it is completed later.
- **Limits** records a known limitation, most of them found in Phase 0, or "none known".

## Count on 2026-12-07

1199 capabilities: 412 from the first registry, all kept, and 787 added by the master amendment.
Planned: 1199. In development: 0. Implemented: 0. Verified: 0. Blocked: 0.
5 further rows marked "(menu)" are Object menu entries for a command already counted in section 6.

| Phase | Name | From the first registry | Added by the amendment | Total |
|---:|---|---:|---:|---:|
| 0 | Verification | 0 | 0 | 0 |
| 1 | Workspace foundation | 69 | 104 | 173 |
| 2 | End-to-end proof of concept | 47 | 82 | 129 |
| 3 | Geometry and vector editing | 60 | 15 | 75 |
| 4 | Appearance | 48 | 4 | 52 |
| 5 | Interface design: components, layout, design systems, responsive behaviour | 22 | 29 | 51 |
| 6 | Agents and visual version control | 18 | 52 | 70 |
| 7 | Effects and dithering | 63 | 5 | 68 |
| 8 | Typography | 13 | 0 | 13 |
| 9 | Research, prototype and test workspaces | 12 | 34 | 46 |
| 10 | Color, import and export, interoperability | 24 | 7 | 31 |
| 11 | Advanced creative tools, charts and 3D | 29 | 1 | 30 |
| 12 | Desktop shell, deployment, shared libraries | 4 | 4 | 8 |
| 13 | Motion foundation: compositions, timeline, keyframes, graph editor | 2 | 77 | 79 |
| 14 | Node editor, expressions, synchronized motion editing | 0 | 158 | 158 |
| 15 | Motion effects, compositing, shape animation, type animation | 0 | 112 | 112 |
| 16 | Media: audio, video, render queue, video export | 1 | 61 | 62 |
| 17 | Tracking, 2.5D, 3D and materials | 0 | 41 | 41 |
| 18 | Collaboration | 0 | 1 | 1 |

| Section | Capabilities |
|---|---:|
| 1. Workspace shell | 41 |
| 2. Workspace modes | 7 |
| 3. Creative tools: selection | 9 |
| 4. Creative tools: drawing | 21 |
| 5. Creative tools: transformation | 17 |
| 6. Creative tools: cutting and geometry | 11 |
| 7. Creative tools: painting and appearance | 11 |
| 8. Creative tools: typography | 14 |
| 9. Creative tools: navigation and precision | 11 |
| 10. Symbols and data visualization | 6 |
| 11. Object menu operations | 40 |
| 12. Appearance and rendering engine | 31 |
| 13. Effects engine | 66 |
| 14. Color management | 18 |
| 15. Interface design | 17 |
| 16. Commands and agent access | 26 |
| 17. Document and version architecture | 17 |
| 18. VibeStack, build, preview, test and deploy | 21 |
| 19. Research, prototype and motion | 6 |
| 20. Import and export | 22 |
| 21. Fixed workspace arrangement | 21 |
| 22. Project explorer | 28 |
| 23. Pages and project documents | 24 |
| 24. Application menus | 6 |
| 25. Creative toolbar, object, appearance and dithering additions | 15 |
| 26. Layers and components panel | 20 |
| 27. Canvas | 21 |
| 28. Property inspector | 36 |
| 29. Agent window | 38 |
| 30. Research | 32 |
| 31. Motion design targets | 11 |
| 32. Compositions | 13 |
| 33. Timeline | 26 |
| 34. Keyframes | 15 |
| 35. Graph editor | 8 |
| 36. Shape animation | 14 |
| 37. Typography animation | 16 |
| 38. Node editor interaction | 29 |
| 39. Node categories | 85 |
| 40. Node evaluation engine | 8 |
| 41. Synchronized motion editing | 12 |
| 42. Expressions | 25 |
| 43. Effects and compositing: shared requirements | 6 |
| 44. Effects: blur and sharpening | 4 |
| 45. Effects: color correction | 15 |
| 46. Effects: distortion | 10 |
| 47. Effects: stylization | 4 |
| 48. Effects: procedural generation | 9 |
| 49. Effects: keying and masking | 11 |
| 50. Effects: temporal | 8 |
| 51. Effects: channel operations | 6 |
| 52. Tracking and video processing | 15 |
| 53. 2.5D, 3D and materials | 19 |
| 54. Audio and media | 20 |
| 55. Rendering, export and interoperability | 29 |
| 56. Workspace presets | 8 |
| 57. Product independence and modules | 17 |
| 58. Command architecture | 25 |
| 59. Agent harness | 26 |
| 60. Agent roles | 13 |
| 61. Agent permissions and autonomy | 19 |
| 62. Versioning and local-first storage | 20 |

## 1. Workspace shell

Source: workspace list, and section A.
Acceptance rule for every row here: The control sits in its approved position, every enabled item in it dispatches a registered command, and it offers only capabilities whose status is Implemented or Verified.
Verification method: Interaction test in the browser shell.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `shell.menu.file` | File menu | interface | `cmd.registry` | 1 | Create, open, save and close a project from the menu; each item dispatches one registered command | section rule | Planned | none known |  |
| `shell.menu.edit` | Edit menu | interface | `cmd.registry` | 1 | Undo, redo, cut, copy, paste and delete from the menu give the same document as their shortcuts | section rule | Planned | none known |  |
| `shell.menu.object` | Object menu | interface | `cmd.registry` | 1 | Every enabled item runs the same command as its shortcut and the palette, shown by one shared test | section rule | Planned | none known | Fills as object commands land in Phases 1, 3, 4, 7 |
| `shell.menu.type` | Type menu | interface | `cmd.registry` | 1 | Lists only type commands that are Implemented; each sets its property on the selected text | section rule | Planned | none known | Fills in Phase 8 |
| `shell.menu.select` | Select menu | interface | `cmd.registry` | 1 | All, none, inverse and same kind selections match the selection fixture | section rule | Planned | none known |  |
| `shell.menu.effect` | Effect menu | interface | `cmd.registry` | 7 | section rule | section rule | Planned | none known |  |
| `shell.menu.view` | View menu | interface | `cmd.registry` | 1 | Zoom in, zoom out, fit and actual size set the stated zoom; no document change is recorded | section rule | Planned | none known |  |
| `shell.menu.window` | Window menu | interface | `cmd.registry` | 1 | Every panel can be shown and hidden from the menu, and the menu shows each panel's current state | section rule | Planned | none known |  |
| `shell.menu.agents` | Agents menu | interface | `cmd.registry` | 2 | Assign, stop, review, accept and reject run their commands from the menu | section rule | Planned | none known |  |
| `shell.menu.help` | Help menu | interface | `cmd.registry` | 1 | Opens the command search and the list of shortcuts, both generated from the registry | section rule | Planned | none known |  |
| `shell.controlBar` | Context-sensitive horizontal control toolbar | interface | `cmd.registry` | 1 | Shows the controls for the active tool and selection within 50 ms of a selection change | section rule | Planned | none known |  |
| `shell.toolRail` | Far-left vertical creative toolbar | interface | `cmd.registry` | 1 | A 55 px rail directly right of the explorer; choosing a tool sets the active tool; it stays directly right of the explorer or its rail when the explorer is collapsed, so its left edge follows the explorer's right edge | section rule | Planned | none known | Position amended by decision 23: immediately right of the project explorer, see `workspace.column.toolbar` |
| `shell.toolFlyouts` | Nested tool flyouts | interface | `cmd.registry` | 1 | Press and hold opens the flyout; the chosen tool becomes the rail's tool for that slot | section rule | Planned | none known |  |
| `shell.panel.layers` | Layers panel | interface | `cmd.registry` | 1 | Shows the active page's tree in document order and follows the selection in both directions | section rule | Planned | none known |  |
| `shell.panel.pages` | Pages panel | interface | `cmd.registry` | 1 | Lists every page of the project in explorer order; choosing one opens it | section rule | Planned | none known | Pages now live in the project explorer, section 22 (decision 23) |
| `shell.panel.components` | Components panel | interface | `cmd.registry` | 2 | Lists the coded components from the generated application's catalog with name, props and stories | section rule | Planned | none known | Coded components listed in Phase 2, design components in Phase 5 |
| `shell.panel.assets` | Assets panel | interface | `cmd.registry` | 5 | section rule | section rule | Planned | none known |  |
| `shell.panel.research` | Research panel | interface | `cmd.registry` | 9 | section rule | section rule | Planned | none known |  |
| `shell.canvas` | Infinite, zoomable central canvas | interface | `cmd.registry` | 1 | Pan and zoom from 1 percent to 6,400 percent; panning a 1,000 object page holds 60 frames a second on the reference machine | section rule | Planned | none known |  |
| `shell.inspector.geometry` | Inspector: geometry | interface | `cmd.registry` | 1 | Position, size and rotation read and write the selection through commands; a typed value applies on Enter and undoes in one step | section rule | Planned | none known |  |
| `shell.inspector.typography` | Inspector: typography | interface | `cmd.registry` | 1 | Family, size, weight and alignment of point text read and write through commands | section rule | Planned | none known | Basic in Phase 1, full in Phase 8 |
| `shell.inspector.grids` | Inspector: grids | interface | `cmd.registry` | 5 | section rule | section rule | Planned | none known |  |
| `shell.inspector.autoLayout` | Inspector: auto layout | interface | `cmd.registry` | 5 | section rule | section rule | Planned | none known |  |
| `shell.inspector.constraints` | Inspector: constraints | interface | `cmd.registry` | 5 | section rule | section rule | Planned | none known |  |
| `shell.inspector.appearance` | Inspector: appearance | interface | `cmd.registry` | 1 | One fill and one stroke can be set, changed and removed through commands | section rule | Planned | none known | Single fill and stroke in Phase 1, stacks in Phase 4 |
| `shell.inspector.behaviors` | Inspector: behaviors | interface | `cmd.registry` | 9 | section rule | section rule | Planned | none known |  |
| `shell.inspector.specifications` | Inspector: specifications | interface | `cmd.registry` | 2 | Shows the story attached to the selection and each rule's state as VibeStack reported it | section rule | Planned | none known |  |
| `shell.drawer.agents` | Bottom drawer: agents | interface | `cmd.registry` | 2 | A run's state and result are visible while it runs and afterward | section rule | Planned | none known | Placement superseded by decision 23: agents have the far right window, section 29. The capability stays |
| `shell.drawer.branches` | Bottom drawer: Git branches | interface | `cmd.registry` | 2 | Lists run branches with their base and state | section rule | Planned | none known | Run branches in Phase 2, full branch tools in Phase 6. Shown in the bottom Versions tab and the agent window (decision 23) |
| `shell.drawer.history` | Bottom drawer: version history | interface | `cmd.registry` | 6 | section rule | section rule | Planned | none known | The bottom Versions tab (decision 23) |
| `shell.drawer.terminal` | Bottom drawer: terminal output | interface | `cmd.registry` | 2 | Shows the run's command output as it arrives, read only | section rule | Planned | none known | Part of the bottom technical tools area (decision 23) |
| `shell.drawer.testing` | Bottom drawer: testing | interface | `cmd.registry` | 2 | Shows every check stage with pass or fail and its summary | section rule | Planned | none known | Part of the bottom technical tools area (decision 23) |
| `shell.drawer.collapse` | Bottom drawer collapses | interface | `cmd.registry` | 2 | The bottom area collapses to its tab strip and reopens at its last height | section rule | Planned | none known | Applies to the bottom area of decision 23 |
| `shell.panels.resize` | Resizable panels | interface | `cmd.registry` | 1 | Each panel resizes by dragging its edge; sizes are the same after restart | section rule | Planned | none known |  |
| `shell.panels.dock` | Dockable panels | interface | `cmd.registry` | 1 | A panel can be moved to another dock position, and the saved layout restores it after restart | section rule | Planned | Popout to a second window is unverified; floating inside the window was demonstrated in the layout probe |  |
| `shell.panels.collapse` | Collapsible panels | interface | `cmd.registry` | 1 | Each panel collapses and expands on its own; the canvas takes the freed space | section rule | Planned | none known |  |
| `shell.workspaces` | Customizable workspaces | interface | `cmd.registry` | 5 | section rule | section rule | Planned | none known |  |
| `shell.shortcuts` | Customizable keyboard shortcuts | interface | `cmd.registry` | 5 | section rule | section rule | Planned | none known | Listed again in the amendment, section 5 |
| `shell.palette` | Command palette exposing all registered operations | interface | `cmd.registry` | 1 | Lists every Implemented command from the registry and none that is not; runs the chosen one | section rule | Planned | none known |  |
| `shell.contextMenus` | Context-sensitive right-click menus | interface | `cmd.registry` | 1 | Right-click lists only commands whose condition holds for the target | section rule | Planned | none known |  |
| `shell.plannedView` | Planned features shown only on request, greyed, with their status | interface | `cmd.registry` | 1 | Off by default; when on, Planned items appear greyed with their status and cannot run | section rule | Planned | none known | Decision 7 |

## 2. Workspace modes

Source: workspace modes. One data model under all six.
Acceptance rule for every row here: Each mode is delivered as a workspace preset (decision 24): choosing it shows its tools and panels and leaves every document file byte for byte unchanged.
Verification method: Interaction test plus a comparison of the files before and after.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `mode.research` | Research mode | interface | `mode.sharedModel` | 9 | section rule | section rule | Planned | none known | Scope set by the amendment, section 10 (section 30 of this registry). Delivered as the Research workspace preset (decision 24) |
| `mode.design` | Design mode | interface | `mode.sharedModel` | 1 | The default preset shows the approved six columns; switching to it writes no document change | section rule | Planned | none known | Delivered as a workspace preset (decision 24) |
| `mode.prototype` | Prototype mode | interface | `mode.sharedModel` | 9 | section rule | section rule | Planned | none known | Delivered as the Prototyping workspace preset (decision 24) |
| `mode.motion` | Motion mode | interface | `mode.sharedModel` | 13 | section rule | section rule | Planned | none known | Scope set by the amendment, section 11 (sections 31 to 37 of this registry). Delivered as the Motion graphics workspace preset (decision 24). Moved from Phase 9 to Phase 13 with the motion foundation |
| `mode.build` | Build mode | interface | `mode.sharedModel` | 2 | The preset shows specification, run and check panels; switching to it writes no document change | section rule | Planned | none known | Delivered as the Development workspace preset (decision 24) |
| `mode.test` | Test mode | interface | `mode.sharedModel` | 2 | The preset shows check stages and results by story; switching to it writes no document change | section rule | Planned | none known | Check results in Phase 2, full in Phase 9. Delivered as the Testing workspace preset (decision 24) |
| `mode.sharedModel` | All modes read and write one canonical project data model | interface | none | 1 | One schema validates every kind of page; switching presets writes no document change | section rule | Planned | none known | Decision 25; the same rule as `page.presetsKeepFormat` |

## 3. Creative tools: selection

Source: section B, Selection.
Acceptance rule for every row here: The tool selects exactly the objects its rule names on the selection fixture, through a registered command, and the same command gives the same selection headless.
Verification method: Unit test of the command and an interaction test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `tool.select` | Selection | product | `cmd.registry`, `shell.canvas` | 1 | Click selects the topmost object under the pointer; drag selects by marquee; both match the selection fixture | section rule | Planned | none known |  |
| `tool.directSelect` | Direct selection | product | `cmd.registry`, `shell.canvas` | 1 | Click selects an anchor or segment within 4 px; dragging moves only that anchor or segment | section rule | Planned | none known |  |
| `tool.groupSelect` | Group selection | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.magicWand` | Magic wand | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.lasso` | Lasso | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.artboardSelect` | Artboard selection | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.multiSelect` | Multi-selection | product | `cmd.registry`, `shell.canvas` | 1 | Shift-click adds and removes; a command applies to all selected objects in one transaction | section rule | Planned | none known |  |
| `select.sameAttributes` | Selection by shared attributes | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `select.saved` | Saved selections | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |

## 4. Creative tools: drawing

Source: section B, Drawing.
Acceptance rule for every row here: The tool creates or edits a path whose anchors and handles match the pointer input on the drawing fixture within 0.01 units, as one undoable transaction.
Verification method: Unit test of the tool's commands and an interaction test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `tool.pen` | Pen | product | `cmd.registry`, `shell.canvas` | 1 | Clicks make corner anchors, drags make smooth anchors with the dragged handles; clicking the first anchor closes the path | section rule | Planned | none known |  |
| `tool.curvature` | Curvature | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.pencil` | Pencil | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.brush` | Brush | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |
| `tool.blobBrush` | Blob brush | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |
| `tool.anchorEdit` | Anchor-point editing | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.smooth` | Smooth | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.join` | Join | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.pathEraser` | Path eraser | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.shaper` | Shaper | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.line` | Line | product | `cmd.registry`, `shell.canvas` | 1 | Dragging creates the shape with the dragged bounds within 0.01 units; Shift constrains proportions or angle | section rule | Planned | none known |  |
| `tool.arc` | Arc | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.spiral` | Spiral | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.rectangle` | Rectangle | product | `cmd.registry`, `shell.canvas` | 1 | Dragging creates the shape with the dragged bounds within 0.01 units; Shift constrains proportions or angle | section rule | Planned | none known |  |
| `tool.roundedRectangle` | Rounded rectangle | product | `cmd.registry`, `shell.canvas` | 1 | Dragging creates the shape with the dragged bounds within 0.01 units; Shift constrains proportions or angle | section rule | Planned | none known |  |
| `tool.ellipse` | Ellipse | product | `cmd.registry`, `shell.canvas` | 1 | Dragging creates the shape with the dragged bounds within 0.01 units; Shift constrains proportions or angle | section rule | Planned | none known |  |
| `tool.polygon` | Polygon | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.star` | Star | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.flare` | Flare | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.rectGrid` | Rectangular grid | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.polarGrid` | Polar grid | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |

## 5. Creative tools: transformation

Source: section B, Transformation.
Acceptance rule for every row here: Applied with stated numbers, the result equals the matrix result within 0.001 units, and undo restores the exact earlier document.
Verification method: Property test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `tool.move` | Move | product | `cmd.registry`, `shell.canvas` | 1 | Dragging moves the selection by the pointer distance in document units at any zoom | section rule | Planned | none known |  |
| `tool.rotate` | Rotate | product | `cmd.registry`, `shell.canvas` | 1 | The result about the chosen origin equals the matrix result within 0.001 units | section rule | Planned | none known |  |
| `tool.reflect` | Reflect | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.scale` | Scale | product | `cmd.registry`, `shell.canvas` | 1 | The result about the chosen origin equals the matrix result within 0.001 units | section rule | Planned | none known |  |
| `tool.shear` | Shear | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.freeTransform` | Free transform | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.perspectiveTransform` | Perspective transform | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.reshape` | Reshape | product | `cmd.registry`, `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.width` | Variable-width stroke | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |
| `tool.warp` | Warp | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.twirl` | Twirl | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.pucker` | Pucker | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.bloat` | Bloat | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.scallop` | Scallop | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.crystallize` | Crystallize | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.wrinkle` | Wrinkle | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.puppetWarp` | Puppet warp | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |

## 6. Creative tools: cutting and geometry

Source: section B, Cutting and geometry. Commands of the same name are in section 11.
Acceptance rule for every row here: The result is editable vector geometry, never a picture: point membership of the result matches the definition of the operation on the geometry corpus, and undo restores the earlier document.
Verification method: Property test on the geometry corpus and a reference image test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `tool.eraser` | Eraser | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `tool.scissors` | Scissors | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `tool.knife` | Knife | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `tool.shapeBuilder` | Shape builder | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `path.join` | Path joining | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `path.split` | Path splitting | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `path.compound` | Compound paths | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `shape.boolean` | Boolean operations | product | `cmd.registry` | 3 | Returns editable paths: on the boolean corpus fewer than 1 sample point in 10,000 disagrees with the set definition of the operation, and curves stay curves | section rule | Planned | none known | The four commands are in section 11 |
| `path.simplify` | Path simplification | product | `cmd.registry` | 3 | section rule | section rule | Planned | CanvasKit has no point-reducing simplify (demonstrated): needs the product's own curve fitting or another library | Example command in the brief |
| `path.offset` | Offset paths | product | `cmd.registry` | 3 | Returns editable paths whose bounds grow or shrink by the distance within 0.01 units on the offset corpus, for miter, round and bevel joins, outward and inward | section rule | Planned | none known | Example command in the brief |
| `path.outlineStroke` | Stroke outlining, as editable vector geometry | product | `cmd.registry` | 3 | Returns filled paths with editable anchors: every sample point within half the stroke width of the source lies inside the result and every point farther away lies outside, on the stroke corpus with all caps and joins; no raster output | section rule | Planned | none known | Example command in the brief. Hard requirement |

## 7. Creative tools: painting and appearance

Source: section B, Painting and appearance.
Acceptance rule for every row here: The painted result matches the reference image for its fixture within the stated tolerance on the CPU path, and the paint stays editable afterward.
Verification method: Reference image test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `tool.eyedropper` | Eyedropper | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |
| `paint.fill` | Fill | product | `cmd.registry`, `shell.canvas` | 1 | A solid fill renders the reference pixel color and round trips through save and load | section rule | Planned | none known |  |
| `paint.stroke` | Stroke | product | `cmd.registry`, `shell.canvas` | 1 | A stroke of a given width covers half that width either side of the path on the reference image | section rule | Planned | none known |  |
| `tool.gradient` | Gradient | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |
| `tool.gradientMesh` | Gradient mesh | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |
| `tool.livePaint` | Live paint | product | `cmd.registry`, `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `tool.blend` | Blend | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |
| `brush.custom` | Custom brushes | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |
| `pattern.use` | Patterns | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |
| `symbol.use` | Symbols | product | `cmd.registry`, `shell.canvas` | 5 | section rule | section rule | Planned | none known | Same model as components |
| `style.graphic` | Graphic styles | product | `cmd.registry`, `shell.canvas` | 4 | section rule | section rule | Planned | none known |  |

## 8. Creative tools: typography

Source: section B, Typography.
Acceptance rule for every row here: Text stays editable; line breaks, glyph positions and metrics match the shaping fixture for the test fonts within 0.01 units.
Verification method: Unit test against shaping fixtures and a reference image test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `type.point` | Point text | product | none | 1 | Clicking creates editable text; family, size, weight and alignment apply; the text is still editable after save and load | section rule | Planned | none known | With family, size, weight and alignment |
| `type.area` | Area text | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.vertical` | Vertical text | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.onPath` | Text on a path | product | `type.point` | 8 | section rule | section rule | Planned | Needs glyph positions from the shaping engine; outlines of the result need a font library |  |
| `type.glyphs` | Individual glyph manipulation | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.variableFonts` | Variable fonts | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.openType` | OpenType features | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.kerning` | Kerning | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.tracking` | Tracking | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.leading` | Leading | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.ligatures` | Ligatures | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.wrap` | Text wrapping | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `type.threading` | Text threading | product | `type.point` | 8 | section rule | section rule | Planned | none known |  |
| `text.createOutlines` | Conversion to outlines | product | `type.point` | 8 | section rule | section rule | Planned | CanvasKit 0.42 gives glyph ids and bounds but no glyph outlines (demonstrated): needs a font library | Example command in the brief |

## 9. Creative tools: navigation and precision

Source: section B, Navigation and precision.
Acceptance rule for every row here: The view aid behaves as stated at zoom levels from 1 percent to 6,400 percent and never changes document content.
Verification method: Interaction test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `tool.hand` | Hand | interface | `shell.canvas` | 1 | Dragging pans by the pointer distance; nothing is written to the document | section rule | Planned | none known |  |
| `tool.zoom` | Zoom | interface | `shell.canvas` | 1 | Click zooms about the pointer, and the point under the pointer stays under it | section rule | Planned | none known |  |
| `view.rotateCanvas` | Rotate canvas | interface | `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `view.rulers` | Rulers | interface | `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `view.guides` | Guides | interface | `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `view.smartGuides` | Smart guides | interface | `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `view.snapping` | Snapping | interface | `shell.canvas` | 3 | section rule | section rule | Planned | none known | Pixel and object snapping basics in Phase 1 |
| `tool.measure` | Measurement | interface | `shell.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `tool.dimension` | Dimensioning | interface | `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `view.perspectiveGrid` | Perspective grids | interface | `shell.canvas` | 11 | section rule | section rule | Planned | none known |  |
| `artboard.manage` | Artboard management | interface | `shell.canvas` | 3 | section rule | section rule | Planned | none known | A top-level frame is an artboard; create and resize in Phase 1 |

## 10. Symbols and data visualization

Source: section B, Symbols and data visualization.
Acceptance rule for every row here: Editing the master or the data updates every instance or mark, and the results stay editable.
Verification method: Unit test and a reference image test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `symbol.reusable` | Reusable symbols | product | `ui.components` | 5 | section rule | section rule | Planned | none known | Same model as components |
| `symbol.distribute` | Symbol distribution | product | `ui.components` | 11 | section rule | section rule | Planned | none known |  |
| `symbol.transform` | Symbol transformations | product | `ui.components` | 11 | section rule | section rule | Planned | none known |  |
| `chart.editable` | Editable charts | product | `ui.components` | 11 | section rule | section rule | Planned | none known |  |
| `chart.dataDriven` | Data-driven graphics | product | `ui.components` | 11 | section rule | section rule | Planned | none known |  |
| `chart.generate` | Graph generation | product | `ui.components` | 11 | section rule | section rule | Planned | none known |  |

## 11. Object menu operations

Source: section C. Every row is a command family in the registry.
Acceptance rule for every row here: Each command validates its parameters, changes only the selected objects, returns editable geometry or objects, lists the identifiers it affected, and undoes exactly.
Verification method: Unit test, undo round trip property test, and the same test headless.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `object.transform` | Transform: move, rotate, reflect, scale and shear by number, transform again, transform each | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known | Move, scale, rotate in Phase 1 |
| `object.arrange` | Arrange and stacking order: bring to front, bring forward, send backward, send to back | product | `cmd.registry` | 1 | Each of the four commands gives the stated order among siblings; undo restores the order | section rule | Planned | none known |  |
| `object.align` | Align | product | `cmd.registry` | 1 | The chosen edges or centres of the selection agree within 0.001 units after the command | section rule | Planned | none known |  |
| `object.distribute` | Distribute | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `object.group` | Group | product | `cmd.registry` | 1 | Group keeps world positions and stacking order; ungroup restores the earlier tree exactly | section rule | Planned | none known |  |
| `object.ungroup` | Ungroup | product | `cmd.registry` | 1 | Group keeps world positions and stacking order; ungroup restores the earlier tree exactly | section rule | Planned | none known |  |
| `object.lock` | Lock | product | `cmd.registry` | 1 | A locked object cannot be selected or changed by pointer tools; a command on it is refused with a reason | section rule | Planned | none known |  |
| `object.unlock` | Unlock | product | `cmd.registry` | 1 | A locked object cannot be selected or changed by pointer tools; a command on it is refused with a reason | section rule | Planned | none known |  |
| `object.hide` | Hide | product | `cmd.registry` | 1 | A hidden object is neither drawn nor hit; reveal restores it | section rule | Planned | none known |  |
| `object.reveal` | Reveal | product | `cmd.registry` | 1 | A hidden object is neither drawn nor hit; reveal restores it | section rule | Planned | none known |  |
| `object.expand` | Expand | product | `cmd.registry` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.expand` | Expand appearance: procedural appearances become editable geometry or raster data | product | `cmd.registry` | 4 | Every supported procedural appearance item becomes editable vector geometry, or raster data where the item is raster by nature; the expanded result renders within tolerance of the live one; unsupported items are named, not dropped | section rule | Planned | none known | Example command in the brief. Hard requirement |
| `object.flattenTransparency` | Flatten transparency | product | `cmd.registry` | 10 | section rule | section rule | Planned | Depends on print color support, which CanvasKit lacks (demonstrated) |  |
| `object.rasterize` | Rasterize | product | `cmd.registry` | 4 | section rule | section rule | Planned | none known |  |
| `path.outlineStroke` (menu) | Outline stroke | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known | Same command as section 6 |
| `path.offset` (menu) | Offset path | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known | Same command as section 6 |
| `path.join` (menu) | Join paths | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known | Same command as section 6 |
| `path.average` | Average paths | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `path.simplify` (menu) | Simplify paths | product | `cmd.registry` | 3 | section rule | section rule | Planned | See `path.simplify` | Same command as section 6 |
| `path.addAnchors` | Add anchor points | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `path.removeAnchors` | Remove anchor points | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `path.convertAnchors` | Convert anchor points | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `path.reverse` | Reverse path direction | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `shape.booleanUnion` | Unite | product | `cmd.registry` | 3 | Returns editable paths: on the boolean corpus fewer than 1 sample point in 10,000 disagrees with the set definition of the operation, and curves stay curves | section rule | Planned | none known | Example command in the brief |
| `shape.booleanSubtract` | Subtract | product | `cmd.registry` | 3 | Returns editable paths: on the boolean corpus fewer than 1 sample point in 10,000 disagrees with the set definition of the operation, and curves stay curves | section rule | Planned | none known |  |
| `shape.booleanIntersect` | Intersect | product | `cmd.registry` | 3 | Returns editable paths: on the boolean corpus fewer than 1 sample point in 10,000 disagrees with the set definition of the operation, and curves stay curves | section rule | Planned | none known |  |
| `shape.booleanExclude` | Exclude | product | `cmd.registry` | 3 | Returns editable paths: on the boolean corpus fewer than 1 sample point in 10,000 disagrees with the set definition of the operation, and curves stay curves | section rule | Planned | none known |  |
| `pathfinder.divide` | Divide | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `pathfinder.trim` | Trim | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `pathfinder.merge` | Merge | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `pathfinder.crop` | Crop | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `pathfinder.outline` | Outline | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `blend.make` | Blend objects | product | `cmd.registry` | 4 | section rule | section rule | Planned | none known |  |
| `blend.expand` | Expand blends | product | `cmd.registry` | 4 | section rule | section rule | Planned | none known |  |
| `object.envelopeDistort` | Envelope distortion | product | `cmd.registry` | 11 | section rule | section rule | Planned | none known |  |
| `mask.clipping` | Clipping masks | product | `cmd.registry` | 4 | section rule | section rule | Planned | none known | Frames clip their content from Phase 1 |
| `mask.opacity` | Opacity masks | product | `cmd.registry` | 4 | section rule | section rule | Planned | none known |  |
| `path.compound` (menu) | Compound paths: make and release | product | `cmd.registry` | 3 | section rule | section rule | Planned | none known | Same command as section 6 |
| `image.trace` | Image tracing | product | `cmd.registry` | 11 | section rule | section rule | Planned | none known |  |
| `gradient.createMesh` | Gradient mesh creation | product | `cmd.registry` | 4 | section rule | section rule | Planned | none known | Example command in the brief |
| `pattern.create` | Pattern creation | product | `cmd.registry` | 4 | section rule | section rule | Planned | none known |  |
| `repeat.radial` | Radial repetition | product | `cmd.registry` | 7 | section rule | section rule | Planned | none known |  |
| `repeat.grid` | Grid repetition | product | `cmd.registry` | 7 | section rule | section rule | Planned | none known |  |
| `repeat.mirror` | Mirrored repetition | product | `cmd.registry` | 7 | section rule | section rule | Planned | none known |  |
| `object.alongPath` | Objects distributed along paths | product | `cmd.registry` | 7 | section rule | section rule | Planned | none known |  |

## 12. Appearance and rendering engine

Source: section D.
Acceptance rule for every row here: The appearance fixture matches its reference image on the CPU path within tolerance, the GPU path matches the CPU path within the looser stated tolerance, and every item stays editable and reorderable.
Verification method: Reference image test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `appearance.stack.object` | Ordered, non-destructive appearance stack on an object | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.stack.group` | Appearance stack on a group | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.stack.fill` | Appearance stack on a fill | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.stack.stroke` | Appearance stack on a stroke | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.multipleFills` | Multiple fills | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.multipleStrokes` | Multiple strokes | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `stroke.alignment` | Stroke alignment | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `stroke.caps` | Caps | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `stroke.joins` | Joins | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `stroke.miterLimit` | Miter limits | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `stroke.dashes` | Dashed strokes | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `stroke.arrowheads` | Arrowheads | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `stroke.variableWidth` | Variable stroke widths | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `stroke.brushProfiles` | Brush profiles | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.opacity` | Opacity | product | `paint.fill`, `paint.stroke` | 1 | Opacity 0.5 over white gives the reference pixel within 1 level of 255 | section rule | Planned | none known |  |
| `appearance.blendModes` | Blend modes | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.masks` | Clipping and opacity masks | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known | Same engine as mask.clipping and mask.opacity |
| `paint.gradient` | Gradients as paint | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `paint.pattern` | Patterns as paint | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `style.graphic.reuse` | Reusable graphic styles | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.linear` | Linear gradient | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.radial` | Radial gradient | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.conic` | Conic gradient | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.freeform` | Freeform gradient | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.mesh` | Mesh gradient | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.onStroke` | Gradient strokes | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.colorStops` | Multiple color stops | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.opacityStops` | Multiple opacity stops | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.interpolation.rgb` | RGB interpolation | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.interpolation.perceptual` | Perceptual interpolation | product | `paint.fill`, `paint.stroke` | 4 | section rule | section rule | Planned | none known |  |
| `gradient.dither` | Adjustable gradient dithering | product | `paint.fill`, `paint.stroke` | 7 | section rule | section rule | Planned | none known | Uses the dither engine |

## 13. Effects engine

Source: section E. Built only after the geometry and appearance engines are verified.
Acceptance rule for every row here: The effect is stored as parameters and a seed in the appearance stack; it can be edited, reordered, hidden and removed with the source untouched; the same parameters render the same pixels twice; Expand Appearance turns it into editable geometry or raster data.
Verification method: Reference image test and a repeat render hash test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.system` | Modular effect system for vector and raster processing | product | none | 7 | section rule | section rule | Planned | none known |  |
| `effect.nonDestructive` | Effects are non-destructive and reorderable in the appearance stack | product | `effect.system` | 7 | Removing the effect restores the exact earlier render; the same parameters and seed give the same pixel hash twice | section rule | Planned | none known |  |
| `effect.reproducible` | Reproducible procedural effects: parameters and seed stored | product | `effect.system` | 7 | Removing the effect restores the exact earlier render; the same parameters and seed give the same pixel hash twice | section rule | Planned | none known | Also required by section I of the brief |
| `effect.vector.offsetPath` | Vector effect: offset paths | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.outlineStroke` | Vector effect: outline strokes | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.transform` | Vector effect: transform | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.roughen` | Vector effect: roughen | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.zigzag` | Vector effect: zigzag | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.twist` | Vector effect: twist | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.puckerBloat` | Vector effect: pucker and bloat | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.roundedCorners` | Vector effect: rounded corners | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.warp` | Vector effect: warp | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.distort` | Vector effect: distortion | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.repeat` | Vector effect: repetition | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.vector.procedural` | Vector effect: procedural geometry | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.raster.gaussianBlur` | Raster effect: Gaussian blur | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.motionBlur` | Raster effect: motion blur | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.radialBlur` | Raster effect: radial blur | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.sharpen` | Raster effect: sharpening | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.grain` | Raster effect: grain | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.noise` | Raster effect: noise | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.raster.pixelate` | Raster effect: pixelation | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.halftone` | Raster effect: color halftone | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.posterize` | Raster effect: posterization | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.threshold` | Raster effect: threshold | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.quantize` | Raster effect: color quantization | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.raster.chromaticAberration` | Raster effect: chromatic aberration | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.displacement` | Raster effect: displacement | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.glitch` | Raster effect: glitch effects | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.textureOverlay` | Raster effect: texture overlays | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.dropShadow` | Raster effect: drop shadows | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.innerGlow` | Raster effect: inner glow | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.raster.outerGlow` | Raster effect: outer glow | product | `effect.system` | 7 | section rule | section rule | Planned | none known | Also required for motion and compositing by the amendment, section 15; the shared rules of section 43 apply |
| `effect.dither.menu` | Dedicated Effect, Dither submenu | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.inspector` | Editable dither effect inspector | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.apply` | Apply dither | product | `effect.system` | 7 | The dither is stored as parameters and a seed; the source object is unchanged; updating a parameter re-renders; the same parameters give the same pixels on every run and machine on the CPU path | section rule | Planned | none known | Example command in the brief |
| `effect.dither.update` | Update dither parameters | product | `effect.system` | 7 | The dither is stored as parameters and a seed; the source object is unchanged; updating a parameter re-renders; the same parameters give the same pixels on every run and machine on the CPU path | section rule | Planned | none known | Example command in the brief |
| `effect.dither.bayer` | Ordered Bayer dithering | product | `effect.system` | 7 | Output holds only palette colors; mean brightness of a grey ramp stays within 2 percent of the source for a two color palette; two renders give the same hash | section rule | Planned | none known |  |
| `effect.dither.floydSteinberg` | Floyd-Steinberg error diffusion | product | `effect.system` | 7 | Output holds only palette colors; mean brightness of a grey ramp stays within 2 percent of the source for a two color palette; two renders give the same hash | section rule | Planned | none known |  |
| `effect.dither.atkinson` | Atkinson dithering | product | `effect.system` | 7 | Output holds only palette colors; mean brightness of a grey ramp stays within 2 percent of the source for a two color palette; two renders give the same hash | section rule | Planned | none known |  |
| `effect.dither.random` | Random dithering | product | `effect.system` | 7 | Output holds only palette colors; mean brightness of a grey ramp stays within 2 percent of the source for a two color palette; two renders give the same hash | section rule | Planned | none known |  |
| `effect.dither.blueNoise` | Blue-noise dithering | product | `effect.system` | 7 | Output holds only palette colors; mean brightness of a grey ramp stays within 2 percent of the source for a two color palette; two renders give the same hash | section rule | Planned | Not tested in Phase 0: needs a generated threshold texture |  |
| `effect.dither.palette.mono` | Monochromatic palettes | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.palette.multi` | Multicolor palettes | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.palette.custom` | Custom palette mapping | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.bitDepth` | Adjustable bit depth | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.pixelSize` | Pixel size | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.threshold` | Threshold | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.intensity` | Intensity | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.seed` | Seed | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.patternScale` | Pattern scale | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.livePreview` | Live preview | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.on.vector` | Dither on vector objects, non-destructive | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.on.image` | Dither on images, non-destructive | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.on.gradient` | Dither on gradients, non-destructive | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.on.group` | Dither on groups, non-destructive | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `effect.dither.on.artboard` | Dither on complete artboards, non-destructive | product | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `three.extrude` | 3D: extrusion | product | `effect.system` | 11 | section rule | section rule | Planned | none known | Render interface leaves room from Phase 4. Phase 11 delivers this as an effect on vector objects. The same item of amendment section 17 as a scene capability on the separate 3D engine is accepted only in Phase 17, under the rule of section 53 |
| `three.bevel` | 3D: beveling | product | `effect.system` | 11 | section rule | section rule | Planned | none known | Render interface leaves room from Phase 4. Phase 11 delivers this as an effect on vector objects. The same item of amendment section 17 as a scene capability on the separate 3D engine is accepted only in Phase 17, under the rule of section 53 |
| `three.revolve` | 3D: revolving | product | `effect.system` | 11 | section rule | section rule | Planned | none known | Render interface leaves room from Phase 4. Phase 11 delivers this as an effect on vector objects. The same item of amendment section 17 as a scene capability on the separate 3D engine is accepted only in Phase 17, under the rule of section 53 |
| `three.inflate` | 3D: inflation | product | `effect.system` | 11 | section rule | section rule | Planned | none known | Render interface leaves room from Phase 4. Phase 11 delivers this as an effect on vector objects. The same item of amendment section 17 as a scene capability on the separate 3D engine is accepted only in Phase 17, under the rule of section 53 |
| `three.lighting` | 3D: lighting | product | `effect.system` | 11 | section rule | section rule | Planned | none known | Render interface leaves room from Phase 4. Phase 11 delivers this as an effect on vector objects. The same item of amendment section 17 as a scene capability on the separate 3D engine is accepted only in Phase 17, under the rule of section 53 |
| `three.materials` | 3D: material properties | product | `effect.system` | 11 | section rule | section rule | Planned | none known | Render interface leaves room from Phase 4. Phase 11 delivers this as an effect on vector objects. The same item of amendment section 17 as a scene capability on the separate 3D engine is accepted only in Phase 17, under the rule of section 53 |
| `three.textureMapping` | 3D: texture mapping | product | `effect.system` | 11 | section rule | section rule | Planned | none known | Render interface leaves room from Phase 4. Phase 11 delivers this as an effect on vector objects. The same item of amendment section 17 as a scene capability on the separate 3D engine is accepted only in Phase 17, under the rule of section 53 |
| `three.camera` | 3D: camera positioning | product | `effect.system` | 11 | section rule | section rule | Planned | none known | Render interface leaves room from Phase 4. Phase 11 delivers this as an effect on vector objects. The same item of amendment section 17 as a scene capability on the separate 3D engine is accepted only in Phase 17, under the rule of section 53 |
| `three.perspective` | 3D: perspective | product | `effect.system` | 11 | section rule | section rule | Planned | none known | Render interface leaves room from Phase 4 |

## 14. Color management

Source: section F.
Acceptance rule for every row here: Conversions match the reference values of the color fixture within a Delta E of 1 (2000 formula), and values round trip through save and load unchanged.
Verification method: Unit test against reference values.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `color.space.rgb` | RGB | product | none | 1 | A value entered in this notation stores the same color, and reading it back gives the entered value within rounding | section rule | Planned | none known |  |
| `color.space.hsl` | HSL | product | `color.space.rgb` | 1 | A value entered in this notation stores the same color, and reading it back gives the entered value within rounding | section rule | Planned | none known |  |
| `color.space.hsv` | HSV | product | `color.space.rgb` | 1 | A value entered in this notation stores the same color, and reading it back gives the entered value within rounding | section rule | Planned | none known |  |
| `color.space.hex` | HEX | product | `color.space.rgb` | 1 | A value entered in this notation stores the same color, and reading it back gives the entered value within rounding | section rule | Planned | none known |  |
| `color.space.cmyk` | CMYK | product | `color.space.rgb` | 10 | section rule | section rule | Planned | CanvasKit has no CMYK (demonstrated): needs a color management library |  |
| `color.space.lab` | Lab | product | `color.space.rgb` | 10 | section rule | section rule | Planned | none known |  |
| `color.space.perceptual` | Perceptual color spaces (OKLCH, OKLab) | product | `color.space.rgb` | 2 | OKLCH values convert to sRGB within a Delta E of 1 of the reference values | section rule | Planned | none known | VibeStack tokens are oklch |
| `color.swatches.global` | Global swatches | product | `color.space.rgb` | 5 | section rule | section rule | Planned | none known |  |
| `color.libraries` | Color libraries | product | `color.space.rgb` | 10 | section rule | section rule | Planned | none known |  |
| `color.tokens` | Design tokens for color | product | `color.space.rgb` | 2 | A color bound to a token shows the token's value and follows it when the token changes | section rule | Planned | none known | Through VibeStack tokens.json |
| `color.semantic` | Semantic colors | product | `color.space.rgb` | 5 | section rule | section rule | Planned | none known |  |
| `color.harmonies` | Color harmonies | product | `color.space.rgb` | 10 | section rule | section rule | Planned | none known |  |
| `color.recolor` | Recolor artwork | product | `color.space.rgb` | 10 | section rule | section rule | Planned | none known |  |
| `color.extractPalette` | Palette extraction | product | `color.space.rgb` | 10 | section rule | section rule | Planned | none known |  |
| `color.spot` | Spot color architecture | product | `color.space.rgb` | 10 | section rule | section rule | Planned | none known | Schema field reserved from Phase 1 |
| `color.icc` | ICC color-profile architecture | product | `color.space.rgb` | 10 | section rule | section rule | Planned | CanvasKit has no ICC profile support (demonstrated): needs a color management library | Schema field reserved from Phase 1 |
| `color.preview.print` | Print preview mode | product | `color.space.rgb` | 10 | section rule | section rule | Planned | Depends on CMYK and ICC support, which CanvasKit lacks (demonstrated) |  |
| `color.preview.screen` | Screen preview mode | product | `color.space.rgb` | 10 | section rule | section rule | Planned | none known |  |

## 15. Interface design

Source: section G.
Acceptance rule for every row here: Layout results match the layout fixture within 0.5 px, and component, variant and token relations survive save, load, copy and undo.
Verification method: Unit test and property test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `ui.frames` | Frames | product | none | 1 | A frame clips its content, can be a top-level artboard, and moves its children with it | section rule | Planned | none known |  |
| `ui.nestedFrames` | Nested frames | product | `ui.frames` | 1 | Frames nest to any depth; child positions are relative to the parent | section rule | Planned | none known |  |
| `ui.responsive` | Responsive layouts | product | `ui.frames` | 5 | section rule | section rule | Planned | none known |  |
| `layout.applyAutoLayout` | Auto layout | product | `ui.frames` | 5 | section rule | section rule | Planned | none known | Example command in the brief |
| `ui.grids` | Grids | product | `ui.frames` | 5 | section rule | section rule | Planned | none known |  |
| `ui.constraints` | Constraints | product | `ui.frames` | 5 | section rule | section rule | Planned | none known |  |
| `ui.components` | Reusable components | product | `ui.frames` | 5 | section rule | section rule | Planned | none known |  |
| `component.createVariant` | Variants | product | `ui.frames` | 5 | section rule | section rule | Planned | none known | Example command in the brief |
| `ui.componentProperties` | Component properties | product | `ui.frames` | 5 | section rule | section rule | Planned | none known |  |
| `ui.variables` | Variables | product | `ui.frames` | 5 | section rule | section rule | Planned | none known |  |
| `ui.tokens` | Tokens | product | `ui.frames` | 5 | section rule | section rule | Planned | none known | Color tokens in Phase 2 |
| `ui.themes` | Themes | product | `ui.frames` | 5 | section rule | section rule | Planned | none known |  |
| `ui.overrides` | Overrides | product | `ui.frames` | 5 | section rule | section rule | Planned | none known |  |
| `ui.sharedLibraries` | Shared libraries | product | `ui.frames` | 12 | section rule | section rule | Planned | none known |  |
| `ui.interactiveStates` | Interactive states | product | `ui.frames` | 9 | section rule | section rule | Planned | none known |  |
| `ui.prototypeConnections` | Prototype connections | product | `ui.frames` | 9 | section rule | section rule | Planned | none known |  |
| `ui.vectorInComponents` | Vector artwork inside interface components stays editable | product | `ui.frames` | 5 | section rule | section rule | Planned | none known |  |

## 16. Commands and agent access

Source: section H, and the agent paragraph of the workspace brief. The twelve example command identifiers in the brief are rows in this registry: path.outlineStroke, path.offset, path.simplify (section 6), shape.booleanUnion, appearance.expand, gradient.createMesh (section 11), text.createOutlines (section 8), effect.dither.apply, effect.dither.update (section 13), component.createVariant, layout.applyAutoLayout (section 15), agent.createBranch (below).
Acceptance rule for every row here: A test shows that the surface or agent action goes through the command registry, is validated, permission checked, recorded with who ran it, and undone exactly.
Verification method: Unit test, contract test and an end-to-end journey.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `cmd.registry` | Centralized registry of creative tools and commands | architectural | none | 1 | Every enabled menu item, shortcut, inspector field and tool action maps to a registered command id; a test walks them all | section rule | Planned | none known |  |
| `cmd.validation` | Structured, validated command interface for every implemented operation | architectural | `cmd.registry` | 1 | For every command, bad parameters are refused with a readable message and change nothing | section rule | Planned | none known |  |
| `cmd.surface.menus` | Menus invoke the command system | architectural | `cmd.registry` | 1 | The surface holds no document logic: its result equals dispatching the same command headless | section rule | Planned | none known |  |
| `cmd.surface.shortcuts` | Keyboard shortcuts invoke the command system | architectural | `cmd.registry` | 1 | The surface holds no document logic: its result equals dispatching the same command headless | section rule | Planned | none known |  |
| `cmd.surface.inspector` | The property inspector invokes the command system | architectural | `cmd.registry` | 1 | The surface holds no document logic: its result equals dispatching the same command headless | section rule | Planned | none known |  |
| `cmd.surface.agentTools` | Agent tools invoke the same command system | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known | Restated in the amendment, sections 22 and 23: agents use the shared command registry |
| `cmd.surface.headless` | Headless command line runs the same commands | architectural | `cmd.registry` | 1 | Every Implemented command runs from the command line with no interface loaded | section rule | Planned | none known | Needed for agents and tests |
| `agent.orchestration` | Agent orchestration: queue, status, stop, budgets | architectural | `cmd.registry` | 2 | One run can be queued, started, watched and stopped; a budget stops it when reached | section rule | Planned | none known | One run at a time in Phase 2, many in Phase 6 |
| `agent.assign.object` | Assignment scoped to individual objects | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known |  |
| `agent.assign.component` | Assignment scoped to components | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known |  |
| `agent.assign.frame` | Assignment scoped to frames | architectural | `cmd.registry` | 2 | An assignment records the frame id, and the run's commit names that id in its trailer | section rule | Planned | none known |  |
| `agent.assign.story` | Assignment scoped to user stories | architectural | `cmd.registry` | 2 | An assignment records the story heading and file, and the run's prompt contains exactly that story | section rule | Planned | none known |  |
| `agent.assign.application` | Assignment scoped to an entire application | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known |  |
| `agent.isolation` | Isolated execution | architectural | `cmd.registry` | 2 | The run works in its own worktree and branch; the main checkout's files are unchanged while it runs | section rule | Planned | none known | Worktree and branch per run. Demonstrated as a probe in Phase 0, not yet product code |
| `agent.parallel` | Parallel iterations | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known |  |
| `agent.trace` | Traceable changes | architectural | `cmd.registry` | 2 | Every file a run changed is listed with the run id; links from frame to story and code carry the commit | section rule | Planned | none known |  |
| `agent.accept` | Human-controlled acceptance | architectural | `cmd.registry` | 2 | Accepting merges the run branch into main only on a person's action, recorded with who and when | section rule | Planned | none known |  |
| `agent.reject` | Human-controlled rejection | architectural | `cmd.registry` | 2 | Rejecting leaves main unchanged and removes or archives the worktree | section rule | Planned | none known |  |
| `agent.inspect` | Agents inspect objects | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known |  |
| `agent.execute` | Agents execute permitted commands | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known |  |
| `agent.alternatives` | Agents generate alternative versions | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known |  |
| `agent.modifyParams` | Agents modify parameters | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known |  |
| `agent.editableResults` | Agents return editable results | architectural | `cmd.registry` | 6 | section rule | section rule | Planned | none known | Restated in the amendment, section 9: agent outputs remain editable |
| `agent.reversible` | Agent changes are reversible | architectural | `cmd.registry` | 2 | Reverting an accepted run restores the files and the document to their state before the merge | section rule | Planned | none known |  |
| `agent.isolatedUntilAccepted` | Agent changes stay isolated until the user accepts them | architectural | `cmd.registry` | 2 | Nothing a run wrote is in main or in the open document before acceptance | section rule | Planned | none known |  |
| `agent.createBranch` | Create a branch for agent work | architectural | `cmd.registry` | 2 | Creates a branch and worktree named for the run in under 2 seconds | section rule | Planned | none known | Example command in the brief |

## 17. Document and version architecture

Source: section I, and the canonical data model of the first brief.
Acceptance rule for every row here: A test on the document fixture shows that identifiers never change on move or save, that the operation leaves a valid document, and that history can restore any earlier state.
Verification method: Property test and unit test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `doc.model` | Canonical data model connecting visual elements, components, user stories, specifications, generated code and versions | architectural | none | 1 | One schema holds pages, nodes, animation channels and links; the document fixture validates, saves and reloads to an equal document | section rule | Planned | none known | Schema in Phase 1, live links in Phase 2 |
| `doc.ids.object` | Persistent identifier for every object | architectural | `doc.model` | 1 | An id never changes on move, reparenting, save or load; a duplicate gets a new id and records its origin | section rule | Planned | none known |  |
| `doc.ids.layer` | Persistent identifier for every layer | architectural | `doc.model` | 1 | An id never changes on move, reparenting, save or load; a duplicate gets a new id and records its origin | section rule | Planned | none known |  |
| `doc.ids.component` | Persistent identifier for every component | architectural | `doc.model` | 1 | An id never changes on move, reparenting, save or load; a duplicate gets a new id and records its origin | section rule | Planned | none known |  |
| `doc.ids.story` | Persistent identifier for every user story | architectural | `doc.model` | 2 | The id maps to its story heading, rule or file and survives a rename made through the product | section rule | Planned | none known |  |
| `doc.ids.specification` | Persistent identifier for every specification | architectural | `doc.model` | 2 | The id maps to its story heading, rule or file and survives a rename made through the product | section rule | Planned | none known |  |
| `doc.ids.artifact` | Persistent identifier for every implementation artifact | architectural | `doc.model` | 2 | The id maps to its story heading, rule or file and survives a rename made through the product | section rule | Planned | none known |  |
| `doc.undoRedo` | Undo and redo | architectural | `doc.model` | 1 | Undo after any command restores the exact earlier document, shown by a random session of at least 300 commands | section rule | Planned | none known |  |
| `doc.transactions` | Transaction-based editing | architectural | `doc.model` | 1 | A command that fails part way leaves the document unchanged | section rule | Planned | none known |  |
| `version.snapshots` | Named snapshots | architectural | `doc.model` | 2 | A named snapshot is a git commit; restoring it gives the same document bytes | section rule | Planned | none known |  |
| `version.branches` | Branches | architectural | `doc.model` | 2 | Run branches are listed and can be opened read only | section rule | Planned | none known | Run branches in Phase 2, designer branches in Phase 6 |
| `version.visualDiff` | Visual diffs | architectural | `doc.model` | 6 | section rule | section rule | Planned | none known |  |
| `version.objectHistory` | Object-level change history | architectural | `doc.model` | 6 | section rule | section rule | Planned | none known |  |
| `version.selectiveAccept` | Selective acceptance of agent changes | architectural | `doc.model` | 6 | section rule | section rule | Planned | none known |  |
| `version.conflicts` | Conflict detection | architectural | `doc.model` | 6 | section rule | section rule | Planned | none known |  |
| `trace.designToCode` | Design-to-code traceability | architectural | `doc.model` | 2 | After a run, the frame links to its story and to the code file and line that carries its id; an edit on either side marks the link stale | section rule | Planned | none known |  |
| `vcs.git` | Git integration | architectural | `doc.model` | 2 | The project is a git repository; checkpoints are commits; the product never pushes on its own | section rule | Planned | none known |  |

## 18. VibeStack, build, preview, test and deploy

Source: the product pillars and the proof of concept. Each row names what VibeStack provides in VIBESTACK_INTEGRATION.md.
Acceptance rule for every row here: The step runs against the pinned VibeStack release through the adapter only, its result is shown as VibeStack reported it, and a failure is shown with its output.
Verification method: Adapter contract test and an end-to-end journey.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `vs.setup` | First-run setup and health check | product | none | 2 | Doctor's result is shown item by item, and a failing item names its fix | section rule | Planned | none known | vibestack doctor |
| `vs.scaffold` | Create a project from a VibeStack template | product | `vs.setup` | 2 | Creates the application as its own git repository, pinned to the VibeStack release by tarball address (decisions 1 and 38) | section rule | Planned | none known | create-vibestack |
| `story.author` | Write and edit user stories | product | `vs.setup` | 2 | A story written in the product appears in `spec/**/*.md` in VibeStack's format and passes the model stage once it has rules | section rule | Planned | none known | spec files |
| `story.attach` | Attach a user story to an object, component or frame | product | `vs.setup` | 2 | Attaching links the story to the object's id, and the link survives move, save and load | section rule | Planned | none known |  |
| `spec.view` | Read behavioral specifications: each rule shown as proved, simulated or assumed | product | `vs.setup` | 2 | Each rule shows proved, simulated or assumed exactly as the check reported | section rule | Planned | none known |  |
| `spec.signOff` | Review and sign off changed rules | product | `vs.setup` | 2 | Changed rules wait as review items until a person accepts; an agent cannot run accept | section rule | Planned | none known | vibestack accept, by a person only |
| `build.implement` | Invoke VibeStack to implement a story through an agent run | product | `vs.setup` | 2 | A run started on a frame with a story ends on a branch whose check fails only on review items, on the reference story | section rule | Planned | none known |  |
| `build.check` | Run the check and show every stage | product | `vs.setup` | 2 | Every stage result of `vibestack check --json` is shown with passed or failed and its summary | section rule | Planned | none known | vibestack check |
| `build.counterexample` | Show a counterexample as the steps that break a rule | product | `vs.setup` | 6 | section rule | section rule | Planned | none known |  |
| `preview.app` | Functional application preview beside the frame | product | `vs.setup` | 2 | The run's application is running beside its frame within 10 seconds of opening the preview | section rule | Planned | none known |  |
| `preview.device` | Preview on a phone, simulator or emulator | product | `vs.setup` | 9 | section rule | section rule | Planned | none known | vibestack device |
| `test.verify` | Testing and verification: story journeys and page exploration results by story | product | `vs.setup` | 9 | section rule | section rule | Planned | none known | vibestack qa, explore stage |
| `fidelity.report` | Design against build comparison | product | `vs.setup` | 2 | The frame and the running application are shown side by side at the same size | section rule | Planned | none known | Side by side in Phase 2, overlay difference in Phase 6 |
| `tokens.bridge` | Edit design tokens with validation and live update in the preview | product | `vs.setup` | 2 | A token edit is validated, refused when contrast fails, and updates the preview without a reload | section rule | Planned | none known |  |
| `catalog.sync` | Coded components listed with their props and stories | product | `vs.setup` | 2 | The component list equals `catalog.json` after each check | section rule | Planned | none known | catalog.json |
| `proto.export` | Export a frame as prototype HTML for the agent | product | `vs.setup` | 2 | A frame exports to prototype HTML that the prototype check stage accepts | section rule | Planned | none known |  |
| `proto.notes` | Pinned notes on a frame handed to the agent | product | `vs.setup` | 6 | section rule | section rule | Planned | none known | prototype/.notes.json |
| `spec.stateGraph` | State machine view and step-through | product | `vs.setup` | 9 | section rule | section rule | Planned | none known |  |
| `deploy.plan` | Deployment plan | product | `vs.setup` | 12 | section rule | section rule | Planned | none known | pnpm deploy:plan |
| `deploy.run` | Deployment | product | `vs.setup` | 12 | section rule | section rule | Planned | none known | pnpm run deploy |
| `vs.remote` | Run checks on remote boxes | product | `vs.setup` | 12 | section rule | section rule | Planned | none known | vibestack remote |

## 19. Research, prototype and motion

Source: the first product pillar and the mode list. The briefs do not itemise these modes, so the rows are the smallest reading and are marked for confirmation.
Acceptance rule for every row here: The object or flow is editable on any page, keeps its links, and survives save and load.
Verification method: Interaction test and unit test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `research.board` | Research board: sticky notes, shapes, connectors, sections, text, images and links on the shared canvas | product | `doc.model` | 9 | section rule | section rule | Planned | none known | Scope set by the amendment, section 10 (section 30 of this registry). Sticky notes and connectors arrive first in Phase 2, `research.stickyNotes` and `research.connectors` |
| `research.evidence` | Link a research item to a user story as evidence | product | `doc.model` | 2 | section rule | section rule | Planned | none known | Scope set by the amendment, section 10 (section 30 of this registry). Moved from Phase 9 to Phase 2 on 2026-12-07 for the proof of concept; the rest of research evidence is completed in Phase 9 |
| `prototype.play` | Play a prototype flow inside the workspace | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `prototype.eventBinding` | Bind an interaction to a specified event of the application | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `motion.timeline` | Timeline and keyframes for object properties | product | `doc.model` | 13 | section rule | section rule | Planned | none known | Scope set by the amendment, section 11 (sections 32 to 35 of this registry). Moved from Phase 9 to Phase 13 |
| `motion.export` | Export motion | product | `doc.model` | 16 | section rule | section rule | Planned | none known | Formats are in section 55. Moved from Phase 9 to Phase 16 |

## 20. Import and export

Source: section J.
Acceptance rule for every row here: A fixture file imports to editable objects, or exports to a file that opens in two independent readers; whatever cannot be carried is listed in a report and never dropped silently.
Verification method: Round trip test on the format corpus and manual opening in reference readers.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `io.native` | Native project files | product | none | 1 | Save writes deterministic files, one per page; saving twice gives the same bytes; an edit on one page changes only that page's file | section rule | Planned | none known |  |
| `io.svg.import` | SVG import | product | `io.native` | 3 | section rule | section rule | Planned | CanvasKit converts path data only (demonstrated): SVG files need the product's own reader |  |
| `io.svg.export` | SVG export | product | `io.native` | 3 | section rule | section rule | Planned | CanvasKit converts path data only and writes circles as many quadratic curves (demonstrated): SVG files need the product's own writer |  |
| `io.pdf.import` | PDF import | product | `io.native` | 10 | section rule | section rule | Planned | CanvasKit has no PDF support (demonstrated): needs another library |  |
| `io.pdf.export` | PDF export | product | `io.native` | 10 | section rule | section rule | Planned | CanvasKit has no PDF support (demonstrated): needs another library |  |
| `io.png` | PNG | product | `io.native` | 2 | A frame exports to PNG at 1x and 2x with pixels equal to the canvas reference | section rule | Planned | none known | Export in Phase 2, import in Phase 10 |
| `io.jpeg` | JPEG | product | `io.native` | 10 | section rule | section rule | Planned | none known |  |
| `io.webp` | WebP | product | `io.native` | 10 | section rule | section rule | Planned | none known |  |
| `io.tiff` | TIFF | product | `io.native` | 10 | section rule | section rule | Planned | none known |  |
| `io.eps` | EPS | product | `io.native` | 10 | section rule | section rule | Planned | No GPL code may be linked (decision 18); Inkscape as a separate converter process is the candidate route | No GPL code, decision 18 |
| `io.css` | CSS | product | `io.native` | 2 | Token values export as CSS variables equal to the token file | section rule | Planned | none known |  |
| `io.html` | HTML | product | `io.native` | 2 | The prototype HTML opens standalone in a browser | section rule | Planned | none known |  |
| `io.react` | React components | product | `io.native` | 6 | section rule | section rule | Planned | none known | Written by agents from Phase 2 |
| `io.tokens` | Design tokens | product | `io.native` | 2 | Tokens round trip with VibeStack's `tokens.json` without loss | section rule | Planned | none known |  |
| `io.eval.ai` | Evaluate AI interoperability: format availability, licensing, feasibility | product | `io.native` | 10 | section rule | section rule | Planned | none known | An evaluation, not a promise of support |
| `io.eval.psd` | Evaluate PSD interoperability: format availability, licensing, feasibility | product | `io.native` | 10 | section rule | section rule | Planned | none known | An evaluation, not a promise of support |
| `io.eval.figma` | Evaluate Figma interoperability: format availability, licensing, feasibility | product | `io.native` | 10 | section rule | section rule | Planned | none known | An evaluation, not a promise of support |
| `export.artboards` | Artboard export | product | `io.native` | 10 | section rule | section rule | Planned | none known |  |
| `export.batch` | Batch export | product | `io.native` | 10 | section rule | section rule | Planned | none known |  |
| `export.resolutions` | Multiple resolutions | product | `io.native` | 10 | section rule | section rule | Planned | none known |  |
| `export.transparent` | Transparent backgrounds | product | `io.native` | 10 | section rule | section rule | Planned | none known |  |
| `export.editableVector` | Editable vector output | product | `io.native` | 3 | section rule | section rule | Planned | none known |  |

## 21. Fixed workspace arrangement

Source: Amendment sections 1 and 2; decision 23.
Acceptance rule for every row here: Measured in the running shell at 1440 by 900 and at 1920 by 1080: the element is where its row says, and the saved layout restores it after restart.
Verification method: Interaction test that reads element positions, as the Phase 0 layout probe did.
The six columns, the top bars and the bottom area were built as empty panels in the Phase 0 layout probe (`experiments/phase0/results/layout-probe.json`). That is a probe, not the product shell.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `workspace.order` | Default panel order, left to right: project explorer, creative toolbar, layers and components panel, canvas, property inspector, agent window | interface | none | 1 | The six left edges are in this order at 1440 by 900 and wider | section rule | Planned | none known |  |
| `workspace.column.explorer` | Retractable project explorer as the outermost left panel | interface | none | 1 | Its left edge is at 0, and it collapses to a rail without moving out of first position | section rule | Planned | none known |  |
| `workspace.column.toolbar` | Illustrator-style creative toolbar immediately after the project explorer | interface | `shell.toolRail` | 1 | The rail's left edge equals the explorer's right edge, open or collapsed | section rule | Planned | none known |  |
| `workspace.column.layers` | Figma-style layers, components and assets panel immediately after the creative toolbar | interface | `shell.panel.layers` | 1 | Its left edge equals the tool rail's right edge in the default layout | section rule | Planned | none known |  |
| `workspace.column.canvas` | Central infinite canvas between the layers panel and the inspector | interface | `shell.canvas` | 1 | The canvas fills the space between the two panels and takes all space freed by a collapsed panel | section rule | Planned | none known |  |
| `workspace.column.inspector` | Figma-style property inspector immediately right of the canvas | interface | `shell.inspector.geometry` | 1 | Its left edge equals the canvas's right edge in the default layout | section rule | Planned | none known |  |
| `workspace.column.agents` | Dedicated agent management window on the far right, after the property inspector | interface | none | 1 | Its right edge is the window's right edge in the default layout | section rule | Planned | none known |  |
| `workspace.top` | Illustrator-inspired traditional application menu and contextual toolbar in the top application area | interface | `shell.controlBar` | 1 | Menu bar at the top edge, contextual toolbar directly under it, both the full window width | section rule | Planned | none known |  |
| `workspace.bottom` | Bottom application area under the canvas, as a dock group with tabs | interface | none | 1 | A tab group sits under the canvas only, between the layers panel and the inspector, and resizes in height | section rule | Planned | none known |  |
| `workspace.bottom.timeline` | After Effects-inspired timeline and graph editor in the bottom area | interface | `workspace.bottom` | 13 | section rule | section rule | Planned | none known |  |
| `workspace.bottom.nodes` | Access to Blender-inspired node editing from the bottom area | interface | `workspace.bottom` | 14 | section rule | section rule | Planned | none known |  |
| `workspace.bottom.versions` | Version history in the bottom area | interface | `workspace.bottom`, `shell.drawer.history` | 6 | section rule | section rule | Planned | none known |  |
| `workspace.bottom.technical` | Technical tools in the bottom area: run output and check results | interface | `workspace.bottom`, `shell.drawer.terminal` | 2 | The run's output and the check stages show in bottom tabs while the canvas stays visible | section rule | Planned | none known |  |
| `workspace.panels.independent` | Every major panel resizes, collapses and docks independently | interface | `shell.panels.resize`, `shell.panels.dock`, `shell.panels.collapse` | 1 | Changing one panel's size or state changes no other panel's state, only the canvas or the neighbour that gives the space | section rule | Planned | none known |  |
| `workspace.panels.float` | Every major panel can be detached to float inside the window | interface | `shell.panels.dock` | 1 | A panel floats above the layout, can be moved and resized, and docks back; shown for one panel in the Phase 0 probe | section rule | Planned | none known |  |
| `workspace.panels.ownWindow` | Every major panel can be detached into its own window, including on a second monitor | interface | `workspace.panels.float` | 12 | section rule | section rule | Planned | Unverified: the Phase 0 browser pane has no popup windows. Needs a test in an ordinary browser and in the desktop shell |  |
| `workspace.simultaneous` | The canvas, property inspector, timeline and agent window can be displayed at the same time | interface | none | 1 | All four are visible with nonzero area at 1440 by 900 | section rule | Planned | none known |  |
| `workspace.oneApplication` | No capability requires switching to a separate application | product | none | 1 | Every Implemented capability is reachable inside the one window | section rule | Planned | none known |  |
| `workspace.enginesAdapt` | External engines and libraries adapt to this workspace; none dictates its interface | architectural | none | 1 | No library's own menus, toolbars or panels are shown: every visible control is the product's | section rule | Planned | none known |  |
| `workspace.withoutAI` | The application works as professional creative software without requiring AI | product | none | 1 | With no agent driver installed and the network off, every Implemented creative command passes its tests | section rule | Planned | none known |  |
| `workspace.defaultByWidth` | Default state of each panel on a new project (open, collapsed or narrowed), by window width if Josie chooses so | interface | none | 1 | At every window width from 1280 px up, the default layout leaves the canvas at least the width Josie approves | section rule | Planned | A proposal that waits for Josie: with all six open at 233 px panels the canvas is 453 px wide at 1440, 741 at 1728 and 933 at 1920 (calculated from the intended widths, not measured; the Phase 0 probe showed a 100 px inspector and a 586 px canvas at 1440) | Not asked for by the amendment and not an approved requirement: a proposal that waits for Josie's choice among the options in `WORKSPACE_SPEC.md`, section 14 (open question 13 in `DECISIONS.md`). The class shown is the one it takes if she approves |

## 22. Project explorer

Source: Amendment section 3.
Acceptance rule for every row here: On the explorer fixture (3 projects, 1,000 pages, folders 8 deep) the item works as its row says through registered commands, and its state is the same after restart.
Verification method: Interaction test, and unit tests of the project commands.
The explorer combines the organization of a desktop file manager, an IDE project explorer and Figma's project organization. It is the outermost left panel and is not the layers and components panel.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `explorer.multipleProjects` | Multiple projects | interface | `workspace.column.explorer` | 1 | Two projects are open at once, each with its own tree and tabs | section rule | Planned | none known |  |
| `explorer.nestedFolders` | Nested folders | interface | `workspace.column.explorer` | 1 | Folders nest at least 8 deep; a page keeps its id when its folder changes | section rule | Planned | none known |  |
| `explorer.expandFolders` | Expandable folder trees | interface | `workspace.column.explorer` | 1 | A folder expands to show its children, and the state is the same after restart | section rule | Planned | none known |  |
| `explorer.collapseFolders` | Collapsible folder trees | interface | `workspace.column.explorer` | 1 | A folder collapses to hide its children, and the state is the same after restart | section rule | Planned | none known |  |
| `explorer.panelCollapse` | Independent panel collapse | interface | `workspace.column.explorer` | 1 | Collapsing the explorer changes no other panel's state | section rule | Planned | none known |  |
| `explorer.retractableDrawer` | Retractable drawer behavior | interface | `workspace.column.explorer` | 1 | One click or one shortcut retracts the explorer to its rail and restores it to its last width | section rule | Planned | none known |  |
| `explorer.adjustableWidth` | Adjustable width | interface | `workspace.column.explorer` | 1 | Dragging its edge resizes it between 144 and 377 px | section rule | Planned | none known |  |
| `explorer.persistentPreferences` | Persistent panel preferences | interface | `workspace.column.explorer` | 1 | Width, collapsed state and expanded folders are the same after restart | section rule | Planned | none known |  |
| `explorer.dragAndDrop` | Drag-and-drop organization | interface | `workspace.column.explorer` | 1 | Dragging a page or folder onto a folder moves it in one undoable command | section rule | Planned | none known |  |
| `explorer.customOrdering` | Custom ordering | interface | `workspace.column.explorer` | 1 | Dragging between siblings sets a manual order that is the same after restart | section rule | Planned | none known |  |
| `explorer.sorting` | Sorting by name, modification date and type | interface | `workspace.column.explorer` | 5 | section rule | section rule | Planned | none known |  |
| `explorer.search` | Search | interface | `workspace.column.explorer` | 1 | Typing narrows the tree to matching names within 100 ms on the fixture | section rule | Planned | none known |  |
| `explorer.filtering` | Filtering | interface | `workspace.column.explorer` | 5 | section rule | section rule | Planned | none known |  |
| `explorer.favorites` | Favorites | interface | `workspace.column.explorer` | 5 | section rule | section rule | Planned | none known |  |
| `explorer.pinnedPages` | Pinned pages | interface | `workspace.column.explorer` | 5 | section rule | section rule | Planned | none known |  |
| `explorer.recentProjects` | Recently opened projects | interface | `workspace.column.explorer` | 1 | The last 10 opened projects are listed, most recent first | section rule | Planned | none known |  |
| `explorer.documentTabs` | Multiple open document tabs | interface | `workspace.column.explorer` | 1 | Several pages are open as tabs; switching tabs keeps each page's view and selection | section rule | Planned | none known |  |
| `explorer.agentIndicators` | Project-level agent indicators | interface | `workspace.column.explorer` | 2 | A project with a running agent shows a mark that clears within 2 seconds of the run ending | section rule | Planned | none known |  |
| `explorer.versionIndicators` | Version indicators | interface | `workspace.column.explorer` | 2 | A page changed since the last checkpoint shows a mark, and a page opened from a run branch names the branch | section rule | Planned | none known |  |
| `explorer.unsavedIndicators` | Unsaved-change indicators | interface | `workspace.column.explorer` | 1 | A page with operations not yet on disk shows a mark within 1 second | section rule | Planned | none known |  |
| `explorer.contextMenus` | Contextual menus | interface | `shell.contextMenus` | 1 | Right-click on a project, folder or page lists only commands valid for it | section rule | Planned | none known |  |
| `explorer.duplicatePage` | Page duplication | interface | `workspace.column.explorer` | 1 | The copy has a new id for every object and records which object each came from | section rule | Planned | none known |  |
| `explorer.duplicateProject` | Project duplication | interface | `workspace.column.explorer` | 5 | section rule | section rule | Planned | none known |  |
| `explorer.importExport` | Import and export | interface | `workspace.column.explorer` | 10 | section rule | section rule | Planned | none known |  |
| `explorer.collapsedRail` | When collapsed, a minimal navigation rail or an accessible expansion control remains | interface | `workspace.column.explorer` | 1 | A 34 px rail with an expand control stays, reachable by keyboard | section rule | Planned | none known |  |
| `explorer.toolbarStaysVisible` | The Illustrator toolbar stays visible and usable when the project explorer is collapsed | interface | `workspace.column.toolbar` | 1 | With the explorer collapsed the tool rail starts at 34 px and every tool can be chosen (measured in the Phase 0 probe) | section rule | Planned | none known |  |
| `explorer.neverCoversToolbar` | The project explorer never obscures or replaces the creative toolbar | interface | `workspace.column.toolbar` | 1 | At every explorer width the tool rail is fully visible and no explorer pixel overlaps it | section rule | Planned | none known |  |
| `explorer.separateFromLayers` | The project explorer is a different panel from the contextual layers and components panel | interface | `workspace.column.layers` | 1 | Both panels are open together and each can be collapsed without the other | section rule | Planned | none known |  |

## 23. Pages and project documents

Source: Amendment section 4; decision 25.
Acceptance rule for every row here: Shown by test on the mixed fixture: the object kind can be created, saved, reloaded, moved and copied on a page in any folder, under the one schema.
Verification method: Unit test and property test in the document package; the Phase 0 probe tests are the model (`experiments/phase0/test/document.test.ts`).
Example folders and pages, as conventions only: Research (Research board, Interviews, Affinity mapping, User journeys); Brand (Logo exploration, Typography, Visual identity); Product (Design system, Application UI, Prototypes); Motion (Hero animation, Sizzle reel, Motion studies); Development (Specifications, Implementation, Testing).

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `page.oneDocumentSystem` | One document system for research, illustration, UI design and motion graphics; no separate document types | product | `doc.model` | 1 | One schema and one file format validate every page of the mixed fixture; shown as a probe in Phase 0 | section rule | Planned | none known |  |
| `page.inFolders` | Every project contains pages organized within folders | product | `doc.model` | 1 | A page belongs to exactly one folder path and keeps its id when the path changes | section rule | Planned | none known |  |
| `page.folderConventions` | Folder categories (Research, Brand, Product, Motion, Development) are organizational conventions, never restrictive document types | product | `doc.model` | 1 | Every object kind can be created on a page in every folder | section rule | Planned | none known |  |
| `page.holds.stickyNotes` | Pages hold sticky notes | product | `research.stickyNotes` | 2 | A sticky note is created, edited and saved on a page in any folder | section rule | Planned | none known |  |
| `page.holds.researchEvidence` | Pages hold research evidence | product | `doc.model` | 2 | section rule | section rule | Planned | none known |  |
| `page.holds.diagrams` | Pages hold diagrams | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `page.holds.connectors` | Pages hold connectors | product | `research.connectors` | 2 | A connector joins two objects on a page in any folder and follows them when they move | section rule | Planned | none known |  |
| `page.holds.vectorArtwork` | Pages hold vector artwork | product | `doc.model` | 1 | Paths with fills and strokes are created, edited and saved on any page | section rule | Planned | none known |  |
| `page.holds.typography` | Pages hold typography | product | `type.point` | 1 | Editable text is created and saved on any page | section rule | Planned | none known |  |
| `page.holds.images` | Pages hold images | product | `doc.model` | 3 | section rule | section rule | Planned | none known |  |
| `page.holds.video` | Pages hold video | product | `doc.model` | 16 | section rule | section rule | Planned | none known |  |
| `page.holds.components` | Pages hold components | product | `doc.model` | 5 | section rule | section rule | Planned | none known |  |
| `page.holds.applicationFrames` | Pages hold application frames | product | `ui.frames` | 1 | A frame marked as an application frame is created on any page and keeps the mark through save and load | section rule | Planned | none known |  |
| `page.holds.animationObjects` | Pages hold animation objects | product | `doc.model` | 13 | section rule | section rule | Planned | none known |  |
| `page.holds.compositions` | Pages hold compositions | product | `doc.model` | 13 | section rule | section rule | Planned | none known |  |
| `page.holds.nodeGraphs` | Pages hold node graphs | product | `doc.model` | 14 | section rule | section rule | Planned | none known |  |
| `page.holds.specifications` | Pages hold specifications | product | `story.attach` | 2 | A story reference object sits on a page and opens its story | section rule | Planned | none known |  |
| `page.holds.annotations` | Pages hold annotations | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `page.copyPasteBetweenPages` | Copy and paste editable objects between pages | product | `doc.model` | 2 | Pasted objects are editable objects of the same kinds, with new ids and a recorded origin | section rule | Planned | none known |  |
| `page.researchOntoDesign` | FigJam-style research copies directly onto production design pages | product | `page.copyPasteBetweenPages` | 2 | Sticky notes and a connector copied onto a design page stay editable text, and the connector joins the copies (shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `page.movePreservesIds` | Moving objects preserves persistent identifiers and relationships | product | `doc.ids.object` | 1 | After a move between pages the id, the trace links and the animation channels are unchanged | section rule | Planned | none known |  |
| `page.duplicateNewIds` | Duplicating objects generates new identities and preserves provenance | product | `doc.ids.object` | 1 | Every copied object has a new id and names the object it was copied from; links inside the copied set point at the copies | section rule | Planned | none known |  |
| `page.compositionsReusable` | Compositions hold their own timing and rendering information and stay reusable objects in the shared project | product | `doc.model` | 13 | One composition is used as a layer in two other compositions and on a page, and moves between pages with its id | section rule | Planned | none known |  |
| `page.presetsKeepFormat` | Workspace presets change available tools and panel arrangements, never the fundamental document format | interface | `mode.sharedModel` | 1 | Switching through every preset writes no byte to any document file | section rule | Planned | none known |  |

## 24. Application menus

Source: Amendment section 5, application menus.
Acceptance rule for every row here: The menu or menu behaviour exists in the top menu bar, and every enabled item dispatches a registered command whose capability is Implemented or Verified.
Verification method: Interaction test that walks every menu item.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `menu.composition` | Composition menu | interface | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `menu.layer` | Layer menu | interface | `timeline.multipleLayers` | 13 | section rule | section rule | Planned | none known |  |
| `menu.animation` | Animation menu | interface | `animation.addKeyframe` | 13 | section rule | section rule | Planned | none known |  |
| `menu.nestedDropdowns` | Nested dropdown menus | interface | `cmd.registry` | 1 | Submenus open to at least 3 levels, by pointer and by keyboard, and every leaf dispatches a command | section rule | Planned | none known |  |
| `menu.contextualCommands` | Contextual commands: an item is offered only where it applies | interface | `shell.contextMenus` | 1 | An item is enabled only while its command's condition holds for the selection, checked for every item | section rule | Planned | none known |  |
| `menu.searchableCommands` | Searchable commands | interface | `shell.palette` | 1 | Search finds any Implemented command by title or identifier within 50 ms | section rule | Planned | none known |  |

## 25. Creative toolbar, object, appearance and dithering additions

Source: Amendment section 5.
Acceptance rule for every row here: The rule of the first registry section that holds the related capability named in Depends on: editable results, exact undo, and agreement with the reference fixtures.
Verification method: Unit test, property test or reference image test, as the related section states.
Most of section 5 of the amendment repeats the first registry. The table at the end of this file maps every item of its four lists to the rows that carry it. The rows here are the items that are new.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `tool.researchObjects` | Research objects in the creative toolbar: sticky note, connector, section | product | `shell.toolRail`, `research.stickyNotes` | 2 | Choosing the tool and clicking a page creates a sticky note or a connector through a registered command, on any page | section rule | Planned | none known |  |
| `tool.animation` | Animation tools in the creative toolbar | product | `shell.toolRail`, `animation.addKeyframe` | 13 | section rule | section rule | Planned | none known |  |
| `tool.artboard` | Artboards tool | product | `artboard.manage`, `tool.artboardSelect` | 3 | section rule | section rule | Planned | none known |  |
| `shape.liveEdit` | Live shape modification: corner radius, side count and angles stay editable after drawing | product | `tool.rectangle` | 3 | section rule | section rule | Planned | none known |  |
| `object.isolationMode` | Isolation of a group or component for editing | product | `object.group` | 3 | section rule | section rule | Planned | none known |  |
| `paint.texture` | Textures as paint | product | `paint.pattern` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.presets` | Reusable appearance presets | product | `style.graphic.reuse` | 4 | section rule | section rule | Planned | none known |  |
| `appearance.freeValues` | Artistic freedom: any paint or value may be free; design tokens are never forced on creative work | product | `paint.fill` | 4 | Every paint and numeric property accepts a free value with no token bound, on any page | section rule | Planned | A value that reaches generated application code must be a token, because VibeStack's lint refuses literal colors (demonstrated). The designer's artwork is not limited by it |  |
| `color.palettes` | Palettes | product | `color.swatches.global` | 5 | section rule | section rule | Planned | none known |  |
| `color.workflow.rgbCmyk` | RGB and CMYK workflows where technically feasible | product | `color.space.cmyk`, `color.icc` | 10 | section rule | section rule | Planned | CanvasKit has sRGB, Display P3 and Adobe RGB only, no CMYK and no ICC (demonstrated). CMYK needs a color management library and stays a preview and export concern |  |
| `effect.dither.ordered` | Ordered dithering with a selectable threshold matrix | product | `effect.dither.apply` | 7 | Output holds only palette colors; mean brightness of a grey ramp stays within 2 percent of the source for two colors; two renders give the same hash (met by the Phase 0 probe) | section rule | Planned | none known |  |
| `effect.dither.bayerMatrices` | Bayer matrices of selectable size | product | `effect.dither.bayer` | 7 | Sizes 2, 4 and 8 each give their reference pattern on the grey ramp fixture | section rule | Planned | none known |  |
| `effect.access.menus` | Effects reachable from traditional dropdown menus | product | `shell.menu.effect` | 7 | section rule | section rule | Planned | none known |  |
| `effect.access.inspector` | Effects reachable from property controls | product | `shell.inspector.appearance` | 7 | section rule | section rule | Planned | none known |  |
| `effect.access.nodes` | Effects reachable from compatible node graphs | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |

## 26. Layers and components panel

Source: Amendment section 6.
Acceptance rule for every row here: On the layers fixture (5,000 objects) the panel shows the item for the active page and selection, and every change made in the panel is a registered, undoable command.
Verification method: Interaction test.
The panel sits immediately after the creative toolbar and is independent of the project explorer.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `layers.layerHierarchy` | Layer hierarchy | interface | `shell.panel.layers` | 1 | The tree equals the page's object tree in order, and 5,000 rows scroll at 60 frames a second | section rule | Planned | none known |  |
| `layers.nestedGroups` | Nested groups | interface | `workspace.column.layers` | 1 | Groups nest to any depth and each expands and collapses | section rule | Planned | none known |  |
| `layers.frames` | Frames | interface | `ui.frames` | 1 | Frames show as containers with their children under them | section rule | Planned | none known |  |
| `layers.components` | Components | interface | `ui.components` | 5 | section rule | section rule | Planned | none known |  |
| `layers.componentInstances` | Component instances | interface | `ui.components` | 5 | section rule | section rule | Planned | none known |  |
| `layers.componentVariants` | Component variants | interface | `component.createVariant` | 5 | section rule | section rule | Planned | none known |  |
| `layers.componentProperties` | Component properties | interface | `ui.componentProperties` | 5 | section rule | section rule | Planned | none known |  |
| `layers.componentLibraries` | Component libraries | interface | `ui.components` | 5 | section rule | section rule | Planned | none known | Shared libraries across projects are `ui.sharedLibraries`, Phase 12 |
| `layers.assets` | Assets | interface | `shell.panel.assets` | 5 | section rule | section rule | Planned | none known |  |
| `layers.designTokens` | Design tokens | interface | `color.tokens` | 2 | Lists the project's tokens from the token file with their current values | section rule | Planned | none known |  |
| `layers.variables` | Variables | interface | `ui.variables` | 5 | section rule | section rule | Planned | none known |  |
| `layers.styles` | Styles | interface | `style.graphic` | 5 | section rule | section rule | Planned | none known |  |
| `layers.media` | Media | interface | `workspace.column.layers` | 10 | section rule | section rule | Planned | none known |  |
| `layers.savedSelections` | Saved selections | interface | `select.saved` | 3 | section rule | section rule | Planned | none known |  |
| `layers.visibility` | Visibility | interface | `object.hide` | 1 | The eye control runs the hide or reveal command for that row | section rule | Planned | none known |  |
| `layers.locking` | Locking | interface | `object.lock` | 1 | The lock control runs the lock or unlock command for that row | section rule | Planned | none known |  |
| `layers.layerSearch` | Layer search | interface | `workspace.column.layers` | 1 | Typing filters rows by name within 100 ms on the fixture | section rule | Planned | none known |  |
| `layers.dragReorder` | Drag-and-drop reordering | interface | `workspace.column.layers` | 1 | Dragging a row moves the object in one undoable command, and the object keeps its id | section rule | Planned | none known |  |
| `layers.agentAlternatives` | Agent-generated alternatives | interface | `agent.alternatives` | 6 | section rule | section rule | Planned | none known |  |
| `layers.reflectsPageAndSelection` | The panel reflects the active page and the selection | interface | `workspace.column.layers` | 1 | Selecting on the canvas highlights the row, and selecting a row selects on the canvas, within one frame | section rule | Planned | none known |  |

## 27. Canvas

Source: Amendment section 7.
Acceptance rule for every row here: The item works on the canvas fixture at zoom levels from 1 percent to 6,400 percent and writes to the document only through registered commands.
Verification method: Interaction test, and a frame time benchmark on the reference machine where the row gives a time.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `canvas.infiniteCanvas` | Infinite canvas | interface | `shell.canvas` | 1 | There are no fixed bounds: objects at coordinates of 1,000,000 units draw and hit test correctly | section rule | Planned | none known |  |
| `canvas.artboards` | Artboards | interface | `ui.frames` | 1 | Top-level frames act as artboards that can be named, moved and resized | section rule | Planned | none known |  |
| `canvas.frames` | Frames | interface | `ui.frames` | 1 | Frames draw with clipping and nest | section rule | Planned | none known |  |
| `canvas.multipleCompositions` | Multiple compositions | interface | `workspace.column.canvas` | 13 | section rule | section rule | Planned | none known |  |
| `canvas.directManipulation` | Direct manipulation | interface | `workspace.column.canvas` | 1 | Objects move, resize and rotate by their handles with feedback on every frame | section rule | Planned | none known |  |
| `canvas.panZoom` | Pan and zoom | interface | `tool.hand`, `tool.zoom` | 1 | Pan by drag and scroll, zoom about the pointer; panning a cached 10,000 object page costs under 1 ms a frame on the reference machine (measured under 0.1 ms in Phase 0) | section rule | Planned | none known |  |
| `canvas.rulers` | Rulers | interface | `view.rulers` | 3 | section rule | section rule | Planned | none known |  |
| `canvas.guides` | Guides | interface | `view.guides` | 3 | section rule | section rule | Planned | none known |  |
| `canvas.snapping` | Snapping | interface | `view.snapping` | 3 | section rule | section rule | Planned | none known |  |
| `canvas.layoutGrids` | Layout grids | interface | `ui.grids` | 5 | section rule | section rule | Planned | none known |  |
| `canvas.alignmentGuides` | Alignment guides | interface | `view.smartGuides` | 3 | section rule | section rule | Planned | none known |  |
| `canvas.pixelPreview` | Pixel preview | interface | `workspace.column.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `canvas.outlinePreview` | Outline preview | interface | `workspace.column.canvas` | 3 | section rule | section rule | Planned | none known |  |
| `canvas.motionPreview` | Motion preview | interface | `workspace.column.canvas` | 13 | section rule | section rule | Planned | none known |  |
| `canvas.applicationPreview` | Application preview | interface | `preview.app` | 2 | The run's application shows beside or inside its frame; the dev preview embedded in the canvas panel in the Phase 0 probe | section rule | Planned | The deployed application sends X-Frame-Options DENY, so only the development preview embeds (demonstrated) |  |
| `canvas.researchObjects` | Research objects | interface | `research.stickyNotes` | 2 | Sticky notes and connectors draw and edit in place on any page | section rule | Planned | none known |  |
| `canvas.visualComparisons` | Visual comparisons | interface | `version.visualDiff` | 6 | section rule | section rule | Planned | none known |  |
| `canvas.branchComparisons` | Branch comparisons | interface | `version.branches` | 6 | section rule | section rule | Planned | none known |  |
| `canvas.objectAnnotations` | Object annotations | interface | `workspace.column.canvas` | 9 | section rule | section rule | Planned | none known |  |
| `canvas.agentActivityOverlays` | Agent activity overlays | interface | `agent.trace` | 6 | section rule | section rule | Planned | none known |  |
| `canvas.editWhileAgentsRun` | The canvas stays editable while agents perform isolated background tasks | product | `agent.isolation` | 2 | During a run, document commands keep a 99th percentile dispatch time under 1 ms and frames under 25 ms on the reference machine (Phase 0 measured 0.42 ms and 25.1 ms in probes) | section rule | Planned | none known |  |

## 28. Property inspector

Source: Amendment section 8.
Acceptance rule for every row here: The section appears only when it applies to the selection, reads the selection's values, and writes them through registered commands in one undoable step.
Verification method: Interaction test.
The inspector sits immediately right of the canvas. It is never replaced by an agent chat window.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `inspector.position` | Inspector section: position | interface | `workspace.column.inspector` | 1 | X and Y show and set the selection's position in page units; Enter applies in one undoable command | section rule | Planned | none known |  |
| `inspector.dimensions` | Inspector section: dimensions | interface | `workspace.column.inspector` | 1 | Width and height show and set the selection's size, with an optional proportion lock | section rule | Planned | none known |  |
| `inspector.rotation` | Inspector section: rotation | interface | `workspace.column.inspector` | 1 | Degrees show and set rotation about the selection's centre | section rule | Planned | none known |  |
| `inspector.anchorPoints` | Inspector section: anchor points | interface | `tool.anchorEdit` | 3 | section rule | section rule | Planned | none known |  |
| `inspector.geometry` | Inspector section: geometry | interface | `shell.inspector.geometry` | 1 | Shows the shape's own parameters, such as corner radius, and edits them through commands | section rule | Planned | none known |  |
| `inspector.typography` | Inspector section: typography | interface | `shell.inspector.typography` | 1 | Family, size, weight and alignment of the selected text read and write through commands | section rule | Planned | none known |  |
| `inspector.autoLayout` | Inspector section: auto layout | interface | `shell.inspector.autoLayout` | 5 | section rule | section rule | Planned | none known |  |
| `inspector.flexbox` | Inspector section: flexbox | interface | `layout.applyAutoLayout` | 5 | section rule | section rule | Planned | none known |  |
| `inspector.gridLayout` | Inspector section: grid layout | interface | `layout.applyAutoLayout` | 5 | section rule | section rule | Planned | none known |  |
| `inspector.constraints` | Inspector section: constraints | interface | `shell.inspector.constraints` | 5 | section rule | section rule | Planned | none known |  |
| `inspector.responsiveBehavior` | Inspector section: responsive behavior | interface | `ui.responsive` | 5 | section rule | section rule | Planned | none known |  |
| `inspector.layoutGrids` | Inspector section: layout grids | interface | `shell.inspector.grids` | 5 | section rule | section rule | Planned | none known |  |
| `inspector.spacing` | Inspector section: spacing | interface | `layout.applyAutoLayout` | 5 | section rule | section rule | Planned | none known |  |
| `inspector.alignment` | Inspector section: alignment | interface | `object.align` | 1 | The align controls run the align command on the selection | section rule | Planned | none known |  |
| `inspector.fill` | Inspector section: fill | interface | `paint.fill` | 1 | Shows the fill and edits it through commands | section rule | Planned | none known |  |
| `inspector.stroke` | Inspector section: stroke | interface | `paint.stroke` | 1 | Shows the stroke and its width and edits them through commands | section rule | Planned | none known |  |
| `inspector.appearance` | Inspector section: appearance | interface | `shell.inspector.appearance` | 4 | section rule | section rule | Planned | none known |  |
| `inspector.effects` | Inspector section: effects | interface | `effect.system` | 7 | section rule | section rule | Planned | none known |  |
| `inspector.variables` | Inspector section: variables | interface | `ui.variables` | 5 | section rule | section rule | Planned | none known |  |
| `inspector.designTokens` | Inspector section: design tokens | interface | `color.tokens` | 2 | A property can be bound to a token and unbound, and shows the token's value while bound | section rule | Planned | none known |  |
| `inspector.componentProperties` | Inspector section: component properties | interface | `ui.componentProperties` | 5 | section rule | section rule | Planned | none known |  |
| `inspector.materials` | Inspector section: materials | future | `workspace.column.inspector` | 17 | section rule | section rule | Planned | none known |  |
| `inspector.animation` | Inspector section: animation | interface | `animation.addKeyframe` | 13 | section rule | section rule | Planned | none known |  |
| `inspector.expressions` | Inspector section: expressions | interface | `expr.secureSystem` | 14 | section rule | section rule | Planned | none known |  |
| `inspector.interactions` | Inspector section: interactions | interface | `shell.inspector.behaviors` | 9 | section rule | section rule | Planned | none known |  |
| `inspector.applicationStates` | Inspector section: application states | interface | `ui.interactiveStates` | 9 | section rule | section rule | Planned | none known |  |
| `inspector.userStories` | Inspector section: user stories | interface | `story.attach` | 2 | Shows the story attached to the selection and edits its text, written to the spec file through the adapter | section rule | Planned | none known |  |
| `inspector.acceptanceCriteria` | Inspector section: acceptance criteria | interface | `spec.view` | 2 | Lists the story's rules with each rule's state as the check reported it | section rule | Planned | none known |  |
| `inspector.researchEvidence` | Inspector section: research evidence | interface | `research.evidence` | 2 | section rule | section rule | Planned | none known |  |
| `inspector.implementationReferences` | Inspector section: implementation references | interface | `trace.designToCode` | 2 | Lists the code files and lines linked to the selection, with each link's state | section rule | Planned | none known |  |
| `inspector.agentAssignments` | Inspector section: agent assignments | interface | `agent.assign.frame` | 2 | Shows the runs assigned to the selection with their state, and starts an assignment | section rule | Planned | none known |  |
| `inspector.collapsibleSections` | Collapsible inspector sections | interface | `workspace.column.inspector` | 1 | Each section collapses and expands, and the state is the same after restart | section rule | Planned | none known |  |
| `inspector.contextSensitive` | Context-sensitive controls | interface | `workspace.column.inspector` | 1 | Only sections that apply to the kinds of object selected are shown, checked for every object kind | section rule | Planned | none known |  |
| `inspector.multiSelection` | Multi-selection editing | interface | `workspace.column.inspector` | 1 | A typed value applies to every selected object in one transaction | section rule | Planned | none known |  |
| `inspector.mixedValues` | Mixed property values across a selection | interface | `workspace.column.inspector` | 1 | Differing values show as mixed; typing a value replaces all of them | section rule | Planned | none known |  |
| `inspector.notReplacedByChat` | The inspector is never replaced by an agent chat window | interface | `workspace.column.agents` | 1 | With the agent window open at 1440 px wide the inspector is still visible and usable | section rule | Planned | none known |  |

## 29. Agent window

Source: Amendment section 9; decision 23.
Acceptance rule for every row here: The item is shown or done in the agent window for a real run on the reference story, from the driver's own events, and the canvas stays usable meanwhile.
Verification method: End-to-end journey with a recorded driver event stream, and an interaction test.
The agent window is a dock panel on the far right, after the inspector. It is not only a bottom drawer or a modal. It shows execution state and results, not only conversation.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `agentwin.collapse` | Independent collapse and expansion | interface | `workspace.column.agents` | 1 | The window collapses to a rail and back without changing any other panel's state | section rule | Planned | none known |  |
| `agentwin.adjustableWidth` | Adjustable width | interface | `workspace.column.agents` | 1 | Dragging its edge resizes it between 144 and 377 px | section rule | Planned | none known |  |
| `agentwin.detachment` | Detachment | interface | `workspace.panels.float` | 1 | The window floats inside the application window and docks back | section rule | Planned | none known |  |
| `agentwin.secondMonitor` | Second-monitor placement | interface | `workspace.panels.ownWindow` | 12 | section rule | section rule | Planned | Unverified: popout windows could not be tested in Phase 0 |  |
| `agentwin.persistentLayout` | Persistent layout preferences | interface | `workspace.column.agents` | 1 | Its width, dock position and collapsed state are the same after restart | section rule | Planned | none known |  |
| `agentwin.agentConversations` | Individual agent conversations | interface | `workspace.column.agents` | 2 | Each run has its own thread showing the agent's messages as they stream | section rule | Planned | none known |  |
| `agentwin.teamConversations` | Team conversations | interface | `workspace.column.agents` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.agentCreation` | Agent creation | interface | `workspace.column.agents` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.agentConfiguration` | Agent configuration | interface | `workspace.column.agents` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.modelSelection` | Model selection | interface | `workspace.column.agents` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.providerSelection` | Provider selection | interface | `workspace.column.agents` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.modelStacking` | Model stacking | interface | `workspace.column.agents` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.taskAssignment` | Task assignment | interface | `agent.assign.frame` | 2 | The selection and a story are assigned from the window, which creates a run in the Draft state | section rule | Planned | none known |  |
| `agentwin.taskQueues` | Task queues | interface | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.agentStates` | Active and idle agent states | interface | `workspace.column.agents` | 2 | Each agent's state shows within 1 second of a change | section rule | Planned | none known |  |
| `agentwin.parallelExecution` | Parallel execution | interface | `agent.parallel` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.executionProgress` | Execution progress | interface | `workspace.column.agents` | 2 | The run's stage and elapsed time update at least once a second | section rule | Planned | none known |  |
| `agentwin.toolActivity` | Tool activity | interface | `workspace.column.agents` | 2 | Each tool call is listed with its tool name and target as it happens | section rule | Planned | none known |  |
| `agentwin.contextInspection` | Context inspection | interface | `workspace.column.agents` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.permissionConfiguration` | Permission configuration | interface | `perm.policies` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.tokenCostMonitoring` | Token and cost monitoring | interface | `workspace.column.agents` | 2 | Tokens and cost per run are shown as the driver reports them | section rule | Planned | none known |  |
| `agentwin.errorReporting` | Error reporting | interface | `workspace.column.agents` | 2 | A failed run shows the driver's error text and its end state | section rule | Planned | none known |  |
| `agentwin.cancellation` | Cancellation | interface | `agent.orchestration` | 2 | Stop ends the agent's process within 5 seconds and keeps the worktree for inspection | section rule | Planned | none known |  |
| `agentwin.pauseResume` | Pause and resume | interface | `workspace.column.agents` | 6 | section rule | section rule | Planned | Not tested in Phase 0 |  |
| `agentwin.checkpointRecovery` | Checkpoint recovery | interface | `workspace.column.agents` | 6 | section rule | section rule | Planned | Not tested in Phase 0 |  |
| `agentwin.branchManagement` | Branch management | interface | `version.branches` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.versionComparison` | Version comparison | interface | `version.visualDiff` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.selectiveAcceptance` | Selective acceptance | interface | `version.selectiveAccept` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.rejection` | Rejection | interface | `agent.reject` | 2 | One action rejects the run and leaves main unchanged | section rule | Planned | none known |  |
| `agentwin.merging` | Merging | interface | `agent.accept` | 2 | Merging happens only on a person's action in the window | section rule | Planned | none known |  |
| `agentwin.dockable` | Independently dockable panel, not exclusively a bottom drawer or modal | interface | `workspace.column.agents` | 1 | Docked at the far right by default, and can be moved to another dock position | section rule | Planned | none known |  |
| `agentwin.assign.layers` | Assign agents to selected layers | interface | `agent.assign.object` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.assign.pages` | Assign agents to pages | interface | `agent.assign.frame` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.assign.compositions` | Assign agents to compositions | interface | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `agentwin.assign.nodeGraphs` | Assign agents to node graphs | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `agentwin.assign.specifications` | Assign agents to specifications | interface | `agent.assign.story` | 2 | A story can be assigned from the window without a frame | section rule | Planned | none known |  |
| `agentwin.assign.projects` | Assign agents to entire projects | interface | `agent.assign.application` | 6 | section rule | section rule | Planned | none known |  |
| `agentwin.executionState` | The panel exposes execution state and meaningful results, not merely conversational responses | interface | `workspace.column.agents` | 2 | At any moment the window shows the run's state, its current step, the files changed and the host's own check result | section rule | Planned | none known |  |

## 30. Research

Source: Amendment section 10.
Acceptance rule for every row here: The research object or workflow is made of ordinary editable objects on any compatible page, keeps its links and sources, and survives save, load, move and copy.
Verification method: Interaction test, and unit tests of the research commands.
Research is a first-class capability. Research objects live in the same document as design objects (decision 25).

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `research.freeformWhiteboarding` | Freeform whiteboarding | product | `research.board` | 9 | section rule | section rule | Planned | none known |  |
| `research.stickyNotes` | Sticky notes | product | `doc.model` | 2 | A sticky note is created, its text edited, recolored and moved, and it stays editable text after being copied to another page | section rule | Planned | none known |  |
| `research.connectors` | Connectors | product | `research.stickyNotes` | 2 | A connector attaches to two objects and follows them when they move | section rule | Planned | none known |  |
| `research.mindMaps` | Mind maps | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.flowcharts` | Flowcharts | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.affinityMapping` | Affinity mapping | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.userJourneys` | User journeys | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.serviceBlueprints` | Service blueprints | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.personas` | Personas | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.informationArchitecture` | Information architecture | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.competitiveAnalysis` | Competitive analysis | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.interviewNotes` | Interview notes | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.transcripts` | Transcripts | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.researchRepositories` | Research repositories | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.evidenceManagement` | Evidence management | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.citations` | Citations | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.researchSynthesis` | Research synthesis | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.behavioralHypotheses` | Behavioral hypotheses | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.userStories` | User stories | product | `story.author` | 2 | A story drafted on a research page becomes a spec story through one command | section rule | Planned | none known |  |
| `research.acceptanceCriteria` | Acceptance criteria | product | `spec.view` | 2 | The story's rules are listed under it as its acceptance criteria, with their state | section rule | Planned | none known |  |
| `research.prioritization` | Prioritization | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.voting` | Voting | product | `doc.model` | 9 | section rule | section rule | Planned | Voting by several people needs collaboration, Phase 18; a single person's marks come first |  |
| `research.annotations` | Annotations | product | `doc.model` | 9 | section rule | section rule | Planned | none known |  |
| `research.traceToDesign` | Research-to-design traceability | product | `research.evidence` | 9 | section rule | section rule | Planned | none known | The link model is in the Phase 1 schema |
| `research.editableAnyPage` | Research objects are editable on any compatible project page | product | `page.researchOntoDesign` | 2 | A research object is created and edited on a page in every folder | section rule | Planned | none known |  |
| `research.link.designDecisions` | Evidence links directly to design decisions | product | `research.evidence` | 9 | section rule | section rule | Planned | none known |  |
| `research.link.components` | Evidence links directly to components | product | `research.evidence` | 9 | section rule | section rule | Planned | none known |  |
| `research.link.userStories` | Evidence links directly to user stories | product | `research.evidence` | 2 | section rule | section rule | Planned | none known |  |
| `research.link.implementationArtifacts` | Evidence links directly to implementation artifacts | product | `research.evidence` | 9 | section rule | section rule | Planned | none known |  |
| `research.link.testResults` | Evidence links directly to test results | product | `research.evidence` | 9 | section rule | section rule | Planned | none known |  |
| `research.agentsKeepProvenance` | Research agents preserve source provenance | product | `research.evidence` | 9 | Every finding an agent writes names its sources by link; a finding without a source is refused | section rule | Planned | none known |  |
| `research.observedVsInferred` | Observed evidence is distinguished from inferred findings | product | `research.evidence` | 2 | Every evidence object is marked observed or inferred; what an agent writes defaults to inferred and shows its sources | section rule | Planned | none known |  |

## 31. Motion design targets

Source: Amendment section 11, opening.
Acceptance rule for every row here: A reference project of this kind is made end to end inside the product, with editable sources, and rendered or exported.
Verification method: A reference project kept in the test corpus, with manual review by Josie of the result.
Motion design is not reduced to application transitions or simple animated SVGs. The long-term target is professional motion graphics, animation and compositing. These rows are the kinds of work a person should eventually be able to produce.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `motion.target.brandFilms` | Produce brand films | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |
| `motion.target.sizzleReels` | Produce sizzle reels | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |
| `motion.target.animatedIdentities` | Produce animated identities | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |
| `motion.target.kineticTypography` | Produce kinetic typography | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |
| `motion.target.motionGraphicsAdvertisements` | Produce motion graphics advertisements | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |
| `motion.target.titleSequences` | Produce title sequences | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |
| `motion.target.explainerVideos` | Produce explainer videos | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |
| `motion.target.experimentalGraphics` | Produce experimental graphics | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |
| `motion.target.productDemonstrations` | Produce product demonstrations | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |
| `motion.target.interactiveAnimations` | Produce interactive animations | future | `workspace.bottom.timeline` | 14 | section rule | section rule | Planned | In a generated application this code is under VibeStack's lint, which refused timers, animation frames and effect hooks (demonstrated on a canvas component). The allowed route for timed behaviour there is unverified |  |
| `motion.target.videoComposites` | Produce video composites | future | `workspace.bottom.timeline` | 16 | section rule | section rule | Planned | none known |  |

## 32. Compositions

Source: Amendment section 11, compositions; decision 27.
Acceptance rule for every row here: On the motion fixture the item is stored in the document, edits through registered commands, and evaluates headless to the reference values at the composition's frame rate.
Verification method: Unit test of the motion engine against reference values, and an interaction test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `comp.nestedCompositions` | Nested compositions | product | `page.compositionsReusable` | 13 | A composition used as a layer plays on its own clock: local time equals time minus the layer's start, divided by its stretch, exact on the fixture; a composition cannot contain itself (shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `comp.precompositions` | Precompositions | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.dimensions` | Composition dimensions | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.frameRates` | Frame rates | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.duration` | Duration | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.timecode` | Timecode | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.workAreas` | Work areas | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.markers` | Markers | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.multipleViewers` | Multiple composition viewers | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.dependencies` | Composition dependencies | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.proxyAssets` | Proxy assets | product | `page.compositionsReusable` | 16 | section rule | section rule | Planned | none known |  |
| `comp.previewQuality` | Preview quality | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `comp.resolutionControls` | Resolution controls | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |

## 33. Timeline

Source: Amendment section 11, timeline.
Acceptance rule for every row here: The layer feature is stored on the composition's layers in the document, edits through registered commands, undoes exactly, and gives the reference result when the composition is sampled headless.
Verification method: Unit test of composition sampling, and an interaction test in the timeline panel.
The timeline is dockable beneath the central canvas.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `timeline.multipleLayers` | Multiple layers | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.layerOrdering` | Layer ordering | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.layerTrimming` | Layer trimming | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.layerSplitting` | Layer splitting | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.layerDuplication` | Layer duplication | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.layerSequencing` | Layer sequencing | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.layerMarkers` | Layer markers | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.parenting` | Parenting | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.nullObjects` | Null objects | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.adjustmentLayers` | Adjustment layers | product | `composition.create` | 15 | section rule | section rule | Planned | none known |  |
| `timeline.shapeLayers` | Shape layers | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.textLayers` | Text layers | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.imageLayers` | Image layers | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.videoLayers` | Video layers | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `timeline.audioLayers` | Audio layers | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `timeline.solidLayers` | Solid layers | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.cameraLayers` | Camera layers | future | `composition.create` | 17 | section rule | section rule | Planned | none known |  |
| `timeline.lightLayers` | Light layers | future | `composition.create` | 17 | section rule | section rule | Planned | none known |  |
| `timeline.trackMattes` | Track mattes | product | `composition.create` | 15 | section rule | section rule | Planned | none known |  |
| `timeline.guideLayers` | Guide layers | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.layerLocking` | Layer locking | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.soloVisibility` | Solo and visibility | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.timeStretching` | Time stretching | product | `composition.create` | 13 | A layer's stretch scales the time of its source exactly on the fixture (shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `timeline.timeRemapping` | Time remapping | product | `composition.create` | 13 | section rule | section rule | Planned | none known | Also carries the temporal effect Time remapping of amendment section 15; tested by acceptance 3 of Phase 13 in the roadmap |
| `timeline.nestedTimelines` | Nested timelines | product | `comp.nestedCompositions` | 13 | section rule | section rule | Planned | none known |  |
| `timeline.dockableUnderCanvas` | The timeline docks beneath the central canvas | interface | `workspace.bottom.timeline` | 13 | The timeline is a tab of the bottom area under the canvas, and floats or moves like any panel | section rule | Planned | none known |  |

## 34. Keyframes

Source: Amendment section 11, keyframes; decision 27.
Acceptance rule for every row here: The keyframe feature is stored in the property's animation channel, edits through registered commands, and sampling matches the reference curve within 0.000001 at 1,000 sample times.
Verification method: Unit test against reference curves.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `key.allCompatibleProperties` | Animation of all compatible properties | product | `composition.create` | 13 | Every property the schema marks as animatable accepts a keyframe and plays; a test walks them all | section rule | Planned | none known |  |
| `key.linearInterpolation` | Linear interpolation | product | `composition.create` | 13 | section rule | section rule | Planned | none known | Exercised in the Phase 0 probe |
| `key.bezierInterpolation` | Bézier interpolation | product | `composition.create` | 13 | section rule | section rule | Planned | none known | Exercised in the Phase 0 probe |
| `key.holdKeyframes` | Hold keyframes | product | `composition.create` | 13 | section rule | section rule | Planned | none known | Exercised in the Phase 0 probe |
| `key.spatialInterpolation` | Spatial interpolation | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.temporalInterpolation` | Temporal interpolation | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.customEasing` | Custom easing | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.autoBezierHandles` | Automatic Bézier handles | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.keyframeCopying` | Keyframe copying | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.keyframeSequencing` | Keyframe sequencing | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.staggering` | Staggering | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.looping` | Looping | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.animationPresets` | Animation presets | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.motionPaths` | Motion paths | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `key.rovingKeyframes` | Roving keyframes where applicable | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |

## 35. Graph editor

Source: Amendment section 11, graph editor.
Acceptance rule for every row here: The graph shows the channel's own keyframes and easing, and every edit made in it is the same registered command the timeline and inspector use.
Verification method: Interaction test, and a unit test that the edit changed the channel data as stated.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `grapheditor.valueGraphs` | Value graphs | interface | `key.bezierInterpolation` | 13 | section rule | section rule | Planned | none known |  |
| `grapheditor.speedGraphs` | Speed graphs | interface | `key.bezierInterpolation` | 13 | section rule | section rule | Planned | none known |  |
| `grapheditor.editableBezierHandles` | Editable Bézier handles | interface | `key.bezierInterpolation` | 13 | section rule | section rule | Planned | none known |  |
| `grapheditor.velocityControls` | Velocity controls | interface | `key.bezierInterpolation` | 13 | section rule | section rule | Planned | none known |  |
| `grapheditor.influenceControls` | Influence controls | interface | `key.bezierInterpolation` | 13 | section rule | section rule | Planned | none known |  |
| `grapheditor.springCurves` | Spring curves | interface | `key.bezierInterpolation` | 13 | section rule | section rule | Planned | none known |  |
| `grapheditor.multiplePropertyComparison` | Multiple property comparison | interface | `key.bezierInterpolation` | 13 | section rule | section rule | Planned | none known |  |
| `grapheditor.graphNavigation` | Graph navigation | interface | `key.bezierInterpolation` | 13 | section rule | section rule | Planned | none known |  |

## 36. Shape animation

Source: Amendment section 11, shape animation.
Acceptance rule for every row here: The operator is a non-destructive item on the shape, its parameters can be keyframed, and each frame matches the reference geometry or image of the fixture.
Verification method: Unit test of the geometry per frame, and a reference image test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `shapeanim.trimPaths` | Trim paths | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known | CanvasKit provides path trimming (demonstrated in the Phase 0 probe) |
| `shapeanim.repeaters` | Repeaters | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.mergePaths` | Merge paths | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.offsetPaths` | Offset paths | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.roundCorners` | Round corners | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.puckerBloat` | Pucker and bloat | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.twist` | Twist | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.wigglePaths` | Wiggle paths | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.wiggleTransforms` | Wiggle transforms | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.zigzag` | Zigzag | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.pathMorphing` | Path morphing | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known | CanvasKit interpolates paths of the same structure (demonstrated in the Phase 0 probe); paths of different structure need the product's own matching |
| `shapeanim.animatedStrokeWidths` | Animated stroke widths | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `shapeanim.animatedDashPatterns` | Animated dash patterns | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known | CanvasKit provides dashing (demonstrated in the Phase 0 probe) |
| `shapeanim.animatedGradients` | Animated gradients | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |

## 37. Typography animation

Source: Amendment section 11, typography animation.
Acceptance rule for every row here: The animator changes per unit properties of live text, the text stays editable, and each frame matches the reference image of the fixture.
Verification method: Unit test of per unit values, and a reference image test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `typeanim.characterAnimation` | Per-character animation | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.wordAnimation` | Per-word animation | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.lineAnimation` | Per-line animation | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.rangeSelectors` | Range selectors | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.randomizedSelectors` | Randomized selectors | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.expressionDrivenSelectors` | Expression-driven selectors | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.tracking` | Tracking | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.baselineAnimation` | Baseline animation | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.textPaths` | Text on paths | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.characterRotation` | Character rotation | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.characterScaling` | Character scaling | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.characterOpacity` | Character opacity | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.glyphManipulation` | Glyph manipulation | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.variableFontAnimation` | Variable font animation | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.textReveals` | Text reveals | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `typeanim.keepEditableText` | Animated text stays editable text wherever possible | product | `type.point` | 15 | After any type animator is applied, the text content can still be edited and the animation follows the new text | section rule | Planned | none known |  |

## 38. Node editor interaction

Source: Amendment section 12, interaction; decision 28.
Acceptance rule for every row here: The interaction works on a 500 node fixture graph, and every change to the graph is a registered, undoable command.
Verification method: Interaction test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `nodeeditor.bottomAccess` | The node editor opens from the bottom workspace area | interface | `workspace.bottom.nodes` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.detachable` | The node editor is independently detachable | interface | `workspace.panels.float` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.directManipulation` | Click, drag, connect and configure nodes through dropdowns and editable controls | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.infiniteNodeCanvas` | Infinite node canvas | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.draggableNodes` | Draggable nodes | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.typedSockets` | Typed sockets | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.dragConnectEdges` | Drag-to-connect edges | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.searchableAddNodeMenus` | Searchable Add Node menus | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.contextualDropdowns` | Contextual dropdowns | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.inlineParameters` | Inline parameters | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.colorPickers` | Color pickers | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.numericFields` | Numeric fields | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.sliders` | Sliders | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.livePreviews` | Live previews | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.nodeDuplication` | Node duplication | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.nodeGrouping` | Node grouping | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.nestedSubgraphs` | Nested subgraphs | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.reusableNodeGroups` | Reusable node groups | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.nodeLibraries` | Node libraries | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.presets` | Presets | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.frames` | Frames | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.comments` | Comments | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.rerouting` | Rerouting | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.muting` | Muting | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.bypassing` | Bypassing | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.graphValidation` | Graph validation | interface | `nodeengine.validation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.errorVisualization` | Error visualization | interface | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.dependencyTracking` | Dependency tracking | interface | `nodeengine.dependencyTracking` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |
| `nodeeditor.undoRedo` | Undo and redo | interface | `doc.undoRedo` | 14 | section rule | section rule | Planned | xyflow (MIT) is the candidate for the editor interface only; it has no evaluation engine (audit). Not verified with large graphs |  |

## 39. Node categories

Source: Amendment section 12, node categories.
Acceptance rule for every row here: The node type is registered with typed input and output sockets, evaluates to the reference values on its fixture graph, refuses a wrongly typed connection, and is added, connected and evaluated through `graph.createNode`, `graph.connectSockets` and `graph.evaluate`.
Verification method: Unit test per node type against reference values.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `node.event.click` | Event node: click | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.event.hover` | Event node: hover | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.event.scroll` | Event node: scroll | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.event.drag` | Event node: drag | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.event.keyboard` | Event node: keyboard | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.event.pointerMovement` | Event node: pointer movement | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.event.pageLoad` | Event node: page load | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.event.componentStateChanges` | Event node: component state changes | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.event.timelineEvents` | Event node: timeline events | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.event.dataChanges` | Event node: data changes | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.transform.position` | Transform node: position | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.transform.rotation` | Transform node: rotation | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.transform.scale` | Transform node: scale | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.transform.skew` | Transform node: skew | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.transform.perspective` | Transform node: perspective | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.transform.coordinateTransformation` | Transform node: coordinate transformation | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.geometry.shapeGeneration` | Geometry node: shape generation | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.geometry.pathManipulation` | Geometry node: path manipulation | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.geometry.booleanOperations` | Geometry node: boolean operations | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.geometry.extrusion` | Geometry node: extrusion | future | `nodeengine.realEvaluation` | 17 | section rule | section rule | Planned | none known |  |
| `node.geometry.morphing` | Geometry node: morphing | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.geometry.repetition` | Geometry node: repetition | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.geometry.deformation` | Geometry node: deformation | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.geometry.displacement` | Geometry node: displacement | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.geometry.proceduralGeometry` | Geometry node: procedural geometry | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.color` | Appearance node: color | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.opacity` | Appearance node: opacity | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.fill` | Appearance node: fill | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.stroke` | Appearance node: stroke | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.gradients` | Appearance node: gradients | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.patterns` | Appearance node: patterns | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.textures` | Appearance node: textures | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.materials` | Appearance node: materials | future | `nodeengine.realEvaluation` | 17 | section rule | section rule | Planned | none known |  |
| `node.appearance.blur` | Appearance node: blur | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.dither` | Appearance node: dither | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.noise` | Appearance node: noise | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.appearance.blending` | Appearance node: blending | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.timing.time` | Timing node: time | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known | A node of this kind ran in the Phase 0 probe |
| `node.timing.delay` | Timing node: delay | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.timing.duration` | Timing node: duration | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.timing.loops` | Timing node: loops | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.timing.sequences` | Timing node: sequences | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.timing.stagger` | Timing node: stagger | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.timing.timeRemapping` | Timing node: time remapping | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.timing.frameSampling` | Timing node: frame sampling | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.physics.springs` | Physics node: springs | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known | A node of this kind is defined in the Phase 0 probe; no test runs it |
| `node.physics.bounce` | Physics node: bounce | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.physics.elasticity` | Physics node: elasticity | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.physics.inertia` | Physics node: inertia | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.physics.gravity` | Physics node: gravity | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.physics.friction` | Physics node: friction | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.physics.damping` | Physics node: damping | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.math.arithmetic` | Mathematics node: arithmetic | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known | A node of this kind ran in the Phase 0 probe |
| `node.math.trigonometry` | Mathematics node: trigonometry | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known | A node of this kind ran in the Phase 0 probe |
| `node.math.noise` | Mathematics node: noise | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known | A node of this kind is defined in the Phase 0 probe; no test runs it |
| `node.math.randomValues` | Mathematics node: random values | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.math.interpolation` | Mathematics node: interpolation | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.math.normalization` | Mathematics node: normalization | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.math.rangeMapping` | Mathematics node: range mapping | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known | A node of this kind is defined in the Phase 0 probe; no test runs it |
| `node.math.vectorOperations` | Mathematics node: vector operations | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.logic.conditions` | Logic node: conditions | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.logic.comparisons` | Logic node: comparisons | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known | A node of this kind is defined in the Phase 0 probe; no test runs it |
| `node.logic.switches` | Logic node: switches | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known | A node of this kind is defined in the Phase 0 probe; no test runs it |
| `node.logic.booleanLogic` | Logic node: boolean logic | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.logic.stateMachines` | Logic node: state machines | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.logic.eventRouting` | Logic node: event routing | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.data.variables` | Data node: variables | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.data.designTokens` | Data node: design tokens | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.data.componentProperties` | Data node: component properties | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.data.applicationState` | Data node: application state | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.data.authorizedExternalData` | Data node: authorized external data | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | Only sources the person has authorized; a graph has no open network access |  |
| `node.compositing.imageInputs` | Compositing node: image inputs | product | `nodeengine.realEvaluation` | 15 | section rule | section rule | Planned | none known |  |
| `node.compositing.masks` | Compositing node: masks | product | `nodeengine.realEvaluation` | 15 | section rule | section rule | Planned | none known |  |
| `node.compositing.alphaChannels` | Compositing node: alpha channels | product | `nodeengine.realEvaluation` | 15 | section rule | section rule | Planned | none known |  |
| `node.compositing.blendOperations` | Compositing node: blend operations | product | `nodeengine.realEvaluation` | 15 | section rule | section rule | Planned | none known |  |
| `node.compositing.colorCorrection` | Compositing node: color correction | product | `nodeengine.realEvaluation` | 15 | section rule | section rule | Planned | none known |  |
| `node.compositing.channelManipulation` | Compositing node: channel manipulation | product | `nodeengine.realEvaluation` | 15 | section rule | section rule | Planned | none known |  |
| `node.compositing.renderPasses` | Compositing node: render passes | product | `nodeengine.realEvaluation` | 15 | section rule | section rule | Planned | none known |  |
| `node.output.objectProperties` | Output node: object properties | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.output.geometry` | Output node: geometry | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `node.output.materials` | Output node: materials | future | `nodeengine.realEvaluation` | 17 | section rule | section rule | Planned | none known |  |
| `node.output.animationChannels` | Output node: animation channels | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known | A node of this kind drove a property in the Phase 0 probe |
| `node.output.componentStates` | Output node: component states | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | In a generated application this code is under VibeStack's lint, which refused timers, animation frames and effect hooks (demonstrated on a canvas component). The allowed route for timed behaviour there is unverified |  |
| `node.output.renderedFrames` | Output node: rendered frames | product | `nodeengine.realEvaluation` | 16 | section rule | section rule | Planned | none known |  |
| `node.output.applicationBehaviors` | Output node: application behaviors | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | In a generated application this code is under VibeStack's lint, which refused timers, animation frames and effect hooks (demonstrated on a canvas component). The allowed route for timed behaviour there is unverified |  |

## 40. Node evaluation engine

Source: Amendment section 12, closing; decision 28.
Acceptance rule for every row here: Shown by unit test on the engine with its own counters and reference graphs.
Verification method: Unit test; the Phase 0 probe tests are the model (`experiments/phase0/test/motion.test.ts`).
The engine is the product's own. The Phase 0 probe ran a small one with 15 node types, of which the tests run five; that is a probe, not the product engine.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `nodeengine.realEvaluation` | A real evaluation engine: every node computes | architectural | `cmd.registry` | 14 | Every registered node type has an evaluation function and a fixture graph with reference outputs; the build fails for a node type without them | section rule | Planned | none known |  |
| `nodeengine.typedDataFlow` | Typed data flow between sockets | architectural | `nodeengine.realEvaluation` | 14 | Connecting sockets of different types is refused with a message naming both types; conversion happens only through explicit conversion nodes (shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `nodeengine.evaluationOrder` | Defined evaluation order | architectural | `nodeengine.realEvaluation` | 14 | Nodes evaluate in dependency order, the same order on every run, and only nodes the requested output depends on are run | section rule | Planned | none known |  |
| `nodeengine.caching` | Caching of node results | architectural | `nodeengine.realEvaluation` | 14 | Asking the same question twice runs zero nodes the second time, by the engine's own counters (shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `nodeengine.dependencyTracking` | Dependency tracking | architectural | `nodeengine.caching` | 14 | After one input changes, only the nodes downstream of it run again: 3 of 7 on the fixture graph (shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `nodeengine.validation` | Graph validation | architectural | `nodeengine.typedDataFlow` | 14 | Unknown node types, missing sockets, wrong types, doubled inputs and cycles are each reported with the node or edge at fault, and a refused edit leaves the graph valid | section rule | Planned | none known |  |
| `nodeengine.feedbackRules` | Explicit feedback-loop rules | architectural | `nodeengine.validation` | 14 | A cycle is refused unless it passes through an explicit previous-frame node; with one, the loop reads the value of the frame before and gives the same result on every run | section rule | Planned | The Phase 0 probe only refuses cycles; the previous-frame node is not built |  |
| `nodeengine.noDecorativeNodes` | No decorative nodes without functional behavior | architectural | `nodeengine.realEvaluation` | 14 | The Add Node menu lists only node types whose capability is Implemented or Verified | section rule | Planned | none known |  |

## 41. Synchronized motion editing

Source: Amendment section 13; decision 27.
Acceptance rule for every row here: The step is done on the motion fixture through registered commands, and the resulting channel data is the same whichever editor made the edit.
Verification method: Unit test on the channel data, and an end-to-end journey across the four editors.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `motion.sync.sharedData` | The timeline, graph editor, node editor and property inspector operate on compatible underlying animation data | product | `key.allCompatibleProperties`, `nodeengine.realEvaluation` | 14 | An edit made in any one of the four shows in the other three within one frame, because all four read and write the same channel through the same commands | section rule | Planned | none known |  |
| `motion.sync.conflictRules` | Explicit rules for conflicts between keyframes, expressions, procedural nodes and interactive state | product | `motion.sync.sharedData` | 14 | One property resolves in a fixed, documented order: base value, keyframes, node driver, expression, interactive state; the inspector names the source that decides the shown value (the order through expression was shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `motion.sync.noSilentOverwrite` | Switching editing paradigms never silently overwrites existing animation data | product | `motion.sync.sharedData` | 14 | Adding a driver or an expression to a keyframed property keeps the keyframes; converting to keyframes is an explicit command that keeps the driver and expression, switched off; one undo restores them (shown as a probe in Phase 0); keyframes already on the channel are replaced only with a warning in the command result that gives their number, and a test switches the live sources back on without undo (designed, not in the probe) | section rule | Planned | none known |  |
| `motion.sync.shadowWarning` | A value typed while a later source decides the result is stored and reported, never lost | product | `motion.sync.conflictRules` | 14 | The command's result carries a warning that names the source deciding the shown value (shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `motion.sync.createKeyframe` | A person can: create a keyframe manually | product | `animation.addKeyframe` | 13 | section rule | section rule | Planned | none known |  |
| `motion.sync.adjustEasing` | A person can: adjust its easing in the graph editor | product | `animation.setInterpolation` | 13 | section rule | section rule | Planned | none known |  |
| `motion.sync.driveThroughNodes` | A person can: drive a compatible property through nodes | product | `key.allCompatibleProperties`, `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `motion.sync.modifyThroughExpression` | A person can: modify a property through an expression | product | `animation.applyExpression` | 14 | section rule | section rule | Planned | none known |  |
| `motion.sync.inspectValue` | A person can: inspect the resulting value | product | `key.allCompatibleProperties`, `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `motion.sync.previewAnimation` | A person can: preview the animation | product | `key.allCompatibleProperties` | 13 | section rule | section rule | Planned | none known |  |
| `motion.sync.assignAgent` | A person can: assign an agent to improve it | product | `agentwin.assign.compositions` | 14 | section rule | section rule | Planned | none known |  |
| `motion.sync.reviewAlternatives` | A person can: review alternative versions | product | `agent.alternatives` | 14 | section rule | section rule | Planned | none known |  |

## 42. Expressions

Source: Amendment section 14; decision 29.
Acceptance rule for every row here: The expression feature evaluates to the reference values on the expression fixture, gives the same result on every run for the same seed, and passes the hostile input suite.
Verification method: Unit test against reference values, and the hostile input suite.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `expr.secureSystem` | A secure After Effects-inspired expression system | architectural | `key.allCompatibleProperties` | 14 | Expressions are parsed and run by the product's own evaluator with a fixed list of names and functions; no JavaScript evaluation exists anywhere in the path | section rule | Planned | none known |  |
| `expr.sandbox.noFilesystem` | Expressions run without filesystem access | architectural | `expr.secureSystem` | 14 | Every file, module and global access attempt in the hostile input suite is refused; the Phase 0 probe refused 16 of 16 hostile inputs | section rule | Planned | none known |  |
| `expr.sandbox.noNetwork` | Expressions run without network access | architectural | `expr.secureSystem` | 14 | Every network attempt in the hostile input suite is refused | section rule | Planned | none known |  |
| `expr.sandbox.noSystemCommands` | Expressions cannot run arbitrary system commands | architectural | `expr.secureSystem` | 14 | Every process and command attempt in the hostile input suite is refused | section rule | Planned | none known |  |
| `expr.sandbox.bounded` | Expressions are bounded in length and in work | architectural | `expr.secureSystem` | 14 | An over-long or over-costly expression is refused with a message, and no expression can run forever | section rule | Planned | none known |  |
| `expr.linkCycles` | A cycle of property links is an error, never a hang | product | `expr.secureSystem` | 14 | Two properties that read each other give an error naming the cycle (shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `expr.nodeEquivalents` | Visual node equivalents for expression functions where feasible | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `expr.input.time` | Expressions driven by time | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |
| `expr.input.mathematics` | Expressions driven by mathematics | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |
| `expr.input.variables` | Expressions driven by variables | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known |  |
| `expr.input.otherProperties` | Expressions driven by other object properties | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |
| `expr.input.componentStates` | Expressions driven by component states | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known |  |
| `expr.input.randomValues` | Expressions driven by random values | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | The function is defined in the Phase 0 probe; no test calls it |
| `expr.input.noise` | Expressions driven by noise | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | In the Phase 0 probe the noise helper ran only inside wiggle; no test calls noise directly |
| `expr.input.audioAmplitude` | Expressions driven by audio amplitude | product | `key.allCompatibleProperties` | 16 | section rule | section rule | Planned | none known |  |
| `expr.input.keyframes` | Expressions driven by keyframes | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |
| `expr.input.dataInputs` | Expressions driven by data inputs | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known |  |
| `expr.fn.wiggle` | Expression equivalent for wiggle | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |
| `expr.fn.loop` | Expression equivalent for loop | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |
| `expr.fn.valueAtTime` | Expression equivalent for value at time | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | In the Phase 0 probe it ran only through loopOut with a stand-in for earlier values; no test calls it directly |
| `expr.fn.linearInterpolation` | Expression equivalent for linear interpolation | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |
| `expr.fn.easing` | Expression equivalent for easing | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Defined in the Phase 0 probe; no test calls it |
| `expr.fn.propertyLinking` | Expression equivalent for property linking | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |
| `expr.fn.conditionalBehavior` | Expression equivalent for conditional behavior | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |
| `expr.fn.seededRandomness` | Expression equivalent for seeded randomness | product | `key.allCompatibleProperties` | 14 | section rule | section rule | Planned | none known | Ran in the Phase 0 probe |

## 43. Effects and compositing: shared requirements

Source: Amendment section 15, closing list.
Acceptance rule for every row here: Shown on the effect fixture for every effect of sections 44 to 51 and of section 13 that is marked compatible: a test walks them all.
Verification method: Unit test that walks the effect registry, and reference image tests per effect.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.shared.stacking` | Compatible effects support non-destructive stacking | product | `effect.nonDestructive` | 15 | section rule | section rule | Planned | none known |  |
| `effect.shared.editableParameters` | Compatible effects support editable parameters | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.shared.animation` | Compatible effects support animation | product | `key.allCompatibleProperties` | 15 | section rule | section rule | Planned | none known |  |
| `effect.shared.nodeConnections` | Compatible effects support node connections | product | `nodeengine.realEvaluation` | 15 | section rule | section rule | Planned | none known |  |
| `effect.shared.reusablePresets` | Compatible effects support reusable presets | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.shared.agentCommands` | Compatible effects support agent-accessible commands | product | `cmd.surface.agentTools` | 15 | section rule | section rule | Planned | none known |  |

## 44. Effects: blur and sharpening

Source: Amendment section 15, blur and sharpening.
Acceptance rule for every row here: The effect is a non-destructive stack item with editable, animatable parameters; on its fixture every frame matches the CPU reference image within tolerance, and the GPU path matches the CPU path within the looser stated tolerance.
Verification method: Reference image test per frame; repeat render hash test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.blur.directionalBlur` | Blur and sharpening: directional blur | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.blur.lensBlur` | Blur and sharpening: lens blur | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.blur.boxBlur` | Blur and sharpening: box blur | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.blur.unsharpMasking` | Blur and sharpening: unsharp masking | product | `effect.raster.sharpen` | 15 | section rule | section rule | Planned | none known |  |

## 45. Effects: color correction

Source: Amendment section 15, color correction.
Acceptance rule for every row here: The effect is a non-destructive stack item with editable, animatable parameters; on the color fixture its output matches the reference values within a Delta E of 1.
Verification method: Unit test against reference values, and a reference image test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.color.levels` | Color correction: levels | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.curves` | Color correction: curves | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.exposure` | Color correction: exposure | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.brightness` | Color correction: brightness | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.contrast` | Color correction: contrast | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.hue` | Color correction: hue | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.saturation` | Color correction: saturation | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.colorBalance` | Color correction: color balance | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.tint` | Color correction: tint | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.tritone` | Color correction: tritone | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.vibrance` | Color correction: vibrance | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.selectiveColor` | Color correction: selective color | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.luts` | Color correction: LUTs | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.colorGrading` | Color correction: color grading | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.color.channelMixing` | Color correction: channel mixing | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |

## 46. Effects: distortion

Source: Amendment section 15, distortion.
Acceptance rule for every row here: The effect is a non-destructive stack item with editable, animatable parameters; on its fixture every frame matches the CPU reference image within tolerance.
Verification method: Reference image test per frame.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.distort.turbulentDisplacement` | Distortion: turbulent displacement | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.distort.waveWarp` | Distortion: wave warp | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.distort.meshWarp` | Distortion: mesh warp | product | `effect.vector.warp` | 15 | section rule | section rule | Planned | none known |  |
| `effect.distort.liquifyDistortion` | Distortion: liquify-style distortion | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.distort.bulge` | Distortion: bulge | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.distort.twirl` | Distortion: twirl | product | `tool.twirl` | 15 | section rule | section rule | Planned | none known |  |
| `effect.distort.opticsCompensation` | Distortion: optics compensation | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.distort.polarCoordinates` | Distortion: polar coordinates | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.distort.cornerPinning` | Distortion: corner pinning | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.distort.perspectiveDistortion` | Distortion: perspective distortion | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |

## 47. Effects: stylization

Source: Amendment section 15, stylization.
Acceptance rule for every row here: The effect is a non-destructive stack item with editable, animatable parameters; on its fixture every frame matches the CPU reference image within tolerance, and seeded effects repeat exactly.
Verification method: Reference image test per frame; repeat render hash test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.stylize.emboss` | Stylization: emboss | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.stylize.edgeDetection` | Stylization: edge detection | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.stylize.mosaic` | Stylization: mosaic | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.stylize.scanlines` | Stylization: scanlines | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |

## 48. Effects: procedural generation

Source: Amendment section 15, procedural generation.
Acceptance rule for every row here: The generator is a non-destructive item with editable, animatable parameters and a stored seed; the same parameters and seed give the same pixels on every run.
Verification method: Repeat render hash test, and a reference image test.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.generate.fractalNoise` | Procedural generation: fractal noise | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.generate.turbulentNoise` | Procedural generation: turbulent noise | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.generate.gradientRamps` | Procedural generation: gradient ramps | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.generate.checkerboards` | Procedural generation: checkerboards | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.generate.grids` | Procedural generation: grids | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.generate.radioWaves` | Procedural generation: radio waves | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.generate.lightning` | Procedural generation: lightning-style effects | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.generate.particles` | Procedural generation: particles | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.generate.proceduralPatterns` | Procedural generation: procedural patterns | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |

## 49. Effects: keying and masking

Source: Amendment section 15, keying and masking.
Acceptance rule for every row here: On the keying fixture the matte matches the reference matte within tolerance on every frame, and the mask or key stays an editable, animatable item.
Verification method: Reference image test per frame against reference mattes.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.key.chromaKey` | Keying and masking: chroma key | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.lumaKey` | Keying and masking: luma key | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.colorKey` | Keying and masking: color key | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.differenceMatte` | Keying and masking: difference matte | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.alphaMatte` | Keying and masking: alpha matte | product | `timeline.trackMattes` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.lumaMatte` | Keying and masking: luma matte | product | `timeline.trackMattes` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.feathering` | Keying and masking: feathering | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.maskExpansion` | Keying and masking: mask expansion | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.animatedMasks` | Keying and masking: animated masks | product | `mask.clipping` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.edgeRefinement` | Keying and masking: edge refinement | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.key.spillSuppression` | Keying and masking: spill suppression | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |

## 50. Effects: temporal

Source: Amendment section 15, temporal effects.
Acceptance rule for every row here: The effect reads other frames of its source through the frame cache, and every output frame matches the reference frame of the fixture.
Verification method: Reference image test per frame.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.time.frameCache` | Composition frame cache that temporal effects read | architectural | `effect.system` | 15 | A rendered frame of a composition is stored by composition, time and a hash of everything it depends on; asking for the same frame again renders nothing, and a change to any input renders it again. The cache holds rendered composition frames only and needs no media decoding | Unit test on the cache counters | Planned | none known | Phase 15 part of the frame cache of `MOTION_AND_NODES.md` section 9; decoded media frames, the memory budget and disk spill arrive in Phase 16 |
| `effect.time.echo` | Temporal effect: echo | product | `effect.system`, `effect.time.frameCache` | 15 | section rule | section rule | Planned | none known |  |
| `effect.time.frameBlending` | Temporal effect: frame blending | product | `effect.system`, `effect.time.frameCache` | 15 | section rule | section rule | Planned | none known |  |
| `effect.time.posterizeTime` | Temporal effect: posterize time | product | `effect.system`, `effect.time.frameCache` | 15 | section rule | section rule | Planned | none known |  |
| `effect.time.freezeFrame` | Temporal effect: freeze frame | product | `effect.system`, `effect.time.frameCache` | 15 | section rule | section rule | Planned | none known |  |
| `effect.time.timeDisplacement` | Temporal effect: time displacement | product | `effect.system`, `effect.time.frameCache` | 15 | section rule | section rule | Planned | none known |  |
| `effect.time.motionTrails` | Temporal effect: motion trails | product | `effect.system`, `effect.time.frameCache` | 15 | section rule | section rule | Planned | none known |  |
| `effect.time.opticalFlow` | Temporal effect: optical-flow architecture | future | `effect.system`, `effect.time.frameCache` | 17 | section rule | section rule | Planned | Architecture only at first: the interface for a frame interpolation engine is defined, the engine is chosen later |  |

## 51. Effects: channel operations

Source: Amendment section 15, channel operations.
Acceptance rule for every row here: The operation's output channels equal the reference values on the channel fixture exactly, for straight and for premultiplied alpha.
Verification method: Unit test on pixel values.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `effect.channel.alphaExtraction` | Channel operation: alpha extraction | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.channel.channelSwapping` | Channel operation: channel swapping | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.channel.channelIsolation` | Channel operation: channel isolation | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.channel.channelCombining` | Channel operation: channel combining | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.channel.premultiplication` | Channel operation: premultiplication | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |
| `effect.channel.matteManipulation` | Channel operation: matte manipulation | product | `effect.system` | 15 | section rule | section rule | Planned | none known |  |

## 52. Tracking and video processing

Source: Amendment section 16; decision 34.
Acceptance rule for every row here: The architecture leaves room first: an interface for a tracking engine exists and a tracked result is stored as ordinary keyframe data. Delivery is accepted when the feature matches the reference track on the tracking fixture within 1 px.
Verification method: Contract test of the tracking interface; later a comparison with reference tracks.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `track.pointTracking` | Point tracking | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.multiPointTracking` | Multi-point tracking | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.planarTracking` | Planar tracking | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.motionStabilization` | Motion stabilization | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.cameraTracking` | Camera tracking | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.objectTracking` | Object tracking | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.maskTracking` | Mask tracking | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.rotoscoping` | Rotoscoping | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.backgroundRemoval` | Background removal | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.perspectiveReplacement` | Perspective replacement | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.screenReplacement` | Screen replacement | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.motionDataExport` | Motion data export | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.trackedPropertyLinking` | Tracked property linking | future | `media.videoImport` | 17 | section rule | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |
| `track.evaluateLibraries` | Evaluate existing computer vision and video processing libraries | future | `media.videoImport` | 17 | A written evaluation exists that states, for each candidate library, its licence and the licence of its models, what it does on the tracking fixture when run, its size and platform support, and a recommendation | Review of the written evaluation against that list; the fixture results are reproduced by a script | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified | First pass done in `REPOSITORY_AUDIT.md` on 2026-12-07; nothing was run |
| `track.separateFromRenderer` | Tracking and video processing do not depend on the primary canvas renderer | architectural | `media.videoImport` | 17 | The tracking engine sits behind its own interface and can be replaced without touching the renderer | section rule | Planned | The canvas renderer provides none of this (audit). OpenCV and MediaPipe, both Apache-2.0, are the candidates; model licence terms are unverified |  |

## 53. 2.5D, 3D and materials

Source: Amendment section 17; decision 34.
Acceptance rule for every row here: The architecture leaves room first: 3D data is stored in the shared document and rendered by a separate engine behind an interface. Delivery is accepted when the feature matches its reference image on the 3D fixture.
Verification method: Contract test of the 3D engine interface; later reference image tests.
Full Blender modeling and simulation parity is not an MVP requirement. The nine 3D rows of section 13 stay in Phase 11 as effects on vector objects.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `three.layers25d` | 2.5D layers | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.transformations3d` | 3D transformations | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.projection` | Perspective and orthographic projection | future | `three.perspective` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.cameraAnimation` | Camera animation | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.depthOfField` | Depth of field | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.shadows` | Shadows | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.environmentLighting` | Environment lighting | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.reflections` | Reflections | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.normalMaps` | Normal maps | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.roughness` | Roughness | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.metallicMaterials` | Metallic materials | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.proceduralMaterials` | Procedural materials | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.nodeMaterialEditing` | Node-based material editing | future | `nodeengine.realEvaluation` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.importedAssets` | Imported 3D assets | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.typography3d` | 3D typography | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.particleSystems` | Particle systems | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.instancing` | Instancing | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.renderPasses` | Render passes | future | `three.camera` | 17 | section rule | section rule | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested |  |
| `three.evaluateSeparateEngine` | Evaluate whether 3D rendering should use a separate modular engine | architectural | none | 11 | A written evaluation exists that compares a separate 3D engine with extending the 2D renderer, with the licence of each candidate, the measured cost of passing a frame between the engines, and a recommendation | Review of the written evaluation against that list; the frame cost comes from a spike that is kept | Planned | A separate 3D engine is the suspected route (three.js or Babylon.js, audit). Sharing frames between it and the 2D renderer is untested | First pass done in `REPOSITORY_AUDIT.md` on 2026-12-07: a separate engine is the suspected answer |

## 54. Audio and media

Source: Amendment section 18; decision 33.
Acceptance rule for every row here: On the media fixture the item works with the test audio and video files, stays in sync within one frame over 60 seconds, and stores only references and parameters in the document.
Verification method: Unit test of timing and analysis values, and an interaction test with playback.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `media.audioImport` | Audio import | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.videoImport` | Video import | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.waveforms` | Waveforms | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.audioScrubbing` | Audio scrubbing | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.playback` | Playback | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.volumeControls` | Volume controls | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.audioKeyframes` | Audio keyframes | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.fadeControls` | Fade controls | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.markers` | Markers | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.audioReactive` | Audio-reactive animation | product | `expr.input.audioAmplitude` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.frequencyBands` | Frequency-band analysis | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.amplitudeDriven` | Amplitude-driven animation | product | `expr.input.audioAmplitude` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.beatDetection` | Beat detection | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.audioSynchronization` | Audio synchronization | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.mediaTrimming` | Media trimming | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.mediaRelinking` | Media relinking | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.proxyGeneration` | Proxy generation | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.mediaCaching` | Media caching | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.frameSequences` | Frame sequences | product | `composition.create` | 16 | section rule | section rule | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified |  |
| `media.evaluateCodecs` | Evaluate codec licensing and platform compatibility | architectural | `composition.create` | 16 | A written evaluation exists that states, for each codec and container the product reads or writes, the licence and patent position, a tested table of the decoders and encoders each supported platform and shell offers, the fallback when one is missing, and the legal reading done before any build is distributed | Review of the written evaluation against that list; the platform table comes from a script run on each platform | Planned | Codec patents: the candidate route uses the platform's own decoders and encoders through WebCodecs with a muxing library, so no patented codec ships in the product; FFmpeg only as a separate process in an LGPL build (audit). Which codecs each device offers is unverified | First pass done in `REPOSITORY_AUDIT.md` on 2026-12-07; device support was not tested |

## 55. Rendering, export and interoperability

Source: Amendment section 19.
Acceptance rule for every row here: The render or export finishes on the fixture, the output opens in two independent readers, and a report lists everything that could not be carried.
Verification method: Round trip or playback test on the format corpus, and manual opening in reference readers.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `render.queue.multipleCompositions` | Render queue: multiple compositions | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.batchRendering` | Render queue: batch rendering | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.renderPresets` | Render queue: render presets | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.resolution` | Render queue: resolution | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.frameRates` | Render queue: frame rates | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.frameRanges` | Render queue: frame ranges | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.qualitySettings` | Render queue: quality settings | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.backgroundRendering` | Render queue: background rendering | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.progressReporting` | Render queue: progress reporting | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.cancellation` | Render queue: cancellation | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.renderLogs` | Render queue: render logs | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `render.queue.cacheManagement` | Render queue: cache management | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `io.gif` | GIF: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | None of the image encoders in CanvasKit writes GIF; needs its own encoder |  |
| `io.apng` | APNG: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | Needs its own encoder |  |
| `io.imageSequences` | Image sequences: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `io.mp4` | MP4: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | H.264 and AAC carry patents: only the platform's own encoder is used, never a shipped one (audit) |  |
| `io.webm` | WebM: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `io.mov` | MOV: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | ProRes needs native work (audit, suspected) |  |
| `io.transparentVideo` | Transparent video: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | Alpha video encoding is untested and may need native work (audit) |  |
| `io.lottie` | Lottie: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | none known | CanvasKit's full build can play Lottie (demonstrated); writing Lottie is the product's own code |
| `io.cssAnimation` | CSS animation: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | Whether CSS animation passes VibeStack's lint inside a generated application is unverified |  |
| `io.svgAnimation` | SVG animation: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | none known |  |
| `io.jsAnimationSpec` | JavaScript animation specifications: evaluate, then export | product | `composition.create` | 16 | section rule | section rule | Planned | VibeStack's lint refused timers, animation frames and effect hooks in application code (demonstrated on a canvas component, `experiments/phase0/logs/08-lint-canvas-code.log`). Whether exported animation code passes that lint inside a generated application is unverified |  |
| `io.gltfGlb` | glTF and GLB: evaluate, then export | future | `composition.create` | 17 | section rule | section rule | Planned | none known |  |
| `io.eval.aep` | Evaluate AEP interoperability separately | future | `io.native` | 10 | A written evaluation exists that states format availability, licensing, technical feasibility and a recommendation, as for AI, PSD and Figma | Review of the written evaluation against that list | Planned | none known | An evaluation, not a promise of support |
| `io.eval.blender` | Evaluate Blender interoperability separately | future | `io.native` | 10 | A written evaluation exists that states format availability, licensing, technical feasibility and a recommendation, as for AI, PSD and Figma | Review of the written evaluation against that list | Planned | none known | An evaluation, not a promise of support |
| `export.kinds` | Exports are labelled as one of three kinds: editable export, rendered output, executable application | product | `io.native` | 10 | Every export dialog and report names the kind, and the three never share one label | section rule | Planned | none known |  |
| `export.noLosslessPromise` | No promise of lossless conversion between incompatible formats | product | `io.native` | 10 | Every export states before it runs what it cannot carry, from a table kept per format | section rule | Planned | none known |  |
| `export.noSilentDiscard` | Unsupported creative effects are never silently discarded during export or implementation | product | `io.png` | 2 | An export or an agent run that cannot carry an effect lists it in its report and offers to expand or rasterize it; a test exports the effect fixture and compares the report | section rule | Planned | none known |  |

## 56. Workspace presets

Source: Amendment section 20; decision 24.
Acceptance rule for every row here: Choosing the preset shows its tools and panel arrangement, writes no byte to any document file, and the approved default arrangement can be restored with one command.
Verification method: Interaction test plus a comparison of the files before and after.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `preset.graphicDesign` | Workspace preset: graphic design | interface | `mode.design` | 3 | section rule | section rule | Planned | none known |  |
| `preset.illustration` | Workspace preset: illustration | interface | `mode.design` | 3 | section rule | section rule | Planned | none known |  |
| `preset.uiDesign` | Workspace preset: UI design | interface | `mode.design` | 5 | section rule | section rule | Planned | none known |  |
| `preset.designSystems` | Workspace preset: design systems | interface | `shell.workspaces` | 5 | section rule | section rule | Planned | none known |  |
| `preset.compositing` | Workspace preset: compositing | interface | `shell.workspaces` | 15 | section rule | section rule | Planned | none known |  |
| `preset.proceduralDesign` | Workspace preset: procedural design | interface | `shell.workspaces` | 14 | section rule | section rule | Planned | none known |  |
| `preset.customizable` | Presets are customizable and can be saved | interface | `shell.workspaces` | 5 | section rule | section rule | Planned | none known |  |
| `preset.defaultAlwaysAvailable` | The approved default workspace layout stays available | interface | `workspace.order` | 1 | One command restores the approved default arrangement from any state | section rule | Planned | none known |  |

## 57. Product independence and modules

Source: Amendment section 21; decisions 1, 30 and 31.
Acceptance rule for every row here: The module is used only through its published interface; a second implementation or a stub passes the same contract tests; no other module imports its internals, checked by a dependency rule in the build.
Verification method: Contract test, and a build rule on imports.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `module.documentManagement` | Independently replaceable module: Document management | architectural | `cmd.registry` | 1 | The document package is used only through its interface; the in-memory store and the file store pass the same contract tests | section rule | Planned | none known |  |
| `module.rendering` | Independently replaceable module: Rendering | architectural | `cmd.registry` | 1 | The renderer is used only through its interface; the CPU reference path and the GPU path pass the same contract tests | section rule | Planned | none known |  |
| `module.geometry` | Independently replaceable module: Geometry | architectural | `cmd.registry` | 3 | section rule | section rule | Planned | none known |  |
| `module.motion` | Independently replaceable module: Motion | architectural | `cmd.registry` | 13 | section rule | section rule | Planned | none known |  |
| `module.nodeEvaluation` | Independently replaceable module: Node evaluation | architectural | `cmd.registry` | 14 | section rule | section rule | Planned | none known |  |
| `module.mediaProcessing` | Independently replaceable module: Media processing | architectural | `cmd.registry` | 16 | section rule | section rule | Planned | none known |  |
| `module.commandExecution` | Independently replaceable module: Command execution | architectural | `cmd.registry` | 1 | Commands run through one dispatcher; the interface, the headless command line and agent tools pass the same contract tests | section rule | Planned | none known |  |
| `module.agentOrchestration` | Independently replaceable module: Agent orchestration | architectural | `cmd.registry` | 2 | The host talks to a driver only through the driver interface; a stub driver that replays a recorded event stream passes the same contract tests as the real one | section rule | Planned | none known |  |
| `module.research` | Independently replaceable module: Research | architectural | `cmd.registry` | 9 | section rule | section rule | Planned | none known |  |
| `module.versioning` | Independently replaceable module: Versioning | architectural | `cmd.registry` | 2 | Checkpoints, branches and restore go through one interface; a stub store passes the same contract tests as the git store | section rule | Planned | none known |  |
| `module.vibestackIntegration` | Independently replaceable module: VibeStack integration | architectural | `cmd.registry` | 2 | Only the adapter package names VibeStack; a stub adapter passes the same contract tests, so the product builds and tests with VibeStack absent | section rule | Planned | none known |  |
| `vs.separateProduct` | Built as a separate product with VibeStack as a modular dependency | architectural | `cmd.registry` | 1 | The product starts and every creative capability works with VibeStack absent; only the build and specification steps need it | section rule | Planned | none known |  |
| `vs.pinnedRelease` | VibeStack pinned to release 0.4.0, subject to Phase 0 verification | architectural | `vs.setup` | 2 | The adapter names one release by tarball address and refuses to run against another | section rule | Planned | none known | Release 0.4.0 ran locally on 2026-12-07 (probe). The scaffolder's version flag looks on npm and fails, so the pin is the tarball address |
| `vs.versionedAdapter` | VibeStack integration isolated behind a versioned adapter | architectural | `vs.setup` | 2 | No package other than the adapter names VibeStack; the adapter carries a version and contract tests for the pinned release | section rule | Planned | none known |  |
| `vs.ownOrchestration` | The product provides or integrates the orchestration layer; VibeStack provides specification and verification | architectural | `agent.orchestration` | 2 | A run starts, is watched and is stopped by the product's host with VibeStack Studio not running | section rule | Planned | none known | Demonstrated as a probe on 2026-12-07 |
| `vs.studioNotEmbedded` | VibeStack Studio is not embedded | architectural | `cmd.registry` | 2 | No frame or request of the product points at Studio | section rule | Planned | none known |  |
| `vs.reuseFormats` | Compatible VibeStack formats, infrastructure and patterns are reused | architectural | `vs.setup` | 2 | Stories, rules, tokens, the component catalog and prototype notes are read and written in VibeStack's own formats | section rule | Planned | none known |  |

## 58. Command architecture

Source: Amendment section 22; decision 6.
Acceptance rule for every row here: A test walks every registered command and fails if one lacks the item or breaks the rule.
Verification method: Unit test over the registry; the Phase 0 probe tests are the model (`experiments/phase0/test/document.test.ts`).

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `command.contract.inputSchemas` | Every command defines: input schemas | architectural | `cmd.registry` | 1 | Every command publishes a parameter schema that an agent tool can use directly; the walk finds none without one | section rule | Planned | none known |  |
| `command.contract.validation` | Every command defines: validation | architectural | `cmd.validation` | 1 | Parameters that break the schema are refused with a readable message and change nothing | section rule | Planned | none known |  |
| `command.contract.permissions` | Every command defines: permissions | architectural | `cmd.registry` | 1 | Every command names one permission; a dispatch without it is refused and changes nothing | section rule | Planned | none known |  |
| `command.contract.affectedIdentifiers` | Every command defines: affected identifiers | architectural | `cmd.registry` | 1 | Every result lists the ids of the objects it changed | section rule | Planned | none known |  |
| `command.contract.transactionBoundaries` | Every command defines: transaction boundaries | architectural | `doc.transactions` | 1 | All operations of one command apply, or none do | section rule | Planned | none known |  |
| `command.contract.undoBehavior` | Every command defines: undo behavior | architectural | `doc.undoRedo` | 1 | One undo restores the exact earlier document for every command | section rule | Planned | none known |  |
| `command.contract.errorHandling` | Every command defines: error handling | architectural | `cmd.registry` | 1 | An error is a result with a code and a message, and leaves the document unchanged | section rule | Planned | none known |  |
| `command.contract.executionResults` | Every command defines: execution results | architectural | `cmd.registry` | 1 | A command returns a structured value, never only a side effect | section rule | Planned | none known |  |
| `command.contract.provenance` | Every command defines: provenance | architectural | `cmd.registry` | 1 | Every transaction records whether a person or an agent ran it, the run, and the command with its version | section rule | Planned | none known |  |
| `command.contract.versionCompatibility` | Every command defines: version compatibility | architectural | `cmd.registry` | 1 | Every command has a version; a saved operation log replays under a newer registry or names the command it cannot replay | section rule | Planned | none known |  |
| `page.create` | Command: create a page | product | `page.inFolders` | 1 | Creates a page with a name and a folder path in one undoable transaction, and returns its id | section rule | Planned | none known |  |
| `page.moveObject` | Command: move objects to another page or parent | product | `page.movePreservesIds` | 1 | Moves the objects and keeps their ids, links and animation channels; a move into the object itself is refused | section rule | Planned | none known |  |
| `research.linkEvidence` | Command: link evidence to a target | product | `research.evidence` | 2 | Links an evidence object to an object, story, artifact or test result; refuses a source that is not evidence | section rule | Planned | none known |  |
| `composition.create` | Command: create a composition | product | `page.compositionsReusable` | 13 | section rule | section rule | Planned | none known |  |
| `layer.precompose` | Command: precompose layers | product | `comp.precompositions` | 13 | section rule | section rule | Planned | none known |  |
| `animation.addKeyframe` | Command: add a keyframe | product | `composition.create` | 13 | section rule | section rule | Planned | none known |  |
| `animation.setInterpolation` | Command: set a keyframe's interpolation | product | `animation.addKeyframe` | 13 | section rule | section rule | Planned | none known |  |
| `animation.applyExpression` | Command: apply an expression to a property | product | `expr.secureSystem` | 14 | section rule | section rule | Planned | none known |  |
| `graph.createNode` | Command: create a node in a graph | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `graph.connectSockets` | Command: connect two sockets | product | `nodeengine.typedDataFlow` | 14 | section rule | section rule | Planned | none known |  |
| `graph.evaluate` | Command: evaluate a graph output | product | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `render.queueComposition` | Command: queue a composition for rendering | product | `render.queue.multipleCompositions` | 16 | section rule | section rule | Planned | none known |  |
| `cmd.surface.timeline` | The timeline and graph editor invoke the command system | architectural | `cmd.registry` | 13 | section rule | section rule | Planned | none known |  |
| `cmd.surface.nodes` | The node editor invokes the command system | architectural | `cmd.registry` | 14 | section rule | section rule | Planned | none known |  |
| `cmd.noHiddenEditing` | No separate hidden editing system for agents | architectural | `cmd.registry` | 1 | A test fails if any code path other than the command registry changes the document; agents get the same commands as menus, with their own permissions | section rule | Planned | none known |  |

## 59. Agent harness

Source: Amendment section 23; decision 31.
Acceptance rule for every row here: Shown with a real driver on the reference story or the reference design task: the host provides the capability whichever driver is in use, and the driver can be replaced without changing the host's interface.
Verification method: End-to-end journey with a real driver, and contract tests of the driver interface against a recorded event stream.
A thin host owned by the product, with a driver interface over a child process that streams events. No whole framework is adopted. `AGENT_HARNESS_AUDIT.md` holds the evidence.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `harness.lifecycle` | Agent lifecycle management | architectural | `agent.orchestration` | 2 | A run moves through Draft, Queued, Preparing, Running, Checking and ReadyForReview, and ends Accepted, PartlyAccepted, Rejected, Stopped or Failed; every change of state is recorded | section rule | Planned | none known |  |
| `harness.autonomousExecution` | Autonomous execution | architectural | `agent.orchestration` | 2 | After assignment a run reaches ReadyForReview on the reference story with no prompt to the person (one probe run in Phase 0 took 346 seconds) | section rule | Planned | none known |  |
| `harness.taskDelegation` | Task delegation | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `harness.taskDependencies` | Task dependencies | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `harness.modelRouting` | Model routing | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `harness.modelStacking` | Model stacking | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | Not tested in Phase 0 |  |
| `harness.providerAdapters` | Provider adapters | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known | The driver interface arrives in Phase 2 with one driver; a second provider proves it in Phase 6. Codex was not installed in Phase 0 |
| `harness.contextManagement` | Context management | architectural | `agent.orchestration` | 2 | The prompt holds exactly the assigned story, the design reference and the run's limits, and is stored with the run | section rule | Planned | none known |  |
| `harness.persistentProjectMemory` | Persistent project memory | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `harness.scopedMemory` | Scoped memory | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `harness.toolRegistration` | Tool registration | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `harness.mcpIntegration` | MCP integration | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | Which protocol revisions each driver accepts is unverified (audit) |  |
| `harness.skillsPlugins` | Skills and plugins | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `harness.permissions` | Permissions | architectural | `agent.orchestration` | 2 | The host sets allowed and denied tools per run; denied calls are counted and shown (10 were refused in the Phase 0 probe run) | section rule | Planned | Found in Phase 0: the allow list is not a closed list. 14 of 24 shell commands that were not on the host's list still ran (33 shell commands in all, 9 of them on the list). Enforcement needs a host-owned guard and a sandbox, both unverified |  |
| `harness.executionBudgets` | Execution budgets | architectural | `agent.orchestration` | 2 | A time budget and a cost budget each stop the run when reached | section rule | Planned | none known |  |
| `harness.tokenMonitoring` | Token monitoring | architectural | `agent.orchestration` | 2 | Token totals per run are read from the driver's result event | section rule | Planned | none known |  |
| `harness.costMonitoring` | Cost monitoring | architectural | `agent.orchestration` | 2 | Cost per run is read from the driver's result event and summed across runs | section rule | Planned | Cost across different vendors is the host's own sum; no driver provides it (audit) |  |
| `harness.checkpointing` | Checkpointing | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | Not tested in Phase 0 |  |
| `harness.cancellation` | Cancellation | architectural | `agent.orchestration` | 2 | Stop ends the driver's process within 5 seconds and keeps the worktree | section rule | Planned | none known |  |
| `harness.resumption` | Resumption | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | Not tested in Phase 0 |  |
| `harness.errorRecovery` | Error recovery | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `harness.evaluation` | Evaluation | architectural | `agent.orchestration` | 6 | section rule | section rule | Planned | none known |  |
| `harness.verification` | Verification | architectural | `build.check` | 2 | After the agent stops, the host runs the check itself and shows that result, not the agent's own claim | section rule | Planned | none known |  |
| `harness.executionLogs` | Execution logs | architectural | `agent.orchestration` | 2 | The full event stream of every run is stored and can be replayed | section rule | Planned | none known |  |
| `harness.visualOutputComparison` | Visual output comparison | architectural | `fidelity.report` | 6 | section rule | section rule | Planned | none known |  |
| `harness.subsystemReuse` | Individual subsystems are reused without adopting a whole framework | architectural | `agent.orchestration` | 2 | The host depends on a driver's command line and on the Model Context Protocol only through its own interfaces | section rule | Planned | none known |  |

## 60. Agent roles

Source: Amendment section 23, agent roles.
Acceptance rule for every row here: The role is a saved configuration of instructions, allowed commands, tools and autonomy class; a run in that role stays inside its allowed commands on the role's reference task, and its output is editable.
Verification method: End-to-end journey per role on its reference task.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `role.uxResearcher` | Agent role: UX researcher | future | `harness.lifecycle` | 9 | section rule | section rule | Planned | none known |  |
| `role.graphicDesigner` | Agent role: graphic designer | future | `harness.lifecycle` | 6 | section rule | section rule | Planned | none known |  |
| `role.illustrator` | Agent role: illustrator | future | `harness.lifecycle` | 6 | section rule | section rule | Planned | none known |  |
| `role.productDesigner` | Agent role: product designer | future | `harness.lifecycle` | 6 | section rule | section rule | Planned | none known |  |
| `role.motionDesigner` | Agent role: motion designer | future | `harness.lifecycle` | 13 | section rule | section rule | Planned | none known |  |
| `role.creativeDirector` | Agent role: creative director | future | `harness.lifecycle` | 6 | section rule | section rule | Planned | none known |  |
| `role.designSystemsSpecialist` | Agent role: design systems specialist | future | `harness.lifecycle` | 6 | section rule | section rule | Planned | none known |  |
| `role.accessibilitySpecialist` | Agent role: accessibility specialist | future | `harness.lifecycle` | 9 | section rule | section rule | Planned | none known |  |
| `role.frontendEngineer` | Agent role: frontend engineer | product | `harness.lifecycle` | 2 | The build run of the proof of concept is this role: it implements a story in its worktree and ends with only review items failing | section rule | Planned | none known |  |
| `role.backendEngineer` | Agent role: backend engineer | future | `harness.lifecycle` | 6 | section rule | section rule | Planned | none known |  |
| `role.testingSpecialist` | Agent role: testing specialist | future | `harness.lifecycle` | 6 | section rule | section rule | Planned | none known |  |
| `role.performanceSpecialist` | Agent role: performance specialist | future | `harness.lifecycle` | 12 | section rule | section rule | Planned | none known |  |
| `role.documentationSpecialist` | Agent role: documentation specialist | future | `harness.lifecycle` | 6 | section rule | section rule | Planned | none known |  |

## 61. Agent permissions and autonomy

Source: Amendment section 24; decision 32.
Acceptance rule for every row here: A test tries the action as an agent: inside the run's approved scope it proceeds with no prompt; outside it, it is refused and waits for a person's explicit action.
Verification method: Unit test of the policy, and an end-to-end journey with a real driver that attempts each refused action.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `perm.class.autonomousResearch` | Distinct permission class: autonomous research | architectural | `harness.permissions` | 9 | section rule | section rule | Planned | none known |  |
| `perm.class.creativeExperimentation` | Distinct permission class: autonomous creative experimentation | architectural | `harness.permissions` | 6 | section rule | section rule | Planned | none known |  |
| `perm.class.implementation` | Distinct permission class: autonomous implementation | architectural | `harness.permissions` | 2 | An implementation run edits files only inside its worktree and runs only its allowed commands, with no prompt | section rule | Planned | none known |  |
| `perm.class.testing` | Distinct permission class: autonomous testing | architectural | `harness.permissions` | 2 | A testing run may run checks and tests and write test files, and cannot change rules or delete tests | section rule | Planned | none known |  |
| `perm.class.draftSpecChanges` | Distinct permission class: draft specification changes | architectural | `harness.permissions` | 2 | An agent may write new stories and rules as drafts; they stay review items until a person accepts them | section rule | Planned | none known |  |
| `perm.class.approvedRequirements` | Distinct permission class: changes to approved behavioral requirements | architectural | `harness.permissions` | 2 | A change to a rule a person has accepted is refused for an agent unless the assignment names that rule, and always waits for sign-off | section rule | Planned | none known |  |
| `perm.class.sharedDesignSystems` | Distinct permission class: changes to shared design systems | architectural | `harness.permissions` | 6 | section rule | section rule | Planned | none known |  |
| `perm.class.destructiveOperations` | Distinct permission class: destructive operations | architectural | `harness.permissions` | 2 | Deleting objects outside the assignment's scope, deleting files outside the worktree and rewriting history are refused for an agent | section rule | Planned | none known |  |
| `perm.class.externalActions` | Distinct permission class: external actions | architectural | `harness.permissions` | 6 | section rule | section rule | Planned | none known |  |
| `perm.class.deployment` | Distinct permission class: deployment | architectural | `harness.permissions` | 12 | section rule | section rule | Planned | none known |  |
| `perm.class.mergingMain` | Distinct permission class: merging into main | architectural | `harness.permissions` | 2 | An agent cannot merge, commit to main or push: the git commands are denied and only a person's action merges (in the Phase 0 probe run the agent tried none of these commands, so the deny list is unverified) | section rule | Planned | none known |  |
| `perm.routineNoPrompts` | Routine operations within an approved scope run without repeated approval interruptions | architectural | `harness.permissions` | 2 | A run inside its approved scope finishes the reference story with zero approval prompts (zero in the Phase 0 probe run) | section rule | Planned | none known |  |
| `perm.approval.requirements` | Human approval for material changes to approved requirements | architectural | `spec.signOff` | 2 | Changed rules stay failing review items until a person accepts them (shown in the Phase 0 probe run with sign-off on) | section rule | Planned | none known |  |
| `perm.approval.destructive` | Human approval for destructive operations | architectural | `harness.permissions` | 2 | A destructive command from an agent returns a refusal that names the approval it needs | section rule | Planned | none known |  |
| `perm.approval.merge` | Human approval for merging into main | architectural | `agent.accept` | 2 | Main changes only through the accept action of a person | section rule | Planned | none known |  |
| `perm.approval.external` | Human approval for unauthorized external actions | architectural | `harness.permissions` | 6 | Network requests, messages and publishing are denied unless the assignment's policy names the target | section rule | Planned | none known |  |
| `perm.policies` | Configurable approval policies | architectural | `harness.permissions` | 6 | A policy is data: it maps each permission class to run freely, ask or refuse, per project, and a person edits it. Changes to approved requirements, destructive operations, merging into main, deployment and unauthorized external actions cannot be set to run freely: a policy that tries is refused, and a test tries each | section rule | Planned | none known |  |
| `perm.noSelfExpansion` | An agent cannot expand its own permissions | architectural | `harness.permissions` | 2 | An agent call that tries to change settings, policies or its own allowed tools is refused, for every driver; settings files an agent can write are not trusted for permissions | section rule | Planned | Suspected gap from the harness audit: a driver may run an edited check script under an allow rule. To be tested before Phase 2 ends |  |
| `perm.reversibleAttributable` | Agent-generated changes are reversible and attributable | architectural | `agent.reversible`, `agent.trace` | 2 | Every agent change names its run, and reverting the run restores the earlier state | section rule | Planned | none known |  |

## 62. Versioning and local-first storage

Source: Amendment section 25; decision 26.
Acceptance rule for every row here: Shown by test on the document fixture: the property holds for every operation in a random session, and the document is valid after every step.
Verification method: Property test, and a crash test that kills the process during a session.

| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |
|---|---|---|---|---:|---|---|---|---|---|
| `local.singleUserFirst` | A single-user, local-first workspace comes first | architectural | `doc.model` | 1 | Everything works with the network off and no account; all project data is in files the person owns | section rule | Planned | none known |  |
| `local.structuredOperations` | Structured operations | architectural | `doc.model` | 1 | Every change is a list of typed operations, each with an exact inverse (shown as a probe in Phase 0) | section rule | Planned | none known |  |
| `local.versionedSchemas` | Versioned schemas | architectural | `doc.model` | 1 | Every file carries a schema version; the loader refuses an unknown version and never loads a file half; each version step has a migration test | section rule | Planned | none known |  |
| `local.crdtCompatible` | CRDT-compatible architecture where appropriate | architectural | `doc.model` | 1 | The document follows the written rules that keep a later CRDT possible: ids are never reused, every property change is its own operation, and order among siblings does not depend on array positions alone | section rule | Planned | none known | No CRDT library now (decision 26). Yjs has no tree move; Loro claims one (audit, suspected) |
| `local.autosave` | Autosave | architectural | `doc.model` | 1 | Operations reach disk within 2 seconds of the edit | section rule | Planned | none known |  |
| `local.crashRecovery` | Crash recovery | architectural | `doc.model` | 1 | Killing the process during a session loses at most 2 seconds of work and never leaves an invalid document | section rule | Planned | none known |  |
| `local.conflictResolution` | Conflict resolution | architectural | `version.conflicts` | 6 | section rule | section rule | Planned | none known |  |
| `local.restoration` | Restoration | architectural | `version.snapshots` | 2 | Restoring a snapshot, or one object's earlier state, is one undoable command | section rule | Planned | none known |  |
| `local.gitCheckpoints` | Git manages durable project checkpoints and implementation branches | architectural | `vcs.git` | 2 | A checkpoint, a snapshot and an agent run each make exactly one commit or branch; nothing else does | section rule | Planned | none known |  |
| `local.notGitPerOperation` | Git is not the mechanism for every interactive canvas operation | architectural | `doc.model` | 1 | An interactive edit writes only the operation log; a session of 1,000 edits makes zero commits | section rule | Planned | none known |  |
| `trace.rel.research` | Persistent relationships reach research | architectural | `research.evidence` | 2 | section rule | section rule | Planned | none known |  |
| `trace.rel.components` | Persistent relationships reach components | architectural | `ui.components` | 5 | section rule | section rule | Planned | none known |  |
| `trace.rel.animationGraphs` | Persistent relationships reach animation graphs | architectural | `nodeengine.realEvaluation` | 14 | section rule | section rule | Planned | none known |  |
| `trace.rel.specifications` | Persistent relationships reach specifications | architectural | `story.attach` | 2 | A frame links to its story by id; the link survives move, save and load | section rule | Planned | none known |  |
| `trace.rel.code` | Persistent relationships reach code | architectural | `trace.designToCode` | 2 | A frame links to the file and line that carry its id, with the commit | section rule | Planned | none known |  |
| `trace.rel.tests` | Persistent relationships reach tests | architectural | `trace.designToCode` | 2 | A story links to the tests that cite it, read from the citations in the code | section rule | Planned | none known |  |
| `trace.rel.agentActions` | Persistent relationships reach agent actions | architectural | `agent.trace` | 2 | Every object an agent created or changed names the run | section rule | Planned | none known |  |
| `trace.drift` | Design-to-code drift is detected | product | `trace.designToCode` | 2 | Editing a linked frame, or the code linked to it, marks the link stale at the next refresh; a deleted end marks it broken (shown on real agent output in the Phase 0 probe) | section rule | Planned | none known |  |
| `trace.noAutoOverwrite` | Creative work is never overwritten automatically when the implementation changes | product | `trace.drift` | 2 | A code change marks links stale and proposes; it never writes to a design object without a person's command | section rule | Planned | none known |  |
| `collab.future` | Future collaboration by several people on one project | future | `local.crdtCompatible` | 18 | Two people edit one page at once and converge to the same document | section rule | Planned | Not designed yet. The single-user document keeps the rules that make it possible |  |

## Where items listed again by the amendment live

The amendment repeats many requirements that the first registry already held, and names some by a broader word. They are not counted twice. This table shows, for each such item, the rows that carry it, so that nothing is lost by deduplication.

| Amendment list | Item as written | Carried by |
|---|---|---|
| Amendment section 5, application menus | File | `shell.menu.file` |
| Amendment section 5, application menus | Edit | `shell.menu.edit` |
| Amendment section 5, application menus | Object | `shell.menu.object` |
| Amendment section 5, application menus | Type | `shell.menu.type` |
| Amendment section 5, application menus | Select | `shell.menu.select` |
| Amendment section 5, application menus | Composition | `menu.composition` |
| Amendment section 5, application menus | Layer | `menu.layer` |
| Amendment section 5, application menus | Effect | `shell.menu.effect` |
| Amendment section 5, application menus | Animation | `menu.animation` |
| Amendment section 5, application menus | View | `shell.menu.view` |
| Amendment section 5, application menus | Window | `shell.menu.window` |
| Amendment section 5, application menus | Agents | `shell.menu.agents` |
| Amendment section 5, application menus | Help | `shell.menu.help` |
| Amendment section 5, application menus | Customizable keyboard shortcuts | `shell.shortcuts` |
| Amendment section 5, creative toolbar | Selection and direct selection | `tool.select`, `tool.directSelect` |
| Amendment section 5, creative toolbar | Group selection | `tool.groupSelect` |
| Amendment section 5, creative toolbar | Magic wand and lasso | `tool.magicWand`, `tool.lasso` |
| Amendment section 5, creative toolbar | Pen and curvature tools | `tool.pen`, `tool.curvature` |
| Amendment section 5, creative toolbar | Anchor-point editing | `tool.anchorEdit` |
| Amendment section 5, creative toolbar | Pencil and smooth tools | `tool.pencil`, `tool.smooth` |
| Amendment section 5, creative toolbar | Paintbrush and blob brush | `tool.brush`, `tool.blobBrush` |
| Amendment section 5, creative toolbar | Shape creation | `tool.rectangle`, `tool.roundedRectangle`, `tool.ellipse`, `tool.polygon`, `tool.star` |
| Amendment section 5, creative toolbar | Shape builder | `tool.shapeBuilder` |
| Amendment section 5, creative toolbar | Line and arc tools | `tool.line`, `tool.arc` |
| Amendment section 5, creative toolbar | Spiral tools | `tool.spiral` |
| Amendment section 5, creative toolbar | Grid tools | `tool.rectGrid`, `tool.polarGrid` |
| Amendment section 5, creative toolbar | Typography | `type.point` |
| Amendment section 5, creative toolbar | Area type | `type.area` |
| Amendment section 5, creative toolbar | Type on a path | `type.onPath` |
| Amendment section 5, creative toolbar | Eyedropper | `tool.eyedropper` |
| Amendment section 5, creative toolbar | Gradient editing | `tool.gradient` |
| Amendment section 5, creative toolbar | Mesh editing | `tool.gradientMesh` |
| Amendment section 5, creative toolbar | Width tools | `tool.width` |
| Amendment section 5, creative toolbar | Rotation and reflection | `tool.rotate`, `tool.reflect` |
| Amendment section 5, creative toolbar | Scaling and shearing | `tool.scale`, `tool.shear` |
| Amendment section 5, creative toolbar | Free transformation | `tool.freeTransform` |
| Amendment section 5, creative toolbar | Perspective transformation | `tool.perspectiveTransform` |
| Amendment section 5, creative toolbar | Warp and distortion | `tool.warp`, `tool.twirl`, `tool.pucker`, `tool.bloat`, `tool.scallop`, `tool.crystallize`, `tool.wrinkle` |
| Amendment section 5, creative toolbar | Scissors | `tool.scissors` |
| Amendment section 5, creative toolbar | Knife | `tool.knife` |
| Amendment section 5, creative toolbar | Eraser | `tool.eraser` |
| Amendment section 5, creative toolbar | Artboards | `tool.artboard`, `artboard.manage` |
| Amendment section 5, creative toolbar | Hand and zoom | `tool.hand`, `tool.zoom` |
| Amendment section 5, creative toolbar | Research objects | `tool.researchObjects` |
| Amendment section 5, creative toolbar | Animation tools | `tool.animation` |
| Amendment section 5, object and path operations | Outline stroke | `path.outlineStroke` |
| Amendment section 5, object and path operations | Offset path | `path.offset` |
| Amendment section 5, object and path operations | Simplify path | `path.simplify` |
| Amendment section 5, object and path operations | Join and average | `path.join`, `path.average` |
| Amendment section 5, object and path operations | Reverse path direction | `path.reverse` |
| Amendment section 5, object and path operations | Expand | `object.expand` |
| Amendment section 5, object and path operations | Expand appearance | `appearance.expand` |
| Amendment section 5, object and path operations | Compound paths | `path.compound` |
| Amendment section 5, object and path operations | Clipping masks | `mask.clipping` |
| Amendment section 5, object and path operations | Opacity masks | `mask.opacity` |
| Amendment section 5, object and path operations | Boolean operations | `shape.boolean`, `shape.booleanUnion`, `shape.booleanSubtract`, `shape.booleanIntersect`, `shape.booleanExclude` |
| Amendment section 5, object and path operations | Pathfinder-style operations | `pathfinder.divide`, `pathfinder.trim`, `pathfinder.merge`, `pathfinder.crop`, `pathfinder.outline` |
| Amendment section 5, object and path operations | Blend operations | `blend.make`, `blend.expand` |
| Amendment section 5, object and path operations | Repetition | `repeat.radial`, `repeat.grid`, `repeat.mirror` |
| Amendment section 5, object and path operations | Pattern creation | `pattern.create` |
| Amendment section 5, object and path operations | Envelope distortion | `object.envelopeDistort` |
| Amendment section 5, object and path operations | Live shape modification | `shape.liveEdit` |
| Amendment section 5, object and path operations | Alignment | `object.align` |
| Amendment section 5, object and path operations | Distribution | `object.distribute` |
| Amendment section 5, object and path operations | Grouping and isolation | `object.group`, `object.ungroup`, `object.isolationMode` |
| Amendment section 5, object and path operations | Text outlining | `text.createOutlines` |
| Amendment section 5, appearance | Multiple fills | `appearance.multipleFills` |
| Amendment section 5, appearance | Multiple strokes | `appearance.multipleStrokes` |
| Amendment section 5, appearance | Non-destructive appearance stacks | `appearance.stack.object`, `appearance.stack.group`, `appearance.stack.fill`, `appearance.stack.stroke` |
| Amendment section 5, appearance | Gradient fills and strokes | `paint.gradient`, `gradient.onStroke` |
| Amendment section 5, appearance | Gradient meshes | `gradient.mesh`, `gradient.createMesh` |
| Amendment section 5, appearance | Patterns | `paint.pattern`, `pattern.use` |
| Amendment section 5, appearance | Textures | `paint.texture` |
| Amendment section 5, appearance | Blend modes | `appearance.blendModes` |
| Amendment section 5, appearance | Transparency | `appearance.opacity` |
| Amendment section 5, appearance | Variable-width strokes | `stroke.variableWidth` |
| Amendment section 5, appearance | Dashed strokes | `stroke.dashes` |
| Amendment section 5, appearance | Brushes | `brush.custom`, `tool.brush` |
| Amendment section 5, appearance | Graphic styles | `style.graphic` |
| Amendment section 5, appearance | Reusable appearance presets | `appearance.presets`, `style.graphic.reuse` |
| Amendment section 5, appearance | RGB and CMYK workflows where technically feasible | `color.workflow.rgbCmyk`, `color.space.rgb`, `color.space.cmyk` |
| Amendment section 5, appearance | Color profiles | `color.icc` |
| Amendment section 5, appearance | Swatches and palettes | `color.swatches.global`, `color.palettes` |
| Amendment section 5, dithering | Ordered dithering | `effect.dither.ordered` |
| Amendment section 5, dithering | Bayer matrices | `effect.dither.bayerMatrices`, `effect.dither.bayer` |
| Amendment section 5, dithering | Floyd-Steinberg | `effect.dither.floydSteinberg` |
| Amendment section 5, dithering | Atkinson | `effect.dither.atkinson` |
| Amendment section 5, dithering | Random dithering | `effect.dither.random` |
| Amendment section 5, dithering | Blue-noise dithering | `effect.dither.blueNoise` |
| Amendment section 5, dithering | Adjustable palettes | `effect.dither.palette.mono`, `effect.dither.palette.multi`, `effect.dither.palette.custom` |
| Amendment section 5, dithering | Bit depth | `effect.dither.bitDepth` |
| Amendment section 5, dithering | Scale | `effect.dither.patternScale`, `effect.dither.pixelSize` |
| Amendment section 5, dithering | Intensity | `effect.dither.intensity` |
| Amendment section 5, dithering | Seed | `effect.dither.seed` |
| Amendment section 5, dithering | Live preview | `effect.dither.livePreview` |
| Amendment section 9, assignment targets | Selected objects | `agent.assign.object` |
| Amendment section 9, assignment targets | Frames | `agent.assign.frame` |
| Amendment section 9, assignment targets | Components | `agent.assign.component` |
| Amendment section 9 | Agent outputs must remain editable | `agent.editableResults` |
| Amendment section 15, blur and sharpening | Gaussian blur | `effect.raster.gaussianBlur` |
| Amendment section 15, blur and sharpening | Radial blur | `effect.raster.radialBlur` |
| Amendment section 15, blur and sharpening | Motion blur | `effect.raster.motionBlur` |
| Amendment section 15, blur and sharpening | Sharpening | `effect.raster.sharpen` |
| Amendment section 15, distortion | Displacement maps | `effect.raster.displacement` |
| Amendment section 15, stylization | Glow | `effect.raster.innerGlow`, `effect.raster.outerGlow` |
| Amendment section 15, stylization | Shadows | `effect.raster.dropShadow` |
| Amendment section 15, stylization | Posterization | `effect.raster.posterize` |
| Amendment section 15, stylization | Threshold | `effect.raster.threshold` |
| Amendment section 15, stylization | Halftone | `effect.raster.halftone` |
| Amendment section 15, stylization | Pixelation | `effect.raster.pixelate` |
| Amendment section 15, stylization | Chromatic aberration | `effect.raster.chromaticAberration` |
| Amendment section 15, stylization | Glitch | `effect.raster.glitch` |
| Amendment section 15, stylization | Film grain | `effect.raster.grain` |
| Amendment section 15, stylization | Dithering | `effect.dither.apply`, `effect.dither.update` |
| Amendment section 15, stylization | Textures | `effect.raster.textureOverlay` |
| Amendment section 15, procedural generation | Seeded randomness | `effect.reproducible` |
| Amendment section 15, keying and masking | Mask tracking | `track.maskTracking` |
| Amendment section 15, keying and masking | Rotoscoping architecture | `track.rotoscoping` |
| Amendment section 15, temporal effects | Time remapping | `timeline.timeRemapping` |
| Amendment section 17 | Cameras | `three.camera` |
| Amendment section 17 | Lights | `three.lighting` |
| Amendment section 17 | Extrusion | `three.extrude` |
| Amendment section 17 | Beveling | `three.bevel` |
| Amendment section 17 | Revolving | `three.revolve` |
| Amendment section 17 | Inflation | `three.inflate` |
| Amendment section 17 | Materials | `three.materials` |
| Amendment section 17 | Texture mapping | `three.textureMapping` |
| Amendment section 19, formats to evaluate | SVG | `io.svg.export`, `io.svg.import` |
| Amendment section 19, formats to evaluate | PDF | `io.pdf.export`, `io.pdf.import` |
| Amendment section 19, formats to evaluate | PNG | `io.png` |
| Amendment section 19, formats to evaluate | JPEG | `io.jpeg` |
| Amendment section 19, formats to evaluate | WebP | `io.webp` |
| Amendment section 19, formats to evaluate | TIFF | `io.tiff` |
| Amendment section 19, formats to evaluate | React components | `io.react` |
| Amendment section 19, formats to evaluate | Native project files | `io.native` |
| Amendment section 19, interoperability | AI | `io.eval.ai` |
| Amendment section 19, interoperability | PSD | `io.eval.psd` |
| Amendment section 19, interoperability | Figma | `io.eval.figma` |
| Amendment section 20 | Research | `mode.research` |
| Amendment section 20 | Prototyping | `mode.prototype` |
| Amendment section 20 | Motion graphics | `mode.motion` |
| Amendment section 20 | Development | `mode.build` |
| Amendment section 20 | Testing | `mode.test` |
| Amendment section 20 | All presets operate on the same underlying project architecture | `page.presetsKeepFormat`, `mode.sharedModel` |
| Amendment section 22, example commands | page.create | `page.create` |
| Amendment section 22, example commands | page.moveObject | `page.moveObject` |
| Amendment section 22, example commands | path.outlineStroke | `path.outlineStroke` |
| Amendment section 22, example commands | path.offset | `path.offset` |
| Amendment section 22, example commands | path.simplify | `path.simplify` |
| Amendment section 22, example commands | shape.booleanUnion | `shape.booleanUnion` |
| Amendment section 22, example commands | text.createOutlines | `text.createOutlines` |
| Amendment section 22, example commands | effect.dither.apply | `effect.dither.apply` |
| Amendment section 22, example commands | appearance.expand | `appearance.expand` |
| Amendment section 22, example commands | component.createVariant | `component.createVariant` |
| Amendment section 22, example commands | layout.applyAutoLayout | `layout.applyAutoLayout` |
| Amendment section 22, example commands | research.linkEvidence | `research.linkEvidence` |
| Amendment section 22, example commands | composition.create | `composition.create` |
| Amendment section 22, example commands | layer.precompose | `layer.precompose` |
| Amendment section 22, example commands | animation.addKeyframe | `animation.addKeyframe` |
| Amendment section 22, example commands | animation.setInterpolation | `animation.setInterpolation` |
| Amendment section 22, example commands | animation.applyExpression | `animation.applyExpression` |
| Amendment section 22, example commands | graph.createNode | `graph.createNode` |
| Amendment section 22, example commands | graph.connectSockets | `graph.connectSockets` |
| Amendment section 22, example commands | graph.evaluate | `graph.evaluate` |
| Amendment section 22, example commands | render.queueComposition | `render.queueComposition` |
| Amendment section 22, example commands | agent.createBranch | `agent.createBranch` |
| Amendment section 23, required orchestration capabilities | Parallel execution | `agent.parallel` |
| Amendment section 23, required orchestration capabilities | Isolated worktrees | `agent.isolation` |
| Amendment section 23, required orchestration capabilities | Human-controlled merging | `agent.accept` |
| Amendment section 23 | Agents work independently while the user continues designing | `canvas.editWhileAgentsRun` |
| Amendment section 23 | Agents use the shared command registry to modify creative objects | `cmd.surface.agentTools`, `cmd.noHiddenEditing` |
| Amendment section 23 | Users are not required to approve every routine operation | `perm.routineNoPrompts` |
| Amendment section 25, architecture for future collaboration | Persistent identifiers | `doc.ids.object`, `doc.ids.layer`, `doc.ids.component` |
| Amendment section 25, architecture for future collaboration | Transactions | `doc.transactions` |
| Amendment section 25, architecture for future collaboration | Conflict detection | `version.conflicts` |
| Amendment section 25, architecture for future collaboration | Object-level history | `version.objectHistory` |
| Amendment section 25, storage and history | Undo and redo | `doc.undoRedo` |
| Amendment section 25, storage and history | Object-level history | `version.objectHistory` |
| Amendment section 25, storage and history | Named snapshots | `version.snapshots` |
| Amendment section 25, storage and history | Visual diffs | `version.visualDiff` |
| Amendment section 25, storage and history | Branches | `version.branches` |
| Amendment section 25, storage and history | Agent-generated alternatives | `agent.alternatives`, `layers.agentAlternatives` |
| Amendment section 25, storage and history | Selective acceptance | `version.selectiveAccept` |
| Amendment section 25, storage and history | Reproducible procedural effects | `effect.reproducible` |
| Amendment section 25, persistent relationships | Designs | `trace.designToCode`, `doc.model` |

## Change log

- 2026-12-07: First registry written from the two briefs: 412 capabilities, all Planned.
- 2026-12-07: Master amendment folded in. All 412 first capabilities kept with their identifiers and text. Sections 21 to 62 added. The registry is now generated from `registry/` by `tools/build_registry.py` (decision 37). Every row gained class, dependencies, acceptance, verification and limits. Three first rows changed phase with the motion work: `mode.motion` and `motion.timeline` from 9 to 13, `motion.export` from 9 to 16. Notes on first rows were amended where decisions 23 and 24 moved the agent window and turned modes into workspace presets; no capability text changed. Phase 0 limits recorded. No status changed: Phase 0 built probes, not product code.
- 2026-12-07: `three.evaluateSeparateEngine` moved from Phase 17 to Phase 11 so the evaluation comes before the first 3D rows; the eight 3D rows of section 13 that also carry amendment section 17 say so in their notes.
- 2026-12-07: `timeline.timeRemapping` moved from Phase 15 to Phase 13 to agree with acceptance 3 of Phase 13 in `ROADMAP.md`.
- 2026-12-07: Seven research evidence rows moved from Phase 9 to Phase 2, because the Phase 2 scenario in `ROADMAP.md` links evidence to a story: `research.evidence`, `research.link.userStories`, `research.observedVsInferred`, `research.linkEvidence`, `inspector.researchEvidence`, `page.holds.researchEvidence`, `trace.rel.research`.
- 2026-12-07: Row `effect.time.frameCache` added to section 50 (Phase 15), so the frame cache that the temporal effects read is a declared dependency; the registry now holds 1199 capabilities, 787 of them added by the amendment.
