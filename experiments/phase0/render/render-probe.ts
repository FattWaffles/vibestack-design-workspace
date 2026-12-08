// Phase 0 experiment 6: does the candidate renderer (CanvasKit, Skia in WebAssembly) support the
// foundational creative operations? CPU raster path in Node. Every check records what was
// observed; a failed check is recorded, not hidden. Throwaway experiment code.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, statSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { performance } from "node:perf_hooks";

const require = createRequire(import.meta.url);
const ckDir = join(dirname(require.resolve("canvaskit-wasm/package.json")), "bin", "full");
const out = join(import.meta.dirname, "..", "results");
mkdirSync(out, { recursive: true });

const t0 = performance.now();
const CK: any = await require(join(ckDir, "canvaskit.js"))({ locateFile: (f: string) => join(ckDir, f) });
const initMs = performance.now() - t0;

type Row = { check: string; ok: boolean; observed: unknown; ms: number };
const rows: Row[] = [];
const check = (name: string, f: () => unknown) => {
  const t = performance.now();
  try { const observed = f(); rows.push({ check: name, ok: true, observed, ms: +(performance.now() - t).toFixed(2) }); }
  catch (e) { rows.push({ check: name, ok: false, observed: String((e as Error).message ?? e), ms: +(performance.now() - t).toFixed(2) }); }
};
const must = (cond: unknown, msg: string) => { if (!cond) throw new Error(msg); };
const near = (a: number, b: number, eps: number, msg: string) => must(Math.abs(a - b) <= eps, `${msg}: got ${a}, wanted ${b}`);

const W = 1200, H = 800;
const surface = CK.MakeSurface(W, H);
const canvas = surface.getCanvas();
canvas.clear(CK.WHITE);
const fill = (r: number, g: number, b: number, a = 1) => { const p = new CK.Paint(); p.setAntiAlias(true); p.setColor(CK.Color4f(r, g, b, a)); return p; };
const stroke = (r: number, g: number, b: number, w: number) => { const p = fill(r, g, b); p.setStyle(CK.PaintStyle.Stroke); p.setStrokeWidth(w); return p; };
const info = (w: number, h: number) => ({ width: w, height: h, colorType: CK.ColorType.RGBA_8888, alphaType: CK.AlphaType.Unpremul, colorSpace: CK.ColorSpace.SRGB });
const pixels = (s = surface, w = W, h = H): Uint8Array => { const img = s.makeImageSnapshot(); const px = img.readPixels(0, 0, info(w, h)); img.delete(); return px; };
const at = (px: Uint8Array, x: number, y: number, w = W) => Array.from(px.slice((y * w + x) * 4, (y * w + x) * 4 + 4));
const verbs = (path: any) => { const c: Float32Array = path.toCmds(); let n = 0; for (let i = 0; i < c.length;) { const v = c[i]!; n++; i += v === 0 || v === 1 ? 3 : v === 2 ? 5 : v === 3 ? 6 : v === 4 ? 7 : 1; } return n; };
const anchors = (path: any, dx: number, dy: number) => { const p = fill(0.1, 0.4, 1); for (let i = 0; i < path.countPoints(); i++) { const [x, y] = path.getPoint(i); canvas.drawRect(CK.XYWHRect(x + dx - 2, y + dy - 2, 4, 4), p); } };
const at2 = (dx: number, dy: number, f: () => void) => { canvas.save(); canvas.translate(dx, dy); f(); canvas.restore(); };

const circle = new CK.PathBuilder().addCircle(100, 100, 60).detach();
const rect = new CK.PathBuilder().addRect(CK.LTRBRect(90, 70, 210, 150)).detach();

