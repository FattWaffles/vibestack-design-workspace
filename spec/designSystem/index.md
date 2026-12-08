# Design System, Non-Destructive Appearance, and Honest Export

Models OKLCH design tokens guarded by WCAG AA contrast thresholds with atomic hot-sync preview updates, non-destructive appearance and seeded dithering stacks with editable expansion and explicit unsupported-feature disclosure, honest classification of exports (`EditableExport`, `RenderedOutput`, `ExecutableApplication`), and the VibeStack prototype feedback notes gate.

## Domain

### Dithering algorithms, export classifications, and design system state

Contrast ratios are represented in tenths so `45` equals `4.5:1` for body text and `30` equals `3.0:1` for UI controls and focus rings. Five dithering algorithms and three honest export kinds are modeled directly in the state.

```quint
type DitherAlgo = DitherBayer | DitherFloydSteinberg | DitherAtkinson | DitherRandom | DitherBlueNoise

type ExportKind = EditableExport | RenderedOutput | ExecutableApplication

type DesignSystemState = {
  textContrastX10: int,
  uiContrastX10: int,
  boundNodeCount: int,
  syncedNodeCount: int,
  previewSyncRevision: int,
  rebuildRequired: bool,
  liveStackCount: int,
  hiddenStackCount: int,
  hasDither: bool,
  ditherAlgo: DitherAlgo,
  ditherSeed: int,
  ditherBitDepth: int,
  expandedCount: int,
  editableResult: bool,
  unsupportedPresentCount: int,
  reportedUnsupportedCount: int,
  silentlyDroppedCount: int,
  hasExported: bool,
  declaredKind: ExportKind,
  exportUnsupportedCount: int,
  disclosedUnsupported: int,
  unresolvedNotes: int,
  resolvedNotes: int
}
```

### WCAG AA thresholds, dither bounds, and initial state

The workspace starts with WCAG AA-compliant OKLCH dark-chrome tokens (`7.2:1` text, `4.8:1` UI), all bound nodes synchronized, an empty non-destructive appearance stack, an editable document result, zero silently dropped features, and zero unresolved prototype notes.

```quint
pure val minTextContrastX10 = 45
pure val minUiContrastX10 = 30
pure val minDitherBitDepth = 1
pure val maxDitherBitDepth = 8

pure val initial: DesignSystemState = {
  textContrastX10: 72,
  uiContrastX10: 48,
  boundNodeCount: 10,
  syncedNodeCount: 10,
  previewSyncRevision: 0,
  rebuildRequired: false,
  liveStackCount: 0,
  hiddenStackCount: 0,
  hasDither: false,
  ditherAlgo: DitherBayer,
  ditherSeed: 1,
  ditherBitDepth: 4,
  expandedCount: 0,
  editableResult: true,
  unsupportedPresentCount: 0,
  reportedUnsupportedCount: 0,
  silentlyDroppedCount: 0,
  hasExported: false,
  declaredKind: EditableExport,
  exportUnsupportedCount: 0,
  disclosedUnsupported: 0,
  unresolvedNotes: 0,
  resolvedNotes: 0
}
```

### Simulator parameter samples

Sample values exercise both accepted and rejected contrast ratios, dither seeds, bit depths, and unsupported-item counts.

```quint
pure val textContrastX10Values = Set(30, 45, 72)
pure val uiContrastX10Values = Set(20, 30, 48)
pure val seedValues = Set(-1, 0, 42)
pure val bitDepthValues = Set(0, 1, 4, 8, 9)
pure val unsupportedInStackValues = Set(0, 1)
pure val unsupportedCountValues = Set(-1, 0, 2)
```

## Story: Enforce WCAG AA contrast on design token edits

> As a product designer, I want OKLCH design token edits to refuse contrast failures below WCAG AA (`4.5:1` text, `3.0:1` UI controls) and hot-update all bound nodes and live previews atomically without requiring a rebuild, so that accessibility is guaranteed by construction.

### Updating a color token enforces WCAG AA and hot-syncs all bound nodes

An edit is accepted only when `textContrastX10 >= 45` and `uiContrastX10 >= 30`. Accepted edits update every bound node in one transaction and increment `previewSyncRevision` with `rebuildRequired == false`.

```quint
pure def canUpdateColorToken(
  ds: DesignSystemState,
  textContrastX10: int,
  uiContrastX10: int
): bool =
  textContrastX10 >= minTextContrastX10 and uiContrastX10 >= minUiContrastX10

pure def updateColorToken(
  ds: DesignSystemState,
  textContrastX10: int,
  uiContrastX10: int
): DesignSystemState =
  {
    ...ds,
    textContrastX10: textContrastX10,
    uiContrastX10: uiContrastX10,
    syncedNodeCount: ds.boundNodeCount,
    previewSyncRevision: ds.previewSyncRevision + 1,
    rebuildRequired: false
  }
```

### Design tokens always satisfy WCAG AA contrast and stay synced without rebuild

Every reachable state keeps text contrast at or above `4.5:1`, UI contrast at or above `3.0:1`, all bound nodes synced, and no rebuild required.

