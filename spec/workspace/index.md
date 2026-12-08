# Workspace Shell and Presets

The fixed six-column workspace shell, eleven customizable presets, bottom dock,
and capability honesty rules for VibeStack Design Workspace (from
`docs/WORKSPACE_SPEC.md`, `docs/DESIGN_SYSTEM.md`, and `docs/PRODUCT_SPEC.md`).

The six horizontal columns appear in fixed left-to-right order:
1. Retractable Project Explorer (`233 px` open, `34 px` rail)
2. Creative Tool Rail (`55 px`, always visible immediately right of the Explorer)
3. Layers, Components and Assets panel (`233 px` open, `34 px` rail)
4. Central Infinite Canvas (`>= 377 px`, never collapsed)
5. Property Inspector (`233 px` open, `34 px` rail, never replaced by Agent chat)
6. Dedicated Agent Window (`233 px` open, `34 px` rail)

Above the columns sit the 13 traditional application menus (`File`, `Edit`,
`Object`, `Type`, `Select`, `Composition`, `Layer`, `Effect`, `Animation`,
`View`, `Window`, `Agents`, `Help`) and the contextual toolbar. Below the
canvas sits the bottom dock (`233 px` open, `34 px` rail) with five tabs:
Timeline, Graph Editor, Node Editor, Version History, and Technical Tools.

## Domain

### Workspace types and Fibonacci layout constants

Every column width follows the golden proportion Fibonacci scale (`34`, `55`,
`233`, `377`, `610`, `987`). Presets share one underlying document format and
capability statuses govern which controls may be invoked.

```quint
type ColumnKind =
  | ColExplorer
  | ColToolRail
  | ColLayers
  | ColCanvas
  | ColInspector
  | ColAgentWindow

type BottomTab =
  | Timeline
  | GraphEditor
  | NodeEditor
  | VersionHistory
  | TechnicalTools

type TopMenu =
  | MenuFile
  | MenuEdit
  | MenuObject
  | MenuType
  | MenuSelect
  | MenuComposition
  | MenuLayer
  | MenuEffect
  | MenuAnimation
  | MenuView
  | MenuWindow
  | MenuAgents
  | MenuHelp

type WorkspacePreset =
  | PresetResearch
  | PresetGraphicDesign
  | PresetIllustration
  | PresetUiDesign
  | PresetDesignSystems
  | PresetPrototyping
  | PresetMotionGraphics
  | PresetCompositing
  | PresetProceduralDesign
  | PresetDevelopment
  | PresetTesting

type CapabilityStatus =
  | CapPlanned
  | CapInDev
  | CapImplemented
  | CapVerified
  | CapBlocked

type PanelLayout = {
  explorerOpen: bool,
  layersOpen: bool,
  inspectorOpen: bool,
  agentOpen: bool
}

type WorkspaceState = {
  columnOrder: List[ColumnKind],
  viewportWidth: int,
  explorerOpen: bool,
  toolRailVisible: bool,
  layersOpen: bool,
  canvasVisible: bool,
  inspectorOpen: bool,
  inspectorIsAgentChat: bool,
  agentOpen: bool,
  bottomOpen: bool,
  bottomTab: BottomTab,
  menuCount: int,
  activePreset: WorkspacePreset,
  docRevision: int,
  showPlanned: bool,
  capCount: int,
  capabilities: int -> CapabilityStatus,
  invokedCount: int,
  lastInvokedCap: int,
  lastInvokedStatus: CapabilityStatus
}

pure val railWidth = 34
pure val toolRailWidth = 55
pure val panelDefaultWidth = 233
pure val bottomDefaultHeight = 233
pure val minCanvasWidth = 377
pure val minCollapseViewport = 610
pure val minViewportWidth = 987
pure val defaultViewportWidth = 1440
pure val topMenuCount = 13
pure val baselineCapCount = 1199

pure val canonicalColumns: List[ColumnKind] =
  List(ColExplorer, ColToolRail, ColLayers, ColCanvas, ColInspector, ColAgentWindow)

pure val allTopMenus: List[TopMenu] =
  List(
    MenuFile, MenuEdit, MenuObject, MenuType, MenuSelect, MenuComposition,
    MenuLayer, MenuEffect, MenuAnimation, MenuView, MenuWindow, MenuAgents, MenuHelp
  )

pure val widthValues = Set(610, 800, 987, 1200, 1440, 1728, 1920)
pure val capIdValues = Set(1, 2, 3)
```

