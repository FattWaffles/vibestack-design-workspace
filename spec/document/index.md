# Unified Document, Project Explorer, and Research Continuity

Every workspace preset (Research, Graphic design, Illustration, UI design, Design systems, Prototyping, Motion graphics, Compositing, Procedural design, Development, and Testing) edits one canonical project document with a single flat object schema. Folders and pages organize work in the Project Explorer without imposing incompatible file formats. Every folder, page, and object receives a strictly monotonic persistent identifier that is never reused even after retirement: moving an object across pages keeps its identifier and content hash intact, whereas copying an object allocates a fresh identifier, records `derivedFrom` provenance, and preserves editability. Research evidence objects carry explicit `Observed` or `Inferred` epistemic marks (with agent-authored findings required to be marked `Inferred`) and always require a source citation so sourceless agent findings are strictly refused.

## Domain

### Unified page kinds, node kinds, epistemic marks, and document state

A project document holds folders, pages of any `PageKind`, and unified objects of any `NodeKind` in a single canonical schema, alongside a strictly monotonic `nextId` counter and a ledger of retired identifiers.

```quint
type PageKind = ResearchPage | DesignPage | MotionPage | PrototypePage

type NodeKind =
  | FrameNode
  | PathNode
  | TextNode
  | StickyNode
  | EvidenceNode
  | ComponentNode
  | CompositionNode
  | GraphNode

type EpistemicMark = Observed | Inferred

type Actor = Person | Agent

type PageRec = {
  id: int,
  folderId: int,
  pageKind: PageKind,
}

type DocObject = {
  id: int,
  pageId: int,
  kind: NodeKind,
  contentHash: int,
  editable: bool,
  derivedFrom: int,
  hasSource: bool,
  epistemic: EpistemicMark,
  author: Actor,
  live: bool,
}

type Document = {
  nextId: int,
  folderIds: List[int],
  pageIds: List[int],
  pages: int -> PageRec,
  objectIds: List[int],
  objects: int -> DocObject,
  retiredIds: List[int],
}

pure val initial: Document = {
  nextId: 1,
  folderIds: List(),
  pageIds: List(),
  pages: Map(),
  objectIds: List(),
  objects: Map(),
  retiredIds: List(),
}
```

### Safe lookups and simulator domain values

Every map lookup is total via `getOr` against explicit sentinel records, and the simulator samples concrete identifier values covering folders, pages, objects, and copy/move targets.

```quint
pure val noPage: PageRec = { id: 0, folderId: 0, pageKind: ResearchPage }

pure val noObject: DocObject = {
  id: 0,
  pageId: 0,
  kind: FrameNode,
  contentHash: 0,
  editable: false,
  derivedFrom: 0,
  hasSource: false,
  epistemic: Observed,
  author: Person,
  live: false,
}

pure def pageAt(s: Document, pid: int): PageRec = s.pages.getOr(pid, noPage)

pure def objectAt(s: Document, oid: int): DocObject = s.objects.getOr(oid, noObject)

pure val folderIdValues = Set(1, 2)
pure val pageIdValues = Set(2, 3, 4, 5)
pure val targetPageIdValues = Set(2, 3, 4, 5)
pure val objIdValues = Set(3, 4, 5, 6, 7)
```

## Story: Organize folders, pages, and unified objects with persistent IDs

> As a designer, I want to organize folders, pages, and creative, motion, node, and research objects inside one unified document format with persistent never-reused identifiers, so that work flows across presets without export or conversion.

### Folders allocate fresh persistent identifiers

Creating a folder in the Project Explorer claims `nextId` and advances the counter.

```quint
pure def createFolder(s: Document): Document =
  val fid = s.nextId
  {
    ...s,
    nextId: fid + 1,
    folderIds: s.folderIds.append(fid),
  }
```

### Pages belong to existing folders and carry a page kind

A page is created inside an existing folder with any `PageKind` convention (`ResearchPage`, `DesignPage`, `MotionPage`, or `PrototypePage`) and receives a fresh persistent identifier.

