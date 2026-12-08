// Phase 0 probe: a constrained expression language. No eval, no Function, no globals.
// The evaluator walks a syntax tree and can only reach the names and functions listed here.
export type V = number | number[];
type Ast =
  | { t: "num"; v: number } | { t: "str"; v: string } | { t: "id"; name: string }
  | { t: "un"; op: string; a: Ast } | { t: "bin"; op: string; a: Ast; b: Ast }
  | { t: "cond"; c: Ast; a: Ast; b: Ast } | { t: "call"; name: string; args: Ast[] } | { t: "arr"; items: Ast[] };

export type ExprContext = {
  time: number; value: V; seed: number;
  valueAtTime: (t: number) => V;
  prop: (node: string, property: string) => V;
};

const TOKEN = /\s*(?:(\d+\.?\d*|\.\d+)|([A-Za-z_][A-Za-z0-9_]*)|"([^"]*)"|(<=|>=|==|!=|&&|\|\||[-+*\/%^()\[\],?:<>!]))/y;
const PREC: Record<string, number> = { "||": 1, "&&": 2, "==": 3, "!=": 3, "<": 4, ">": 4, "<=": 4, ">=": 4, "+": 5, "-": 5, "*": 6, "/": 6, "%": 6, "^": 8 };

export function parse(source: string): Ast {
  if (source.length > 2000) throw new Error("expression too long");
  const toks: { k: "num" | "id" | "str" | "op"; v: string }[] = [];
  TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < source.length) {
    const at = TOKEN.lastIndex;
    const m = TOKEN.exec(source);
    if (!m) { if (source.slice(at).trim() === "") break; throw new Error(`unexpected character at ${at}: ${source.slice(at, at + 10)}`); }
    if (m[1] !== undefined) toks.push({ k: "num", v: m[1] });
    else if (m[2] !== undefined) toks.push({ k: "id", v: m[2] });
    else if (m[3] !== undefined) toks.push({ k: "str", v: m[3] });
    else toks.push({ k: "op", v: m[4]! });
  }
  let i = 0;
  const peek = () => toks[i];
  const eat = (v: string) => { if (toks[i]?.k !== "op" || toks[i]!.v !== v) throw new Error(`expected ${v}`); i++; };
  const isOp = (v: string) => toks[i]?.k === "op" && toks[i]!.v === v;
  const list = (close: string): Ast[] => {
    const items: Ast[] = [];
    if (!isOp(close)) do items.push(expr(0)); while (isOp(",") && ++i);
    eat(close);
    return items;
  };
  const primary = (): Ast => {
    const tok = toks[i++];
    if (!tok) throw new Error("unexpected end of expression");
    if (tok.k === "num") return { t: "num", v: Number(tok.v) };
    if (tok.k === "str") return { t: "str", v: tok.v };
    if (tok.k === "id") { if (isOp("(")) { i++; return { t: "call", name: tok.v, args: list(")") }; } return { t: "id", name: tok.v }; }
    if (tok.v === "(") { const e = expr(0); eat(")"); return e; }
    if (tok.v === "[") return { t: "arr", items: list("]") };
    if (tok.v === "-" || tok.v === "!") return { t: "un", op: tok.v, a: expr(7) };
    throw new Error(`unexpected ${tok.v}`);
  };
  const expr = (min: number): Ast => {
    let left = primary();
    for (;;) {
      const tok = peek();
      if (!tok || tok.k !== "op") break;
      if (tok.v === "?" && min === 0) { i++; const a = expr(0); eat(":"); left = { t: "cond", c: left, a, b: expr(0) }; continue; }
      const p = PREC[tok.v];
      if (p === undefined || p < min) break;
      i++;
      left = { t: "bin", op: tok.v, a: left, b: expr(tok.v === "^" ? p : p + 1) };
    }
    return left;
  };
  const ast = expr(0);
  if (i < toks.length) throw new Error(`unexpected ${toks[i]!.v}`);
  return ast;
}

