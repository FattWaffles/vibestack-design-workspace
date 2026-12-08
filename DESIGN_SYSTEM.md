# Design system

The design system of the workspace's own interface: its layout, proportion, type, color and components.
It sets up the template. The designer finishes it by eye, and every departure is written down here.

Not covered here: the design systems designers build with the product. Those are the token and component features in `FEATURE_REGISTRY.md`, section 15.

Status on 2026-12-07: proposal. No screen has been built. Every value marked "starting value" is to be judged on the first built shell. Revised the same day for the fixed six-column workspace of the master amendment (decision 23). What goes where is set by `WORKSPACE_SPEC.md`; this file sets sizes, proportion, type, color and components.

## 1. Principles

1. **The artwork is the color.** The interface around the canvas is neutral, so color on the canvas is judged truly.
2. **Position and weight carry hierarchy.** Inside panels, one text size. Weight and tone mark what matters.
3. **Dense, calm, predictable.** A professional tool is open all day. Nothing moves that does not need to.
4. **Familiar conventions, original design.** Menus, tool flyouts, a control toolbar, an inspector and common shortcuts work the way professionals expect. No icon, asset, name or pixel is taken from Adobe or Figma.
5. **Nothing pretends.** A control that does nothing is not shown as working. Planned features carry their status.
6. **Everything by keyboard.** Every command is in the palette and can be bound to a key.

## 2. Layout

The window, from the approved arrangement in `WORKSPACE_SPEC.md`:

```
+----------------------------------------------------------------------------------------------+
| Menu bar: File Edit Object Type Select Composition Layer Effect Animation View Window        |
|           Agents Help                                                                    34  |
+----------------------------------------------------------------------------------------------+
| Contextual toolbar: changes with the selection and the tool; preset switch               34  |
+----------+------+-------------+------------------------------+-------------+-----------------+
| Project  | Tool | Layers      |                              | Inspector   | Agent window    |
| explorer | rail | Components  |       Infinite canvas        | Position    | Agents          |
| Projects |      | Assets      |                              | Typography  | Conversations   |
| Folders  | with | Tokens      |                              | Layout      | Queue           |
| Pages    | fly- | Styles      +------------------------------+ Appearance  | Progress        |
|          | outs | Media       | Timeline | Graph editor |    | Animation   | Cost            |
| 233      | 55   | 233         | Node editor | Versions |     | Stories     | Review          |
| (rail 34)|      |             | Technical tools         233  | 233         | 233 (144, 377)  |
+----------+------+-------------+------------------------------+-------------+-----------------+
```

The earlier diagram had four columns: tool rail, one left panel, canvas over a drawer, inspector. It is superseded by decision 23. The project explorer is now the outermost left panel, agents have their own window on the far right, and the area under the canvas holds the timeline, graph editor, node editor, version history and technical tools.

The preset switch (Research, Graphic design, Illustration, UI design, Design systems, Prototyping, Motion graphics, Compositing, Procedural design, Development, Testing) sits in the contextual toolbar. A preset changes which tools, panels and overlays show. It never changes the document. Presets replace the six modes (decision 24); the default arrangement above is always one command away.

### Proportion contract

Sizes come from the sequence 8, 13, 21, 34, 55, 89, 144, 233, 377. Starting values:

| Part | Size | From |
|---|---:|---|
| Menu bar height | 34 | sequence |
| Contextual toolbar height | 34 | sequence |
| Project explorer width | 233 | sequence |
| Project explorer, collapsed to its rail | 34 | sequence |
| Project explorer resize stops | 144, 233, 377 | sequence |
| Tool rail width | 55 | sequence |
| Tool button | 34 | sequence |
| Layers and components panel width | 233 | sequence |
| Inspector width | 233 | sequence |
| Agent window width | 233 | sequence |
| Agent window resize stops | 144, 233, 377 | sequence |
| Panel row height | 34 | sequence; 21 in compact density |
| Bottom area, collapsed to its tab strip | 34 | sequence |
| Bottom area, open | 233 | sequence |
| Bottom area resize stops | 144, 233, 377 | sequence |
| Panel resize stops | 144, 233, 377 | sequence; free drag between them is the user's own choice |
| Gaps and padding | 8, 13, 21, 34 | sequence |

