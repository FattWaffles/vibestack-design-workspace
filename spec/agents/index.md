# Agent Run Lifecycle & Human-Gated Merge

Formal behavioral specification for the thirteen-state agent run lifecycle, dependency and slot gating, isolated worktree execution, parallel attempts, non-blocking canvas editing, and strict human-gated acceptance or rejection (see `docs/AGENT_PROTOCOL.md` §§4–5, §10–11 and `docs/PRODUCT_SPEC.md` §§8, 29–31).

The foundational product rule holds across every run: the designer retains creative authority. Agents propose editable work inside isolated worktrees and branches; nothing an agent produces reaches `main` without explicit human acceptance.

## Domain

### Actors, thirteen run phases, and run state

An authenticated `Actor` is either a `Person` (the designer) or an `Agent` (an orchestrated build or design agent). Each run moves through thirteen explicit phases from `RunDraft` to one of the five terminal outcomes (`RunAccepted`, `RunPartlyAccepted`, `RunRejected`, `RunStopped`, `RunFailed`), while tracking dependency/slot readiness, worktree isolation, parallel attempts, editable outputs, continuous canvas editability, and the protected `mainRevision`.

```quint
type Actor = Person | Agent

type RunPhase =
  | RunDraft
  | RunQueued
  | RunPreparing
  | RunRunning
  | RunWaitingForPerson
  | RunPaused
  | RunChecking
  | RunReadyForReview
  | RunAccepted
  | RunPartlyAccepted
  | RunRejected
  | RunStopped
  | RunFailed

type AgentRunState = {
  runPhase: RunPhase,
  depsSatisfied: bool,
  slotAvailable: bool,
  worktreeIsolated: bool,
  worktreeClean: bool,
  parallelAttempts: int,
  totalProposedObjects: int,
  acceptedObjectsCount: int,
  checksPassed: bool,
  outputsEditable: bool,
  canvasEditable: bool,
  canvasEdits: int,
  canvasEditsDuringRun: int,
  mainRevision: int,
  lastMainActor: Actor,
}

pure def isActiveExecutionPhase(p: RunPhase): bool =
  p == RunPreparing
    or p == RunRunning
    or p == RunWaitingForPerson
    or p == RunPaused
    or p == RunChecking
    or p == RunReadyForReview

pure val proposedObjectsValues = Set(1, 2, 3, 5)
pure val acceptedObjectsValues = Set(0, 1, 2, 3)
```

### A new agent run starts as a clean draft without touching main

Before a run is queued, `mainRevision` starts at `0`, the worktree is clean and not yet allocated, outputs are editable, and the canvas is immediately editable by the designer.

```quint
pure val initial: AgentRunState = {
  runPhase: RunDraft,
  depsSatisfied: true,
  slotAvailable: true,
  worktreeIsolated: false,
  worktreeClean: true,
  parallelAttempts: 1,
  totalProposedObjects: 0,
  acceptedObjectsCount: 0,
  checksPassed: false,
  outputsEditable: true,
  canvasEditable: true,
  canvasEdits: 0,
  canvasEditsDuringRun: 0,
  mainRevision: 0,
  lastMainActor: Person,
}
```

## Story: Orchestrate agent runs through the thirteen-state lifecycle

> As a designer, I want to queue, prepare, run, pause, resume, answer escalations for, verify, stop, or recover from failures of an agent run in an isolated worktree while continuing to edit the canvas without interruption.

### A person queues a draft run with explicit dependency and concurrency-slot status

Queueing moves a run from `RunDraft` to `RunQueued`. If its upstream dependencies are not yet accepted or no concurrency slot is free, it waits in `RunQueued` until those prerequisites are satisfied.

```quint
pure def canQueueRun(s: AgentRunState, by: Actor): bool =
  by == Person and s.runPhase == RunDraft

pure def queueRun(s: AgentRunState, depsReady: bool, slotFree: bool, by: Actor): AgentRunState =
  { ...s, runPhase: RunQueued, depsSatisfied: depsReady, slotAvailable: slotFree }

pure def canSatisfyQueueConditions(s: AgentRunState, by: Actor): bool =
  by == Person and s.runPhase == RunQueued and (not(s.depsSatisfied) or not(s.slotAvailable))

pure def satisfyQueueConditions(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, depsSatisfied: true, slotAvailable: true }

pure val eval_witness_canSatisfyQueueConditions =
  (("queueRun", false, false, Person), ("satisfyQueueConditions", Person))
```

### Preparing starts only when dependencies are satisfied and a slot is available, allocating an isolated worktree

