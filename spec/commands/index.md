# Shared Command Registry and Transactions

The unified command registry, atomic transaction engine, provenance ledger,
locked-object and permission enforcement, lossless Undo/Redo stacks, and
crash-safe autosave journal for VibeStack Design Workspace (from
`docs/PRODUCT_SPEC.md`, `docs/ARCHITECTURE.md`, and `docs/ROADMAP.md` Phase 1).

Every document mutation, whether triggered from a top menu, keyboard shortcut,
tool interaction, command palette, CLI, or MCP agent tool, passes through the
same registered command surface. There is no second or hidden agent editing
path.

## Domain

### Command registry actors, kinds, outcomes, and store state

Both human designers (`Person`) and AI agents (`Agent`) submit commands through
the same registry contract. Prior document snapshots are recorded on
`undoStack` and `redoStack` so Undo and Redo are exact and lossless, while
`journalCount` and `flushedJournalCount` track live and durably persisted
transactions.

```quint
type Actor = Person | Agent

type CommandKind =
  | CmdSetProperty
  | CmdCreateNode
  | CmdMoveNode
  | CmdDeleteNode
  | CmdEditChannel

type CommandOutcome =
  | OkOutcome
  | ErrUnknown
  | ErrInvalid
  | ErrDenied
  | ErrFailed

type CommandStore = {
  docValue: int,
  undoStack: List[int],
  redoStack: List[int],
  txSeq: int,
  journalCount: int,
  flushedJournalCount: int,
  flushedDocValue: int,
  lastActor: Actor,
  lastCommand: CommandKind,
  lastOutcome: CommandOutcome,
  rejectedCount: int,
  recoveredCount: int,
  cmdSurfaceUnified: bool
}

pure val deltaValues = Set(-10, -1, 1, 5, 10)
```

### Empty initial command store

A newly opened store starts at document value `0` with empty undo/redo stacks,
zero recorded or flushed transactions, and the unified command surface active.

```quint
pure val initial: CommandStore = {
  docValue: 0,
  undoStack: List(),
  redoStack: List(),
  txSeq: 0,
  journalCount: 0,
  flushedJournalCount: 0,
  flushedDocValue: 0,
  lastActor: Person,
  lastCommand: CmdSetProperty,
  lastOutcome: OkOutcome,
  rejectedCount: 0,
  recoveredCount: 0,
  cmdSurfaceUnified: true
}
```

## Story: Execute all mutations through the shared command registry

> As a designer or an agent, I want every document change to execute as an
> atomic, permission-checked, provenance-recorded transaction through one
> shared command registry, so that locked objects and unauthorized commands are
> refused cleanly without partial mutations.

### Execute a permitted command on an unlocked target atomically

Both `Person` and `Agent` invoke the exact same `executeCommand` transition and
guard. When permitted and unlocked, the mutation applies atomically, pushes the
prior value onto `undoStack`, clears `redoStack`, assigns a fresh monotonic
`txSeq`, appends to the journal, and records actor provenance.

```quint
pure def canExecuteCommand(
  s: CommandStore,
  targetLocked: bool,
  permitted: bool,
  delta: int
): bool =
  not(targetLocked) and permitted and delta != 0

pure def executeCommand(
  s: CommandStore,
  actor: Actor,
  cmdKind: CommandKind,
  targetLocked: bool,
  permitted: bool,
  delta: int
): CommandStore =
  {
    ...s,
    docValue: s.docValue + delta,
    undoStack: s.undoStack.append(s.docValue),
    redoStack: List(),
    txSeq: s.txSeq + 1,
    journalCount: s.journalCount + 1,
    lastActor: actor,
    lastCommand: cmdKind,
    lastOutcome: OkOutcome
  }
```

### Refuse locked, denied, invalid, and unknown commands with zero document mutation

Commands targeting a locked object (`ErrFailed`), lacking permission
(`ErrDenied`), carrying invalid parameters (`ErrInvalid`), or naming an
unregistered command (`ErrUnknown`) leave the document, undo/redo stacks,
sequence counter, and journal completely unchanged.

```quint
pure def canRejectLockedCommand(s: CommandStore, targetLocked: bool): bool =
  targetLocked

pure def rejectLockedCommand(
  s: CommandStore,
  actor: Actor,
  cmdKind: CommandKind,
  targetLocked: bool
): CommandStore =
  {
    ...s,
    lastActor: actor,
    lastCommand: cmdKind,
    lastOutcome: ErrFailed,
    rejectedCount: s.rejectedCount + 1
  }

pure def canRejectDeniedCommand(s: CommandStore, permitted: bool): bool =
  not(permitted)

pure def rejectDeniedCommand(
  s: CommandStore,
  actor: Actor,
  cmdKind: CommandKind,
  permitted: bool
): CommandStore =
  {
    ...s,
    lastActor: actor,
    lastCommand: cmdKind,
    lastOutcome: ErrDenied,
    rejectedCount: s.rejectedCount + 1
  }

pure def canRejectInvalidCommand(s: CommandStore, validParams: bool): bool =
  not(validParams)

pure def rejectInvalidCommand(
  s: CommandStore,
  actor: Actor,
  cmdKind: CommandKind,
  validParams: bool
): CommandStore =
  {
    ...s,
    lastActor: actor,
    lastCommand: cmdKind,
    lastOutcome: ErrInvalid,
    rejectedCount: s.rejectedCount + 1
  }

pure def rejectUnknownCommand(s: CommandStore, actor: Actor): CommandStore =
  {
    ...s,
    lastActor: actor,
    lastOutcome: ErrUnknown,
    rejectedCount: s.rejectedCount + 1
  }
```

