// Phase 0 probe: one command registry for people and agents.
// Every change is a validated command that returns operations. The store applies them as one
// transaction, records who did it, and can undo it. There is no second editing path.
import { z } from "zod";
import { type DocT, type Op, type Id, type NodeT, type ChannelT, Node, applyOp, affectedIds, newId, descendants, contentHash } from "./doc.ts";
import { findChannel, resolve, type Stage } from "./motion.ts";
import { validateGraph, GraphRuntime, NODE_TYPES } from "./graph.ts";
import { parse } from "./expr.ts";

export type Origin = { by: "person" | "agent"; agent?: string; run?: Id; grants: string[] };
export type Tx = { id: Id; seq: number; command: string; commandVersion: number; origin: { by: string; agent?: string; run?: Id }; ops: Op[]; inverse: Op[]; affected: Id[] };
export type Result =
  | { ok: true; tx: Tx | null; affected: Id[]; value?: unknown; warnings: string[] }
  | { ok: false; error: { code: "unknown_command" | "invalid_params" | "denied" | "failed"; message: string } };
type Out = { ops: Op[]; value?: unknown; warnings?: string[] };
type Def<P> = { id: string; version: number; title: string; params: z.ZodType<P>; permission: string; run: (doc: DocT, p: P, origin: Origin) => Out };

const registry = new Map<string, Def<any>>();
const define = <P>(def: Def<P>) => { registry.set(def.id, def); };
export const listCommands = () => [...registry.values()].map((d) => ({ id: d.id, version: d.version, title: d.title, permission: d.permission, params: z.toJSONSchema(d.params) }));

export class Store {
  doc: DocT;
  log: Tx[] = [];
  undoStack: Tx[] = [];
  redoStack: Tx[] = [];
  history = new Map<Id, Id[]>(); // object-level history: node id -> transaction ids
  private seq = 0;
  constructor(doc: DocT) { this.doc = doc; }

  dispatch(command: string, params: unknown, origin: Origin): Result {
    const def = registry.get(command);
    if (!def) return { ok: false, error: { code: "unknown_command", message: command } };
    const parsed = def.params.safeParse(params);
    if (!parsed.success) return { ok: false, error: { code: "invalid_params", message: z.prettifyError(parsed.error) } };
    if (!origin.grants.includes(def.permission) && !origin.grants.includes("*")) return { ok: false, error: { code: "denied", message: `${command} needs the permission ${def.permission}` } };
    let out: Out;
    try { out = def.run(this.doc, parsed.data, origin); } catch (e) { return { ok: false, error: { code: "failed", message: (e as Error).message } }; }
    const inverse: Op[] = [];
    try { for (const op of out.ops) inverse.push(applyOp(this.doc, op)); }
    catch (e) { for (const inv of inverse.reverse()) applyOp(this.doc, inv); return { ok: false, error: { code: "failed", message: (e as Error).message } }; }
    if (!out.ops.length) return { ok: true, tx: null, affected: [], value: out.value, warnings: out.warnings ?? [] };
    const tx: Tx = { id: newId("tx"), seq: ++this.seq, command, commandVersion: def.version, origin: { by: origin.by, agent: origin.agent, run: origin.run }, ops: out.ops, inverse, affected: affectedIds(out.ops) };
    this.log.push(tx); this.undoStack.push(tx); this.redoStack = [];
    for (const id of tx.affected) this.history.set(id, [...(this.history.get(id) ?? []), tx.id]);
    return { ok: true, tx, affected: tx.affected, value: out.value, warnings: out.warnings ?? [] };
  }
  undo(): boolean {
    const tx = this.undoStack.pop();
    if (!tx) return false;
    for (const inv of [...tx.inverse].reverse()) applyOp(this.doc, inv);
    this.redoStack.push(tx);
    return true;
  }
  redo(): boolean {
    const tx = this.redoStack.pop();
    if (!tx) return false;
    for (const op of tx.ops) applyOp(this.doc, op);
    this.undoStack.push(tx);
    return true;
  }
}