### Default workspace state and layout arithmetic

A new workspace opens at `1440 px` with all six columns visible (leaving `453 px`
for the canvas, which exceeds `377 px`), the Timeline bottom dock open, all 13
top menus registered, planned features hidden by default, and representative
capability registry slots tracked across lifecycle states.

```quint
pure def panelPx(isOpen: bool): int =
  if (isOpen) panelDefaultWidth else railWidth

pure def sideColumnsWidth(exp: bool, lay: bool, ins: bool, ag: bool): int =
  panelPx(exp) + toolRailWidth + panelPx(lay) + panelPx(ins) + panelPx(ag)

pure def canvasWidth(s: WorkspaceState): int =
  s.viewportWidth - sideColumnsWidth(s.explorerOpen, s.layersOpen, s.inspectorOpen, s.agentOpen)

pure def bottomDockHeight(s: WorkspaceState): int =
  if (s.bottomOpen) bottomDefaultHeight else railWidth

pure def fitLayout(vp: int, exp: bool, lay: bool, ins: bool, ag: bool): PanelLayout =
  val exp1 = if (vp - sideColumnsWidth(exp, lay, ins, ag) >= minCanvasWidth) exp else false
  val ag1 = if (vp - sideColumnsWidth(exp1, lay, ins, ag) >= minCanvasWidth) ag else false
  val lay1 = if (vp - sideColumnsWidth(exp1, lay, ins, ag1) >= minCanvasWidth) lay else false
  val ins1 = if (vp - sideColumnsWidth(exp1, lay1, ins, ag1) >= minCanvasWidth) ins else false
  { explorerOpen: exp1, layersOpen: lay1, inspectorOpen: ins1, agentOpen: ag1 }

pure val initial: WorkspaceState = {
  columnOrder: canonicalColumns,
  viewportWidth: defaultViewportWidth,
  explorerOpen: true,
  toolRailVisible: true,
  layersOpen: true,
  canvasVisible: true,
  inspectorOpen: true,
  inspectorIsAgentChat: false,
  agentOpen: true,
  bottomOpen: true,
  bottomTab: Timeline,
  menuCount: topMenuCount,
  activePreset: PresetUiDesign,
  docRevision: 1,
  showPlanned: false,
  capCount: baselineCapCount,
  capabilities: Map().put(1, CapPlanned).put(2, CapInDev).put(3, CapImplemented),
  invokedCount: 0,
  lastInvokedCap: 0,
  lastInvokedStatus: CapImplemented
}
```

## Story: Preserve fixed six-column workspace layout

> As a designer, I want every panel to collapse, expand, and resize cleanly
> while keeping the six-column order, tool rail, canvas minimum width, and
> dedicated property inspector intact, so that I always have a predictable,
> unobstructed creative workspace.

### Collapse and expand the Project Explorer independently

Collapsing the Project Explorer shrinks it to its `34 px` rail without hiding
or shifting the Creative Tool Rail. Expanding it requires enough remaining
canvas room (`>= 377 px`).

```quint
pure def canCollapseExplorer(s: WorkspaceState): bool =
  s.explorerOpen

pure def collapseExplorer(s: WorkspaceState): WorkspaceState =
  { ...s, explorerOpen: false }

pure def canExpandExplorer(s: WorkspaceState): bool =
  not(s.explorerOpen) and (canvasWidth(s) - (panelDefaultWidth - railWidth) >= minCanvasWidth)

pure def expandExplorer(s: WorkspaceState): WorkspaceState =
  { ...s, explorerOpen: true }
```

### Collapse and expand the Dedicated Agent Window independently

The Agent Window collapses to its `34 px` right-edge rail independently of the
Property Inspector, and expands when the canvas retains at least `377 px`.

```quint
pure def canCollapseAgentWindow(s: WorkspaceState): bool =
  s.agentOpen

pure def collapseAgentWindow(s: WorkspaceState): WorkspaceState =
  { ...s, agentOpen: false }

pure def canExpandAgentWindow(s: WorkspaceState): bool =
  not(s.agentOpen) and (canvasWidth(s) - (panelDefaultWidth - railWidth) >= minCanvasWidth)

pure def expandAgentWindow(s: WorkspaceState): WorkspaceState =
  { ...s, agentOpen: true }
```

### Toggle the Layers and Property Inspector panels