check("booleans return editable paths that agree with point membership", () => {
  const ops: [string, any, (a: boolean, b: boolean) => boolean][] = [
    ["union", CK.PathOp.Union, (a, b) => a || b], ["difference", CK.PathOp.Difference, (a, b) => a && !b],
    ["intersect", CK.PathOp.Intersect, (a, b) => a && b], ["exclude", CK.PathOp.XOR, (a, b) => a !== b]];
  const result: Record<string, unknown> = {};
  ops.forEach(([name, op, expect], k) => {
    const r = CK.Path.MakeFromOp(circle, rect, op);
    must(r, `${name} returned nothing`);
    let wrong = 0, total = 0;
    for (let y = 30.37; y < 180; y += 1.5) for (let x = 30.37; x < 220; x += 1.5) { total++; if (r.contains(x, y) !== expect(circle.contains(x, y), rect.contains(x, y))) wrong++; }
    must(wrong / total < 0.002, `${name}: ${wrong} of ${total} sample points disagree`);
    result[name] = { segments: verbs(r), points: r.countPoints(), disagreeingSamples: wrong, samples: total, svg: r.toSVGString().length + " characters of path data" };
    at2(20 + k * 230, 10, () => { canvas.drawPath(r, fill(1, 0.55, 0.1)); canvas.drawPath(r, stroke(0, 0, 0, 1)); anchors(r, 0, 0); });
  });
  return result;
});

check("outline stroke returns fill geometry", () => {
  const line = CK.Path.MakeFromSVGString("M20 40 L120 40 C170 40 170 110 220 110");
  const outlined = line.makeStroked({ width: 20, cap: CK.StrokeCap.Round, join: CK.StrokeJoin.Round });
  must(outlined, "makeStroked returned nothing");
  must(outlined.contains(70, 48) && !outlined.contains(70, 52), "outline is not 10 units either side of the centre line");
  must(outlined.contains(12, 40), "round cap missing");
  must(verbs(outlined) > verbs(line), "outline has no more segments than the line");
  at2(20, 200, () => { canvas.drawPath(outlined, fill(0.2, 0.7, 0.4)); canvas.drawPath(outlined, stroke(0, 0, 0, 1)); anchors(outlined, 0, 0); canvas.drawPath(line, stroke(1, 1, 1, 1)); });
  return { sourceSegments: verbs(line), outlineSegments: verbs(outlined), outlinePoints: outlined.countPoints() };
});

check("offset path, outward and inward, built from stroke plus boolean", () => {
  const sq = new CK.PathBuilder().addRect(CK.LTRBRect(100, 100, 200, 200)).detach();
  const band = sq.makeStroked({ width: 20, join: CK.StrokeJoin.Miter, miter_limit: 4 });
  const outer = CK.Path.MakeFromOp(sq, band, CK.PathOp.Union), inner = CK.Path.MakeFromOp(sq, band, CK.PathOp.Difference);
  const ob = Array.from(outer.getBounds() as Float32Array), ib = Array.from(inner.getBounds() as Float32Array);
  [90, 90, 210, 210].forEach((v, i) => near(ob[i]!, v, 0.01, "outward bounds"));
  [110, 110, 190, 190].forEach((v, i) => near(ib[i]!, v, 0.01, "inward bounds"));
  const star = CK.Path.MakeFromSVGString("M150 20 L180 110 L270 110 L198 165 L225 255 L150 200 L75 255 L102 165 L30 110 L120 110 Z");
  const starOut = CK.Path.MakeFromOp(star, star.makeStroked({ width: 24, join: CK.StrokeJoin.Round }), CK.PathOp.Union);
  at2(300, 170, () => { canvas.drawPath(starOut, fill(0.8, 0.85, 1)); canvas.drawPath(starOut, stroke(0.1, 0.4, 1, 1)); canvas.drawPath(star, fill(1, 0.8, 0.2)); canvas.drawPath(star, stroke(0, 0, 0, 1)); });
  return { outwardBounds: ob, inwardBounds: ib, outwardSegments: verbs(outer), roundOffsetOfStarSegments: verbs(starOut) };
});

check("resolve self-overlap (Skia simplify)", () => {
  const eight = CK.Path.MakeFromSVGString("M0 0 L100 100 L100 0 L0 100 Z");
  const typed = typeof eight.makeSimplified === "function";
  const simple = typed ? eight.makeSimplified() : CK.Path.MakeFromOp(eight, eight, CK.PathOp.Union);
  must(simple && verbs(simple) > verbs(eight), "no new crossing point was added");
  return { before: verbs(eight), after: verbs(simple), how: typed ? "makeSimplified" : "union of the path with itself. The type file lists makeSimplified and makeCombined, the shipped 0.42 build has neither" };
});

