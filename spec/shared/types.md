# Shared Types

Canonical shared sum types, pure predicates, and universal laws referenced across the VibeStack Design Workspace behavioural specifications (`docs/PRODUCT_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/MOTION_AND_NODES.md`, and `docs/FEATURE_REGISTRY.md`). This file is a pure library with no state machine of its own.

## Story: Distinguish human designers from autonomous agents

> As a product architect, I want every action in the workspace to distinguish a human designer from an autonomous agent, so that human creative authority and human-gated approvals can be enforced everywhere.

### Actors are either a human designer or an agent

Every command dispatch, review action, policy edit, and trace link records whether a person or an agent initiated it.

```quint
type Actor = Person | Agent

pure def isHuman(who: Actor): bool = who == Person

pure def lawHumanIsPersonOnly(who: Actor): bool =
  isHuman(who) implies who != Agent
```

## Story: Enforce honest capability status across every interface control

> As a designer, I want only implemented or verified capabilities to appear as enabled controls, so that no menu item, button, panel, or node ever pretends to work while doing nothing.

### Controls are enabled only for implemented or verified capabilities

Every capability in the registry carries one of five explicit statuses. Only `CapImplemented` and `CapVerified` may enable an interactive control.

```quint
type CapabilityStatus = CapPlanned | CapInDev | CapImplemented | CapVerified | CapBlocked

pure def isControlEnabled(st: CapabilityStatus): bool =
  st == CapImplemented or st == CapVerified

pure def lawEnabledRequiresImplemented(st: CapabilityStatus): bool =
  isControlEnabled(st) implies (st == CapImplemented or st == CapVerified)
```

### Planned, in-development, and blocked capabilities are never enabled

Unimplemented or blocked capabilities must remain hidden or disabled with their status badge and can never be treated as active controls.

```quint
pure def lawUnimplementedNeverEnabled(st: CapabilityStatus): bool =
  (st == CapPlanned or st == CapInDev or st == CapBlocked) implies not(isControlEnabled(st))
```

## Story: Report verification rule status truthfully

> As a designer reviewing a specification check, I want only formally proved rules to be labelled verified, so that simulated, assumed, or failing rules are never misrepresented.

### Only proved rules may be displayed as verified

VibeStack distinguishes formally proved obligations from simulated, assumed, and failing ones. The interface may display a rule as verified only when its status is `RuleProved`.

```quint
type RuleStatus = RuleProved | RuleSimulated | RuleAssumed | RuleFailing

pure def canDisplayVerified(rs: RuleStatus): bool =
  rs == RuleProved

pure def lawNeverFakeVerified(rs: RuleStatus): bool =
  (rs != RuleProved) implies not(canDisplayVerified(rs))
```

## Story: Share one canonical document across all workspace presets

> As a designer switching between research, illustration, UI design, motion, and development presets, I want all eleven presets to operate on the same document model, so that changing my panel arrangement never forks or alters my project format.

### Eleven workspace presets replace disconnected modes

Presets change visible tools and panel arrangements while preserving the single underlying project format.

```quint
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

pure def isMotionPreset(preset: WorkspacePreset): bool =
  preset == PresetMotionGraphics
    or preset == PresetCompositing
    or preset == PresetProceduralDesign

pure def presetUsesSharedDocument(preset: WorkspacePreset): bool =
  preset == preset

pure def lawAllPresetsShareDocument(preset: WorkspacePreset): bool =
  presetUsesSharedDocument(preset)
```

## Story: Distinguish export kinds explicitly

> As a designer exporting work, I want editable exports, rendered outputs, and executable applications to be clearly distinguished, so that lossless conversion is never falsely implied.

### Every export carries one of three explicit kinds

Only `EditableExport` denotes a file intended for continued structured editing in another tool; rendered outputs and executable applications are distinct kinds.

```quint
type ExportKind = EditableExport | RenderedOutput | ExecutableApplication

pure def isEditableExport(kind: ExportKind): bool =
  kind == EditableExport

pure def lawOnlyEditableKindIsEditable(kind: ExportKind): bool =
  isEditableExport(kind) implies (kind != RenderedOutput and kind != ExecutableApplication)
```

## Story: Order synchronized motion resolution stages strictly

> As a motion designer combining base values, keyframes, node drivers, expressions, and interactive states on one property, I want a fixed strict precedence order, so that the deciding source is always deterministic and visible in the inspector.

### Five animation stages resolve in fixed ascending precedence

A property resolves from static base value, through keyframes, node graph driver, and constrained expression, to preview-only interactive state.

```quint
type ResolutionStage =
  | StageBase
  | StageKeyframes
  | StageDriver
  | StageExpression
  | StageInteractive

pure def stagePrecedence(st: ResolutionStage): int =
  if (st == StageBase) 0
  else if (st == StageKeyframes) 1
  else if (st == StageDriver) 2
  else if (st == StageExpression) 3
  else 4

pure def lawResolutionOrderStrict(st: ResolutionStage): bool =
  stagePrecedence(StageBase) < stagePrecedence(StageKeyframes)
    and stagePrecedence(StageKeyframes) < stagePrecedence(StageDriver)
    and stagePrecedence(StageDriver) < stagePrecedence(StageExpression)
    and stagePrecedence(StageExpression) < stagePrecedence(StageInteractive)
    and stagePrecedence(st) >= 0
    and stagePrecedence(st) <= 4
```