Both the Layers panel and the Property Inspector can collapse to their `34 px`
rails at any time and reopen whenever the canvas keeps at least `377 px`.

```quint
pure def canToggleLayers(s: WorkspaceState): bool =
  s.layersOpen or (canvasWidth(s) - (panelDefaultWidth - railWidth) >= minCanvasWidth)

pure def toggleLayers(s: WorkspaceState): WorkspaceState =
  { ...s, layersOpen: not(s.layersOpen) }

pure def canToggleInspector(s: WorkspaceState): bool =
  s.inspectorOpen or (canvasWidth(s) - (panelDefaultWidth - railWidth) >= minCanvasWidth)

pure def toggleInspector(s: WorkspaceState): WorkspaceState =
  { ...s, inspectorOpen: not(s.inspectorOpen) }
```

### Select bottom dock tabs and collapse the bottom dock

The bottom dock holds Timeline, Graph Editor, Node Editor, Version History, and
Technical Tools. Selecting any tab opens the dock (`233 px`) to that tab;
collapsing shrinks the dock to its `34 px` tab strip.

```quint
pure def canSelectBottomTab(s: WorkspaceState, tab: BottomTab): bool =
  s.bottomTab != tab or not(s.bottomOpen)

pure def selectBottomTab(s: WorkspaceState, tab: BottomTab): WorkspaceState =
  { ...s, bottomTab: tab, bottomOpen: true }

pure def canCollapseBottomDock(s: WorkspaceState): bool =
  s.bottomOpen

pure def collapseBottomDock(s: WorkspaceState): WorkspaceState =
  { ...s, bottomOpen: false }
```

### Resize the viewport with strict auto-collapse priority

When the window narrows, panels auto-collapse to their `34 px` rails in strict
priority order (Project Explorer, then Agent Window, then Layers, then
Inspector), preserving at least `377 px` for the canvas.

```quint
pure def canResizeViewport(s: WorkspaceState, width: int): bool =
  width >= minCollapseViewport and width != s.viewportWidth

pure def resizeViewport(s: WorkspaceState, width: int): WorkspaceState =
  val fitted = fitLayout(width, s.explorerOpen, s.layersOpen, s.inspectorOpen, s.agentOpen)
  {
    ...s,
    viewportWidth: width,
    explorerOpen: fitted.explorerOpen,
    layersOpen: fitted.layersOpen,
    inspectorOpen: fitted.inspectorOpen,
    agentOpen: fitted.agentOpen
  }
```

### Restore the approved default six-column arrangement

One command always restores the approved default arrangement, reopening every
panel that fits in the current viewport while keeping the canvas at least
`377 px` wide and returning the bottom dock to the Timeline tab.

```quint
pure def restoreDefaultLayout(s: WorkspaceState): WorkspaceState =
  val fitted = fitLayout(s.viewportWidth, true, true, true, true)
  {
    ...s,
    columnOrder: canonicalColumns,
    explorerOpen: fitted.explorerOpen,
    toolRailVisible: true,
    layersOpen: fitted.layersOpen,
    canvasVisible: true,
    inspectorOpen: fitted.inspectorOpen,
    inspectorIsAgentChat: false,
    agentOpen: fitted.agentOpen,
    bottomOpen: true,
    bottomTab: Timeline,
    activePreset: PresetUiDesign
  }
```

### Core layout invariants hold across every workspace state

The six-column order is fixed, the Tool Rail is always visible, the Canvas is
never collapsed, the Property Inspector is never replaced by an Agent chat
window, all 13 top menus remain registered, and the Canvas stays at least
`377 px` wide across every valid viewport.

```quint
pure def alwaysColumnOrderFixed(s: WorkspaceState): bool =
  s.columnOrder == canonicalColumns

pure def alwaysToolRailVisible(s: WorkspaceState): bool =
  s.toolRailVisible == true

pure def alwaysCanvasNeverCollapsed(s: WorkspaceState): bool =
  s.canvasVisible == true

pure def alwaysInspectorNeverAgentChat(s: WorkspaceState): bool =
  s.inspectorIsAgentChat == false

pure def alwaysTopMenusComplete(s: WorkspaceState): bool =
  s.menuCount == topMenuCount and s.menuCount == allTopMenus.length()

pure def alwaysViewportValid(s: WorkspaceState): bool =
  s.viewportWidth >= minCollapseViewport

pure def alwaysCanvasMinWidth(s: WorkspaceState): bool =
  canvasWidth(s) >= minCanvasWidth

pure def alwaysDesktopCanvasMinWidth(s: WorkspaceState): bool =
  s.viewportWidth >= minViewportWidth implies canvasWidth(s) >= minCanvasWidth
```