```quint
pure def alwaysTokensMeetWcagAA(ds: DesignSystemState): bool =
  ds.textContrastX10 >= minTextContrastX10 and
  ds.uiContrastX10 >= minUiContrastX10 and
  ds.syncedNodeCount == ds.boundNodeCount and
  not(ds.rebuildRequired) and
  ds.previewSyncRevision >= 0

pure def stepTokenUpdateSyncsAtomically(
  before: DesignSystemState,
  via: str,
  after: DesignSystemState
): bool =
  via == "updateColorToken" implies (
    after.previewSyncRevision == before.previewSyncRevision + 1 and
    after.syncedNodeCount == after.boundNodeCount and
    not(after.rebuildRequired)
  )
```

### Token updates are reachable

Simulation must demonstrate a valid WCAG AA token update advancing `previewSyncRevision`.

```quint
pure def sometimesTokenUpdated(ds: DesignSystemState): bool =
  ds.previewSyncRevision > 0
```

## Story: Maintain non-destructive appearance stacks and editable expansion

> As an illustrator, I want ordered non-destructive appearance and seeded dithering stacks that I can hide, remove, or explicitly expand into editable geometry or raster output without silently dropping unsupported items, so that my artwork stays reproducible and editable.

### Adding an appearance item extends the live stack non-destructively

Adding a fill, stroke, or effect appends a live item to the stack while preserving an editable artwork result.

```quint
pure def addAppearanceItem(ds: DesignSystemState): DesignSystemState =
  {
    ...ds,
    liveStackCount: ds.liveStackCount + 1,
    editableResult: true
  }
```

### Applying a dither effect enforces deterministic seeding and bounded bit depth

Dithering supports Bayer, Floyd-Steinberg, Atkinson, random, and blue-noise algorithms with a non-negative deterministic seed and a bit depth strictly between `1` and `8`.

```quint
pure def canApplyDitherEffect(ds: DesignSystemState, seed: int, bitDepth: int): bool =
  seed >= 0 and bitDepth >= minDitherBitDepth and bitDepth <= maxDitherBitDepth

pure def applyDitherEffect(
  ds: DesignSystemState,
  algo: DitherAlgo,
  seed: int,
  bitDepth: int
): DesignSystemState =
  {
    ...ds,
    liveStackCount: ds.liveStackCount + 1,
    hasDither: true,
    ditherAlgo: algo,
    ditherSeed: seed,
    ditherBitDepth: bitDepth,
    editableResult: true
  }
```

### Hiding or removing an appearance item keeps stack counts consistent

Hiding an item conceals it non-destructively; removing an item decrements the live stack count and clears the dither marker when the last live item is removed.

```quint
pure def canHideOrRemoveAppearanceItem(ds: DesignSystemState, removeItem: bool): bool =
  if (removeItem) ds.liveStackCount > 0
  else ds.liveStackCount > ds.hiddenStackCount

pure def hideOrRemoveAppearanceItem(ds: DesignSystemState, removeItem: bool): DesignSystemState =
  val nextLive = if (removeItem) ds.liveStackCount - 1 else ds.liveStackCount
  val nextHidden =
    if (removeItem) (if (ds.hiddenStackCount > nextLive) nextLive else ds.hiddenStackCount)
    else ds.hiddenStackCount + 1
  val nextHasDither = if (nextLive == 0) false else ds.hasDither
  {
    ...ds,
    liveStackCount: nextLive,
    hiddenStackCount: nextHidden,
    hasDither: nextHasDither
  }
```

### Expanding appearance bakes the live stack into an editable result and reports unsupported items

`expandAppearance` clears the live stack (`liveStackCount == 0`), keeps `editableResult == true`, and explicitly reports every unsupported stack item in `reportedUnsupportedCount` without silently dropping anything.

```quint
pure def canExpandAppearance(ds: DesignSystemState, unsupportedInStack: int): bool =
  ds.liveStackCount > 0 and unsupportedInStack >= 0 and unsupportedInStack <= ds.liveStackCount

pure def expandAppearance(ds: DesignSystemState, unsupportedInStack: int): DesignSystemState =
  {
    ...ds,
    liveStackCount: 0,
    hiddenStackCount: 0,
    hasDither: false,
    expandedCount: ds.expandedCount + 1,
    editableResult: true,
    unsupportedPresentCount: unsupportedInStack,
    reportedUnsupportedCount: unsupportedInStack,
    silentlyDroppedCount: 0
  }
```

### Active dither effects are always seeded and bit-depth bounded

Whenever a dither effect is present in the live stack, its seed is non-negative and its bit depth lies within `1..8`.

```quint
pure def alwaysDitherSeededAndBounded(ds: DesignSystemState): bool =
  ds.hasDither implies (
    ds.ditherSeed >= 0 and
    ds.ditherBitDepth >= minDitherBitDepth and
    ds.ditherBitDepth <= maxDitherBitDepth
  )
```

### Expanded results remain editable and appearance stack counts remain valid