const IdS = z.string();
const blank = (origin: Origin) => ({ children: [] as Id[], transform: [1, 0, 0, 1, 0, 0], opacity: 1, visible: true, locked: false, provenance: { by: origin.by, ...(origin.run ? { run: origin.run } : {}) } });
const endIndex = (doc: DocT, parent: Id | null) => (parent === null ? doc.roots.length : (doc.nodes[parent]?.children.length ?? 0));
const Endpoint = z.strictObject({ type: z.enum(["node", "story", "rule", "code", "test", "check", "run", "evidence"]), id: z.string() });
const channelOp = (ch: ChannelT): Op => ({ t: "table", table: "channels", id: ch.id, value: ch });
const channelFor = (doc: DocT, target: Id, property: string, timeline: Id | null): ChannelT => {
  if (!doc.nodes[target]) throw new Error(`no such node ${target}`);
  return structuredClone(findChannel(doc, target, property, timeline)) ?? { id: newId("ch"), target, property, timeline };
};

define({ id: "page.create", version: 1, title: "New Page", permission: "document.edit",
  params: z.strictObject({ name: z.string().min(1), folder: z.array(z.string()) }),
  run: (doc, p, o) => { const id = newId("page"); return { ops: [{ t: "create", index: doc.roots.length, node: { ...blank(o), id, kind: "page", name: p.name, parent: null, folder: p.folder } }], value: id }; } });

define({ id: "node.create", version: 1, title: "Create Object", permission: "document.edit",
  params: z.strictObject({ parent: IdS, index: z.number().int().optional(), node: z.record(z.string(), z.unknown()) }),
  run: (doc, p, o) => {
    const node = Node.parse({ ...blank(o), ...p.node, id: newId(String(p.node.kind)), parent: p.parent });
    if (!doc.nodes[p.parent]) throw new Error(`no such parent ${p.parent}`);
    return { ops: [{ t: "create", node, index: p.index ?? endIndex(doc, p.parent) }], value: node.id };
  } });

define({ id: "node.setProperty", version: 1, title: "Set Property", permission: "document.edit",
  params: z.strictObject({ id: IdS, path: z.array(z.string()).min(1), value: z.unknown() }),
  run: (doc, p) => {
    const warnings: string[] = [];
    for (const ch of Object.values(doc.channels)) {
      if (ch.target !== p.id || ch.property !== p.path.join(".")) continue;
      const by = (["expression", "driver", "keyframes"] as const).find((s) => ch[s]?.enabled);
      if (by) warnings.push(`shadowed: the base value was stored, but ${by} decides what is shown for ${ch.property}`);
    }
    return { ops: [{ t: "set", id: p.id, path: p.path, value: p.value }], warnings };
  } });

define({ id: "page.moveObject", version: 1, title: "Move To Page", permission: "document.edit",
  params: z.strictObject({ ids: z.array(IdS).min(1), parent: IdS, index: z.number().int().optional() }),
  run: (doc, p) => ({ ops: p.ids.map((id, k): Op => ({ t: "move", id, parent: p.parent, index: (p.index ?? endIndex(doc, p.parent)) + k })) }) });

define({ id: "node.duplicate", version: 1, title: "Duplicate", permission: "document.edit",
  params: z.strictObject({ ids: z.array(IdS).min(1), parent: IdS }),
  run: (doc, p, o) => {
    const map: Record<Id, Id> = {};
    const all = p.ids.flatMap((id) => descendants(doc, id));
    for (const id of all) map[id] = newId(doc.nodes[id]!.kind);
    const ops: Op[] = [];
    let top = endIndex(doc, p.parent);
    for (const id of all) { // parents come before children in this order
      const src = structuredClone(doc.nodes[id]!) as NodeT;
      const isTop = p.ids.includes(id);
      const copy = { ...src, id: map[id]!, children: [], parent: isTop ? p.parent : map[src.parent!]!, provenance: { by: o.by, ...(o.run ? { run: o.run } : {}), derivedFrom: id } } as NodeT;
      if (copy.kind === "connector") { copy.from = map[copy.from] ?? copy.from; copy.to = map[copy.to] ?? copy.to; } // connections inside the copy follow the copy
      ops.push({ t: "create", node: copy, index: isTop ? top++ : src.parent ? doc.nodes[src.parent]!.children.indexOf(id) : 0 });
    }
    for (const ch of Object.values(doc.channels)) if (map[ch.target]) ops.push(channelOp({ ...structuredClone(ch), id: newId("ch"), target: map[ch.target]! }));
    return { ops, value: map };
  } });