Changed on 2026-12-07 with the six-column workspace:

- "Left panel width" is now two rows: the project explorer and the layers and components panel, both 233.
- The agent window is new: 233, with a narrow stop at 144 and a wide stop at 377.
- "Drawer, open: 0.382 of the canvas column height" is replaced by a fixed 233 with stops at 144, 233 and 377. Reason: the area under the canvas now holds the timeline and the node editor, whose rows need a height that does not change when the window does. The old ratio still holds at one window height, as the measurement shows.

Every fixed size above passes `golden_lint.py --values` against the contract: 13 values on, none off.

Measured with `proportion_check.py` (tolerance 3 percent) on 2026-12-07, for the six-column arrangement:

| Relation | Values | Result |
|---|---|---|
| Tool rail to inspector | 55 to 233 | on, 0.236, 1 over phi cubed |
| Tool rail to project explorer | 55 to 233 | on, 0.236, 1 over phi cubed |
| Explorer rail to tool rail | 34 to 55 | on, 0.618 |
| Agent window, narrow stop to default | 144 to 233 | on, 0.618 |
| Agent window, default to wide stop | 233 to 377 | on, 0.618 |
| Bottom area to the canvas above it, window 900 high | 233 to 599 | on, 0.389 against 0.382, off by 1.84 percent |
| Bottom area to the whole canvas column, window 900 high | 233 to 832 | off, 0.280 |
| Bottom area to the whole canvas column, window 1117 high | 233 to 1049 | near, 0.222 against 0.236, off by 5.91 percent |
| Canvas width to window at 1440, all six open | 453 to 1440 | on, 0.315 against 0.309, a half step, not designed |
| Canvas width to window at 1728, all six open | 741 to 1728 | off, 0.429 |
| Canvas width to window at 1920, all six open | 933 to 1920 | on, 0.486 against 0.5, not designed |
| Canvas width to window at 1440, explorer collapsed | 652 to 1440 | off, 0.453 |
| Canvas width to window at 1728, explorer collapsed | 940 to 1728 | off, 0.544 |

Eight of thirteen land within 3 percent. The chance rate the checker prints is 23 percent for one arbitrary ratio, so single hits prove little. The five relations between fixed parts are full steps between independent parts and were chosen. The canvas rows were not: the canvas takes whatever width is left, so its share of the window is not a rule and is not held to the ratio. The two canvas rows that read "on" land there by arithmetic, not by design, and move as soon as a panel is resized.

The earlier measurements for the four-column arrangement (canvas 919 of 1440, drawer 312 of 817) no longer describe the workspace and are removed from the table; they remain in the repository history.

### What the six columns cost the canvas

With all six open at these widths the fixed parts take 987 px. The canvas is 453 px wide on a 1440 px window, 741 at 1728 and 933 at 1920 (calculated from the intended widths, not measured; the layout the probe measured at 1440 had a 100 px inspector and a 586 px canvas, `experiments/phase0/results/layout-probe.json`). That is a proportion problem on a laptop, and no ratio fixes it. `WORKSPACE_SPEC.md`, section 14, puts three options to Josie for which panels start open on a small window, and a proposed minimum window of 987 by 610 with a canvas that never goes under 377. Until she chooses, this file sets the sizes of the panels, not their starting state.

## 3. Type

The type rule: the body size of the chosen typeface is 1, and every other level is a whole step of 1.618 from it. No free sizes.

Starting version, to be chosen by the designer: body 13. From `golden_grid.py scale --body 13`:

| Level | Ratio of body | Size at body 13 | Used for |
|---|---:|---:|---|
| small | 0.618 | 8 | Ruler numbers, badges |
| body | 1 | 13 | Every label, field, menu, row and tab |
| subhead | 1.618 | 21 | Dialog titles, empty states |
| heading 2 | 2.618 | 34 | First-run and setup screens |
| heading 1 | 4.236 | 55 | Not used in the shell |
| display | 6.854 | 89 | Not used in the shell |

Inside panels there is one size, body. Section titles are body in a heavier weight; secondary text is body in a quieter tone.

**A departure to expect.** A dense tool usually wants a secondary size around 11, which is not a step of the scale. It is not added now. If the built shell needs it, it is logged below with its reason.

Line height: 1.272 for single-line controls, 1.618 for running text.