Artwork remains editable after every operation, stack counts stay non-negative and consistent, and expanding appearance leaves zero live items.

```quint
pure def alwaysExpandedResultEditable(ds: DesignSystemState): bool =
  ds.editableResult and
  ds.liveStackCount >= 0 and
  ds.hiddenStackCount >= 0 and
  ds.hiddenStackCount <= ds.liveStackCount and
  ds.expandedCount >= 0 and
  (ds.hasDither implies ds.liveStackCount > 0)

pure def stepExpandClearsLiveStack(
  before: DesignSystemState,
  via: str,
  after: DesignSystemState
): bool =
  via == "expandAppearance" implies (
    after.liveStackCount == 0 and
    after.editableResult and
    after.reportedUnsupportedCount == after.unsupportedPresentCount
  )
```

### Unsupported features are never silently dropped

Both appearance expansion and export always report every unsupported feature explicitly and keep `silentlyDroppedCount == 0`.

```quint
pure def alwaysNoSilentUnsupportedDrop(ds: DesignSystemState): bool =
  ds.silentlyDroppedCount == 0 and
  ds.unsupportedPresentCount >= 0 and
  ds.reportedUnsupportedCount == ds.unsupportedPresentCount and
  ds.exportUnsupportedCount >= 0 and
  ds.disclosedUnsupported == ds.exportUnsupportedCount
```

### Dither application and appearance expansion are reachable

Simulation must demonstrate both applying a seeded dither effect and expanding a live stack into an editable result.

```quint
pure def sometimesDitherApplied(ds: DesignSystemState): bool =
  ds.hasDither

pure def sometimesAppearanceExpanded(ds: DesignSystemState): bool =
  ds.expandedCount > 0 and ds.liveStackCount == 0 and ds.editableResult
```

## Story: Declare export kind honestly and resolve prototype notes

> As a designer shipping work through VibeStack, I want every export to honestly declare whether it is an editable export, rendered output, or executable application together with any unsupported items, and I want the prototype check stage to go green only when every pinned prototype note is resolved.

### Running an export declares its exact kind and discloses unsupported items

Every export requires a non-negative `unsupportedCount` and explicitly records both `declaredKind` and `disclosedUnsupported`.

```quint
pure def canRunExport(ds: DesignSystemState, unsupportedCount: int): bool =
  unsupportedCount >= 0

pure def runExport(
  ds: DesignSystemState,
  kind: ExportKind,
  unsupportedCount: int
): DesignSystemState =
  {
    ...ds,
    hasExported: true,
    declaredKind: kind,
    exportUnsupportedCount: unsupportedCount,
    disclosedUnsupported: unsupportedCount
  }

pure def stepExportDeclaresKindAndUnsupported(
  before: DesignSystemState,
  via: str,
  after: DesignSystemState
): bool =
  via == "runExport" implies (
    after.hasExported and
    after.disclosedUnsupported == after.exportUnsupportedCount
  )
```

### Pinning and resolving prototype feedback notes gates the prototype check stage

Studio comment pins increment `unresolvedNotes` and block the prototype stage (`prototypeStageGreen == false`). Applying and resolving each note decrements `unresolvedNotes` until `prototypeStageGreen` returns to `true`.

```quint
pure def prototypeStageGreen(ds: DesignSystemState): bool =
  ds.unresolvedNotes == 0

pure def pinPrototypeNote(ds: DesignSystemState): DesignSystemState =
  {
    ...ds,
    unresolvedNotes: ds.unresolvedNotes + 1
  }

pure def canResolvePrototypeNote(ds: DesignSystemState): bool =
  ds.unresolvedNotes > 0

pure def resolvePrototypeNote(ds: DesignSystemState): DesignSystemState =
  {
    ...ds,
    unresolvedNotes: ds.unresolvedNotes - 1,
    resolvedNotes: ds.resolvedNotes + 1
  }

pure def alwaysPrototypeNoteCountsNonNegative(ds: DesignSystemState): bool =
  ds.unresolvedNotes >= 0 and ds.resolvedNotes >= 0
```

### All three export kinds and prototype note pin-and-resolve flow are reachable

Simulation must reach `EditableExport`, `RenderedOutput`, and `ExecutableApplication` exports, a blocked prototype stage with pinned notes, and a green prototype stage after resolving pinned notes.

```quint
pure def sometimesExportedEditable(ds: DesignSystemState): bool =
  ds.hasExported and ds.declaredKind == EditableExport

pure def sometimesExportedRendered(ds: DesignSystemState): bool =
  ds.hasExported and ds.declaredKind == RenderedOutput

pure def sometimesExportedExecutable(ds: DesignSystemState): bool =
  ds.hasExported and ds.declaredKind == ExecutableApplication

pure def sometimesPrototypeNotePinned(ds: DesignSystemState): bool =
  not(prototypeStageGreen(ds))

pure def sometimesPrototypeNoteResolvedGreen(ds: DesignSystemState): bool =
  ds.resolvedNotes > 0 and prototypeStageGreen(ds)
```