Starting preparation requires `RunQueued`, `depsSatisfied`, and `slotAvailable`. It allocates a dedicated isolated worktree and branch (`worktreeIsolated = true`, `worktreeClean = false`) before execution begins.

```quint
pure def canStartPreparing(s: AgentRunState, by: Actor): bool =
  by == Agent and s.runPhase == RunQueued and s.depsSatisfied and s.slotAvailable

pure def startPreparing(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, runPhase: RunPreparing, worktreeIsolated: true, worktreeClean: false, checksPassed: false }

pure def canBeginRunning(s: AgentRunState, by: Actor): bool =
  by == Agent and s.runPhase == RunPreparing and s.worktreeIsolated

pure def beginRunning(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, runPhase: RunRunning }
```

### A running agent can wait for human input or be paused and resumed without losing isolation

When a policy escalation or ambiguity occurs, the agent transitions from `RunRunning` to `RunWaitingForPerson`; only a `Person` can supply the answer and return the run to `RunRunning`. Similarly, only a `Person` can pause (`RunRunning -> RunPaused`) and resume (`RunPaused -> RunRunning`) execution.

```quint
pure def canRequestHumanInput(s: AgentRunState, by: Actor): bool =
  by == Agent and s.runPhase == RunRunning

pure def requestHumanInput(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, runPhase: RunWaitingForPerson }

pure def canProvideHumanInput(s: AgentRunState, by: Actor): bool =
  by == Person and s.runPhase == RunWaitingForPerson

pure def provideHumanInput(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, runPhase: RunRunning }

pure def canPauseRun(s: AgentRunState, by: Actor): bool =
  by == Person and s.runPhase == RunRunning

pure def pauseRun(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, runPhase: RunPaused }

pure def canResumeRun(s: AgentRunState, by: Actor): bool =
  by == Person and s.runPhase == RunPaused

pure def resumeRun(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, runPhase: RunRunning }

pure val eval_witness_canProvideHumanInput = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("requestHumanInput", Agent),
  ("provideHumanInput", Person)
)

pure val eval_witness_canResumeRun = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("pauseRun", Person),
  ("resumeRun", Person)
)
```

### Completed work is checked by the host before review, or ends as failed or stopped

Submitting a proposal of at least two editable objects (`proposedObjects >= 2`, so selective partial acceptance of a strict subset is well defined) moves the run from `RunRunning` to `RunChecking`. A passing host check moves `RunChecking` to `RunReadyForReview` with `checksPassed = true` once `totalProposedObjects >= 2`. Unrecoverable errors or failing checks move `RunRunning` or `RunChecking` to `RunFailed`, and a designer can cancel from `RunRunning`, `RunWaitingForPerson`, or `RunPaused` to `RunStopped`.

```quint
pure def canSubmitForCheck(s: AgentRunState, proposedObjects: int, by: Actor): bool =
  by == Agent and s.runPhase == RunRunning and s.worktreeIsolated and proposedObjects >= 2

pure def submitForCheck(s: AgentRunState, proposedObjects: int, by: Actor): AgentRunState =
  {
    ...s,
    runPhase: RunChecking,
    totalProposedObjects: proposedObjects,
    acceptedObjectsCount: 0,
    outputsEditable: true,
    checksPassed: false,
  }

pure def canFinishCheckPass(s: AgentRunState, by: Actor): bool =
  by == Agent and s.runPhase == RunChecking and s.worktreeIsolated and s.totalProposedObjects >= 2

pure def finishCheckPass(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, runPhase: RunReadyForReview, checksPassed: true }

pure def canFailRun(s: AgentRunState, by: Actor): bool =
  by == Agent and (s.runPhase == RunRunning or s.runPhase == RunChecking)

pure def failRun(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, runPhase: RunFailed, checksPassed: false }

pure def canStopRun(s: AgentRunState, by: Actor): bool =
  by == Person
    and (s.runPhase == RunRunning or s.runPhase == RunWaitingForPerson or s.runPhase == RunPaused)

pure def stopRun(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, runPhase: RunStopped, checksPassed: false }
```

### The designer can edit the canvas freely even while an agent is actively running

Because agent execution runs in an isolated process and worktree, canvas editing remains available in every phase, including `RunRunning`, and never modifies `mainRevision` or interrupts the run.

```quint
pure def canEditCanvasDuringRun(s: AgentRunState, by: Actor): bool =
  by == Person and s.canvasEditable

pure def editCanvasDuringRun(s: AgentRunState, by: Actor): AgentRunState =
  {
    ...s,
    canvasEdits: s.canvasEdits + 1,
    canvasEditsDuringRun: if (s.runPhase == RunRunning) s.canvasEditsDuringRun + 1 else s.canvasEditsDuringRun,
  }
```