Typeface: the designer's choice, not made here. One typeface for the interface and one monospace for the terminal, code and numeric fields. A typeface plus a body size is a version, recorded here and tagged in the repository when chosen.

## 4. Color

Shares for the chrome, the canvas excluded: 61.8 percent dominant, 23.6 percent secondary, 14.6 percent accent (`golden_grid.py shares`).

| Share | Role | Tokens |
|---|---|---|
| Dominant | Panel and bar surfaces | `background`, `card` |
| Secondary | Raised rows, fields, borders, text | `muted`, `secondary`, `border`, `input`, `foreground`, `muted-foreground` |
| Accent | Selection, the active tool, focus, primary action | `primary`, `accent`, `ring` |

Rules:

- Chrome is neutral, with no hue of its own. One accent hue.
- State colors mean one thing each: `destructive`, `ok`, `warn`, `info`. Capability and run status use them and nothing else does.
- Light and dark themes. Dark is the starting default for a graphics tool; the canvas surround can be set separately so artwork is judged against a known grey.
- Selection outlines, guides and agent ghost outlines on the canvas use fixed colors chosen to stay visible over any artwork. They are the one place a literal color is allowed, logged below.

### Tokens

The proposal: the workspace's tokens live in `packages/design-system/tokens.json` in VibeStack's schema: 22 named colors per theme in `oklch()`, one radius, fonts, shadows, motion durations, text sizes. VibeStack's own check enforces contrast: 4.5 to 1 for text, 3 to 1 for the edge of a control and the focus ring. Values are set with the designer and are not invented here.

This was written as a consequence of decision 13. Decision 40 replaces that decision: only the behavioural core of the product is a VibeStack-checked specification, and the interface is built outside VibeStack's lint. Reason: in Phase 0 that lint refused effect hooks, timers, animation frames and literal colors in a canvas component. So keeping the workspace's own tokens in VibeStack's schema is now a choice, kept because the contrast check is useful. Whether VibeStack's token tools run on a package outside a VibeStack-checked workspace is unverified.

Additions the schema allows and this interface needs: text sizes `small`, `body`, `subhead`, `heading`; named z layers for canvas, panels, flyouts, menus, dialogs, toasts; motion durations `fast`, `base`, `slow`.

One gap: VibeStack's schema has no spacing scale. The 8 run above is kept as a documented convention and checked by `golden_lint.py` until the schema has a place for it.

## 5. Components of the shell

| Component | Notes |
|---|---|
| Menu bar and menus | Thirteen menus built from the command registry; nested dropdowns, command search, shortcut and enabled state |
| Contextual toolbar | Fields for the current selection and tool; the preset switch |
| Project explorer | Project, folder and page tree; expand and collapse; drag to organize; sort, search, filter; favorites, pinned pages, recent projects; agent, version and unsaved-change indicators; context menu |
| Explorer rail | The collapsed explorer: 34 wide, an expand control and the indicators |
| Document tabs | One tab per open page; unsaved-change mark |
| Tool rail and flyout | One button per tool group; press and hold or right-click opens the flyout; last used tool shown |
| Dock, panel, tab | Resize, dock, collapse, float inside the window, detach to its own window; remembered between sessions |
| Tree row | Layers, groups, frames, components and instances: name, visibility, lock, selection, search, drag to reorder |
| Asset and library lists | Components, variants, assets, tokens, variables, styles, media, saved selections, agent-generated alternatives |
| Property row | Label and one to four fields |
| Number field | Type, arrow keys, drag to scrub, simple maths, units |
| Color chip and picker | Space switch, token binding, swatches |
| Gradient editor | Stops for color and opacity, interpolation choice |
| Appearance stack | Ordered list of fills, strokes and effects; drag to reorder; eye to hide |
| Effect inspector | Fields generated from the effect's parameter schema, with live preview |
| Command palette | Lists the registry; searches titles and IDs |
| Context menu | Built from the registry for the thing under the pointer |
| Story card | Story text, rules, status per rule, Implement |
| Agent window | Agent list with active and idle states; individual and team conversations; create and configure an agent; model, provider and model stacking; assignment; queue; permission settings |
| Agent rail | The collapsed agent window: 34 wide, one state mark per running agent |
| Run card | State, progress, tool activity, context, log, check stages, tokens and cost, errors; pause, resume, stop, recover from a checkpoint; compare, accept in part or whole, reject, merge |
| Timeline | Time ruler, playhead, work area, markers; one row per layer with trim handles, parent, solo, visibility and lock; keyframe marks; nested timelines |
| Graph editor | Value and speed graphs, Bézier handles, several properties at once, zoom and pan |
| Node editor | Node with typed, colored sockets; edge; searchable Add Node menu; inline fields, sliders and color chips; frame, comment, reroute; muted and bypassed states; error mark on a node |
| Version history | Snapshots, branches, alternatives, restore |
| Technical tools | Git branches, terminal output, test and check results, render queue |
| Check stage list | The eleven stages with result and counterexample |
| Diff viewer | Side by side, overlay, changed properties |
| Status badge | Planned, In development, Implemented, Verified, Blocked; and proved, simulated, assumed, failing for rules |
| Rulers, guides, selection handles | Canvas overlays, drawn by the renderer |