```quint
pure def canCreatePage(s: Document, folderId: int): bool =
  s.folderIds.includes(folderId)

pure def createPage(s: Document, folderId: int, pageKind: PageKind): Document =
  val pid = s.nextId
  val rec = { id: pid, folderId: folderId, pageKind: pageKind }
  {
    ...s,
    nextId: pid + 1,
    pageIds: s.pageIds.append(pid),
    pages: s.pages.put(pid, rec),
  }
```

### Any non-evidence object kind can be created on any page

Frames, vector paths, text, sticky notes, components, motion compositions, and procedural node graphs share one unified object table and can be created on any existing page regardless of its `PageKind`. Evidence objects must be created through `addEvidence` so source citation and epistemic marking are enforced.

```quint
pure def canCreateObject(s: Document, pageId: int, kind: NodeKind): bool =
  s.pageIds.includes(pageId) and kind != EvidenceNode

pure def createObject(s: Document, pageId: int, kind: NodeKind): Document =
  val oid = s.nextId
  val obj = {
    id: oid,
    pageId: pageId,
    kind: kind,
    contentHash: oid * 10 + 1,
    editable: true,
    derivedFrom: 0,
    hasSource: false,
    epistemic: Observed,
    author: Person,
    live: true,
  }
  {
    ...s,
    nextId: oid + 1,
    objectIds: s.objectIds.append(oid),
    objects: s.objects.put(oid, obj),
  }
```

### Retiring an object records its identifier without reusing it

Deleting or retiring an object marks it non-live and appends its identifier to `retiredIds` while preserving monotonic identifier allocation.

```quint
pure def canRetireObject(s: Document, objId: int): bool =
  s.objectIds.includes(objId) and s.objects.keys().contains(objId) and objectAt(s, objId).live

pure def retireObject(s: Document, objId: int): Document =
  val obj = objectAt(s, objId)
  {
    ...s,
    objects: s.objects.put(objId, { ...obj, live: false }),
    retiredIds: s.retiredIds.append(objId),
  }
```

### Moving an object to another page keeps its identifier and content hash

Moving a live object onto a different existing page updates only its `pageId`, keeping its persistent `id`, `contentHash`, provenance, and editability untouched.

```quint
pure def canMoveObjectToPage(s: Document, objId: int, targetPageId: int): bool =
  s.objectIds.includes(objId)
    and s.objects.keys().contains(objId)
    and objectAt(s, objId).live
    and s.pageIds.includes(targetPageId)
    and objectAt(s, objId).pageId != targetPageId

pure def moveObjectToPage(s: Document, objId: int, targetPageId: int): Document =
  val obj = objectAt(s, objId)
  {
    ...s,
    objects: s.objects.put(objId, { ...obj, pageId: targetPageId }),
  }
```

### Copying an object to another page allocates a fresh identifier and keeps it editable

Copying a live object onto any existing page allocates `nextId` for the copy, records `derivedFrom: objId`, leaves the original untouched, and guarantees the copy remains editable rather than flattened.

```quint
pure def canCopyObjectToPage(s: Document, objId: int, targetPageId: int): bool =
  s.objectIds.includes(objId)
    and s.objects.keys().contains(objId)
    and objectAt(s, objId).live
    and s.pageIds.includes(targetPageId)

pure def copyObjectToPage(s: Document, objId: int, targetPageId: int): Document =
  val src = objectAt(s, objId)
  val freshId = s.nextId
  val copied = {
    ...src,
    id: freshId,
    pageId: targetPageId,
    editable: true,
    derivedFrom: objId,
    live: true,
  }
  {
    ...s,
    nextId: freshId + 1,
    objectIds: s.objectIds.append(freshId),
    objects: s.objects.put(freshId, copied),
  }
```

### Persistent identifiers are strictly monotonic and never reused

`nextId` starts at 1, never decreases, and stays strictly greater than every folder, page, live object, and retired identifier ever issued.

```quint
pure def alwaysIdsNeverReused(s: Document): bool = and {
  s.nextId >= 1,
  s.folderIds.every(id => id >= 1 and id < s.nextId),
  s.pageIds.every(id => id >= 1 and id < s.nextId),
  s.objectIds.every(id => id >= 1 and id < s.nextId),
  s.retiredIds.every(id => id >= 1 and id < s.nextId),
}

pure def stepNextIdMonotonic(before: Document, after: Document): bool =
  after.nextId >= before.nextId
```