### Explorer collapse and narrow auto-collapse states are reachable

Simulation confirms that collapsing the Project Explorer leaves the Tool Rail
visible and that narrowing the viewport exercises auto-collapse while keeping
the canvas above its minimum width.

```quint
pure def sometimesExplorerCollapsedToolRailVisible(s: WorkspaceState): bool =
  not(s.explorerOpen) and s.toolRailVisible

pure def sometimesNarrowViewportAutoCollapse(s: WorkspaceState): bool =
  s.viewportWidth == 800 and not(s.explorerOpen) and not(s.agentOpen) and not(s.layersOpen)
```

## Story: Switch workspace presets without mutating the document

> As a designer working across research, illustration, UI, motion, procedural
> nodes, and code, I want to switch between the eleven workspace presets without
> ever converting or mutating my document, so that one project serves every
> discipline seamlessly.

### Switching a preset adjusts panels and bottom dock without mutating the document

Each preset selects its recommended bottom dock tab and open state while
fitting the side panels to the current viewport and leaving `docRevision`
strictly untouched.

```quint
pure def presetBottomTab(preset: WorkspacePreset): BottomTab =
  if (preset == PresetMotionGraphics) Timeline
  else if (preset == PresetCompositing) GraphEditor
  else if (preset == PresetProceduralDesign) NodeEditor
  else if (preset == PresetDevelopment or preset == PresetTesting) TechnicalTools
  else if (preset == PresetResearch or preset == PresetDesignSystems) VersionHistory
  else Timeline

pure def presetBottomOpen(preset: WorkspacePreset): bool =
  preset == PresetMotionGraphics
    or preset == PresetCompositing
    or preset == PresetProceduralDesign
    or preset == PresetDevelopment
    or preset == PresetTesting

pure def canSwitchPreset(s: WorkspaceState, preset: WorkspacePreset): bool =
  s.activePreset != preset

pure def switchPreset(s: WorkspaceState, preset: WorkspacePreset): WorkspaceState =
  val fitted = fitLayout(s.viewportWidth, true, true, true, true)
  {
    ...s,
    activePreset: preset,
    explorerOpen: fitted.explorerOpen,
    layersOpen: fitted.layersOpen,
    inspectorOpen: fitted.inspectorOpen,
    agentOpen: fitted.agentOpen,
    bottomTab: presetBottomTab(preset),
    bottomOpen: presetBottomOpen(preset)
  }
```

### Switching presets never mutates the underlying document

No preset change or workspace layout adjustment alters `docRevision`.

```quint
pure def stepPresetNeverMutatesDoc(before: WorkspaceState, via: str, after: WorkspaceState): bool =
  via == "switchPreset" implies after.docRevision == before.docRevision

pure def alwaysDocRevisionPreserved(s: WorkspaceState): bool =
  s.docRevision == 1
```

### Motion Graphics, Development, and Research presets are all reachable

Simulation reaches key presets across creative, engineering, and research
disciplines.

```quint
pure def sometimesPresetMotionGraphics(s: WorkspaceState): bool =
  s.activePreset == PresetMotionGraphics and s.bottomTab == Timeline and s.bottomOpen

pure def sometimesPresetDevelopment(s: WorkspaceState): bool =
  s.activePreset == PresetDevelopment and s.bottomTab == TechnicalTools and s.bottomOpen

pure def sometimesPresetResearch(s: WorkspaceState): bool =
  s.activePreset == PresetResearch and s.bottomTab == VersionHistory
```

## Story: Enforce capability honesty and planned-feature visibility

> As a designer, I want every enabled control in menus, toolbars, and panels to
> correspond to an implemented or verified capability and planned features to
> remain hidden unless I explicitly toggle them on, so that the workspace never
> fakes functionality or silently drops requirements.

### Toggle planned-feature visibility without enabling unimplemented controls

`View -> Show Planned` toggles visibility of planned capabilities so users can
inspect the roadmap without ever turning a planned capability into a clickable
working control.

