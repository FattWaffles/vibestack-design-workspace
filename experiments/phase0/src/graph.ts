// Phase 0 probe: a typed node graph with a real evaluation engine.
// Typed sockets, validation, cycle rejection, topological order, and a cache keyed on resolved inputs.
import type { GraphT } from "./doc.ts";
import { noise1 } from "./expr.ts";

export type SocketType = "number" | "vec2" | "color" | "bool";
type Val = number | number[] | boolean;
export type EvalContext = { time: number; valueIn: Val; seed: number };
type NodeDef = {
  inputs: Record<string, { type: SocketType; default: Val }>;
  outputs: Record<string, SocketType>;
  reads?: ("time" | "valueIn" | "seed")[]; // what the node takes from the context: part of its cache key
  eval: (i: Record<string, Val>, params: Record<string, unknown>, ctx: EvalContext) => Record<string, Val>;
};
const n = (v: Val) => v as number;
const num = (d = 0) => ({ type: "number" as const, default: d });

export const NODE_TYPES: Record<string, NodeDef> = {
  time: { inputs: {}, outputs: { seconds: "number" }, reads: ["time"], eval: (_i, _p, c) => ({ seconds: c.time }) },
  valueIn: { inputs: {}, outputs: { value: "number" }, reads: ["valueIn"], eval: (_i, _p, c) => ({ value: c.valueIn }) },
  constant: { inputs: {}, outputs: { value: "number" }, eval: (_i, p) => ({ value: Number(p.value ?? 0) }) },
  math: {
    inputs: { a: num(), b: num() }, outputs: { value: "number" },
    eval: (i, p) => {
      const a = n(i.a!), b = n(i.b!);
      const ops: Record<string, number> = { add: a + b, subtract: a - b, multiply: a * b, divide: a / b, sine: Math.sin(a), power: a ** b, modulo: ((a % b) + b) % b };
      const op = String(p.op ?? "add");
      if (!(op in ops)) throw new Error(`unknown math operation: ${op}`);
      return { value: ops[op]! };
    },
  },
  mapRange: {
    inputs: { value: num(), fromMin: num(0), fromMax: num(1), toMin: num(0), toMax: num(1) }, outputs: { value: "number" },
    eval: (i) => ({ value: n(i.toMin!) + ((n(i.value!) - n(i.fromMin!)) / (n(i.fromMax!) - n(i.fromMin!))) * (n(i.toMax!) - n(i.toMin!)) }),
  },
  noise: { inputs: { x: num() }, outputs: { value: "number" }, reads: ["seed"], eval: (i, _p, c) => ({ value: noise1(n(i.x!), c.seed) }) },
  spring: {
    // closed form damped spring response from 0 to 1, so it is a pure function of time
    inputs: { t: num(), stiffness: num(120), damping: num(12) }, outputs: { value: "number" },
    eval: (i) => {
      const t = Math.max(0, n(i.t!)), w0 = Math.sqrt(n(i.stiffness!)), z = n(i.damping!) / (2 * w0);
      if (z >= 1) return { value: 1 - Math.exp(-w0 * t) * (1 + w0 * t) };
      const wd = w0 * Math.sqrt(1 - z * z);
      return { value: 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t)) };
    },
  },
  greaterThan: { inputs: { a: num(), b: num() }, outputs: { result: "bool" }, eval: (i) => ({ result: n(i.a!) > n(i.b!) }) },
  switch: { inputs: { condition: { type: "bool", default: false }, whenTrue: num(), whenFalse: num() }, outputs: { value: "number" }, eval: (i) => ({ value: i.condition ? i.whenTrue! : i.whenFalse! }) },
  combineXY: { inputs: { x: num(), y: num() }, outputs: { vector: "vec2" }, eval: (i) => ({ vector: [n(i.x!), n(i.y!)] }) },
  mixColor: {
    inputs: { a: { type: "color", default: [0, 0, 0, 1] }, b: { type: "color", default: [1, 1, 1, 1] }, factor: num(0.5) }, outputs: { color: "color" },
    eval: (i) => ({ color: (i.a as number[]).map((x, k) => x + ((i.b as number[])[k]! - x) * n(i.factor!)) }),
  },
  colorConstant: { inputs: {}, outputs: { color: "color" }, eval: (_i, p) => ({ color: p.color as number[] }) },
  outputNumber: { inputs: { value: num() }, outputs: { value: "number" }, eval: (i) => ({ value: i.value! }) },
  outputVec2: { inputs: { value: { type: "vec2", default: [0, 0] } }, outputs: { value: "vec2" }, eval: (i) => ({ value: i.value! }) },
  outputColor: { inputs: { value: { type: "color", default: [0, 0, 0, 1] } }, outputs: { value: "color" }, eval: (i) => ({ value: i.value! }) },
};