### Every page and object conforms to one unified document schema

Every page references an existing folder and every object resides in the unified `objects` map on a valid page regardless of `PageKind`.

```quint
pure def alwaysUnifiedSchema(s: Document): bool = and {
  s.pageIds.every(pid =>
    s.pages.keys().contains(pid)
      and pageAt(s, pid).id == pid
      and s.folderIds.includes(pageAt(s, pid).folderId)
  ),
  s.objectIds.every(oid =>
    s.objects.keys().contains(oid)
      and objectAt(s, oid).id == oid
      and s.pageIds.includes(objectAt(s, oid).pageId)
  ),
}
```

### Copied objects always remain editable

Copying research or design objects across pages never flattens them into uneditable rasters.

```quint
pure def alwaysCopiedObjectsEditable(s: Document): bool =
  s.objectIds.every(oid => objectAt(s, oid).derivedFrom != 0 implies objectAt(s, oid).editable)
```

## Story: Capture research evidence with provenance and epistemic marks

> As a researcher or product designer, I want every captured research evidence item to declare whether it is `Observed` or `Inferred` and carry a verifiable source citation, so that ungrounded agent claims cannot enter the document.

### Evidence requires a source citation and epistemic mark; sourceless agent findings are refused

Both people and agents may capture evidence on any page, but `canAddEvidence` requires `hasSource == true` and requires agent-authored evidence to carry `mark == Inferred` (human authors may record either `Observed` or `Inferred`). An agent finding without a source (`hasSource == false`) or claiming `Observed` without human authorship is unconditionally refused.

```quint
pure def evidenceInputValid(actor: Actor, hasSource: bool, mark: EpistemicMark): bool =
  hasSource and (actor == Agent implies mark == Inferred)

pure def canAddEvidence(s: Document, pageId: int, actor: Actor, hasSource: bool, mark: EpistemicMark): bool =
  s.pageIds.includes(pageId) and evidenceInputValid(actor, hasSource, mark)

pure def addEvidence(s: Document, pageId: int, actor: Actor, hasSource: bool, mark: EpistemicMark): Document =
  val oid = s.nextId
  val ev = {
    id: oid,
    pageId: pageId,
    kind: EvidenceNode,
    contentHash: oid * 10 + 2,
    editable: true,
    derivedFrom: 0,
    hasSource: true,
    epistemic: if (actor == Agent) Inferred else mark,
    author: actor,
    live: true,
  }
  {
    ...s,
    nextId: oid + 1,
    objectIds: s.objectIds.append(oid),
    objects: s.objects.put(oid, ev),
  }

pure def lawSourcelessAgentFindingRefused(actor: Actor, hasSource: bool, mark: EpistemicMark): bool = and {
  evidenceInputValid(actor, hasSource, mark) implies hasSource,
  not(evidenceInputValid(Agent, false, mark)),
  evidenceInputValid(Agent, hasSource, mark) implies mark == Inferred,
}
```

### Every evidence object carries a source citation

No `EvidenceNode` can ever exist in the document without `hasSource == true`, and every agent-authored `EvidenceNode` carries `epistemic == Inferred`, including after moves or copies.

```quint
pure def alwaysEvidenceHasSource(s: Document): bool =
  s.objectIds.every(oid =>
    objectAt(s, oid).kind == EvidenceNode
      implies (objectAt(s, oid).hasSource and (objectAt(s, oid).author == Agent implies objectAt(s, oid).epistemic == Inferred))
  )
```

### Every copied object records provenance to an earlier object

Whenever `derivedFrom` is set on an object, it names an earlier persistent object identifier already present in the document.

```quint
pure def alwaysCopyRecordsProvenance(s: Document): bool =
  s.objectIds.every(oid =>
    objectAt(s, oid).derivedFrom != 0
      implies (s.objectIds.includes(objectAt(s, oid).derivedFrom) and objectAt(s, oid).derivedFrom < oid)
  )
```

### Sourced agent evidence with epistemic marks is reachable

An agent can add a sourced `Inferred` or `Observed` evidence object onto a research page.