define({ id: "node.delete", version: 1, title: "Delete", permission: "document.delete",
  params: z.strictObject({ ids: z.array(IdS).min(1) }),
  run: (doc, p) => {
    const all = p.ids.flatMap((id) => descendants(doc, id));
    const ops: Op[] = [...all].reverse().map((id): Op => ({ t: "delete", id }));
    for (const ch of Object.values(doc.channels)) if (all.includes(ch.target)) ops.push({ t: "table", table: "channels", id: ch.id, value: undefined });
    return { ops }; // trace links are kept on purpose: they turn "broken" so the loss is visible
  } });

define({ id: "trace.link", version: 1, title: "Link", permission: "trace.edit",
  params: z.strictObject({ from: Endpoint, to: Endpoint, relation: z.enum(["specifies", "implements", "verifies", "derivedFrom", "instantiates", "binds", "evidenceFor"]),
    fromHash: z.string().optional(), toHash: z.string().optional(), commit: z.string().optional(), file: z.string().optional(), line: z.number().optional() }),
  run: (doc, p, o) => {
    const h = (e: { type: string; id: string }, given?: string) => {
      if (e.type === "node" || e.type === "evidence") { if (!doc.nodes[e.id]) throw new Error(`no such node ${e.id}`); return contentHash(doc, e.id); }
      if (given === undefined) throw new Error(`a ${e.type} endpoint needs its content hash from the host`);
      return given;
    };
    const id = newId("link");
    const evidence = { fromHash: h(p.from, p.fromHash), toHash: h(p.to, p.toHash), ...(p.commit ? { commit: p.commit } : {}), ...(p.file ? { file: p.file } : {}), ...(p.line ? { line: p.line } : {}) };
    return { ops: [{ t: "table", table: "links", id, value: { id, from: p.from, to: p.to, relation: p.relation, origin: { by: o.by === "agent" ? "run" : "person", ...(o.run ? { run: o.run } : {}) }, evidence, state: "current" } }], value: id };
  } });

define({ id: "research.linkEvidence", version: 1, title: "Link Evidence", permission: "trace.edit",
  params: z.strictObject({ evidence: IdS, target: Endpoint, targetHash: z.string().optional() }),
  run: (doc, p, o) => {
    if (doc.nodes[p.evidence]?.kind !== "evidence") throw new Error(`${p.evidence} is not an evidence object`);
    return registry.get("trace.link")!.run(doc, { from: { type: "evidence", id: p.evidence }, to: p.target, relation: "evidenceFor", toHash: p.targetHash }, o);
  } });

/** Recomputes the state of every link. The host supplies hashes for things outside the document; null means it is gone. */
define({ id: "trace.refresh", version: 1, title: "Refresh Links", permission: "trace.edit",
  params: z.strictObject({ external: z.record(z.string(), z.string().nullable()) }),
  run: (doc, p) => {
    const now = (e: { type: string; id: string }): string | null =>
      e.type === "node" || e.type === "evidence" ? (doc.nodes[e.id] ? contentHash(doc, e.id) : null) : (p.external[`${e.type}:${e.id}`] ?? null);
    const ops: Op[] = [];
    const changed: Record<Id, string> = {};
    for (const link of Object.values(doc.links)) {
      const a = now(link.from), b = now(link.to);
      const state = a === null || b === null ? "broken" : a !== link.evidence.fromHash || b !== link.evidence.toHash ? "stale" : "current";
      if (state !== link.state) { ops.push({ t: "table", table: "links", id: link.id, value: { ...link, state } }); changed[link.id] = state; }
    }
    return { ops, value: changed };
  } });

