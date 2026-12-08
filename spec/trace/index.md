# Traceability, Bidirectional Drift, and Verification Status

Persistent trace links connect design nodes, research evidence, user stories, VibeStack rules, code files, tests, checks, and agent runs across seven typed relations (`Specifies`, `Implements`, `Verifies`, `DerivedFrom`, `Instantiates`, `Binds`, and `EvidenceFor`). Each link stores content hashes of its endpoints so drift is detected in both directions, whether the designer edits a linked frame or code changes on disk, without ever silently deleting a link or overwriting creative work. Moving a linked object across pages changes only its parent page, leaving hashes untouched and links `LinkCurrent`. Finally, VibeStack rule verification statuses distinguish `RuleProved`, `RuleSimulated`, `RuleAssumed`, and `RuleFailing`: only `RuleProved` may ever be labeled verified, and only a human (`Person`) may sign off changed rules when no rule is failing.

## Domain

### Trace link relations, drift states, entity records, and rule statuses

`TraceStore` tracks linked endpoint entities in a map keyed by entity identifier (`1` for the design node endpoint, `2` for the linked code or specification target endpoint), persistent trace links in `links`, drift diagnostics, and the current VibeStack rule verification and human sign-off state.

```quint
type Relation =
  | Specifies
  | Implements
  | Verifies
  | DerivedFrom
  | Instantiates
  | Binds
  | EvidenceFor

type LinkState = LinkCurrent | LinkStale | LinkBroken

type RuleStatus = RuleProved | RuleSimulated | RuleAssumed | RuleFailing

type Actor = Person | Agent

type DriftCause = NoDrift | DesignDrift | CodeDrift | EndpointDeleted

type EntityRec = {
  contentHash: int,
  parentPage: int,
  present: bool,
}

type TraceLink = {
  id: int,
  fromId: int,
  toId: int,
  relation: Relation,
  recordedFromHash: int,
  recordedToHash: int,
  linkState: LinkState,
}

type TraceStore = {
  entities: int -> EntityRec,
  links: List[TraceLink],
  nextLinkId: int,
  driftCause: DriftCause,
  reconciledCount: int,
  ruleStatus: RuleStatus,
  rulesChanged: bool,
  rulesSignedOff: bool,
}

pure val designEntityId: int = 1
pure val targetEntityId: int = 2

pure val missingEntity: EntityRec = { contentHash: 0, parentPage: 0, present: false }

pure val initial: TraceStore = {
  entities: Map(
    1 -> { contentHash: 1, parentPage: 1, present: true },
    2 -> { contentHash: 1, parentPage: 2, present: true }
  ),
  links: List(),
  nextLinkId: 1,
  driftCause: NoDrift,
  reconciledCount: 0,
  ruleStatus: RuleSimulated,
  rulesChanged: true,
  rulesSignedOff: false,
}
```

### Total entity lookups and hash-based link state computation

Every endpoint lookup uses `getOr` against `missingEntity`. A link is `LinkBroken` whenever either endpoint is missing, `LinkStale` whenever both endpoints exist and either live content hash differs from its recorded hash, and `LinkCurrent` when both endpoints exist and match their recorded hashes.

```quint
pure def entityOf(s: TraceStore, eid: int): EntityRec =
  s.entities.getOr(eid, missingEntity)

pure def designHash(s: TraceStore): int =
  entityOf(s, designEntityId).contentHash

pure def codeHash(s: TraceStore): int =
  entityOf(s, targetEntityId).contentHash

pure def designExists(s: TraceStore): bool =
  entityOf(s, designEntityId).present

pure def targetExists(s: TraceStore): bool =
  entityOf(s, targetEntityId).present

pure def computeLinkState(fromEnt: EntityRec, toEnt: EntityRec, recordedFrom: int, recordedTo: int): LinkState =
  if (not(fromEnt.present) or not(toEnt.present)) LinkBroken
  else if (fromEnt.contentHash != recordedFrom or toEnt.contentHash != recordedTo) LinkStale
  else LinkCurrent

pure def refreshLink(entities: int -> EntityRec, lnk: TraceLink): TraceLink =
  val fromEnt = entities.getOr(lnk.fromId, missingEntity)
  val toEnt = entities.getOr(lnk.toId, missingEntity)
  { ...lnk, linkState: computeLinkState(fromEnt, toEnt, lnk.recordedFromHash, lnk.recordedToHash) }
```

