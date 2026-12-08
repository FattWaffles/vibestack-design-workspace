// Phase 0 probe: one document model for research, design, motion and node graphs.
// Throwaway experiment code. It exists to test feasibility, not to ship.
import { z } from "zod";
import { randomUUID, createHash } from "node:crypto";

export type Id = string;
export const newId = (prefix: string): Id => `${prefix}_${randomUUID().replaceAll("-", "").slice(0, 16)}`;
export const SCHEMA_VERSION = 1 as const;

const o = z.strictObject;
const Num2 = z.tuple([z.number(), z.number()]);
const Rgba = z.tuple([z.number(), z.number(), z.number(), z.number()]);
const Value = z.union([z.number(), z.array(z.number()), z.boolean(), z.string()]);

const Provenance = o({
  by: z.enum(["person", "agent", "import"]),
  run: z.string().optional(),
  derivedFrom: z.string().optional(),
});

const Paint = z.discriminatedUnion("kind", [
  o({ kind: z.literal("solid"), space: z.string(), color: Rgba }),
  o({ kind: z.literal("linearGradient"), from: Num2, to: Num2, stops: z.array(o({ at: z.number(), color: Rgba })) }),
  o({ kind: z.literal("token"), token: z.string() }),
]);
const Effect = o({ id: z.string(), type: z.string(), params: z.record(z.string(), z.unknown()), seed: z.number().optional(), visible: z.boolean() });
const AppearanceItem = z.discriminatedUnion("kind", [
  o({ kind: z.literal("fill"), id: z.string(), paint: Paint, opacity: z.number(), blend: z.string() }),
  o({ kind: z.literal("stroke"), id: z.string(), paint: Paint, width: z.number(), align: z.enum(["center", "inside", "outside"]), opacity: z.number(), blend: z.string() }),
  o({ kind: z.literal("effect"), effect: Effect }),
]);
const Appearance = z.array(AppearanceItem); // ordered, bottom to top

const GraphData = o({
  nodes: z.record(z.string(), o({ type: z.string(), params: z.record(z.string(), z.unknown()), muted: z.boolean().optional() })),
  edges: z.array(o({ from: z.tuple([z.string(), z.string()]), to: z.tuple([z.string(), z.string()]) })),
});
export type GraphT = z.infer<typeof GraphData>;

const Layer = o({ id: z.string(), source: z.string(), start: z.number(), inPoint: z.number(), outPoint: z.number(), stretch: z.number(), parentLayer: z.string().optional() });

const base = {
  id: z.string(), name: z.string(), parent: z.string().nullable(), children: z.array(z.string()),
  transform: z.array(z.number()).length(6), opacity: z.number(), visible: z.boolean(), locked: z.boolean(), provenance: Provenance,
};
const kind = <K extends string, S extends z.ZodRawShape>(k: K, shape: S) => o({ ...base, kind: z.literal(k), ...shape });

export const Node = z.discriminatedUnion("kind", [
  kind("page", { folder: z.array(z.string()) }),
  kind("frame", { size: Num2, appFrame: z.boolean(), appearance: Appearance }),
  kind("group", {}),
  kind("path", { d: z.string(), appearance: Appearance }),
  kind("text", { content: z.string(), fontFamily: z.string(), fontSize: z.number(), appearance: Appearance }),
  kind("media", { mediaType: z.enum(["image", "video", "audio"]), asset: z.string() }),
  // research objects: the same node table, the same pages
  kind("sticky", { text: z.string(), color: z.string() }),
  kind("connector", { from: z.string(), to: z.string(), label: z.string() }),
  kind("evidence", { claim: z.string(), basis: z.enum(["observed", "inferred"]), source: o({ type: z.string(), uri: z.string(), locator: z.string(), quote: z.string() }) }),
  kind("annotation", { text: z.string(), story: z.string().optional() }),
  // components
  kind("component", {}),
  kind("instance", { component: z.string(), overrides: z.record(z.string(), z.unknown()) }),
  // motion and procedural objects are ordinary reusable nodes
  kind("composition", { size: Num2, frameRate: z.number(), duration: z.number(), layers: z.array(Layer) }),
  kind("nodeGraph", { graph: GraphData }),
]);
export type NodeT = z.infer<typeof Node>;
export type Kind = NodeT["kind"];

