# Functional Typed Node Graph Engine

Models the Blender-inspired functional node evaluation engine across all 11 node categories (`Events`, `Transform`, `Geometry`, `Appearance`, `Timing`, `Physics`, `Math`, `Logic`, `Data`, `Compositing`, `Outputs`). Enforces strict socket typing with no implicit conversions, single-input connections, acyclic validation with an explicit `PreviousFrame` feedback exception, topological caching, downstream-only dirty invalidation, clean muting, and zero decorative or unimplemented nodes.

## Domain

### Socket types, node categories, and graph state

Every node declares its category, functional implementation flag, input and output socket types, feedback capability, mute state, connection state, dirty state, and evaluation count. The graph tracks node counts, validation error counters (which must remain zero), dirty counts, and cache statistics.

```quint
type SocketType = SockNumber | SockVec2 | SockColor | SockBool | SockGeometry | SockImage

type NodeCategory = CatEvents | CatTransform | CatGeometry | CatAppearance | CatTiming | CatPhysics | CatMath | CatLogic | CatData | CatCompositing | CatOutputs

type GraphNode = {
  nodeId: int,
  category: NodeCategory,
  implemented: bool,
  outType: SocketType,
  inType: SocketType,
  isPrevFrame: bool,
  muted: bool,
  inConnected: bool,
  dirty: bool,
  nodeRunCount: int
}

type NodeGraph = {
  totalNodes: int,
  implementedNodes: int,
  decorativeNodes: int,
  prevFrameNodes: int,
  activeNode: GraphNode,
  connectionCount: int,
  typeMismatchCount: int,
  doubleInputCount: int,
  illegalCycleCount: int,
  feedbackLoopCount: int,
  dirtyNodes: int,
  lastEvaluatedCount: int,
  cacheHits: int,
  totalEvalRuns: int,
  lastEvalWasClean: bool
}
```

### Initial empty graph

A new node graph starts with zero nodes, zero connections, zero dirty nodes, and zero cache hits.

```quint
pure val defaultNode: GraphNode = {
  nodeId: 0,
  category: CatOutputs,
  implemented: true,
  outType: SockNumber,
  inType: SockNumber,
  isPrevFrame: false,
  muted: false,
  inConnected: false,
  dirty: false,
  nodeRunCount: 0
}

pure val initial: NodeGraph = {
  totalNodes: 0,
  implementedNodes: 0,
  decorativeNodes: 0,
  prevFrameNodes: 0,
  activeNode: defaultNode,
  connectionCount: 0,
  typeMismatchCount: 0,
  doubleInputCount: 0,
  illegalCycleCount: 0,
  feedbackLoopCount: 0,
  dirtyNodes: 0,
  lastEvaluatedCount: 0,
  cacheHits: 0,
  totalEvalRuns: 0,
  lastEvalWasClean: false
}
```

### Simulator parameter samples

Compact sample domains keep simulation fast while covering both valid and rejected node additions, matching and mismatched socket types, feedback loops, and partial downstream invalidations.

```quint
pure val nodeIdValues = Set(0, 1, 2)
pure val categoryValues = Set(CatTiming, CatMath, CatGeometry, CatOutputs)
pure val outTypeValues = Set(SockNumber, SockColor)
pure val inTypeValues = Set(SockNumber, SockColor)
pure val fromTypeValues = Set(SockNumber, SockVec2, SockColor)
pure val toTypeValues = Set(SockNumber, SockVec2, SockColor)
pure val downstreamCountValues = Set(0, 1, 2, 3)
```

## Story: Validate typed socket connections and feedback rules

> As a procedural designer, I want the node engine to refuse unimplemented decorative nodes, mismatched socket types, double input wires, and non-feedback cycles while allowing explicit `PreviousFrame` feedback loops, so that every node graph in the document is functionally executable.

### Only implemented functional nodes may be added

Adding a node requires a positive identifier and `implemented == true`. Decorative or unimplemented placeholder nodes are refused before mutating the graph.

```quint
pure def canAddNode(g: NodeGraph, nodeId: int, implemented: bool): bool =
  nodeId > 0 and implemented

pure def addNode(
  g: NodeGraph,
  nodeId: int,
  category: NodeCategory,
  implemented: bool,
  outType: SocketType,
  inType: SocketType,
  isPrevFrame: bool
): NodeGraph =
  val created = {
    nodeId: nodeId,
    category: category,
    implemented: implemented,
    outType: outType,
    inType: inType,
    isPrevFrame: isPrevFrame,
    muted: false,
    inConnected: false,
    dirty: true,
    nodeRunCount: 0
  }
  {
    ...g,
    totalNodes: g.totalNodes + 1,
    implementedNodes: if (implemented) g.implementedNodes + 1 else g.implementedNodes,
    decorativeNodes: if (implemented) g.decorativeNodes else g.decorativeNodes + 1,
    prevFrameNodes: if (isPrevFrame) g.prevFrameNodes + 1 else g.prevFrameNodes,
    activeNode: created,
    dirtyNodes: g.dirtyNodes + 1,
    lastEvalWasClean: false
  }
```

