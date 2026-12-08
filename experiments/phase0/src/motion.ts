// Phase 0 probe: animation data that lives in the document, with no editor attached.
// One channel per animated property. A channel can hold keyframes, a node graph driver and an
// expression at the same time. Nothing is deleted when another source is added.
//
// Resolution order, fixed and visible:
//   base value on the node -> keyframes -> node graph driver -> expression
// Each later stage receives the value the earlier stages produced, so it can modify or replace it.
import type { DocT, Id, KeyframeT, ChannelT } from "./doc.ts";
import { GraphRuntime } from "./graph.ts";
import { parse, evaluate, type V } from "./expr.ts";

export type Stage = "base" | "keyframes" | "driver" | "expression";
export type Resolved = { value: V; resolvedBy: Stage; stages: Partial<Record<Stage, V>> };

const lerp = (a: V, b: V, k: number): V =>
  typeof a === "number" ? a + ((b as number) - a) * k : a.map((x, i) => x + ((b as number[])[i]! - x) * k);

/** Cubic Bezier easing: given progress x in time, returns eased progress. Solved by bisection. */
export function bezierEase(x: number, [x1, y1, x2, y2]: [number, number, number, number]): number {
  const at = (p1: number, p2: number, s: number) => 3 * (1 - s) ** 2 * s * p1 + 3 * (1 - s) * s * s * p2 + s ** 3;
  let lo = 0, hi = 1;
  for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (at(x1, x2, mid) < x) lo = mid; else hi = mid; }
  return at(y1, y2, (lo + hi) / 2);
}

export function sampleKeys(keys: KeyframeT[], t: number): V {
  if (!keys.length) throw new Error("no keyframes");
  if (t <= keys[0]!.t) return keys[0]!.v;
  const last = keys.at(-1)!;
  if (t >= last.t) return last.v;
  const i = keys.findLastIndex((k) => k.t <= t);
  const a = keys[i]!, b = keys[i + 1]!;
  if (a.interp === "hold") return a.v;
  const x = (t - a.t) / (b.t - a.t);
  return lerp(a.v, b.v, a.interp === "bezier" ? bezierEase(x, a.ease ?? [0.42, 0, 0.58, 1]) : x);
}

export const readProperty = (doc: DocT, target: Id, property: string): V => {
  let cur: any = doc.nodes[target];
  if (!cur) throw new Error(`no such node ${target}`);
  for (const key of property.split(".")) cur = cur?.[key];
  if (typeof cur !== "number" && !Array.isArray(cur)) throw new Error(`${property} on ${target} is not an animatable value`);
  return cur;
};

export const findChannel = (doc: DocT, target: Id, property: string, timeline: Id | null): ChannelT | undefined =>
  Object.values(doc.channels).find((c) => c.target === target && c.property === property && c.timeline === timeline);

const sharedRuntime = new GraphRuntime();

export function resolve(
  doc: DocT, target: Id, property: string, timeline: Id | null, t: number,
  opts: { upTo?: Stage; runtime?: GraphRuntime; visiting?: Set<string> } = {},
): Resolved {
  const key = `${target}:${property}`;
  const visiting = opts.visiting ?? new Set<string>();
  if (visiting.has(key)) throw new Error(`property link cycle through ${key}`);
  visiting.add(key);
  try {
    const stages: Partial<Record<Stage, V>> = { base: readProperty(doc, target, property) };
    let value = stages.base!, resolvedBy: Stage = "base";
    const ch = findChannel(doc, target, property, timeline);
    const stop = (s: Stage) => opts.upTo === s;
    if (ch && !stop("base")) {
      if (ch.keyframes?.enabled && ch.keyframes.keys.length) { value = stages.keyframes = sampleKeys(ch.keyframes.keys, t); resolvedBy = "keyframes"; }
      if (ch.driver?.enabled && !stop("keyframes")) {
        const g = doc.nodes[ch.driver.graph];
        if (g?.kind !== "nodeGraph") throw new Error(`driver graph ${ch.driver.graph} is missing`);
        const out = (opts.runtime ?? sharedRuntime).evaluate(g.id, g.graph, ch.driver.output, { time: t, valueIn: value as number, seed: 1 });
        value = stages.driver = out.value as V; resolvedBy = "driver";
      }
      if (ch.expression?.enabled && !stop("keyframes") && !stop("driver")) {
        const before = value;
        value = stages.expression = evaluate(parse(ch.expression.source), {
          time: t, value: before, seed: ch.expression.seed,
          valueAtTime: (tt) => resolve(doc, target, property, timeline, tt, { ...opts, upTo: "driver", visiting: new Set() }).value,
          prop: (node, prop) => resolve(doc, node, prop, timeline, t, { ...opts, upTo: undefined, visiting }).value,
        });
        resolvedBy = "expression";
      }
    }
    return { value, resolvedBy, stages };
  } finally {
    visiting.delete(key);
  }
}

export type CompositionSample = { values: Map<string, V>; activeLayers: Id[] };

/**
 * Samples a composition at a time on its own clock. A layer whose source is another composition
 * is sampled on that composition's clock: local = (t - layer.start) / layer.stretch.
 */
export function sampleComposition(doc: DocT, comp: Id, t: number, out: CompositionSample = { values: new Map(), activeLayers: [] }, depth = 0): CompositionSample {
  const c = doc.nodes[comp];
  if (c?.kind !== "composition") throw new Error(`${comp} is not a composition`);
  if (depth > 32) throw new Error("compositions nested too deep, or a composition contains itself");
  for (const ch of Object.values(doc.channels)) if (ch.timeline === comp) out.values.set(`${ch.target}:${ch.property}`, resolve(doc, ch.target, ch.property, comp, t).value);
  for (const layer of c.layers) {
    if (t < layer.inPoint || t >= layer.outPoint) continue;
    out.activeLayers.push(layer.id);
    if (doc.nodes[layer.source]?.kind === "composition") sampleComposition(doc, layer.source, (t - layer.start) / layer.stretch, out, depth + 1);
  }
  return out;
}
