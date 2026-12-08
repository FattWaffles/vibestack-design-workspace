# Synchronized Motion and Sandboxed Expressions

Models synchronized motion editing across the Timeline, Graph Editor, Node Editor, and Property Inspector over a single canonical animation channel (`baseValue`, `keyframes`, `driver`, `expression`, and preview-only `interactiveOverride`). Resolution follows one fixed five-stage order, switching paradigms never silently deletes stored animation sources, baking preserves live sources for single-step undo, and expressions execute inside a strict length-, step-, hostility-, and cycle-bounded sandbox.

## Domain

### Canonical animation channel and resolution stages

Every animated property belongs to one canonical channel shared by all four editing views. The five resolution stages are ordered from lowest to highest priority: `StageBase`, `StageKeyframes`, `StageDriver`, `StageExpression`, and preview-only `StageInteractive`.

```quint
type ResolutionStage = StageBase | StageKeyframes | StageDriver | StageExpression | StageInteractive

type ToggleStage = ToggleKeyframes | ToggleDriver | ToggleExpression

type MotionChannel = {
  baseValue: int,
  hasKeyframes: bool,
  keyframesEnabled: bool,
  keyframeCount: int,
  keyframeValue: int,
  lastKeyframeTime: int,
  hasDriver: bool,
  driverEnabled: bool,
  driverValue: int,
  everHadDriver: bool,
  hasExpression: bool,
  expressionEnabled: bool,
  expressionValue: int,
  everHadExpression: bool,
  exprLen: int,
  exprSteps: int,
  exprHasHostile: bool,
  exprHasCycle: bool,
  interactiveActive: bool,
  interactiveValue: int,
  shadowWarning: bool,
  shadowedBy: ResolutionStage,
  baked: bool,
  everUndidBake: bool,
  preBakeHasKeyframes: bool,
  preBakeKeyframesEnabled: bool,
  preBakeKeyframeCount: int,
  preBakeKeyframeValue: int,
  preBakeDriverEnabled: bool,
  preBakeExpressionEnabled: bool,
  replacedKeyframesWarning: int,
  savedDocValue: int
}
```

### Sandbox budgets and initial channel state

Expressions are bounded to at most 2,000 source characters and 10,000 evaluation steps. A new channel starts with only its static base value and no attached keyframes, driver, expression, or interactive override.

```quint
pure val maxExprLen = 2000
pure val maxExprSteps = 10000

pure val initial: MotionChannel = {
  baseValue: 0,
  hasKeyframes: false,
  keyframesEnabled: false,
  keyframeCount: 0,
  keyframeValue: 0,
  lastKeyframeTime: 0,
  hasDriver: false,
  driverEnabled: false,
  driverValue: 0,
  everHadDriver: false,
  hasExpression: false,
  expressionEnabled: false,
  expressionValue: 0,
  everHadExpression: false,
  exprLen: 0,
  exprSteps: 0,
  exprHasHostile: false,
  exprHasCycle: false,
  interactiveActive: false,
  interactiveValue: 0,
  shadowWarning: false,
  shadowedBy: StageBase,
  baked: false,
  everUndidBake: false,
  preBakeHasKeyframes: false,
  preBakeKeyframesEnabled: false,
  preBakeKeyframeCount: 0,
  preBakeKeyframeValue: 0,
  preBakeDriverEnabled: false,
  preBakeExpressionEnabled: false,
  replacedKeyframesWarning: 0,
  savedDocValue: 0
}
```

### Simulator parameter samples

Sample values exercise valid edits, boundary sandbox budgets, and invalid negative times or over-budget expressions so guards are thoroughly tested in simulation.

```quint
pure val nextBaseValues = Set(0, 25, 100)
pure val kfTimeValues = Set(-1, 0, 10, 30)
pure val kfValueValues = Set(20, 50, 80)
pure val drvValueValues = Set(35, 70)
pure val srcLenValues = Set(42, 2000, 2500)
pure val stepBudgetValues = Set(120, 10000, 12000)
pure val exprValValues = Set(60, 95)
pure val previewValValues = Set(15, 99)
```

## Story: Resolve animated properties in fixed five-stage order

> As a motion designer, I want every animated property to resolve through one fixed five-stage pipeline (`Base -> Keyframes -> Driver -> Expression -> InteractiveState`) with clear shadow warnings and a strict expression sandbox, so that I always know which source controls the value on screen and hostile expressions can never run.

### Fixed five-stage resolution order and persisted value

`decidingStage` selects the highest-priority enabled stage: `StageInteractive` > `StageExpression` > `StageDriver` > `StageKeyframes` > `StageBase`. `computeSavedDocValue` evaluates only persisted document sources and never includes the preview-only interactive override.