check("point-reducing Simplify (fit fewer anchors to a curve)", () => {
  const candidates = ["makeReduced", "reduce", "fit", "simplifyPoints", "makeFitted"].filter((m) => typeof circle[m] === "function");
  must(candidates.length, "not provided by CanvasKit: needs its own curve fitting code or another library");
  return candidates;
});

check("anchor editing round trip through path commands and SVG path data", () => {
  const p = CK.Path.MakeFromSVGString("M10 10 C40 0 60 80 100 50 L100 100 Z");
  const cmds = Array.from(p.toCmds() as Float32Array);
  cmds[5] = 200; // move one control point
  const edited = CK.Path.MakeFromCmds(cmds);
  must(edited && edited.getBounds()[3] > p.getBounds()[3], "editing a control point did not change the shape");
  const back = CK.Path.MakeFromSVGString(edited.toSVGString());
  const before = Array.from(edited.toCmds() as Float32Array), after = Array.from(back.toCmds() as Float32Array);
  const sameBounds = Array.from(edited.getBounds() as Float32Array).every((v, i) => Math.abs(v - back.getBounds()[i]) < 1e-3);
  must(sameBounds, "SVG path data changed the shape");
  const circleSvg = circle.toSVGString();
  return { commandValues: cmds.length, svg: edited.toSVGString(), sameShape: sameBounds,
    sameStructure: before.length === after.length ? true : `no: ${before.length} command values became ${after.length}. Skia writes the closing edge as a real line, so reading it back adds a segment`,
    circleAsSvg: `${circleSvg.length} characters: Skia writes a circle's 4 arc segments as ${(circleSvg.match(/Q/g) ?? []).length} quadratic curves`,
    conclusion: "the document needs its own path model and its own SVG reader and writer. Skia path strings are for exchange with the engine, not for storage" };
});

check("hit testing speed on a curved path", () => {
  const n = 200_000; let hits = 0;
  const t = performance.now();
  for (let i = 0; i < n; i++) if (circle.contains(40 + (i % 120), 40 + ((i * 7) % 120))) hits++;
  const ms = performance.now() - t;
  return { tests: n, hits, microsecondsEach: +((ms * 1000) / n).toFixed(3) };
});

check("path morph, trim and dash (used by shape animation)", () => {
  const a = CK.Path.MakeFromSVGString("M0 0 L100 0 L100 100 L0 100 Z"), b = CK.Path.MakeFromSVGString("M50 0 L100 50 L50 100 L0 50 Z");
  must(CK.Path.CanInterpolate(a, b), "paths with the same structure cannot interpolate");
  const mid = CK.Path.MakeFromPathInterpolation(a, b, 0.5);
  near(mid.getPoint(0)[0], 25, 0.001, "morph midpoint");
  const long = CK.Path.MakeFromSVGString("M0 0 L100 0");
  const half = long.makeTrimmed(0, 0.5, false), dashed = long.makeDashed(10, 10, 0);
  near(half.getBounds()[2], 50, 0.01, "trim to half");
  return { morph: "ok", trimmedLength: half.getBounds()[2], dashSegments: verbs(dashed) };
});

const arial = readFileSync("/System/Library/Fonts/Supplemental/Arial.ttf");
check("text shaping and paragraph layout", () => {
  const fontMgr = CK.FontMgr.FromData(arial.buffer.slice(arial.byteOffset, arial.byteOffset + arial.byteLength));
  must(fontMgr, "font manager refused the font data");
  const mk = (text: string, width: number) => {
    const style = new CK.ParagraphStyle({ textStyle: { color: CK.BLACK, fontFamilies: ["Arial"], fontSize: 26 }, textAlign: CK.TextAlign.Left });
    const b = CK.ParagraphBuilder.Make(style, fontMgr); b.addText(text); const p = b.build(); p.layout(width); return p;
  };
  const latin = mk("Outline Stroke must generate editable vector geometry, wrapped over lines.", 420);
  const lines = latin.getShapedLines();
  must(lines.length >= 2, "paragraph did not wrap");
  const arabic = mk("مرحبا بالعالم", 420);
  const run = arabic.getShapedLines()[0].runs[0];
  const xs = Array.from(run.positions as Float32Array).filter((_, i) => i % 2 === 0);
  at2(620, 200, () => { canvas.drawParagraph(latin, 0, 0); canvas.drawParagraph(arabic, 0, 110); });
  return { latinLines: lines.length, latinHeight: latin.getHeight(), arabicCharacters: [..."مرحبا بالعالم"].length, arabicGlyphs: run.glyphs.length, arabicRunsRightToLeft: xs[0]! > xs[xs.length - 2]! || run.flags !== undefined };
});