### Command surface stays unified and rejected commands never mutate state

The shared command surface remains unified across every state, executed
commands advance provenance and clear redo history, and every rejected command
preserves the document and stacks intact.

```quint
pure def alwaysCommandSurfaceUnified(s: CommandStore): bool =
  s.cmdSurfaceUnified == true

pure def alwaysRejectedCountNonNegative(s: CommandStore): bool =
  s.rejectedCount >= 0 and s.recoveredCount >= 0

pure def stepExecuteRecordsProvenanceAndClearsRedo(
  before: CommandStore,
  via: str,
  after: CommandStore
): bool =
  via == "executeCommand" implies (
    after.txSeq == before.txSeq + 1
      and after.journalCount == before.journalCount + 1
      and after.redoStack.length() == 0
      and after.undoStack.length() == before.undoStack.length() + 1
      and after.undoStack.nthOr(after.undoStack.length() - 1, 0) == before.docValue
      and after.lastOutcome == OkOutcome
  )

pure def stepRejectedCommandLeavesDocUnchanged(
  before: CommandStore,
  via: str,
  after: CommandStore
): bool =
  (via == "rejectLockedCommand"
    or via == "rejectDeniedCommand"
    or via == "rejectInvalidCommand"
    or via == "rejectUnknownCommand") implies (
      after.docValue == before.docValue
        and after.undoStack == before.undoStack
        and after.redoStack == before.redoStack
        and after.txSeq == before.txSeq
        and after.journalCount == before.journalCount
        and after.lastOutcome != OkOutcome
    )
```

### Both human and agent commands and refusals are reachable

Simulation demonstrates successful execution by both `Person` and `Agent` as
well as clean refusal of locked and unauthorized commands.

```quint
pure def sometimesPersonExecutedCommand(s: CommandStore): bool =
  s.txSeq > 0 and s.lastActor == Person and s.lastOutcome == OkOutcome

pure def sometimesAgentExecutedCommand(s: CommandStore): bool =
  s.txSeq > 0 and s.lastActor == Agent and s.lastOutcome == OkOutcome

pure def sometimesLockedCommandRefused(s: CommandStore): bool =
  s.rejectedCount > 0 and s.lastOutcome == ErrFailed

pure def sometimesDeniedCommandRefused(s: CommandStore): bool =
  s.rejectedCount > 0 and s.lastOutcome == ErrDenied
```

## Story: Undo and redo transactions losslessly

> As a designer, I want Undo to restore the exact prior document state and Redo
> to reapply the undone transaction losslessly without erasing journal history,
> so that every manual and agent edit is safely reversible.

### Undo pops the prior snapshot and pushes the current value to redo

When `undoStack` is non-empty, `undo` restores the exact top prior value,
removes it from `undoStack`, and records the undone value on `redoStack`.

```quint
pure def canUndo(s: CommandStore): bool =
  s.undoStack.length() > 0

pure def undo(s: CommandStore): CommandStore =
  val priorValue = s.undoStack.nthOr(s.undoStack.length() - 1, 0)
  {
    ...s,
    docValue: priorValue,
    undoStack: s.undoStack.removeAt(s.undoStack.length() - 1),
    redoStack: s.redoStack.append(s.docValue),
    lastOutcome: OkOutcome
  }
```

### Redo pops the undone snapshot and restores it onto undo

When `redoStack` is non-empty, `redo` restores the exact undone document value,
removes it from `redoStack`, and pushes the pre-redo value back onto
`undoStack`.

```quint
pure def canRedo(s: CommandStore): bool =
  s.redoStack.length() > 0

pure def redo(s: CommandStore): CommandStore =
  val nextValue = s.redoStack.nthOr(s.redoStack.length() - 1, 0)
  {
    ...s,
    docValue: nextValue,
    undoStack: s.undoStack.append(s.docValue),
    redoStack: s.redoStack.removeAt(s.redoStack.length() - 1),
    lastOutcome: OkOutcome
  }
```

### Undo and redo are exact inverses and preserve journal monotonicity

Every `undo` restores the exact previous value, every `redo` restores the exact
undone value, undo/redo stacks stay bounded by `txSeq`, and journal accounting
remains ordered (`0 <= flushedJournalCount <= journalCount <= txSeq`).