```quint
pure def decidingStage(c: MotionChannel): ResolutionStage =
  if (c.interactiveActive) StageInteractive
  else if (c.hasExpression and c.expressionEnabled) StageExpression
  else if (c.hasDriver and c.driverEnabled) StageDriver
  else if (c.hasKeyframes and c.keyframesEnabled) StageKeyframes
  else StageBase

pure def computeSavedDocValue(c: MotionChannel): int =
  if (c.hasExpression and c.expressionEnabled) c.expressionValue
  else if (c.hasDriver and c.driverEnabled) c.driverValue
  else if (c.hasKeyframes and c.keyframesEnabled) c.keyframeValue
  else c.baseValue

pure def resolvedValue(c: MotionChannel): int =
  if (c.interactiveActive) c.interactiveValue
  else computeSavedDocValue(c)
```

### Editing base value while shadowed stores the value and raises a shadow warning

Typing a value in the Property Inspector always stores `baseValue`. Whenever a later stage currently decides the displayed result, the command sets `shadowWarning = true` and records the deciding stage in `shadowedBy` so the inspector can display the warning beside the field.

```quint
pure def setBaseValue(c: MotionChannel, nextBase: int): MotionChannel =
  val deciding = decidingStage(c)
  val shadowed = deciding != StageBase
  val nextSaved =
    if (c.hasExpression and c.expressionEnabled) c.expressionValue
    else if (c.hasDriver and c.driverEnabled) c.driverValue
    else if (c.hasKeyframes and c.keyframesEnabled) c.keyframeValue
    else nextBase
  {
    ...c,
    baseValue: nextBase,
    shadowWarning: shadowed,
    shadowedBy: deciding,
    savedDocValue: nextSaved
  }
```

### Adding a keyframe preserves any attached driver and expression

A keyframe requires a non-negative time and updates the keyframe stage without deleting or modifying any attached node driver or expression. Later enabled stages continue to decide the resolved value, and any pending single-step bake undo is cleared because the channel has been edited after baking.

```quint
pure def canAddKeyframe(c: MotionChannel, kfTime: int): bool =
  kfTime >= 0

pure def addKeyframe(c: MotionChannel, kfTime: int, kfValue: int): MotionChannel =
  val nextSaved =
    if (c.hasExpression and c.expressionEnabled) c.expressionValue
    else if (c.hasDriver and c.driverEnabled) c.driverValue
    else kfValue
  {
    ...c,
    hasKeyframes: true,
    keyframesEnabled: true,
    keyframeCount: c.keyframeCount + 1,
    keyframeValue: kfValue,
    lastKeyframeTime: kfTime,
    shadowWarning: false,
    baked: false,
    savedDocValue: nextSaved
  }
```

### Attaching a node graph driver preserves keyframes and expressions

Attaching a driver activates the driver stage after keyframes and before any expression, leaving existing keyframes and expression data intact and clearing any pending single-step bake undo.

```quint
pure def attachDriver(c: MotionChannel, drvValue: int): MotionChannel =
  val nextSaved =
    if (c.hasExpression and c.expressionEnabled) c.expressionValue
    else drvValue
  {
    ...c,
    hasDriver: true,
    driverEnabled: true,
    driverValue: drvValue,
    everHadDriver: true,
    shadowWarning: false,
    baked: false,
    savedDocValue: nextSaved
  }
```

### Attaching an expression enforces strict sandbox limits

An expression is refused if its source length is not in `1..2000`, its step budget is not in `1..10000`, it contains hostile constructs, or it forms a property-link cycle. Valid expressions attach as the last persisted stage while keeping keyframes and drivers intact and clearing any pending single-step bake undo.

```quint
pure def canAttachExpression(
  c: MotionChannel,
  srcLen: int,
  stepBudget: int,
  hasHostile: bool,
  hasCycle: bool
): bool =
  srcLen > 0 and srcLen <= maxExprLen and
  stepBudget > 0 and stepBudget <= maxExprSteps and
  not(hasHostile) and not(hasCycle)

pure def attachExpression(
  c: MotionChannel,
  srcLen: int,
  stepBudget: int,
  hasHostile: bool,
  hasCycle: bool,
  exprVal: int
): MotionChannel =
  {
    ...c,
    hasExpression: true,
    expressionEnabled: true,
    expressionValue: exprVal,
    everHadExpression: true,
    exprLen: srcLen,
    exprSteps: stepBudget,
    exprHasHostile: hasHostile,
    exprHasCycle: hasCycle,
    shadowWarning: false,
    baked: false,
    savedDocValue: exprVal
  }
```

### Interactive preview overrides display without persisting to the document