define({ id: "composition.create", version: 1, title: "New Composition", permission: "document.edit",
  params: z.strictObject({ parent: IdS, name: z.string(), size: z.tuple([z.number(), z.number()]), frameRate: z.number().positive(), duration: z.number().positive() }),
  run: (doc, p, o) => { const id = newId("composition"); return { ops: [{ t: "create", index: endIndex(doc, p.parent), node: { ...blank(o), id, kind: "composition", name: p.name, parent: p.parent, size: p.size, frameRate: p.frameRate, duration: p.duration, layers: [] } }], value: id }; } });

define({ id: "layer.add", version: 1, title: "Add Layer", permission: "document.edit",
  params: z.strictObject({ composition: IdS, source: IdS, start: z.number(), inPoint: z.number(), outPoint: z.number(), stretch: z.number().positive() }),
  run: (doc, p) => {
    const comp = doc.nodes[p.composition];
    if (comp?.kind !== "composition") throw new Error(`${p.composition} is not a composition`);
    if (!doc.nodes[p.source]) throw new Error(`no such source ${p.source}`);
    const inside = (c: Id, seen = new Set<Id>()): boolean => c === p.composition || (!seen.has(c) && (seen.add(c), true) && doc.nodes[c]?.kind === "composition" && (doc.nodes[c] as any).layers.some((l: any) => inside(l.source, seen)));
    if (inside(p.source)) throw new Error("a composition cannot contain itself");
    const layer = { id: newId("layer"), source: p.source, start: p.start, inPoint: p.inPoint, outPoint: p.outPoint, stretch: p.stretch };
    return { ops: [{ t: "set", id: p.composition, path: ["layers"], value: [...comp.layers, layer] }], value: layer.id };
  } });

const Target = { target: IdS, property: z.string(), timeline: IdS.nullable() };
define({ id: "animation.addKeyframe", version: 1, title: "Add Keyframe", permission: "animation.edit",
  params: z.strictObject({ ...Target, t: z.number(), v: z.union([z.number(), z.array(z.number())]), interp: z.enum(["linear", "bezier", "hold"]).optional(), ease: z.tuple([z.number(), z.number(), z.number(), z.number()]).optional() }),
  run: (doc, p) => {
    const ch = channelFor(doc, p.target, p.property, p.timeline);
    const keys = (ch.keyframes?.keys ?? []).filter((k) => k.t !== p.t);
    keys.push({ t: p.t, v: p.v, interp: p.interp ?? "linear", ...(p.ease ? { ease: p.ease } : {}) });
    keys.sort((a, b) => a.t - b.t);
    ch.keyframes = { enabled: ch.keyframes?.enabled ?? true, keys };
    return { ops: [channelOp(ch)], value: ch.id };
  } });

define({ id: "animation.setInterpolation", version: 1, title: "Set Interpolation", permission: "animation.edit",
  params: z.strictObject({ channel: IdS, t: z.number(), interp: z.enum(["linear", "bezier", "hold"]), ease: z.tuple([z.number(), z.number(), z.number(), z.number()]).optional() }),
  run: (doc, p) => {
    const ch = structuredClone(doc.channels[p.channel]);
    const key = ch?.keyframes?.keys.find((k) => k.t === p.t);
    if (!ch || !key) throw new Error("no keyframe at that time");
    key.interp = p.interp; if (p.ease) key.ease = p.ease; else delete key.ease;
    return { ops: [channelOp(ch)] };
  } });

define({ id: "animation.applyExpression", version: 1, title: "Apply Expression", permission: "animation.edit",
  params: z.strictObject({ ...Target, source: z.string(), seed: z.number().int().optional() }),
  run: (doc, p) => {
    parse(p.source); // a syntax error fails the command and changes nothing
    const ch = channelFor(doc, p.target, p.property, p.timeline);
    ch.expression = { enabled: true, source: p.source, seed: p.seed ?? 1 };
    return { ops: [channelOp(ch)], value: ch.id };
  } });

define({ id: "animation.setDriver", version: 1, title: "Drive With Node Graph", permission: "animation.edit",
  params: z.strictObject({ ...Target, graph: IdS, output: z.string() }),
  run: (doc, p) => {
    const g = doc.nodes[p.graph];
    if (g?.kind !== "nodeGraph") throw new Error(`${p.graph} is not a node graph`);
    const errors = validateGraph(g.graph);
    if (errors.length) throw new Error(errors.map((e) => e.message).join("; "));
    if (!g.graph.nodes[p.output]?.type.startsWith("output")) throw new Error(`${p.output} is not an output node`);
    const ch = channelFor(doc, p.target, p.property, p.timeline);
    ch.driver = { enabled: true, graph: p.graph, output: p.output };
    return { ops: [channelOp(ch)], value: ch.id };
  } });