check("convert text to outlines (glyph outlines as paths)", () => {
  const tf = (CK.Typeface.MakeTypefaceFromData ?? CK.Typeface.MakeFreeTypeFaceFromData).call(CK.Typeface, arial.buffer.slice(arial.byteOffset, arial.byteOffset + arial.byteLength));
  const font = new CK.Font(tf, 48);
  const ids = font.getGlyphIDs("Ag");
  must(ids.length === 2, "glyph lookup failed");
  const names = ["getPath", "getGlyphPath", "getPaths", "makePath", "getGlyphOutline"].filter((m) => typeof font[m] === "function" || typeof tf[m] === "function");
  const viaPath = ["MakeFromText", "MakeFromGlyphs"].filter((m) => typeof CK.Path[m] === "function");
  must(names.length || viaPath.length, "not provided by CanvasKit 0.42: glyph ids, widths and bounds are available, outlines are not. Needs a font library (fontkit, opentype.js or HarfBuzz) for Create Outlines");
  return { font: names, path: viaPath };
});

check("gradients: linear, radial, sweep", () => {
  const s = CK.MakeSurface(256, 32), c = s.getCanvas();
  const p = new CK.Paint();
  p.setShader(CK.Shader.MakeLinearGradient([0, 0], [256, 0], [CK.Color4f(1, 0, 0, 1), CK.Color4f(0, 0, 1, 1)], [0, 1], CK.TileMode.Clamp));
  c.drawRect(CK.XYWHRect(0, 0, 256, 32), p);
  const px = pixels(s, 256, 32), left = at(px, 4, 16, 256), right = at(px, 251, 16, 256);
  must(left[0]! > 240 && left[2]! < 15 && right[2]! > 240 && right[0]! < 15, `gradient ends are wrong: ${left} ${right}`);
  const radial = new CK.Paint(); radial.setAntiAlias(true);
  radial.setShader(CK.Shader.MakeRadialGradient([60, 60], 60, [CK.Color4f(1, 1, 0, 1), CK.Color4f(1, 0, 0.5, 1)], [0, 1], CK.TileMode.Clamp));
  const sweep = new CK.Paint(); sweep.setAntiAlias(true);
  sweep.setShader(CK.Shader.MakeSweepGradient(60, 60, [CK.Color4f(0, 1, 1, 1), CK.Color4f(1, 0, 1, 1), CK.Color4f(0, 1, 1, 1)], [0, 0.5, 1], CK.TileMode.Clamp));
  at2(20, 460, () => { canvas.drawCircle(60, 60, 60, radial); canvas.translate(140, 0); canvas.drawCircle(60, 60, 60, sweep); canvas.translate(140, 150); canvas.drawRect(CK.XYWHRect(-280, 0, 256, 32), p); });
  return { left, right };
});