Interactive state (hover, press, prototype interaction) overrides the resolved value in live preview only and never modifies `savedDocValue` or any persisted channel field.

```quint
pure def setInteractivePreview(c: MotionChannel, previewActive: bool, previewVal: int): MotionChannel =
  {
    ...c,
    interactiveActive: previewActive,
    interactiveValue: previewVal
  }
```

### Attached expressions always satisfy sandbox constraints

No hostile, cyclic, zero-length, over-length, or over-budget expression can ever become active on a channel.

```quint
pure def alwaysExpressionSandboxed(c: MotionChannel): bool =
  c.hasExpression implies (
    c.exprLen > 0 and c.exprLen <= maxExprLen and
    c.exprSteps > 0 and c.exprSteps <= maxExprSteps and
    not(c.exprHasHostile) and not(c.exprHasCycle)
  )
```

### Interactive preview overrides are never persisted to saved document values

The persisted document value always matches the four-stage persisted resolution and is invariant across interactive preview toggles.

```quint
pure def alwaysInteractivePreviewNeverPersisted(c: MotionChannel): bool =
  c.savedDocValue == computeSavedDocValue(c)

pure def stepInteractivePreviewKeepsSavedDoc(before: MotionChannel, via: str, after: MotionChannel): bool =
  via == "setInteractivePreview" implies (
    after.savedDocValue == before.savedDocValue and
    after.baseValue == before.baseValue and
    after.hasKeyframes == before.hasKeyframes and
    after.hasDriver == before.hasDriver and
    after.hasExpression == before.hasExpression
  )
```

### Shadow warnings always identify an overriding stage

Whenever `shadowWarning` is raised, `shadowedBy` names a stage strictly higher than `StageBase`.

```quint
pure def alwaysShadowWarningNamesOverridingStage(c: MotionChannel): bool =
  c.shadowWarning implies c.shadowedBy != StageBase
```

### Every resolution stage and shadow warning is reachable

Simulation must demonstrate reaching each of the five deciding stages as well as raising a shadow warning on a shadowed base-value edit.

```quint
pure def sometimesStageBase(c: MotionChannel): bool =
  decidingStage(c) == StageBase

pure def sometimesStageKeyframes(c: MotionChannel): bool =
  decidingStage(c) == StageKeyframes

pure def sometimesStageDriver(c: MotionChannel): bool =
  decidingStage(c) == StageDriver

pure def sometimesStageExpression(c: MotionChannel): bool =
  decidingStage(c) == StageExpression

pure def sometimesStageInteractive(c: MotionChannel): bool =
  decidingStage(c) == StageInteractive

pure def sometimesShadowWarning(c: MotionChannel): bool =
  c.shadowWarning and c.shadowedBy != StageBase
```

## Story: Preserve animation sources across paradigm toggles and baking

> As a motion designer, I want to toggle individual stages off and on or bake live driver and expression output into editable keyframes without deleting my original sources, so that I can always switch back or undo a bake in one step.

### Toggling a stage switches it off or on without deleting underlying data

Any attached stage (`ToggleKeyframes`, `ToggleDriver`, or `ToggleExpression`) can be switched off or back on while retaining its stored values and attachment state.

```quint
pure def canToggleStageEnabled(c: MotionChannel, targetStage: ToggleStage): bool =
  if (targetStage == ToggleKeyframes) c.hasKeyframes
  else if (targetStage == ToggleDriver) c.hasDriver
  else c.hasExpression

pure def toggleStageEnabled(c: MotionChannel, targetStage: ToggleStage): MotionChannel =
  val nextKfEnabled = if (targetStage == ToggleKeyframes) not(c.keyframesEnabled) else c.keyframesEnabled
  val nextDrvEnabled = if (targetStage == ToggleDriver) not(c.driverEnabled) else c.driverEnabled
  val nextExprEnabled = if (targetStage == ToggleExpression) not(c.expressionEnabled) else c.expressionEnabled
  val nextSaved =
    if (c.hasExpression and nextExprEnabled) c.expressionValue
    else if (c.hasDriver and nextDrvEnabled) c.driverValue
    else if (c.hasKeyframes and nextKfEnabled) c.keyframeValue
    else c.baseValue
  {
    ...c,
    keyframesEnabled: nextKfEnabled,
    driverEnabled: nextDrvEnabled,
    expressionEnabled: nextExprEnabled,
    shadowWarning: false,
    savedDocValue: nextSaved
  }
```

### Baking samples live sources into keyframes and saves pre-bake state for one-step undo