define({ id: "animation.setStageEnabled", version: 1, title: "Enable Or Disable An Animation Source", permission: "animation.edit",
  params: z.strictObject({ channel: IdS, stage: z.enum(["keyframes", "driver", "expression"]), enabled: z.boolean() }),
  run: (doc, p) => {
    const ch = structuredClone(doc.channels[p.channel]);
    if (!ch?.[p.stage]) throw new Error(`the channel has no ${p.stage}`);
    ch[p.stage]!.enabled = p.enabled;
    return { ops: [channelOp(ch)] };
  } });

/** Converts what the driver and expression produce into keyframes. The driver and expression are kept, switched off. */
define({ id: "animation.bake", version: 1, title: "Convert To Keyframes", permission: "animation.edit",
  params: z.strictObject({ channel: IdS, from: z.number(), to: z.number(), frameRate: z.number().positive() }),
  run: (doc, p) => {
    const ch = structuredClone(doc.channels[p.channel]);
    if (!ch) throw new Error("no such channel");
    const keys = [];
    const frames = Math.round((p.to - p.from) * p.frameRate);
    for (let f = 0; f <= frames; f++) { const t = p.from + f / p.frameRate; keys.push({ t, v: resolve(doc, ch.target, ch.property, ch.timeline, t).value, interp: "linear" as const }); }
    const kept: Stage[] = [];
    if (ch.driver) { ch.driver.enabled = false; kept.push("driver"); }
    if (ch.expression) { ch.expression.enabled = false; kept.push("expression"); }
    ch.keyframes = { enabled: true, keys };
    return { ops: [channelOp(ch)], value: { keyframes: keys.length, keptDisabled: kept } };
  } });

define({ id: "graph.createNode", version: 1, title: "Add Node", permission: "graph.edit",
  params: z.strictObject({ graph: IdS, type: z.string(), params: z.record(z.string(), z.unknown()).optional() }),
  run: (doc, p) => {
    const g = doc.nodes[p.graph];
    if (g?.kind !== "nodeGraph") throw new Error(`${p.graph} is not a node graph`);
    if (!NODE_TYPES[p.type]) throw new Error(`unknown node type: ${p.type}`);
    const id = newId("n");
    return { ops: [{ t: "set", id: p.graph, path: ["graph", "nodes", id], value: { type: p.type, params: p.params ?? {} } }], value: id };
  } });

define({ id: "graph.connectSockets", version: 1, title: "Connect Sockets", permission: "graph.edit",
  params: z.strictObject({ graph: IdS, from: z.tuple([z.string(), z.string()]), to: z.tuple([z.string(), z.string()]) }),
  run: (doc, p) => {
    const g = doc.nodes[p.graph];
    if (g?.kind !== "nodeGraph") throw new Error(`${p.graph} is not a node graph`);
    const edges = [...g.graph.edges, { from: p.from, to: p.to }];
    const errors = validateGraph({ nodes: g.graph.nodes, edges });
    if (errors.length) throw new Error(errors.map((e) => e.message).join("; "));
    return { ops: [{ t: "set", id: p.graph, path: ["graph", "edges"], value: edges }] };
  } });

const runtime = new GraphRuntime();
define({ id: "graph.evaluate", version: 1, title: "Evaluate Graph", permission: "document.read",
  params: z.strictObject({ graph: IdS, output: z.string(), time: z.number(), valueIn: z.number().optional() }),
  run: (doc, p) => {
    const g = doc.nodes[p.graph];
    if (g?.kind !== "nodeGraph") throw new Error(`${p.graph} is not a node graph`);
    return { ops: [], value: runtime.evaluate(g.id, g.graph, p.output, { time: p.time, valueIn: p.valueIn ?? 0, seed: 1 }) };
  } });