```quint
pure def isControlEnabled(st: CapabilityStatus): bool =
  st == CapImplemented or st == CapVerified

pure def isControlVisible(st: CapabilityStatus, showPlanned: bool): bool =
  isControlEnabled(st) or showPlanned

pure def toggleShowPlanned(s: WorkspaceState): WorkspaceState =
  { ...s, showPlanned: not(s.showPlanned) }

pure def lawPlannedNeverEnabled(st: CapabilityStatus): bool =
  st == CapPlanned implies not(isControlEnabled(st))

pure def lawBlockedNeverEnabled(st: CapabilityStatus): bool =
  st == CapBlocked implies not(isControlEnabled(st))
```

### Advance or block capabilities without ever silently removing them

Capabilities progress strictly along `CapPlanned -> CapInDev -> CapImplemented -> CapVerified`
(or return from `CapBlocked` to `CapInDev` when unblocked). Blocking records an
impediment instead of deleting the capability, so `capCount` never shrinks.

```quint
pure def validCapabilityStep(cur: CapabilityStatus, nextStatus: CapabilityStatus): bool =
  (cur == CapPlanned and nextStatus == CapInDev)
    or (cur == CapInDev and nextStatus == CapImplemented)
    or (cur == CapImplemented and nextStatus == CapVerified)
    or (cur == CapBlocked and nextStatus == CapInDev)

pure def canAdvanceCapability(s: WorkspaceState, capId: int, nextStatus: CapabilityStatus): bool =
  s.capabilities.keys().contains(capId)
    and validCapabilityStep(s.capabilities.getOr(capId, CapPlanned), nextStatus)

pure def advanceCapability(s: WorkspaceState, capId: int, nextStatus: CapabilityStatus): WorkspaceState =
  { ...s, capabilities: s.capabilities.put(capId, nextStatus) }

pure def canBlockCapability(s: WorkspaceState, capId: int): bool =
  s.capabilities.keys().contains(capId)
    and s.capabilities.getOr(capId, CapPlanned) != CapBlocked
    and s.capabilities.getOr(capId, CapPlanned) != CapVerified

pure def blockCapability(s: WorkspaceState, capId: int): WorkspaceState =
  { ...s, capabilities: s.capabilities.put(capId, CapBlocked) }
```

### Only Implemented or Verified capabilities can be invoked as working controls

Any attempt to invoke a control requires the target capability to be registered
and in `CapImplemented` or `CapVerified` status.

```quint
pure def canInvokeControl(s: WorkspaceState, capId: int): bool =
  s.capabilities.keys().contains(capId)
    and isControlEnabled(s.capabilities.getOr(capId, CapPlanned))

pure def invokeControl(s: WorkspaceState, capId: int): WorkspaceState =
  {
    ...s,
    invokedCount: s.invokedCount + 1,
    lastInvokedCap: capId,
    lastInvokedStatus: s.capabilities.getOr(capId, CapPlanned)
  }
```

### Capability registry never shrinks and every invoked control is honest

Capabilities cannot be silently removed (`capCount >= baselineCapCount`), and
every recorded control invocation came from an `Implemented` or `Verified`
capability.

```quint
pure def alwaysCapCountNeverShrinks(s: WorkspaceState): bool =
  s.capCount >= baselineCapCount

pure def stepCapCountMonotonic(before: WorkspaceState, after: WorkspaceState): bool =
  after.capCount >= before.capCount

pure def alwaysLastInvokedWasHonest(s: WorkspaceState): bool =
  s.invokedCount >= 0 and (s.invokedCount > 0 implies isControlEnabled(s.lastInvokedStatus))

pure def stepInvokeRequiresHonestStatus(before: WorkspaceState, via: str, after: WorkspaceState): bool =
  via == "invokeControl" implies isControlEnabled(after.lastInvokedStatus)
```

### Verified control invocation, blocking, and planned visibility are reachable

Simulation confirms that a capability can advance to `CapVerified` and be
invoked, that a capability can be marked `CapBlocked`, and that planned
features can be toggled visible.

```quint
pure def sometimesVerifiedControlInvoked(s: WorkspaceState): bool =
  s.invokedCount > 0 and s.lastInvokedStatus == CapVerified

pure def sometimesShowPlannedEnabled(s: WorkspaceState): bool =
  s.showPlanned == true

pure def sometimesCapabilityBlocked(s: WorkspaceState): bool =
  s.capabilities.getOr(1, CapPlanned) == CapBlocked or s.capabilities.getOr(2, CapPlanned) == CapBlocked
```