export type GraphError = { node?: string; edge?: number; message: string };

export function validateGraph(g: GraphT): GraphError[] {
  const errors: GraphError[] = [];
  for (const [id, node] of Object.entries(g.nodes)) if (!NODE_TYPES[node.type]) errors.push({ node: id, message: `unknown node type: ${node.type}` });
  const fed = new Set<string>();
  g.edges.forEach((e, k) => {
    const a = g.nodes[e.from[0]], b = g.nodes[e.to[0]];
    if (!a || !b) return void errors.push({ edge: k, message: "edge points at a missing node" });
    const out = NODE_TYPES[a.type]?.outputs[e.from[1]], inp = NODE_TYPES[b.type]?.inputs[e.to[1]];
    if (!out) return void errors.push({ edge: k, node: e.from[0], message: `no output socket ${e.from[1]} on ${a.type}` });
    if (!inp) return void errors.push({ edge: k, node: e.to[0], message: `no input socket ${e.to[1]} on ${b.type}` });
    if (out !== inp.type) errors.push({ edge: k, node: e.to[0], message: `type mismatch: ${out} output into ${inp.type} input. Add a conversion node.` });
    const key = e.to.join(".");
    if (fed.has(key)) errors.push({ edge: k, node: e.to[0], message: `input ${key} already has a connection` });
    fed.add(key);
  });
  if (!errors.length && evalOrder(g) === null) errors.push({ message: "the graph has a cycle. A feedback loop needs an explicit previous frame node, which this probe does not have." });
  return errors;
}

/** Topological order, or null when the graph has a cycle. */
export function evalOrder(g: GraphT): string[] | null {
  const indeg = new Map(Object.keys(g.nodes).map((id) => [id, 0]));
  for (const e of g.edges) indeg.set(e.to[0], (indeg.get(e.to[0]) ?? 0) + 1);
  const queue = [...indeg].filter(([, d]) => d === 0).map(([id]) => id).sort();
  const order: string[] = [];
  while (queue.length) {
    const id = queue.shift()!;
    order.push(id);
    for (const e of g.edges) if (e.from[0] === id) { const d = indeg.get(e.to[0])! - 1; indeg.set(e.to[0], d); if (d === 0) queue.push(e.to[0]); }
  }
  return order.length === Object.keys(g.nodes).length ? order : null;
}

export class GraphRuntime {
  private cache = new Map<string, { key: string; out: Record<string, Val> }>();
  stats = { evaluated: 0, cacheHits: 0 };

  /** Evaluates what the named node needs, upstream first, and returns that node's outputs. */
  evaluate(graphId: string, g: GraphT, target: string, ctx: EvalContext): Record<string, Val> {
    const errors = validateGraph(g);
    if (errors.length) throw new Error(`invalid graph: ${errors.map((e) => e.message).join("; ")}`);
    const needed = new Set<string>();
    const mark = (id: string) => { if (needed.has(id)) return; needed.add(id); for (const e of g.edges) if (e.to[0] === id) mark(e.from[0]); };
    mark(target);
    const results = new Map<string, Record<string, Val>>();
    for (const id of evalOrder(g)!) {
      if (!needed.has(id)) continue; // dependency tracking: nodes the target does not depend on are never run
      const node = g.nodes[id]!, def = NODE_TYPES[node.type]!;
      const inputs: Record<string, Val> = {};
      for (const [name, socket] of Object.entries(def.inputs)) {
        const edge = g.edges.find((e) => e.to[0] === id && e.to[1] === name);
        const source = edge && g.nodes[edge.from[0]]!;
        inputs[name] = !edge ? ((node.params[name] as Val) ?? socket.default)
          : source!.muted ? socket.default // a muted node passes nothing on: downstream falls back to its default
          : results.get(edge.from[0])![edge.from[1]]!;
      }
      const reads = Object.fromEntries((def.reads ?? []).map((k) => [k, ctx[k]]));
      const key = JSON.stringify([node.type, node.params, inputs, reads]);
      const slot = `${graphId}:${id}`;
      const hit = this.cache.get(slot);
      if (hit && hit.key === key) { this.stats.cacheHits++; results.set(id, hit.out); continue; }
      const out = def.eval(inputs, node.params, ctx);
      this.stats.evaluated++;
      this.cache.set(slot, { key, out });
      results.set(id, out);
    }
    return results.get(target)!;
  }
}
