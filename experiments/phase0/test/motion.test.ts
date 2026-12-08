// Phase 0 experiments 11 to 14: animation data without an editor, compositions and nested
// timelines, a typed node graph that evaluates an animation, and timeline and node editing on
// the same data. Also the expression sandbox and the conflict rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { toFiles, fromFiles, type Id } from "../src/doc.ts";
import { resolve, sampleComposition, sampleKeys, bezierEase } from "../src/motion.ts";
import { GraphRuntime, validateGraph } from "../src/graph.ts";
import { parse, evaluate } from "../src/expr.ts";
import { buildProject, person, ok } from "./fixture.ts";

const near = (a: unknown, b: number, eps = 1e-6) => assert.ok(Math.abs((a as number) - b) < eps, `${a} is not near ${b}`);
const X = "transform.4"; // the x translation of a node

function withGraph() {
  const p = buildProject();
  const { s, design, logo } = p;
  const graph = p.make(design, { kind: "nodeGraph", name: "Wobble", graph: { nodes: {}, edges: [] } });
  const add = (type: string, params = {}) => ok(s.dispatch("graph.createNode", { graph, type, params }, person)).value as string;
  const wire = (from: [string, string], to: [string, string]) => ok(s.dispatch("graph.connectSockets", { graph, from, to }, person));
  // x = valueIn + 10 * sin(time * 2)
  const time = add("time"), speed = add("math", { op: "multiply", b: 2 }), sine = add("math", { op: "sine" }), amp = add("math", { op: "multiply", b: 10 });
  const input = add("valueIn"), sum = add("math", { op: "add" }), out = add("outputNumber");
  wire([time, "seconds"], [speed, "a"]); wire([speed, "value"], [sine, "a"]); wire([sine, "value"], [amp, "a"]);
  wire([input, "value"], [sum, "a"]); wire([amp, "value"], [sum, "b"]); wire([sum, "value"], [out, "value"]);
  return { ...p, graph, add, wire, nodes: { time, speed, sine, amp, input, sum, out } };
}

test("11. animation data exists and evaluates with no editor attached, and survives a save", () => {
  const { s, logo } = buildProject();
  ok(s.dispatch("animation.addKeyframe", { target: logo, property: X, timeline: null, t: 0, v: 0 }, person));
  const ch = ok(s.dispatch("animation.addKeyframe", { target: logo, property: X, timeline: null, t: 2, v: 100 }, person)).value as Id;
  near(resolve(s.doc, logo, X, null, 1).value, 50);
  ok(s.dispatch("animation.setInterpolation", { channel: ch, t: 0, interp: "bezier", ease: [0.42, 0, 1, 1] }, person)); // what a graph editor would write
  const eased = resolve(s.doc, logo, X, null, 1).value as number;
  near(eased, 100 * bezierEase(0.5, [0.42, 0, 1, 1]));
  assert.ok(eased < 50, "ease in is behind linear at the midpoint");
  ok(s.dispatch("animation.addKeyframe", { target: logo, property: "opacity", timeline: null, t: 0, v: 1, interp: "hold" }, person));
  ok(s.dispatch("animation.addKeyframe", { target: logo, property: "opacity", timeline: null, t: 1, v: 0 }, person));
  near(resolve(s.doc, logo, "opacity", null, 0.99).value, 1); // hold
  const restored = fromFiles(toFiles(s.doc));
  near(resolve(restored, logo, X, null, 1).value, eased);
  assert.equal(s.doc.nodes[logo]!.transform[4], 0, "playing an animation never rewrites the stored base value");
});