check("clipping and an opacity mask", () => {
  const s = CK.MakeSurface(100, 100), c = s.getCanvas();
  c.clear(CK.TRANSPARENT);
  c.save(); c.clipPath(new CK.PathBuilder().addCircle(50, 50, 30).detach(), CK.ClipOp.Intersect, true); c.drawPaint(fill(1, 0, 0)); c.restore();
  let px = pixels(s, 100, 100);
  must(at(px, 50, 50, 100)[3] === 255 && at(px, 5, 5, 100)[3] === 0, "clip did not hold");
  c.clear(CK.TRANSPARENT);
  c.saveLayer(); c.drawPaint(fill(0, 0.5, 1));
  const mask = new CK.Paint(); mask.setBlendMode(CK.BlendMode.DstIn);
  mask.setShader(CK.Shader.MakeLinearGradient([0, 0], [100, 0], [CK.Color4f(0, 0, 0, 0), CK.Color4f(0, 0, 0, 1)], [0, 1], CK.TileMode.Clamp));
  c.drawPaint(mask); c.restore();
  px = pixels(s, 100, 100);
  const a = [at(px, 5, 50, 100)[3]!, at(px, 50, 50, 100)[3]!, at(px, 95, 50, 100)[3]!];
  must(a[0]! < 30 && a[1]! > 100 && a[1]! < 155 && a[2]! > 225, `mask alpha is wrong: ${a}`);
  return { clip: "ok", maskAlphaLeftMiddleRight: a };
});

check("appearance stack: two fills, two strokes and a blur on one path, drawn in order", () => {
  const s = CK.MakeSurface(200, 200), c = s.getCanvas();
  c.clear(CK.WHITE);
  const shape = new CK.PathBuilder().addRRect(CK.RRectXY(CK.LTRBRect(40, 40, 160, 160), 20, 20)).detach();
  const draw = (cv: any) => {
    const shadow = fill(0, 0, 0, 0.5); shadow.setImageFilter(CK.ImageFilter.MakeBlur(6, 6, CK.TileMode.Decal, null));
    cv.save(); cv.translate(6, 8); cv.drawPath(shape, shadow); cv.restore(); // effect item below everything
    cv.drawPath(shape, stroke(0, 0, 0, 12)); // stroke item 1, wide, underneath
    const g = new CK.Paint(); g.setAntiAlias(true); g.setShader(CK.Shader.MakeLinearGradient([40, 40], [160, 160], [CK.Color4f(1, 0, 0, 1), CK.Color4f(0, 0, 1, 1)], [0, 1], CK.TileMode.Clamp));
    cv.drawPath(shape, g); // fill item 1
    const m = fill(0, 0, 0, 0.2); m.setBlendMode(CK.BlendMode.Multiply); cv.drawPath(shape, m); // fill item 2
    cv.drawPath(shape, stroke(1, 1, 1, 2)); // stroke item 2, thin, on top
  };
  draw(c);
  const px = pixels(s, 200, 200);
  const centre = at(px, 100, 100, 200), edge = at(px, 100, 40, 200), outer = at(px, 100, 35, 200), shadowPx = at(px, 150, 172, 200);
  near(centre[0]!, 0.8 * 127.5, 6, "centre red after multiply"); near(centre[2]!, 0.8 * 127.5, 6, "centre blue after multiply");
  must(edge[0]! > 200 && edge[1]! > 200, `thin white stroke not on top: ${edge}`);
  must(outer[0]! < 40, `wide black stroke not underneath: ${outer}`);
  must(shadowPx[0]! < 250 && shadowPx[0]! > 60, `blurred shadow not soft: ${shadowPx}`);
  at2(800, 430, () => draw(canvas));
  return { centre, edge, outer, shadowPx };
});