const hash = (n: number, seed: number): number => {
  let h = (Math.imul(n | 0, 374761393) + Math.imul(seed | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
/** Smooth value noise in the range -1 to 1. The same seed and input always give the same output. */
export const noise1 = (x: number, seed: number): number => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return (hash(i, seed) * (1 - u) + hash(i + 1, seed) * u) * 2 - 1;
};

const num = (v: V): number => { if (typeof v !== "number") throw new Error("expected a number"); return v; };
const zip = (a: V, b: V, f: (x: number, y: number) => number): V => {
  if (typeof a === "number" && typeof b === "number") return f(a, b);
  const n = Array.isArray(a) ? a.length : (b as number[]).length;
  if (Array.isArray(a) && Array.isArray(b) && a.length !== b.length) throw new Error("vector sizes differ");
  return Array.from({ length: n }, (_, k) => f(Array.isArray(a) ? a[k]! : a, Array.isArray(b) ? b[k]! : b));
};
const BIN: Record<string, (x: number, y: number) => number> = {
  "+": (x, y) => x + y, "-": (x, y) => x - y, "*": (x, y) => x * y, "/": (x, y) => x / y, "%": (x, y) => ((x % y) + y) % y, "^": Math.pow,
  "<": (x, y) => +(x < y), ">": (x, y) => +(x > y), "<=": (x, y) => +(x <= y), ">=": (x, y) => +(x >= y), "==": (x, y) => +(x === y), "!=": (x, y) => +(x !== y),
};
const FN: Record<string, (a: V[], c: ExprContext) => V> = {
  sin: ([x]) => Math.sin(num(x!)), cos: ([x]) => Math.cos(num(x!)), abs: ([x]) => Math.abs(num(x!)), floor: ([x]) => Math.floor(num(x!)),
  round: ([x]) => Math.round(num(x!)), sqrt: ([x]) => Math.sqrt(num(x!)), min: (a) => Math.min(...a.map(num)), max: (a) => Math.max(...a.map(num)),
  clamp: ([v, lo, hi]) => Math.min(num(hi!), Math.max(num(lo!), num(v!))),
  linear: ([t, t0, t1, a, b]) => { const k = Math.min(1, Math.max(0, (num(t!) - num(t0!)) / (num(t1!) - num(t0!)))); return zip(a!, b!, (x, y) => x + (y - x) * k); },
  ease: ([t, t0, t1, a, b]) => { let k = Math.min(1, Math.max(0, (num(t!) - num(t0!)) / (num(t1!) - num(t0!)))); k = k * k * (3 - 2 * k); return zip(a!, b!, (x, y) => x + (y - x) * k); },
  random: ([n], c) => hash(n === undefined ? 0 : num(n), c.seed),
  noise: ([x], c) => noise1(num(x!), c.seed),
  wiggle: ([freq, amp], c) => Array.isArray(c.value)
    ? c.value.map((v, k) => v + num(amp!) * noise1(c.time * num(freq!), c.seed + k * 101))
    : c.value + num(amp!) * noise1(c.time * num(freq!), c.seed),
  valueAtTime: ([t], c) => c.valueAtTime(num(t!)),
  loopOut: ([period], c) => c.valueAtTime(((c.time % num(period!)) + num(period!)) % num(period!)),
};

export function evaluate(ast: Ast, ctx: ExprContext): V {
  let budget = 10_000;
  const run = (n: Ast): V => {
    if (--budget < 0) throw new Error("expression is too expensive");
    switch (n.t) {
      case "num": return n.v;
      case "str": throw new Error("a string is only allowed as an argument of prop");
      case "id":
        if (n.name === "time") return ctx.time;
        if (n.name === "value") return ctx.value;
        if (n.name === "PI") return Math.PI;
        throw new Error(`unknown name: ${n.name}`);
      case "arr": return n.items.map((x) => num(run(x)));
      case "un": return n.op === "-" ? zip(run(n.a), 0, (x) => -x) : +!num(run(n.a));
      case "cond": return num(run(n.c)) ? run(n.a) : run(n.b);
      case "bin":
        if (n.op === "&&") return +(!!num(run(n.a)) && !!num(run(n.b)));
        if (n.op === "||") return +(!!num(run(n.a)) || !!num(run(n.b)));
        return zip(run(n.a), run(n.b), BIN[n.op]!);
      case "call": {
        if (n.name === "prop") {
          const [a, b] = n.args;
          if (a?.t !== "str" || b?.t !== "str" || n.args.length !== 2) throw new Error('prop takes two quoted names: prop("node id", "property")');
          return ctx.prop(a.v, b.v);
        }
        const f = Object.hasOwn(FN, n.name) ? FN[n.name]! : undefined;
        if (!f) throw new Error(`unknown function: ${n.name}`);
        return f(n.args.map(run), ctx);
      }
    }
  };
  return run(ast);
}