## Story: Enforce human-gated acceptance, parallel attempts, and selective merge

> As a designer, I want to spawn isolated parallel attempts for comparison and be the sole authority who accepts all changes, selectively accepts part of a proposal, or rejects a run without touching `main`.

### Parallel attempts run on isolated branches without modifying main

A designer can launch additional parallel attempts for an active or reviewable assignment; each attempt receives its own branch and preview while leaving `mainRevision` untouched.

```quint
pure def canLaunchParallelAttempt(s: AgentRunState, by: Actor): bool =
  by == Person
    and (
      s.runPhase == RunQueued
        or s.runPhase == RunPreparing
        or s.runPhase == RunRunning
        or s.runPhase == RunChecking
        or s.runPhase == RunReadyForReview
    )

pure def launchParallelAttempt(s: AgentRunState, by: Actor): AgentRunState =
  { ...s, parallelAttempts: s.parallelAttempts + 1 }
```

### Only a person can accept a verified run, selectively accept a subset of objects, or reject it

Full acceptance (`acceptRun`) and partial acceptance (`selectiveAcceptRun`) require `by == Person`, `RunReadyForReview`, passing host checks (`checksPassed`), and editable outputs; both advance `mainRevision` by 1 and clean up the isolated worktree. Rejection (`rejectRun`) requires `by == Person` and `RunReadyForReview`, transitions to `RunRejected`, cleans up the worktree (`worktreeClean = true`), and leaves `mainRevision` strictly unchanged.

```quint
pure def canAcceptRun(s: AgentRunState, by: Actor): bool =
  by == Person and s.runPhase == RunReadyForReview and s.checksPassed and s.outputsEditable

pure def acceptRun(s: AgentRunState, by: Actor): AgentRunState =
  {
    ...s,
    runPhase: RunAccepted,
    mainRevision: s.mainRevision + 1,
    acceptedObjectsCount: s.totalProposedObjects,
    worktreeIsolated: false,
    worktreeClean: true,
    lastMainActor: by,
  }

pure def canSelectiveAcceptRun(s: AgentRunState, acceptedObjects: int, by: Actor): bool =
  by == Person
    and s.runPhase == RunReadyForReview
    and s.checksPassed
    and s.outputsEditable
    and acceptedObjects > 0
    and acceptedObjects < s.totalProposedObjects

pure def selectiveAcceptRun(s: AgentRunState, acceptedObjects: int, by: Actor): AgentRunState =
  {
    ...s,
    runPhase: RunPartlyAccepted,
    mainRevision: s.mainRevision + 1,
    acceptedObjectsCount: acceptedObjects,
    worktreeIsolated: false,
    worktreeClean: true,
    lastMainActor: by,
  }

pure def canRejectRun(s: AgentRunState, by: Actor): bool =
  by == Person and s.runPhase == RunReadyForReview

pure def rejectRun(s: AgentRunState, by: Actor): AgentRunState =
  {
    ...s,
    runPhase: RunRejected,
    acceptedObjectsCount: 0,
    worktreeIsolated: false,
    worktreeClean: true,
  }
```

### Main advances only through explicit human acceptance and never on rejection

Across all states and transitions, `mainRevision` stays at `0` until a `Person` executes `acceptRun` or `selectiveAcceptRun`, and `rejectRun` strictly preserves `mainRevision` while leaving the worktree clean.

```quint
pure def alwaysMainOnlyAdvancesOnHumanAccept(s: AgentRunState): bool =
  s.lastMainActor == Person
    and s.mainRevision == (if (s.runPhase == RunAccepted or s.runPhase == RunPartlyAccepted) 1 else 0)

pure def stepMainChangesOnlyOnHumanAccept(before: AgentRunState, via: str, after: AgentRunState): bool =
  (after.mainRevision != before.mainRevision) implies (
    (via == "acceptRun" or via == "selectiveAcceptRun")
      and after.lastMainActor == Person
      and after.mainRevision == before.mainRevision + 1
  )

pure def stepRejectNeverTouchesMain(before: AgentRunState, via: str, after: AgentRunState): bool =
  via == "rejectRun" implies (
    after.mainRevision == before.mainRevision and after.worktreeClean and after.runPhase == RunRejected
  )
```

### Active runs remain isolated in worktrees, outputs remain editable, and canvas editing is never blocked

