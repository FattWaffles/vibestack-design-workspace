// Phase 0 experiment 6, performance part: CanvasKit on the CPU raster path in Node.
// These numbers are for one machine and the software renderer. GPU numbers come from the browser probe.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { performance } from "node:perf_hooks";
import os from "node:os";

const require = createRequire(import.meta.url);
const ckDir = join(dirname(require.resolve("canvaskit-wasm/package.json")), "bin", "full");
const rssBefore = process.memoryUsage().rss;
const CK: any = await require(join(ckDir, "canvaskit.js"))({ locateFile: (f: string) => join(ckDir, f) });
const rssAfterInit = process.memoryUsage().rss;

let seed = 12345;
const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const median = (a: number[]) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)]!;
const time = (f: () => void, runs = 5) => { const t: number[] = []; for (let i = 0; i < runs; i++) { const s = performance.now(); f(); t.push(performance.now() - s); } return +median(t).toFixed(2); };

const SIZE = 2048;
const surface = CK.MakeSurface(SIZE, SIZE);
const canvas = surface.getCanvas();
const blob = (cx: number, cy: number, r: number) => {
  const b = new CK.PathBuilder();
  const n = 8, pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, rr = r * (0.6 + rnd() * 0.6); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const; });
  b.moveTo(pts[0]![0], pts[0]![1]);
  for (let i = 0; i < n; i++) { const p = pts[(i + 1) % n]!, q = pts[i]!; b.cubicTo(q[0] + (rnd() - 0.5) * r, q[1] + (rnd() - 0.5) * r, p[0] + (rnd() - 0.5) * r, p[1] + (rnd() - 0.5) * r, p[0], p[1]); }
  b.close();
  return b.detach();
};
const paints = Array.from({ length: 16 }, () => { const f = new CK.Paint(); f.setAntiAlias(true); f.setColor(CK.Color4f(rnd(), rnd(), rnd(), 0.9)); const s = new CK.Paint(); s.setAntiAlias(true); s.setStyle(CK.PaintStyle.Stroke); s.setStrokeWidth(1.5); s.setColor(CK.Color4f(0, 0, 0, 1)); return [f, s] as const; });

const scenes: Record<string, unknown> = {};
for (const count of [1_000, 10_000, 50_000]) {
  const r = count <= 1_000 ? 28 : count <= 10_000 ? 12 : 6;
  const paths = Array.from({ length: count }, () => blob(rnd() * SIZE, rnd() * SIZE, r));
  const draw = (c: any) => { c.clear(CK.WHITE); for (let i = 0; i < count; i++) { const [f, s] = paints[i % 16]!; c.drawPath(paths[i], f); c.drawPath(paths[i], s); } };
  const direct = time(() => { draw(canvas); surface.flush(); }, 3);
  const rec = new CK.PictureRecorder(); draw(rec.beginRecording(CK.LTRBRect(0, 0, SIZE, SIZE))); const pic = rec.finishRecordingAsPicture();
  const replay = time(() => { canvas.drawPicture(pic); surface.flush(); }, 3);
  // zoomed in view: most objects fall outside the 2048 square viewport and are culled by bounds in our own loop
  const bounds = paths.map((p: any) => Array.from(p.getBounds() as Float32Array));
  const view = [512, 512, 768, 768];
  const zoomed = time(() => {
    canvas.save(); canvas.clear(CK.WHITE); canvas.scale(8, 8); canvas.translate(-view[0]!, -view[1]!);
    for (let i = 0; i < count; i++) { const b = bounds[i]!; if (b[2]! < view[0]! || b[0]! > view[2]! || b[3]! < view[1]! || b[1]! > view[3]!) continue; const [f, s] = paints[i % 16]!; canvas.drawPath(paths[i], f); canvas.drawPath(paths[i], s); }
    canvas.restore(); surface.flush();
  }, 3);
  const hit = time(() => { for (let k = 0; k < 1000; k++) { const x = rnd() * SIZE, y = rnd() * SIZE; for (let i = count - 1; i >= 0; i--) { const b = bounds[i]!; if (x < b[0]! || x > b[2]! || y < b[1]! || y > b[3]!) continue; if (paths[i].contains(x, y)) break; } } }, 3);
  scenes[`${count} filled and stroked curved shapes`] = { fullFrameMs: direct, replayRecordedPictureMs: replay, zoomedInFrameWithBoundsCullingMs: zoomed, thousandPointerHitTestsMs: hit };
  for (const p of paths) p.delete();
  pic.delete();
}

const ring = (cx: number, cy: number, r: number, n: number) => { const b = new CK.PathBuilder(); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, rr = r * (i % 2 ? 0.7 : 1); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; if (i) b.lineTo(x, y); else b.moveTo(x, y); } b.close(); return b.detach(); };
const A = ring(500, 500, 400, 500), B = ring(620, 540, 400, 500);
const booleans = {
  "union of two 500 point shapes, ms": time(() => CK.Path.MakeFromOp(A, B, CK.PathOp.Union).delete(), 9),
  "difference of two 500 point shapes, ms": time(() => CK.Path.MakeFromOp(A, B, CK.PathOp.Difference).delete(), 9),
  "outline a 500 point stroke, ms": time(() => A.makeStroked({ width: 12, join: CK.StrokeJoin.Round }).delete(), 9),
  "result segments of the union": (() => { const u = CK.Path.MakeFromOp(A, B, CK.PathOp.Union); const n = u.countPoints(); u.delete(); return n; })(),
};

const blur = (() => {
  const p = new CK.Paint(); p.setColor(CK.Color4f(0.2, 0.4, 1, 1)); p.setImageFilter(CK.ImageFilter.MakeBlur(24, 24, CK.TileMode.Decal, null));
  return time(() => { canvas.clear(CK.WHITE); canvas.drawRect(CK.LTRBRect(200, 200, 1800, 1800), p); surface.flush(); }, 5);
})();
const readback = time(() => { const img = surface.makeImageSnapshot(); img.readPixels(0, 0, { width: SIZE, height: SIZE, colorType: CK.ColorType.RGBA_8888, alphaType: CK.AlphaType.Unpremul, colorSpace: CK.ColorSpace.SRGB }); img.delete(); }, 5);

const result = {
  date: new Date().toISOString(), machine: `${os.cpus()[0]?.model}, ${Math.round(os.totalmem() / 2 ** 30)} GB`, node: process.version,
  renderer: "CanvasKit 0.42 full build, CPU raster surface, 2048 by 2048, single thread",
  memory: { processRssAfterInitMB: Math.round(rssAfterInit / 2 ** 20), initAddedMB: Math.round((rssAfterInit - rssBefore) / 2 ** 20), wasmHeapMB: Math.round(CK.HEAPU8.length / 2 ** 20), processRssAtEndMB: Math.round(process.memoryUsage().rss / 2 ** 20) },
  scenes, booleans, "gaussian blur, sigma 24, 1600 square, ms": blur, "read back 2048 square pixels, ms": readback,
};
writeFileSync(join(import.meta.dirname, "..", "results", "render-bench.json"), JSON.stringify(result, null, 1) + "\n");
console.log(JSON.stringify(result, null, 1));