### Socket connections enforce exact typing, single input, and feedback rules

A connection requires at least two nodes in the graph, identical source and target socket types (`fromType == toType`), an unoccupied target input (`not(targetOccupied)`), and either no cycle or a cycle broken explicitly through an existing `PreviousFrame` node (`viaPrevFrame and g.prevFrameNodes > 0`).

```quint
pure def canConnectSockets(
  g: NodeGraph,
  fromType: SocketType,
  toType: SocketType,
  targetOccupied: bool,
  createsCycle: bool,
  viaPrevFrame: bool
): bool =
  g.totalNodes >= 2 and
  fromType == toType and
  not(targetOccupied) and
  (not(createsCycle) or (viaPrevFrame and g.prevFrameNodes > 0))

pure def connectSockets(
  g: NodeGraph,
  fromType: SocketType,
  toType: SocketType,
  targetOccupied: bool,
  createsCycle: bool,
  viaPrevFrame: bool
): NodeGraph =
  val updatedActive = { ...g.activeNode, inConnected: true, dirty: true }
  val nextDirty = if (g.dirtyNodes < g.totalNodes) g.dirtyNodes + 1 else g.totalNodes
  {
    ...g,
    activeNode: updatedActive,
    connectionCount: g.connectionCount + 1,
    typeMismatchCount: if (fromType == toType) g.typeMismatchCount else g.typeMismatchCount + 1,
    doubleInputCount: if (targetOccupied) g.doubleInputCount + 1 else g.doubleInputCount,
    illegalCycleCount: if (createsCycle and not(viaPrevFrame)) g.illegalCycleCount + 1 else g.illegalCycleCount,
    feedbackLoopCount: if (createsCycle and viaPrevFrame) g.feedbackLoopCount + 1 else g.feedbackLoopCount,
    dirtyNodes: nextDirty,
    lastEvalWasClean: false
  }
```

### Decorative or unimplemented nodes never exist in a graph

Every node in the graph is functionally implemented, and the decorative node count is always zero.

```quint
pure def alwaysNoDecorativeNodes(g: NodeGraph): bool =
  g.decorativeNodes == 0 and
  g.implementedNodes == g.totalNodes and
  g.activeNode.implemented
```

### Every connection is type-safe and obeys the single-input wire rule

No mismatched socket connection and no double-wired input socket ever enter the graph.

```quint
pure def alwaysConnectionsTypeSafe(g: NodeGraph): bool =
  g.typeMismatchCount == 0 and g.doubleInputCount == 0
```

### Illegal cycles are never admitted and feedback loops require a PreviousFrame node

No unguarded cycle ever enters the graph, and any feedback loop requires at least one `PreviousFrame` node to break the cycle across time steps.

```quint
pure def alwaysNoIllegalCycles(g: NodeGraph): bool =
  g.illegalCycleCount == 0 and
  (g.feedbackLoopCount > 0 implies g.prevFrameNodes > 0)
```

### Valid connections and PreviousFrame feedback loops are both reachable

Simulation must reach both an ordinary acyclic typed connection and a legal `PreviousFrame` feedback loop.

```quint
pure def sometimesValidConnection(g: NodeGraph): bool =
  g.connectionCount > 0 and g.typeMismatchCount == 0 and g.illegalCycleCount == 0

pure def sometimesPrevFrameFeedbackLoop(g: NodeGraph): bool =
  g.feedbackLoopCount > 0 and g.prevFrameNodes > 0
```

## Story: Evaluate graphs with caching and downstream-only invalidation

> As a motion designer, I want clean re-evaluations to run zero nodes from cache, input edits to invalidate strictly downstream nodes, and node muting to bypass evaluation cleanly, so that large procedural graphs stay responsive.

### Evaluating output uses cache when clean and runs strictly dirty nodes otherwise

When `dirtyNodes == 0`, `evaluateOutput` executes zero nodes (`lastEvaluatedCount == 0`) and increments `cacheHits`. When `dirtyNodes > 0`, it evaluates strictly `dirtyNodes` nodes and clears the dirty count to zero.