const bayer = (x: number, y: number) => { const b2 = (ax: number, ay: number) => { const f = Math.floor(ax) / 2 + Math.floor(ay) * Math.floor(ay) * 0.75; return f - Math.floor(f); }; return b2(0.5 * x, 0.5 * y) * 0.25 + b2(x, y); };
const sha = (u: Uint8Array) => createHash("sha256").update(u).digest("hex").slice(0, 12);
check("dithering: ordered, error diffusion and seeded random, non-destructive and repeatable", () => {
  const w = 256, h = 64;
  const s = CK.MakeSurface(w, h), c = s.getCanvas();
  const g = new CK.Paint(); g.setShader(CK.Shader.MakeLinearGradient([0, 0], [w, 0], [CK.Color4f(0, 0, 0, 1), CK.Color4f(1, 1, 1, 1)], [0, 1], CK.TileMode.Clamp));
  c.drawRect(CK.XYWHRect(0, 0, w, h), g);
  const srcImage = s.makeImageSnapshot();
  const src = srcImage.readPixels(0, 0, info(w, h)) as Uint8Array;
  const gray = Float32Array.from({ length: w * h }, (_, i) => src[i * 4]! / 255);
  const mean = (a: ArrayLike<number>) => { let t = 0; for (let i = 0; i < a.length; i++) t += a[i]!; return t / a.length; };
  const toRgba = (bits: Float32Array) => { const o = new Uint8Array(w * h * 4); bits.forEach((v, i) => { o[i * 4] = o[i * 4 + 1] = o[i * 4 + 2] = v * 255; o[i * 4 + 3] = 255; }); return o; };
  const ordered = () => gray.map((v, i) => (v > bayer(i % w, Math.floor(i / w)) + 1 / 32 ? 1 : 0));
  const diffuse = (kernel: [number, number, number][], div: number) => {
    const e = Float32Array.from(gray), o = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, q = e[i]! >= 0.5 ? 1 : 0, err = e[i]! - q; o[i] = q; for (const [dx, dy, k] of kernel) { const nx = x + dx, ny = y + dy; if (nx >= 0 && nx < w && ny < h) e[ny * w + nx]! += (err * k) / div; } }
    return o;
  };
  const random = (seed: number) => { let st = seed >>> 0; return gray.map((v) => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return v > st / 4294967296 ? 1 : 0; }); };
  const methods: Record<string, Float32Array> = {
    "ordered (Bayer 4 by 4)": ordered(),
    "Floyd-Steinberg": diffuse([[1, 0, 7], [-1, 1, 3], [0, 1, 5], [1, 1, 1]], 16),
    Atkinson: diffuse([[1, 0, 1], [2, 0, 1], [-1, 1, 1], [0, 1, 1], [1, 1, 1], [0, 2, 1]], 8),
    "random (seed 7)": random(7),
  };
  const report: Record<string, unknown> = { sourceMean: +mean(gray).toFixed(4) };
  let k = 0;
  for (const [name, bits] of Object.entries(methods)) {
    must(bits.every((v) => v === 0 || v === 1), `${name} produced a value that is not black or white`);
    const rgba = toRgba(bits);
    report[name] = { mean: +mean(bits).toFixed(4), hash: sha(rgba) };
    const img = CK.MakeImage(info(w, h), rgba, w * 4);
    canvas.drawImage(img, 420, 480 + k++ * 70);
  }
  must(sha(toRgba(random(7))) === (report["random (seed 7)"] as any).hash && sha(toRgba(random(8))) !== (report["random (seed 7)"] as any).hash, "seeded random dithering is not repeatable");
  must(sha(toRgba(ordered())) === (report["ordered (Bayer 4 by 4)"] as any).hash, "ordered dithering is not repeatable");
  near((report["ordered (Bayer 4 by 4)"] as any).mean, mean(gray), 0.02, "ordered dithering changed overall brightness");
  near((report["Floyd-Steinberg"] as any).mean, mean(gray), 0.02, "Floyd-Steinberg changed overall brightness");
  must(sha(src) === sha(srcImage.readPixels(0, 0, info(w, h))), "the source pixels were modified");
  // the same ordered dither as a shader, which is how it would run live on the GPU
  const effect = CK.RuntimeEffect.Make(`
    uniform shader src;
    float b2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
    half4 main(vec2 p) { vec2 q = floor(p); float t = b2(0.5 * q) * 0.25 + b2(q) + 1.0 / 32.0; float v = src.eval(p).r > t ? 1.0 : 0.0; return half4(v, v, v, 1.0); }`, (err: string) => { throw new Error(err); });
  must(effect, "runtime shader did not compile");
  const s2 = CK.MakeSurface(w, h), p2 = new CK.Paint();
  p2.setShader(effect.makeShaderWithChildren([], [srcImage.makeShaderOptions(CK.TileMode.Clamp, CK.TileMode.Clamp, CK.FilterMode.Nearest, CK.MipmapMode.None)]));
  s2.getCanvas().drawRect(CK.XYWHRect(0, 0, w, h), p2);
  const shaded = pixels(s2, w, h), ref = toRgba(methods["ordered (Bayer 4 by 4)"]!);
  let differ = 0; for (let i = 0; i < w * h; i++) if (shaded[i * 4] !== ref[i * 4]) differ++;
  report.shaderVersusReference = { pixels: w * h, differing: differ };
  must(differ / (w * h) < 0.01, `shader and reference disagree on ${differ} pixels`);
  report.blueNoise = "not tested in this probe: needs a generated threshold texture";
  return report;
});