Every preparing, running, waiting, paused, checking, or reviewable run executes inside an isolated worktree; accepted or rejected runs leave the worktree cleaned up; agent outputs never become flattened rasters; proposal/acceptance counts stay consistent; and the canvas stays editable throughout execution.

```quint
pure def alwaysWorktreeIsolated(s: AgentRunState): bool =
  (isActiveExecutionPhase(s.runPhase) implies (s.worktreeIsolated and not(s.worktreeClean)))
    and ((s.runPhase == RunAccepted or s.runPhase == RunPartlyAccepted or s.runPhase == RunRejected)
      implies (s.worktreeClean and not(s.worktreeIsolated)))

pure def alwaysOutputsEditable(s: AgentRunState): bool =
  s.outputsEditable

pure def alwaysCanvasEditableDuringRun(s: AgentRunState): bool =
  s.canvasEditable
    and s.canvasEdits >= 0
    and s.canvasEditsDuringRun >= 0
    and s.canvasEditsDuringRun <= s.canvasEdits

pure def alwaysProposalCountsConsistent(s: AgentRunState): bool =
  and {
    s.parallelAttempts >= 1,
    s.totalProposedObjects >= 0,
    s.acceptedObjectsCount >= 0,
    s.acceptedObjectsCount <= s.totalProposedObjects,
    s.runPhase == RunReadyForReview implies (s.checksPassed and s.totalProposedObjects >= 2),
    s.runPhase == RunAccepted implies (s.acceptedObjectsCount == s.totalProposedObjects and s.totalProposedObjects >= 2),
    s.runPhase == RunPartlyAccepted implies (s.acceptedObjectsCount > 0 and s.acceptedObjectsCount < s.totalProposedObjects),
    (s.runPhase != RunAccepted and s.runPhase != RunPartlyAccepted) implies s.acceptedObjectsCount == 0,
  }
```

### Every key lifecycle outcome and concurrent canvas editing state is reachable

Witness traces demonstrate reachability of full acceptance, selective acceptance, clean rejection, pause, waiting for human input, cancellation, failure, parallel attempts, and live canvas edits during `RunRunning`.

```quint
pure def sometimesRunAccepted(s: AgentRunState): bool =
  s.runPhase == RunAccepted and s.mainRevision == 1

pure def sometimesRunPartlyAccepted(s: AgentRunState): bool =
  s.runPhase == RunPartlyAccepted and s.acceptedObjectsCount > 0 and s.acceptedObjectsCount < s.totalProposedObjects

pure def sometimesRunRejected(s: AgentRunState): bool =
  s.runPhase == RunRejected and s.mainRevision == 0 and s.worktreeClean

pure def sometimesRunPaused(s: AgentRunState): bool =
  s.runPhase == RunPaused

pure def sometimesRunWaitingForPerson(s: AgentRunState): bool =
  s.runPhase == RunWaitingForPerson

pure def sometimesRunStopped(s: AgentRunState): bool =
  s.runPhase == RunStopped

pure def sometimesRunFailed(s: AgentRunState): bool =
  s.runPhase == RunFailed

pure def sometimesCanvasEditedDuringRun(s: AgentRunState): bool =
  s.runPhase == RunRunning and s.canvasEditsDuringRun >= 1

pure def sometimesParallelAttemptLaunched(s: AgentRunState): bool =
  s.parallelAttempts >= 2 and s.mainRevision == 0

pure val eval_witness_sometimesRunAccepted = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("submitForCheck", 3, Agent),
  ("finishCheckPass", Agent),
  ("acceptRun", Person)
)

pure val eval_witness_sometimesRunPartlyAccepted = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("submitForCheck", 3, Agent),
  ("finishCheckPass", Agent),
  ("selectiveAcceptRun", 2, Person)
)

pure val eval_witness_sometimesRunRejected = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("submitForCheck", 3, Agent),
  ("finishCheckPass", Agent),
  ("rejectRun", Person)
)

pure val eval_witness_sometimesRunPaused = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("pauseRun", Person)
)

pure val eval_witness_sometimesRunWaitingForPerson = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("requestHumanInput", Agent)
)

pure val eval_witness_sometimesRunStopped = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("stopRun", Person)
)

pure val eval_witness_sometimesRunFailed = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("failRun", Agent)
)

pure val eval_witness_sometimesCanvasEditedDuringRun = (
  ("queueRun", true, true, Person),
  ("startPreparing", Agent),
  ("beginRunning", Agent),
  ("editCanvasDuringRun", Person)
)

pure val eval_witness_sometimesParallelAttemptLaunched = (
  ("queueRun", true, true, Person),
  ("launchParallelAttempt", Person)
)
```