When a live driver or expression is enabled, `bakeToKeyframes` samples the persisted resolved value into 61 editable keyframes, records how many existing keyframes were replaced, snapshots pre-bake flags, and disables the driver and expression without deleting them. Calling `undoBake` restores the pre-bake live sources and keyframes in a single step.

```quint
pure def canBakeToKeyframes(c: MotionChannel): bool =
  (c.hasDriver and c.driverEnabled) or (c.hasExpression and c.expressionEnabled)

pure def bakeToKeyframes(c: MotionChannel): MotionChannel =
  val sampled = computeSavedDocValue(c)
  {
    ...c,
    hasKeyframes: true,
    keyframesEnabled: true,
    keyframeCount: 61,
    keyframeValue: sampled,
    driverEnabled: false,
    expressionEnabled: false,
    shadowWarning: false,
    baked: true,
    preBakeHasKeyframes: c.hasKeyframes,
    preBakeKeyframesEnabled: c.keyframesEnabled,
    preBakeKeyframeCount: c.keyframeCount,
    preBakeKeyframeValue: c.keyframeValue,
    preBakeDriverEnabled: c.driverEnabled,
    preBakeExpressionEnabled: c.expressionEnabled,
    replacedKeyframesWarning: c.keyframeCount,
    savedDocValue: sampled
  }

pure def canUndoBake(c: MotionChannel): bool =
  c.baked

pure def undoBake(c: MotionChannel): MotionChannel =
  val nextSaved =
    if (c.hasExpression and c.preBakeExpressionEnabled) c.expressionValue
    else if (c.hasDriver and c.preBakeDriverEnabled) c.driverValue
    else if (c.preBakeHasKeyframes and c.preBakeKeyframesEnabled) c.preBakeKeyframeValue
    else c.baseValue
  {
    ...c,
    hasKeyframes: c.preBakeHasKeyframes,
    keyframesEnabled: c.preBakeKeyframesEnabled,
    keyframeCount: c.preBakeKeyframeCount,
    keyframeValue: c.preBakeKeyframeValue,
    driverEnabled: c.preBakeDriverEnabled,
    expressionEnabled: c.preBakeExpressionEnabled,
    shadowWarning: false,
    baked: false,
    everUndidBake: true,
    replacedKeyframesWarning: 0,
    savedDocValue: nextSaved
  }
```

### Attached drivers and expressions are never silently deleted

Once a driver or expression has been attached to a channel, its attachment flag persists across all stage toggles, keyframe edits, bakes, and undo operations.

```quint
pure def alwaysSourcesNeverSilentlyDeleted(c: MotionChannel): bool =
  (c.everHadDriver implies c.hasDriver) and
  (c.everHadExpression implies c.hasExpression)

pure def stepSourcesNeverSilentlyDeleted(before: MotionChannel, via: str, after: MotionChannel): bool =
  (before.hasDriver implies after.hasDriver) and
  (before.hasExpression implies after.hasExpression) and
  ((before.hasKeyframes and via != "undoBake") implies after.hasKeyframes)
```

### Stage attachment and pre-bake snapshots remain mutually consistent

Only attached stages can be enabled, keyframe counts match keyframe presence, and any active bake snapshot refers exclusively to valid attached sources.

```quint
pure def alwaysStageAndBakeConsistent(c: MotionChannel): bool =
  (c.keyframesEnabled implies c.hasKeyframes) and
  (c.driverEnabled implies c.hasDriver) and
  (c.expressionEnabled implies c.hasExpression) and
  (c.hasKeyframes implies c.keyframeCount > 0) and
  (not(c.hasKeyframes) implies c.keyframeCount == 0) and
  (c.baked implies (
    (c.preBakeDriverEnabled implies c.hasDriver) and
    (c.preBakeExpressionEnabled implies c.hasExpression) and
    (c.preBakeKeyframesEnabled implies c.preBakeHasKeyframes) and
    (c.preBakeHasKeyframes implies c.preBakeKeyframeCount > 0) and
    (not(c.preBakeHasKeyframes) implies c.preBakeKeyframeCount == 0) and
    (c.preBakeDriverEnabled or c.preBakeExpressionEnabled)
  ))
```

### Baking and undoing a bake to restore live sources are both reachable

Simulation must reach a baked channel whose original driver or expression remains preserved while disabled, and must also reach the post-undo state where those live sources are active again.

```quint
pure def sometimesBakedPreservingLiveSources(c: MotionChannel): bool =
  c.baked and c.hasKeyframes and (c.hasDriver or c.hasExpression) and
  not(c.driverEnabled) and not(c.expressionEnabled)

pure def sometimesUndidBakeRestoringLiveSources(c: MotionChannel): bool =
  not(c.baked) and c.everUndidBake and (c.driverEnabled or c.expressionEnabled)
```