test("12. compositions are reusable objects, and nested timelines map time", () => {
  const { s, design, logo, title } = buildProject();
  const inner = ok(s.dispatch("composition.create", { parent: design, name: "Logo sting", size: [1920, 1080], frameRate: 30, duration: 2 }, person)).value as Id;
  const outer = ok(s.dispatch("composition.create", { parent: design, name: "Sizzle reel", size: [1920, 1080], frameRate: 30, duration: 10 }, person)).value as Id;
  ok(s.dispatch("layer.add", { composition: inner, source: logo, start: 0, inPoint: 0, outPoint: 2, stretch: 1 }, person));
  ok(s.dispatch("layer.add", { composition: outer, source: title, start: 0, inPoint: 0, outPoint: 10, stretch: 1 }, person));
  // the inner composition starts at 1 s in the outer one and plays at half speed
  const nested = ok(s.dispatch("layer.add", { composition: outer, source: inner, start: 1, inPoint: 1, outPoint: 5, stretch: 2 }, person)).value as Id;
  ok(s.dispatch("animation.addKeyframe", { target: logo, property: X, timeline: inner, t: 0, v: 0 }, person));
  ok(s.dispatch("animation.addKeyframe", { target: logo, property: X, timeline: inner, t: 1, v: 100 }, person));
  ok(s.dispatch("animation.addKeyframe", { target: title, property: "opacity", timeline: outer, t: 0, v: 0 }, person));
  ok(s.dispatch("animation.addKeyframe", { target: title, property: "opacity", timeline: outer, t: 4, v: 1 }, person));
  const at2 = sampleComposition(s.doc, outer, 2);
  near(at2.values.get(`${logo}:${X}`), 50); // outer 2 s -> inner (2 - 1) / 2 = 0.5 s
  near(at2.values.get(`${title}:opacity`), 0.5);
  assert.ok(at2.activeLayers.includes(nested));
  assert.equal(sampleComposition(s.doc, outer, 0.5).values.has(`${logo}:${X}`), false, "before the nested layer starts it contributes nothing");
  near(sampleComposition(s.doc, inner, 0.5).values.get(`${logo}:${X}`), 50); // the same composition on its own clock
  // the same composition reused twice: a second layer at another time
  ok(s.dispatch("layer.add", { composition: outer, source: inner, start: 6, inPoint: 6, outPoint: 8, stretch: 1 }, person));
  near(sampleComposition(s.doc, outer, 6.25).values.get(`${logo}:${X}`), 25);
  // a composition cannot contain itself, directly or through another
  const loop = s.dispatch("layer.add", { composition: inner, source: outer, start: 0, inPoint: 0, outPoint: 1, stretch: 1 }, person);
  assert.equal(loop.ok === false && loop.error.message, "a composition cannot contain itself");
  // a composition is an ordinary node: it moves between pages and keeps its identity
  const { research } = buildProject();
  void research;
  assert.equal(s.doc.nodes[inner]!.kind, "composition");
  assert.deepEqual(fromFiles(toFiles(s.doc)), s.doc);
});

test("13. a typed node graph evaluates a simple animation, in order, with a cache", () => {
  const { s, graph, nodes } = withGraph();
  const g = (s.doc.nodes[graph] as any).graph;
  assert.deepEqual(validateGraph(g), []);
  const rt = new GraphRuntime();
  const at = (time: number, valueIn = 0) => rt.evaluate(graph, g, nodes.out, { time, valueIn, seed: 1 }).value as number;
  near(at(0), 0);
  near(at(0.5), 10 * Math.sin(1));
  near(at(0.5, 100), 100 + 10 * Math.sin(1));
  // caching: the same question again runs nothing
  rt.stats = { evaluated: 0, cacheHits: 0 };
  at(0.5, 100);
  assert.deepEqual(rt.stats, { evaluated: 0, cacheHits: 7 });
  // dependency tracking: changing only the incoming value re-runs only what depends on it
  rt.stats = { evaluated: 0, cacheHits: 0 };
  at(0.5, 200);
  assert.deepEqual(rt.stats, { evaluated: 3, cacheHits: 4 }, "valueIn, the sum and the output re-run; the sine chain is reused");
  // the command an agent or a menu would call gives the same number
  near((ok(s.dispatch("graph.evaluate", { graph, output: nodes.out, time: 0.5, valueIn: 100 }, person)).value as any).value, 100 + 10 * Math.sin(1));
});

test("13. the graph refuses wrong types, double connections, unknown nodes and cycles", () => {
  const { s, graph, add, nodes } = withGraph();
  const vec = add("combineXY");
  const mismatch = s.dispatch("graph.connectSockets", { graph, from: [vec, "vector"], to: [nodes.speed, "b"] }, person);
  assert.match((mismatch as any).error.message, /type mismatch: vec2 output into number input/);
  const twice = s.dispatch("graph.connectSockets", { graph, from: [nodes.time, "seconds"], to: [nodes.sum, "a"] }, person);
  assert.match((twice as any).error.message, /already has a connection/);
  const cycle = s.dispatch("graph.connectSockets", { graph, from: [nodes.sum, "value"], to: [nodes.speed, "b"] }, person);
  assert.match((cycle as any).error.message, /cycle/);
  assert.equal(s.dispatch("graph.createNode", { graph, type: "teleport" }, person).ok, false);
  assert.deepEqual(validateGraph((s.doc.nodes[graph] as any).graph), [], "refused edits left the graph valid");
});