Fields in the inspector and the effect inspector are generated from command and effect parameter schemas, so a new command gets its controls without hand-built interface.

## 6. Icons

An original set, drawn for this product on one grid: 21 unit frame inside the 34 unit tool button, one stroke weight, built with the construction grammar where a mark is new. Tool icons describe the action, not another product's icon for it.

## 7. Interaction conventions

- Single-key tool shortcuts and the common modifier behaviours (constrain, duplicate, from centre) follow what professionals already know. All are remappable.
- A drag is one undo step.
- Space pans. Pinch and modifier-scroll zoom to the pointer.
- Double-click enters a group, a component or text; Escape leaves.
- Right-click always offers Assign to agent on an object, a layer, a component, a frame, a page, a composition, a node graph, a specification or an entire project.
- Collapsing the project explorer never hides or covers the tool rail. The rail stays directly right of the explorer or its rail, so its left edge follows the explorer's right edge (233 px open, 34 px collapsed at the starting sizes).
- A section of the inspector shows only when it applies to the selection. A mixed value across a multi-selection shows as mixed, and typing sets it for all.
- A value that keyframes, a node graph or an expression decides shows what decides it, beside the field.
- Nothing an agent proposes appears as real artwork until accepted. Proposals are shown as outlines.

## 8. Motion

This section is about the motion of the interface itself, not about the motion design features of the product.

Three durations from tokens. Panels and menus open in `fast`. The canvas never animates artwork by itself: artwork moves only when a person plays a preview or scrubs the timeline. Reduced-motion preference is respected for the interface; it does not stop a preview the person asked for.

## 9. Before any screen is exported or built

1. Build sizes from this contract, not from free numbers.
2. Run `golden_lint.py` on the CSS; blocked values are fixed or logged as departures.
3. Check by eye. The eye wins.
4. Record the departure here.

## Departures log

| Date | What | Value | Reason |
|---|---|---|---|
| 2026-12-07 | Canvas share of the window | not held to the ratio | The canvas takes the remaining width at any window size |
| 2026-12-07 | Canvas overlay colors | literal colors | Must stay visible over any artwork |
| 2026-12-07 | Bottom area height | fixed 233 with stops, in place of 0.382 of the canvas column | Timeline and node editor rows need a stable height; the ratio only holds at one window height |
| 2026-12-07 | Canvas share with six columns | 453 of 1440, 741 of 1728, 933 of 1920 | Five fixed columns take 987 px. No ratio is claimed. Which panels start open on a small window is Josie's choice, `WORKSPACE_SPEC.md` section 14 |
| 2026-12-07 | Narrow windows | panels give way to stops and rails | Proposal only: canvas never under 377, minimum window 987 by 610, all from the sequence. Not adopted until approved |
| 2026-12-07 | Node socket and edge colors | expected: literal colors, one per data type. Not adopted yet | A socket type must read the same in every theme and over any graph background, which the one-accent rule does not allow for. To be decided with the designer when the node editor is designed |

## Open choices for the designer

Typeface and body size. Accent hue. Icon style. Dark or light by default. Comfortable or compact density by default. Which panels start open on a small window, and whether the bottom area starts open (`WORKSPACE_SPEC.md`, section 14). One color per node socket type.