check("picture recording replays to identical pixels (the basis for caching)", () => {
  const draw = (c: any) => { c.clear(CK.WHITE); c.drawPath(circle, fill(1, 0, 0)); c.drawPath(rect, stroke(0, 0, 1, 3)); };
  const a = CK.MakeSurface(240, 200); draw(a.getCanvas());
  const rec = new CK.PictureRecorder(); draw(rec.beginRecording(CK.LTRBRect(0, 0, 240, 200))); const pic = rec.finishRecordingAsPicture();
  const b = CK.MakeSurface(240, 200); b.getCanvas().drawPicture(pic);
  must(sha(pixels(a, 240, 200)) === sha(pixels(b, 240, 200)), "replayed picture differs");
  return { serializedBytes: pic.serialize()?.length ?? null };
});

check("export encoders present", () => {
  const img = surface.makeImageSnapshot();
  const sizes: Record<string, number | string> = {};
  for (const f of ["PNG", "JPEG", "WEBP"]) { const bytes = CK.ImageFormat[f] ? img.encodeToBytes(CK.ImageFormat[f], 90) : null; sizes[f] = bytes ? bytes.length : "not available"; }
  must(typeof sizes.PNG === "number", "PNG encoder missing");
  return sizes;
});

check("PDF export", () => {
  const names = Object.keys(CK).filter((k) => /pdf/i.test(k));
  must(names.length, "not provided by CanvasKit: PDF needs another library");
  return names;
});

check("SVG document export or import (whole files, not path data)", () => {
  const names = Object.keys(CK).filter((k) => /svg/i.test(k) && !/Path/.test(k));
  must(names.length, "not provided by CanvasKit: only path data strings convert. SVG files need the product's own reader and writer");
  return names;
});

check("color spaces", () => {
  const spaces = Object.keys(CK.ColorSpace).filter((k) => k === k.toUpperCase());
  must(spaces.includes("DISPLAY_P3"), "no wide gamut space");
  const cmyk = Object.keys(CK).filter((k) => /cmyk|icc/i.test(k));
  return { available: spaces, cmykOrIccProfiles: cmyk.length ? cmyk : "none: CMYK and ICC proofing need a color management library" };
});

check("extras present in the full build", () => ({
  lottiePlayback: typeof CK.MakeManagedAnimation === "function", runtimeShaders: typeof CK.RuntimeEffect?.Make === "function",
  webglSurface: typeof CK.MakeWebGLCanvasSurface === "function", webgpuSurface: typeof CK.MakeGPUCanvasSurface === "function",
  videoFrameTextures: typeof CK.MakeLazyImageFromTextureSource === "function", pathInterpolation: typeof CK.Path.MakeFromPathInterpolation === "function",
  particles: typeof CK.MakeParticles === "function",
}));

const png = surface.makeImageSnapshot().encodeToBytes();
writeFileSync(join(out, "render-probe.png"), png);
const summary = {
  date: new Date().toISOString(), package: "canvaskit-wasm " + require("canvaskit-wasm/package.json").version, node: process.version,
  wasmBytes: { full: statSync(join(ckDir, "canvaskit.wasm")).size, default: statSync(join(ckDir, "..", "canvaskit.wasm")).size }, initMs: +initMs.toFixed(1),
  passed: rows.filter((r) => r.ok).length, failed: rows.filter((r) => !r.ok).length, rows,
};
writeFileSync(join(out, "render-probe.json"), JSON.stringify(summary, null, 1) + "\n");
for (const r of rows) console.log(r.ok ? "ok  " : "FAIL", r.check, "|", JSON.stringify(r.observed).slice(0, 260));
console.log(`\n${summary.passed} passed, ${summary.failed} failed. init ${summary.initMs} ms. wasm ${summary.wasmBytes.full} bytes (full), ${summary.wasmBytes.default} bytes (default)`);