## Story: Maintain persistent trace links across design, stories, rules, and code

> As a designer and engineer working in one project, I want persistent typed trace links that record endpoint content hashes and survive page reorganization without ever being silently deleted, so that relationships stay auditable.

### A persistent trace link records both endpoints and their live content hashes

When both endpoints exist, a link of any of the seven relations can be created in `LinkCurrent` state capturing the current `contentHash` of each endpoint.

```quint
pure def canCreateLink(s: TraceStore): bool =
  designExists(s) and targetExists(s)

pure def createLink(s: TraceStore, relation: Relation): TraceStore =
  val fromEnt = entityOf(s, designEntityId)
  val toEnt = entityOf(s, targetEntityId)
  val lnk = {
    id: s.nextLinkId,
    fromId: designEntityId,
    toId: targetEntityId,
    relation: relation,
    recordedFromHash: fromEnt.contentHash,
    recordedToHash: toEnt.contentHash,
    linkState: LinkCurrent,
  }
  {
    ...s,
    links: s.links.append(lnk),
    nextLinkId: s.nextLinkId + 1,
  }
```

### Moving a linked object across pages preserves hashes and keeps links current

Moving the design object updates only its `parentPage`; content hashes and presence stay identical, so every trace link preserves its exact state and `LinkCurrent` links stay `LinkCurrent`.

```quint
pure def canMoveLinkedObject(s: TraceStore): bool =
  designExists(s)

pure def moveLinkedObject(s: TraceStore): TraceStore =
  val d = entityOf(s, designEntityId)
  val movedEnt = { ...d, parentPage: d.parentPage + 1 }
  {
    ...s,
    entities: s.entities.put(designEntityId, movedEnt),
  }

pure def stepMovePreservesLinkStates(before: TraceStore, via: str, after: TraceStore): bool =
  via == "moveLinkedObject" implies and {
    designHash(after) == designHash(before),
    codeHash(after) == codeHash(before),
    after.links == before.links,
  }
```

### Trace links are never silently deleted

Every allocated trace link remains stored in `links` and the link count never shrinks across any transition.

```quint
pure def alwaysLinksNeverDeleted(s: TraceStore): bool =
  s.nextLinkId >= 1 and s.links.length() == s.nextLinkId - 1

pure def stepLinksNeverDeleted(before: TraceStore, after: TraceStore): bool =
  after.links.length() >= before.links.length() and after.nextLinkId >= before.nextLinkId
```

### Tracked endpoints and recorded hashes remain well-formed

Both canonical endpoints remain registered in `entities` with positive monotonic hashes, and every link's recorded hashes never exceed the live endpoint hashes.

```quint
pure def alwaysEntitiesWellFormed(s: TraceStore): bool = and {
  s.entities.keys().contains(designEntityId),
  s.entities.keys().contains(targetEntityId),
  designHash(s) >= 1,
  codeHash(s) >= 1,
  s.links.every(lnk =>
    lnk.fromId == designEntityId
      and lnk.toId == targetEntityId
      and lnk.recordedFromHash >= 1
      and lnk.recordedFromHash <= designHash(s)
      and lnk.recordedToHash >= 1
      and lnk.recordedToHash <= codeHash(s)
  ),
}
```

## Story: Detect bidirectional drift without overwriting creative work

> As a designer, I want edits to either a linked design node or linked code to flag drift explicitly as `LinkStale` without overwriting my creative work, deletions to flag `LinkBroken` without dropping links, and only my explicit acceptance to reconcile hashes back to `LinkCurrent`.

### Editing a linked design node marks current links stale

Editing the design node advances its `contentHash` and refreshes every link so live links transition from `LinkCurrent` to `LinkStale`.