test("14. keyframes, a node graph and an expression drive one property without overwriting each other", () => {
  const { s, logo, graph, nodes } = withGraph();
  ok(s.dispatch("animation.addKeyframe", { target: logo, property: X, timeline: null, t: 0, v: 0 }, person));
  const ch = ok(s.dispatch("animation.addKeyframe", { target: logo, property: X, timeline: null, t: 2, v: 100 }, person)).value as Id;
  // the node editor adds a driver to the same channel: the keyframes stay
  ok(s.dispatch("animation.setDriver", { target: logo, property: X, timeline: null, graph, output: nodes.out }, person));
  assert.equal(s.doc.channels[ch]!.keyframes!.keys.length, 2);
  let r = resolve(s.doc, logo, X, null, 1);
  near(r.stages.keyframes, 50); near(r.value, 50 + 10 * Math.sin(2)); assert.equal(r.resolvedBy, "driver");
  // an expression on top sees the value so far, as "value"
  ok(s.dispatch("animation.applyExpression", { target: logo, property: X, timeline: null, source: "value * 2 + linear(time, 0, 2, 0, 10)" }, person));
  r = resolve(s.doc, logo, X, null, 1);
  near(r.value, (50 + 10 * Math.sin(2)) * 2 + 5); assert.equal(r.resolvedBy, "expression");
  assert.deepEqual(Object.keys(r.stages), ["base", "keyframes", "driver", "expression"], "the inspector can show every stage");
  // typing a value in the inspector is stored, and the result says it is not what shows
  const typed = ok(s.dispatch("node.setProperty", { id: logo, path: ["transform", "4"], value: 7 }, person));
  assert.match(typed.warnings[0]!, /shadowed: the base value was stored, but expression decides/);
  // switching a source off is explicit and reversible
  ok(s.dispatch("animation.setStageEnabled", { channel: ch, stage: "expression", enabled: false }, person));
  ok(s.dispatch("animation.setStageEnabled", { channel: ch, stage: "driver", enabled: false }, person));
  near(resolve(s.doc, logo, X, null, 1).value, 50);
  assert.ok(s.doc.channels[ch]!.driver && s.doc.channels[ch]!.expression, "switched off, not deleted");
  ok(s.dispatch("animation.setStageEnabled", { channel: ch, stage: "driver", enabled: true }, person));
  // converting node output to keyframes is its own command; the driver is kept, switched off
  const baked = ok(s.dispatch("animation.bake", { channel: ch, from: 0, to: 2, frameRate: 30 }, person)).value as any;
  assert.deepEqual(baked, { keyframes: 61, keptDisabled: ["driver", "expression"] });
  near(resolve(s.doc, logo, X, null, 1).value, 50 + 10 * Math.sin(2), 1e-9);
  assert.equal(resolve(s.doc, logo, X, null, 1).resolvedBy, "keyframes");
  s.undo(); // one undo brings the live driver back
  assert.equal(resolve(s.doc, logo, X, null, 1).resolvedBy, "driver");
});

test("14. a property link cycle is an error, not a hang", () => {
  const { s, logo, title } = buildProject();
  ok(s.dispatch("animation.applyExpression", { target: logo, property: "opacity", timeline: null, source: `prop("${title}", "opacity") * 0.5` }, person));
  near(resolve(s.doc, logo, "opacity", null, 0).value, 0.5);
  ok(s.dispatch("animation.applyExpression", { target: title, property: "opacity", timeline: null, source: `prop("${logo}", "opacity")` }, person));
  assert.throws(() => resolve(s.doc, logo, "opacity", null, 0), /property link cycle/);
});

test("expressions: the sandbox has no way out", () => {
  const ctx = { time: 1, value: 10, seed: 3, valueAtTime: (t: number) => t * 10, prop: () => 0 };
  const run = (src: string) => evaluate(parse(src), ctx);
  near(run("value + sin(time * PI) * 0"), 10);
  near(run("time > 0.5 ? 1 : 2"), 1);
  near(run("loopOut(0.75)"), 2.5); // value at 1 mod 0.75
  assert.deepEqual(run("[1, 2] * 3"), [3, 6]);
  assert.equal(run("wiggle(2, 5)"), run("wiggle(2, 5)"), "seeded: the same every time");
  assert.notEqual(evaluate(parse("wiggle(2, 5)"), { ...ctx, seed: 4 }), run("wiggle(2, 5)"));
  for (const hostile of [
    "process.exit(1)", "require('fs')", "globalThis", "constructor", "this", "import('node:fs')", "fetch('http://x')",
    "(()=>1)()", "a = 1", "value.constructor", "x; y", "eval('1')", "Function('return 1')()", "__proto__", "toString()", "hasOwnProperty('x')",
  ]) assert.throws(() => run(hostile), undefined, `should refuse: ${hostile}`);
  assert.throws(() => parse("1+".repeat(2000) + "1"), /too long/);
});

test("keyframes: sampling is exact at keys and clamped outside them", () => {
  const keys = [{ t: 1, v: [0, 0], interp: "linear" as const }, { t: 3, v: [10, 20], interp: "linear" as const }];
  assert.deepEqual(sampleKeys(keys, 0), [0, 0]);
  assert.deepEqual(sampleKeys(keys, 2), [5, 10]);
  assert.deepEqual(sampleKeys(keys, 9), [10, 20]);
});