const Keyframe = o({ t: z.number(), v: z.union([z.number(), z.array(z.number())]), interp: z.enum(["linear", "bezier", "hold"]), ease: z.tuple([z.number(), z.number(), z.number(), z.number()]).optional() });
export type KeyframeT = z.infer<typeof Keyframe>;
export const Channel = o({
  id: z.string(), target: z.string(), property: z.string(),
  timeline: z.string().nullable(), // composition id whose clock this channel uses; null is the page clock
  keyframes: o({ enabled: z.boolean(), keys: z.array(Keyframe) }).optional(),
  driver: o({ enabled: z.boolean(), graph: z.string(), output: z.string() }).optional(),
  expression: o({ enabled: z.boolean(), source: z.string(), seed: z.number() }).optional(),
});
export type ChannelT = z.infer<typeof Channel>;

const Endpoint = o({ type: z.enum(["node", "story", "rule", "code", "test", "check", "run", "evidence"]), id: z.string() });
export const TraceLink = o({
  id: z.string(), from: Endpoint, to: Endpoint,
  relation: z.enum(["specifies", "implements", "verifies", "derivedFrom", "instantiates", "binds", "evidenceFor"]),
  origin: o({ by: z.enum(["person", "run", "import"]), run: z.string().optional() }),
  evidence: o({ commit: z.string().optional(), file: z.string().optional(), line: z.number().optional(), fromHash: z.string(), toHash: z.string() }),
  state: z.enum(["current", "stale", "broken"]),
});
export type TraceLinkT = z.infer<typeof TraceLink>;

export const Doc = o({
  schemaVersion: z.literal(SCHEMA_VERSION),
  project: o({ id: z.string(), name: z.string() }),
  roots: z.array(z.string()), // page ids, in explorer order
  nodes: z.record(z.string(), Node),
  channels: z.record(z.string(), Channel),
  links: z.record(z.string(), TraceLink),
});
export type DocT = z.infer<typeof Doc>;

export const emptyDoc = (name: string): DocT => ({ schemaVersion: SCHEMA_VERSION, project: { id: newId("prj"), name }, roots: [], nodes: {}, channels: {}, links: {} });

// ---- structured operations: every change to a document is a list of these ----
export type Op =
  | { t: "create"; node: NodeT; index: number }
  | { t: "delete"; id: Id }
  | { t: "move"; id: Id; parent: Id | null; index: number }
  | { t: "set"; id: Id; path: string[]; value: unknown }
  | { t: "table"; table: "channels" | "links"; id: Id; value: unknown };

const siblings = (doc: DocT, parent: Id | null): Id[] => {
  if (parent === null) return doc.roots;
  const p = doc.nodes[parent];
  if (!p) throw new Error(`no such parent ${parent}`);
  return p.children;
};