```quint
pure def canEditDesignNode(s: TraceStore): bool =
  designExists(s)

pure def editDesignNode(s: TraceStore): TraceStore =
  val d = entityOf(s, designEntityId)
  val edited = { ...d, contentHash: d.contentHash + 1 }
  val nextEntities = s.entities.put(designEntityId, edited)
  {
    ...s,
    entities: nextEntities,
    links: s.links.listMap(lnk => refreshLink(nextEntities, lnk)),
    driftCause: DesignDrift,
  }
```

### Editing linked code marks current links stale without overwriting creative work

Editing the linked code target advances `codeHash` and marks live links `LinkStale`, while strictly leaving the design node and its `designHash` untouched.

```quint
pure def canEditLinkedCode(s: TraceStore): bool =
  targetExists(s)

pure def editLinkedCode(s: TraceStore): TraceStore =
  val c = entityOf(s, targetEntityId)
  val edited = { ...c, contentHash: c.contentHash + 1 }
  val nextEntities = s.entities.put(targetEntityId, edited)
  {
    ...s,
    entities: nextEntities,
    links: s.links.listMap(lnk => refreshLink(nextEntities, lnk)),
    driftCause: CodeDrift,
  }

pure def stepCodeEditNeverOverwritesDesign(before: TraceStore, via: str, after: TraceStore): bool =
  via == "editLinkedCode" implies and {
    designHash(after) == designHash(before),
    entityOf(after, designEntityId) == entityOf(before, designEntityId),
  }
```

### Deleting a linked endpoint marks links broken instead of removing them

Deleting the target endpoint sets its `present` flag to `false` and transitions every affected link to `LinkBroken` without deleting the link record.

```quint
pure def canDeleteTargetEndpoint(s: TraceStore): bool =
  targetExists(s)

pure def deleteTargetEndpoint(s: TraceStore): TraceStore =
  val c = entityOf(s, targetEntityId)
  val deleted = { ...c, present: false }
  val nextEntities = s.entities.put(targetEntityId, deleted)
  {
    ...s,
    entities: nextEntities,
    links: s.links.listMap(lnk => refreshLink(nextEntities, lnk)),
    driftCause: EndpointDeleted,
  }
```

### Human acceptance reconciles stale links when both endpoints exist

Only a human (`Person`) can accept reconciliation of stale links, and only while both endpoints still exist; acceptance synchronizes recorded hashes to the current live hashes and restores `LinkCurrent`.

```quint
pure def canAcceptReconciliation(s: TraceStore, by: Actor): bool =
  by == Person
    and designExists(s)
    and targetExists(s)
    and s.links.some(lnk => lnk.linkState == LinkStale)

pure def acceptReconciliation(s: TraceStore, by: Actor): TraceStore =
  val dHash = designHash(s)
  val cHash = codeHash(s)
  {
    ...s,
    links: s.links.listMap(lnk => {
      ...lnk,
      recordedFromHash: dHash,
      recordedToHash: cHash,
      linkState: LinkCurrent,
    }),
    driftCause: NoDrift,
    reconciledCount: s.reconciledCount + 1,
  }
```

### Any link with a missing endpoint is always broken

Whenever either linked endpoint ceases to exist, the link's state must be `LinkBroken`.

```quint
pure def alwaysBrokenWhenEndpointMissing(s: TraceStore): bool =
  s.links.every(lnk =>
    (not(entityOf(s, lnk.fromId).present) or not(entityOf(s, lnk.toId).present))
      implies lnk.linkState == LinkBroken
  )
```

### Any live link whose endpoint hash differs from its recorded hash is always stale

Whenever both linked endpoints exist and either live content hash differs from its recorded hash, the link's state must be `LinkStale`, and every link state always equals its hash-computed state.

```quint
pure def alwaysStaleWhenHashDiffers(s: TraceStore): bool =
  s.links.every(lnk =>
    (entityOf(s, lnk.fromId).present
      and entityOf(s, lnk.toId).present
      and (entityOf(s, lnk.fromId).contentHash != lnk.recordedFromHash
        or entityOf(s, lnk.toId).contentHash != lnk.recordedToHash))
      implies lnk.linkState == LinkStale
  )

pure def alwaysLinkStateMatchesEndpoints(s: TraceStore): bool =
  s.links.every(lnk =>
    lnk.linkState == computeLinkState(
      entityOf(s, lnk.fromId),
      entityOf(s, lnk.toId),
      lnk.recordedFromHash,
      lnk.recordedToHash
    )
  )
```