```quint
pure def canEvaluateOutput(g: NodeGraph): bool =
  g.totalNodes > 0

pure def evaluateOutput(g: NodeGraph): NodeGraph =
  val isClean = g.dirtyNodes == 0
  val evaluated = g.dirtyNodes
  val updatedActive = {
    ...g.activeNode,
    dirty: false,
    nodeRunCount: if (isClean) g.activeNode.nodeRunCount else g.activeNode.nodeRunCount + 1
  }
  {
    ...g,
    activeNode: updatedActive,
    dirtyNodes: 0,
    lastEvaluatedCount: evaluated,
    cacheHits: if (isClean) g.cacheHits + 1 else g.cacheHits,
    totalEvalRuns: g.totalEvalRuns + 1,
    lastEvalWasClean: isClean
  }
```

### Changing an input invalidates strictly downstream nodes

An input change marks only the `downstreamCount` dependent nodes dirty (`1 <= downstreamCount <= totalNodes`), leaving unaffected upstream and sibling nodes cached.

```quint
pure def canChangeInput(g: NodeGraph, downstreamCount: int): bool =
  g.totalNodes > 0 and downstreamCount > 0 and downstreamCount <= g.totalNodes

pure def changeInput(g: NodeGraph, downstreamCount: int): NodeGraph =
  val updatedActive = { ...g.activeNode, dirty: true }
  {
    ...g,
    activeNode: updatedActive,
    dirtyNodes: downstreamCount,
    lastEvalWasClean: false
  }
```

### Muting a node bypasses it cleanly without breaking graph validity

Toggling mute on the active node flips its muted flag and marks it dirty for the next evaluation without introducing type mismatches, decorative nodes, or illegal cycles.

```quint
pure def canToggleMute(g: NodeGraph): bool =
  g.totalNodes > 0

pure def toggleMute(g: NodeGraph): NodeGraph =
  val nextMuted = not(g.activeNode.muted)
  val updatedActive = { ...g.activeNode, muted: nextMuted, dirty: true }
  val nextDirty = if (g.dirtyNodes == 0) 1 else g.dirtyNodes
  {
    ...g,
    activeNode: updatedActive,
    dirtyNodes: nextDirty,
    lastEvalWasClean: false
  }
```

### Node counts, dirty counts, and evaluation counts remain non-negative and bounded

Dirty and last-evaluated counts never exceed `totalNodes`, and all graph counters stay non-negative.

```quint
pure def alwaysGraphCountsBounded(g: NodeGraph): bool =
  g.totalNodes >= 0 and
  g.prevFrameNodes >= 0 and
  g.connectionCount >= 0 and
  g.feedbackLoopCount >= 0 and
  g.cacheHits >= 0 and
  g.totalEvalRuns >= 0 and
  g.dirtyNodes >= 0 and g.dirtyNodes <= g.totalNodes and
  g.lastEvaluatedCount >= 0 and g.lastEvaluatedCount <= g.totalNodes
```

### Clean evaluations always run zero nodes and increment cache hits

Whenever the last evaluation ran on a clean graph, zero nodes were evaluated and at least one cache hit was recorded. Every clean `evaluateOutput` step runs zero nodes and increments `cacheHits` by one.

```quint
pure def alwaysCleanEvalRunsZeroNodes(g: NodeGraph): bool =
  g.lastEvalWasClean implies (g.lastEvaluatedCount == 0 and g.cacheHits > 0 and g.dirtyNodes == 0)

pure def stepCleanEvalUsesCache(before: NodeGraph, via: str, after: NodeGraph): bool =
  (via == "evaluateOutput" and before.dirtyNodes == 0) implies (
    after.lastEvaluatedCount == 0 and after.cacheHits == before.cacheHits + 1
  )

pure def stepDirtyEvalRunsExactDirtyCount(before: NodeGraph, via: str, after: NodeGraph): bool =
  (via == "evaluateOutput" and before.dirtyNodes > 0) implies (
    after.lastEvaluatedCount == before.dirtyNodes and after.dirtyNodes == 0
  )
```

### Cached zero-eval repeats, downstream-only invalidations, and muting are reachable

Simulation must reach a cached repeat evaluation running zero nodes, a downstream-only invalidation marking strictly fewer than `totalNodes` dirty, a partial downstream evaluation, and a muted node.

```quint
pure def sometimesCachedZeroEvalRepeat(g: NodeGraph): bool =
  g.lastEvalWasClean and g.lastEvaluatedCount == 0 and g.cacheHits > 0

pure def sometimesDownstreamOnlyInvalidation(g: NodeGraph): bool =
  g.totalNodes >= 2 and g.dirtyNodes > 0 and g.dirtyNodes < g.totalNodes

pure def sometimesPartialDownstreamEval(g: NodeGraph): bool =
  g.totalNodes >= 2 and g.totalEvalRuns > 0 and g.lastEvaluatedCount > 0 and g.lastEvaluatedCount < g.totalNodes

pure def sometimesMutedNode(g: NodeGraph): bool =
  g.totalNodes > 0 and g.activeNode.muted
```
