# Design system

The design system of the workspace's own interface: its layout, proportion, type, color and components.
It sets up the template. The designer finishes it by eye, and every departure is written down here.

Not covered here: the design systems designers build with the product. Those are the token and component features in `FEATURE_REGISTRY.md`, section 15.

Status on 2026-12-07: proposal. No screen has been built. Every value marked "starting value" is to be judged on the first built shell.

## 1. Principles

1. **The artwork is the color.** The interface around the canvas is neutral, so color on the canvas is judged truly.
2. **Position and weight carry hierarchy.** Inside panels, one text size. Weight and tone mark what matters.
3. **Dense, calm, predictable.** A professional tool is open all day. Nothing moves that does not need to.
4. **Familiar conventions, original design.** Menus, tool flyouts, a control toolbar, an inspector and common shortcuts work the way professionals expect. No icon, asset, name or pixel is taken from Adobe or Figma.
5. **Nothing pretends.** A control that does nothing is not shown as working. Planned features carry their status.
6. **Everything by keyboard.** Every command is in the palette and can be bound to a key.

## 2. Layout

The window, from the brief:

```
+--------------------------------------------------------------------------+
| Menu bar: File Edit Object Type Select Effect View Window Agents Help     |
+--------------------------------------------------------------------------+
| Control toolbar: changes with the selection and the tool                  |
+------+-------------+-----------------------------------+------------------+
| Tool | Left panel  |                                   | Inspector        |
| rail | Layers      |          Infinite canvas          | Geometry         |
|      | Pages       |                                   | Typography       |
| with | Components  |                                   | Grids            |
| fly- | Assets      |                                   | Auto layout      |
| outs | Research    |                                   | Constraints      |
|      |             +-----------------------------------+ Appearance       |
|      |             | Drawer: Agents, Git branches,     | Behaviors        |
|      |             | Version history, Terminal, Testing| Specifications   |
+------+-------------+-----------------------------------+------------------+
```

Mode switch (Research, Design, Prototype, Motion, Build, Test) sits in the control toolbar. A mode changes which tools, panels and overlays show. It never changes the document.

### Proportion contract

Sizes come from the sequence 8, 13, 21, 34, 55, 89, 144, 233, 377. Starting values:

| Part | Size | From |
|---|---:|---|
| Menu bar height | 34 | sequence |
| Control toolbar height | 34 | sequence |
| Tool rail width | 55 | sequence |
| Tool button | 34 | sequence |
| Left panel width | 233 | sequence |
| Inspector width | 233 | sequence |
| Panel row height | 34 | sequence; 21 in compact density |
| Drawer, collapsed | 34 | sequence |
| Drawer, open | 0.382 of the canvas column height | 1 over phi squared |
| Panel resize stops | 144, 233, 377 | sequence; free drag between them is the user's own choice |
| Gaps and padding | 8, 13, 21, 34 | sequence |

Measured with `proportion_check.py` (tolerance 3 percent) on 2026-12-07:

| Relation | Values | Result |
|---|---|---|
| Tool rail to inspector | 55 to 233 | on, 0.236, 1 over phi cubed |
| Open drawer to canvas column height | 312 to 817 | on, 0.382 |
| Canvas width to window at 1440 | 919 to 1440 | near, 0.638 against 0.618, off by 3.26 percent |
| Canvas width to window at 1728 | 1207 to 1728 | off, 0.699 |

The chance rate the checker prints is 23 percent for one arbitrary ratio, so single hits prove little. The fixed parts follow the sequence; the canvas takes whatever width is left, so its share of the window is not a rule and is not held to the ratio.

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

If decision 13 holds, the workspace's tokens live in `packages/design-system/tokens.json` in VibeStack's schema: 22 named colors per theme in `oklch()`, one radius, fonts, shadows, motion durations, text sizes. VibeStack's own check enforces contrast: 4.5 to 1 for text, 3 to 1 for the edge of a control and the focus ring. Values are set with the designer in Phase 0 and are not invented here.

Additions the schema allows and this interface needs: text sizes `small`, `body`, `subhead`, `heading`; named z layers for canvas, panels, flyouts, menus, dialogs, toasts; motion durations `fast`, `base`, `slow`.

One gap: VibeStack's schema has no spacing scale. The 8 run above is kept as a documented convention and checked by `golden_lint.py` until the schema has a place for it.

## 5. Components of the shell

| Component | Notes |
|---|---|
| Menu bar and menus | Built from the command registry; shows shortcut and enabled state |
| Control toolbar | Fields for the current selection and tool |
| Tool rail and flyout | One button per tool group; press and hold or right-click opens the flyout; last used tool shown |
| Dock, panel, tab | Resize, dock, collapse, float |
| Tree row | Layers and pages: name, visibility, lock, selection, drag to reorder |
| Property row | Label and one to four fields |
| Number field | Type, arrow keys, drag to scrub, simple maths, units |
| Color chip and picker | Space switch, token binding, swatches |
| Gradient editor | Stops for color and opacity, interpolation choice |
| Appearance stack | Ordered list of fills, strokes and effects; drag to reorder; eye to hide |
| Effect inspector | Fields generated from the effect's parameter schema, with live preview |
| Command palette | Lists the registry; searches titles and IDs |
| Context menu | Built from the registry for the thing under the pointer |
| Story card | Story text, rules, status per rule, Implement |
| Run card | State, log, check stages, cost, stop, accept, reject |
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
- Right-click always offers Assign to agent on an object, a component or a frame.
- Nothing an agent proposes appears as real artwork until accepted. Proposals are shown as outlines.

## 8. Motion

Three durations from tokens. Panels and menus open in `fast`. The canvas never animates artwork by itself. Reduced-motion preference is respected.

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

## Open choices for the designer

Typeface and body size. Accent hue. Icon style. Dark or light by default. Comfortable or compact density by default.