### Design drift, code drift, broken endpoints, and human reconciliation are all reachable

All bidirectional drift outcomes and human reconciliation back to `LinkCurrent` are reachable from the initial state.

```quint
pure def sometimesStaleFromDesignEdit(s: TraceStore): bool =
  s.driftCause == DesignDrift and s.links.some(lnk => lnk.linkState == LinkStale)

pure def sometimesStaleFromCodeEdit(s: TraceStore): bool =
  s.driftCause == CodeDrift and s.links.some(lnk => lnk.linkState == LinkStale)

pure def sometimesBrokenOnDeletedEndpoint(s: TraceStore): bool =
  not(targetExists(s)) and s.links.some(lnk => lnk.linkState == LinkBroken)

pure def sometimesCurrentAfterReconciliation(s: TraceStore): bool =
  s.reconciledCount > 0 and s.links.length() > 0 and s.links.every(lnk => lnk.linkState == LinkCurrent)

pure val eval_witness_sometimesCurrentAfterReconciliation = (
  ("createLink", Implements, Person),
  ("editDesignNode", Person),
  ("acceptReconciliation", Person)
)
```

## Story: Report truthful VibeStack rule statuses and human sign-off

> As a person reviewing a VibeStack check verdict, I want each rule's verification status reported truthfully as proved, simulated, assumed, or failing, never labeling simulated or assumed rules as verified, and I want only a person to sign off changed non-failing rules.

### Only proved rules may be labeled verified

The verification-badge predicate `mayLabelVerified` (named without the `can*` transition-guard prefix) returns `true` strictly for `RuleProved` and `false` for `RuleSimulated`, `RuleAssumed`, and `RuleFailing`.

```quint
pure def mayLabelVerified(rs: RuleStatus): bool =
  rs == RuleProved

pure def lawOnlyProvedIsVerified(rs: RuleStatus): bool = and {
  mayLabelVerified(rs) iff (rs == RuleProved),
  not(mayLabelVerified(RuleSimulated)),
  not(mayLabelVerified(RuleAssumed)),
  not(mayLabelVerified(RuleFailing)),
}
```

### Updating a rule status records the check result and requires fresh sign-off

Whenever VibeStack reports a new rule verification status, `rulesChanged` becomes `true` and any previous sign-off is cleared until a person reviews and signs off again.

```quint
pure def updateRuleStatus(s: TraceStore, nextStatus: RuleStatus): TraceStore = {
  ...s,
  ruleStatus: nextStatus,
  rulesChanged: true,
  rulesSignedOff: false,
}
```

### Only a person can sign off changed rules, and never while a rule is failing

Signing off changed rules requires `by == Person` (refusing `Agent`), pending rule changes (`rulesChanged`), and no failing rule (`ruleStatus != RuleFailing`).

```quint
pure def canHumanSignOffRules(s: TraceStore, by: Actor): bool =
  by == Person and s.rulesChanged and s.ruleStatus != RuleFailing

pure def humanSignOffRules(s: TraceStore, by: Actor): TraceStore = {
  ...s,
  rulesChanged: false,
  rulesSignedOff: true,
}

pure def alwaysSignedOffRulesNotFailing(s: TraceStore): bool =
  s.rulesSignedOff implies s.ruleStatus != RuleFailing

pure def stepOnlyHumanSignsOffRules(before: TraceStore, via: str, after: TraceStore): bool =
  (not(before.rulesSignedOff) and after.rulesSignedOff)
    implies (via == "humanSignOffRules" and before.ruleStatus != RuleFailing)
```

### Proved rules can reach human sign-off

A run can reach a human-signed-off state where the rule status is `RuleProved` and truthfully eligible to be labeled verified.

```quint
pure def sometimesProvedRulesSignedOff(s: TraceStore): bool =
  s.rulesSignedOff and s.ruleStatus == RuleProved and mayLabelVerified(s.ruleStatus)
```