```quint
pure def sometimesAgentEvidenceCaptured(s: Document): bool =
  s.objectIds.some(oid =>
    objectAt(s, oid).kind == EvidenceNode
      and objectAt(s, oid).author == Agent
      and objectAt(s, oid).hasSource
      and objectAt(s, oid).epistemic == Inferred
  )

pure val eval_witness_sometimesAgentEvidenceCaptured = (
  "createFolder",
  ("createPage", 1, ResearchPage),
  ("addEvidence", 2, Agent, true, Inferred)
)
```

## Story: Preserve cross-page continuity on move and copy

> As a designer moving from research to interface design, I want moving an object to keep its identity for trace links and copying an object to mint a fresh editable object with provenance, so that continuity holds across pages.

### Moving an object preserves its persistent identifier and content hash

A `moveObjectToPage` step allocates no new identifier, changes no object's `id`, `contentHash`, `kind`, or `derivedFrom`, and leaves the list of object identifiers unchanged.

```quint
pure def stepMoveKeepsId(before: Document, via: str, after: Document): bool =
  via == "moveObjectToPage" implies and {
    after.nextId == before.nextId,
    after.objectIds == before.objectIds,
    before.objectIds.every(oid =>
      objectAt(after, oid).id == objectAt(before, oid).id
        and objectAt(after, oid).contentHash == objectAt(before, oid).contentHash
        and objectAt(after, oid).kind == objectAt(before, oid).kind
        and objectAt(after, oid).derivedFrom == objectAt(before, oid).derivedFrom
    ),
  }
```

### Copying an object allocates a fresh identifier, records provenance, and leaves originals untouched

A `copyObjectToPage` step advances `nextId` by 1, appends a brand-new identifier never previously in `objectIds`, records a valid `derivedFrom` pointer, keeps the copy editable, and leaves every pre-existing object unmodified.

```quint
pure def stepCopyAllocatesFreshId(before: Document, via: str, after: Document): bool =
  via == "copyObjectToPage" implies and {
    after.nextId == before.nextId + 1,
    after.objectIds.length() == before.objectIds.length() + 1,
    not(before.objectIds.includes(before.nextId)),
    after.objectIds.includes(before.nextId),
    objectAt(after, before.nextId).id == before.nextId,
    objectAt(after, before.nextId).derivedFrom != 0,
    before.objectIds.includes(objectAt(after, before.nextId).derivedFrom),
    objectAt(after, before.nextId).editable,
    before.objectIds.every(oid => objectAt(after, oid) == objectAt(before, oid)),
  }
```

### Research objects can be copied onto a design page with provenance and editability intact

A research object created on a `ResearchPage` can be copied onto a `DesignPage` where it stays editable and carries `derivedFrom` pointing back to its research source.

```quint
pure def sometimesResearchCopiedToDesign(s: Document): bool =
  s.objectIds.some(oid =>
    objectAt(s, oid).derivedFrom != 0
      and objectAt(s, oid).editable
      and pageAt(s, objectAt(s, oid).pageId).pageKind == DesignPage
      and pageAt(s, objectAt(s, objectAt(s, oid).derivedFrom).pageId).pageKind == ResearchPage
  )

pure val eval_witness_sometimesResearchCopiedToDesign = (
  "createFolder",
  ("createPage", 1, ResearchPage),
  ("createPage", 1, DesignPage),
  ("addEvidence", 2, Agent, true, Inferred),
  ("copyObjectToPage", 4, 3)
)
```

### Objects can be moved across pages and retired without reusing identifiers

Both cross-page moves and object retirement are reachable while keeping every retired identifier strictly below `nextId`.

```quint
pure def sometimesRetiredObjectRecorded(s: Document): bool =
  s.retiredIds.length() > 0 and s.retiredIds.every(id => id < s.nextId)

pure val eval_witness_canMoveObjectToPage = (
  "createFolder",
  ("createPage", 1, ResearchPage),
  ("createPage", 1, DesignPage),
  ("createObject", 2, FrameNode),
  ("moveObjectToPage", 4, 3)
)

pure val eval_witness_sometimesRetiredObjectRecorded = (
  "createFolder",
  ("createPage", 1, DesignPage),
  ("createObject", 2, StickyNode),
  ("retireObject", 3)
)
```