```quint
pure def stepUndoRestoresPrevious(
  before: CommandStore,
  via: str,
  after: CommandStore
): bool =
  via == "undo" implies (
    after.docValue == before.undoStack.nthOr(before.undoStack.length() - 1, 0)
      and after.undoStack.length() == before.undoStack.length() - 1
      and after.redoStack.length() == before.redoStack.length() + 1
      and after.redoStack.nthOr(after.redoStack.length() - 1, 0) == before.docValue
      and after.journalCount == before.journalCount
  )

pure def stepRedoRestoresUndone(
  before: CommandStore,
  via: str,
  after: CommandStore
): bool =
  via == "redo" implies (
    after.docValue == before.redoStack.nthOr(before.redoStack.length() - 1, 0)
      and after.redoStack.length() == before.redoStack.length() - 1
      and after.undoStack.length() == before.undoStack.length() + 1
      and after.undoStack.nthOr(after.undoStack.length() - 1, 0) == before.docValue
      and after.journalCount == before.journalCount
  )

pure def alwaysStacksBoundedByTransactions(s: CommandStore): bool =
  s.undoStack.length() + s.redoStack.length() <= s.txSeq

pure def alwaysJournalMonotonic(s: CommandStore): bool =
  0 <= s.flushedJournalCount
    and s.flushedJournalCount <= s.journalCount
    and s.journalCount <= s.txSeq

pure def lawUndoAfterExecuteRestoresValue(v: int, d: int): bool =
  val s0 = { ...initial, docValue: v }
  val s1 = executeCommand(s0, Person, CmdSetProperty, false, true, d)
  val s2 = undo(s1)
  s2.docValue == v

pure def lawRedoAfterUndoRestoresExecuted(v: int, d: int): bool =
  val s0 = { ...initial, docValue: v }
  val s1 = executeCommand(s0, Agent, CmdCreateNode, false, true, d)
  val s2 = undo(s1)
  val s3 = redo(s2)
  s3.docValue == v + d
```

### Undo leaving a redoable transaction is reachable

Simulation confirms that executed commands can be undone so that `redoStack`
becomes non-empty and ready for `redo`.

```quint
pure def sometimesUndoneWithRedoAvailable(s: CommandStore): bool =
  s.redoStack.length() > 0
```

## Story: Guarantee crash-safe autosave and bounded recovery

> As a designer, I want autosave flushes to persist acknowledged transactions
> durably and crash recovery to restore the latest flushed state without losing
> any acknowledged transaction, so that an unexpected shutdown never destroys
> saved work.

### Flush pending transactions and document state to durable autosave storage

`flushAutosave` persists all live journal entries (`journalCount`) and the
current `docValue` into the durable checkpoint (`flushedJournalCount`,
`flushedDocValue`).

```quint
pure def canFlushAutosave(s: CommandStore): bool =
  s.flushedJournalCount < s.journalCount or s.flushedDocValue != s.docValue

pure def flushAutosave(s: CommandStore): CommandStore =
  {
    ...s,
    flushedJournalCount: s.journalCount,
    flushedDocValue: s.docValue
  }
```

### Recover from a crash using the latest durable autosave journal

After a crash, `recoverFromCrash` restores `docValue` from `flushedDocValue`,
resets volatile in-memory undo/redo buffers, and truncates only unacknowledged
volatile tail entries while keeping every flushed journal transaction and never
reusing `txSeq`.

```quint
pure def canRecoverFromCrash(s: CommandStore): bool =
  s.flushedJournalCount > 0

pure def recoverFromCrash(s: CommandStore): CommandStore =
  {
    ...s,
    docValue: s.flushedDocValue,
    undoStack: List(),
    redoStack: List(),
    journalCount: s.flushedJournalCount,
    recoveredCount: s.recoveredCount + 1,
    lastOutcome: OkOutcome
  }
```

### Flushed journal transactions are never lost across normal steps or crash recovery

Every transition preserves or increases `flushedJournalCount` and `txSeq`, the
live journal never drops below the flushed journal count, and crash recovery
restores the exact flushed document value and flushed transaction count.

```quint
pure def alwaysFlushedNeverLost(s: CommandStore): bool =
  s.flushedJournalCount >= 0 and s.journalCount >= s.flushedJournalCount

pure def stepFlushedNeverDecreases(before: CommandStore, after: CommandStore): bool =
  after.flushedJournalCount >= before.flushedJournalCount
    and after.txSeq >= before.txSeq

pure def stepRecoverRestoresFlushedSnapshot(
  before: CommandStore,
  via: str,
  after: CommandStore
): bool =
  via == "recoverFromCrash" implies (
    after.docValue == before.flushedDocValue
      and after.journalCount == before.flushedJournalCount
      and after.flushedJournalCount == before.flushedJournalCount
      and after.undoStack.length() == 0
      and after.redoStack.length() == 0
  )
```

### Crash recovery after an autosave flush is reachable

Simulation confirms that commands can be executed, flushed to autosave, and
cleanly recovered after a simulated crash.

```quint
pure def sometimesFlushedAndRecovered(s: CommandStore): bool =
  s.recoveredCount > 0 and s.flushedJournalCount > 0
```