/** Applies one operation in place and returns the operation that undoes it. */
export function applyOp(doc: DocT, op: Op): Op {
  switch (op.t) {
    case "create": {
      if (doc.nodes[op.node.id]) throw new Error(`id already exists: ${op.node.id}`);
      if (op.node.children.length) throw new Error("create takes a node without children");
      const list = siblings(doc, op.node.parent);
      doc.nodes[op.node.id] = structuredClone(op.node);
      list.splice(Math.min(op.index, list.length), 0, op.node.id);
      return { t: "delete", id: op.node.id };
    }
    case "delete": {
      const n = doc.nodes[op.id];
      if (!n) throw new Error(`no such node ${op.id}`);
      if (n.children.length) throw new Error("delete children first");
      const list = siblings(doc, n.parent);
      const index = list.indexOf(op.id);
      list.splice(index, 1);
      delete doc.nodes[op.id];
      return { t: "create", node: n, index };
    }
    case "move": {
      const n = doc.nodes[op.id];
      if (!n) throw new Error(`no such node ${op.id}`);
      for (let a: Id | null = op.parent; a; a = doc.nodes[a]?.parent ?? null) if (a === op.id) throw new Error("cannot move a node into itself");
      const from = siblings(doc, n.parent);
      const oldIndex = from.indexOf(op.id);
      const inverse: Op = { t: "move", id: op.id, parent: n.parent, index: oldIndex };
      from.splice(oldIndex, 1);
      const to = siblings(doc, op.parent);
      to.splice(Math.min(op.index, to.length), 0, op.id);
      n.parent = op.parent;
      return inverse;
    }
    case "set": {
      const n = doc.nodes[op.id] as Record<string, unknown> | undefined;
      if (!n) throw new Error(`no such node ${op.id}`);
      if (["id", "kind", "parent", "children"].includes(op.path[0]!)) throw new Error(`${op.path[0]} is not settable`);
      let holder: any = n;
      for (const key of op.path.slice(0, -1)) holder = holder[key];
      const last = op.path.at(-1)!;
      const old = holder[last];
      if (op.value === undefined) delete holder[last]; else holder[last] = structuredClone(op.value);
      return { t: "set", id: op.id, path: op.path, value: old };
    }
    case "table": {
      const table = doc[op.table] as Record<string, unknown>;
      const old = table[op.id];
      if (op.value === undefined) delete table[op.id]; else table[op.id] = structuredClone(op.value);
      return { t: "table", table: op.table, id: op.id, value: old };
    }
  }
}

export const affectedIds = (ops: Op[]): Id[] => [...new Set(ops.map((op) => (op.t === "create" ? op.node.id : op.id)))];

export function descendants(doc: DocT, id: Id): Id[] {
  const out: Id[] = [];
  const walk = (x: Id) => { out.push(x); for (const c of doc.nodes[x]?.children ?? []) walk(c); };
  walk(id);
  return out;
}

export function pageOf(doc: DocT, id: Id): Id {
  let cur = doc.nodes[id];
  while (cur?.parent) cur = doc.nodes[cur.parent];
  return cur!.id;
}

// ---- deterministic files: one file per page so git diffs stay small ----
const sortKeys = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(sortKeys)
  : v && typeof v === "object" ? Object.fromEntries(Object.keys(v as object).sort().map((k) => [k, sortKeys((v as any)[k])]))
  : v;
export const stable = (v: unknown): string => JSON.stringify(sortKeys(v), null, 1) + "\n";
export const hashOf = (v: unknown): string => createHash("sha256").update(JSON.stringify(sortKeys(v))).digest("hex").slice(0, 16);

export function toFiles(doc: DocT): Record<string, string> {
  const files: Record<string, string> = {};
  files["design/project.json"] = stable({ schemaVersion: doc.schemaVersion, project: doc.project, roots: doc.roots });
  for (const page of doc.roots) {
    const nodes = Object.fromEntries(descendants(doc, page).map((id) => [id, doc.nodes[id]]));
    files[`design/pages/${page}.json`] = stable({ schemaVersion: doc.schemaVersion, nodes });
  }
  files["design/animation.json"] = stable({ schemaVersion: doc.schemaVersion, channels: doc.channels });
  files["design/trace.json"] = stable({ schemaVersion: doc.schemaVersion, links: doc.links });
  return files;
}

export function fromFiles(files: Record<string, string>): DocT {
  const project = JSON.parse(files["design/project.json"]!);
  const nodes: Record<string, unknown> = {};
  for (const page of project.roots as string[]) Object.assign(nodes, JSON.parse(files[`design/pages/${page}.json`]!).nodes);
  return Doc.parse({
    schemaVersion: project.schemaVersion, project: project.project, roots: project.roots, nodes,
    channels: JSON.parse(files["design/animation.json"]!).channels,
    links: JSON.parse(files["design/trace.json"]!).links,
  });
}

/** Content hash of a node and everything under it. Provenance is left out so that a move does not look like an edit. */
export function contentHash(doc: DocT, id: Id): string {
  const strip = (x: Id): unknown => {
    const { provenance: _p, parent: _parent, ...rest } = doc.nodes[x] as any;
    return { ...rest, children: doc.nodes[x]!.children.map(strip) };
  };
  return hashOf(strip(id));
}
