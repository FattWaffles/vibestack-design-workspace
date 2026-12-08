// Phase 0 layout probe server: static files from experiments/phase0 and a synthetic agent event stream.
// Loopback only. Throwaway experiment code.
import { createServer } from "node:http";
import { createReadStream, statSync, realpathSync } from "node:fs";
import { join, extname, normalize } from "node:path";

const root = join(import.meta.dirname, "..");
const port = Number(process.env.PORT ?? 4173);
const types: Record<string, string> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".wasm": "application/wasm", ".json": "application/json", ".png": "image/png" };

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/events") {
    // a stream much busier than a real agent run, to see whether the interface stays smooth while it arrives
    const perSecond = Number(url.searchParams.get("rate") ?? 200);
    res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-store" });
    let n = 0;
    const timer = setInterval(() => { for (let i = 0; i < perSecond / 20; i++) res.write(`data: ${JSON.stringify({ n: n++, type: "tool_use", tool: "Edit", file: `src/file${n % 40}.tsx`, tokens: 1200 + n })}\n\n`); }, 50);
    req.on("close", () => clearInterval(timer));
    return;
  }
  const rel = normalize(url.pathname === "/" ? "/layout/index.html" : decodeURIComponent(url.pathname));
  try {
    const file = realpathSync(join(root, rel));
    if (!file.startsWith(realpathSync(root)) || !statSync(file).isFile()) throw new Error("outside root");
    res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream", "cache-control": "no-store" });
    createReadStream(file).pipe(res);
  } catch { res.writeHead(404).end("not found"); }
}).listen(port, "127.0.0.1", () => console.log(`layout probe on http://localhost:${port}`));
