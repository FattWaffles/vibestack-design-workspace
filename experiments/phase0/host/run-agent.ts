// Phase 0 experiments 3, 4, 8, 9 and 15: a host process starts a real coding agent in a VibeStack
// worktree, keeps editing a design document while the agent works, then checks the result itself
// and links the design frame to the story and the code. Throwaway experiment code.
//
// usage: node host/run-agent.ts <probe project dir> <worktree name> [model]
import { spawn, execFileSync } from "node:child_process";
import { createInterface } from "node:readline";
import { monitorEventLoopDelay, performance } from "node:perf_hooks";
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, relative } from "node:path";
import { emptyDoc, toFiles, type Id } from "../src/doc.ts";
import { Store, type Origin } from "../src/commands.ts";

const [probe, name, model = "sonnet"] = process.argv.slice(2);
if (!probe || !name) throw new Error("usage: run-agent.ts <probe dir> <worktree name> [model]");
const worktree = join(probe, ".worktrees", name);
const here = import.meta.dirname;
const results = join(here, "..", "results");
const rawLogs = join(probe, "..", "logs");
mkdirSync(results, { recursive: true }); mkdirSync(rawLogs, { recursive: true });
const sh = (cmd: string, args: string[], cwd = worktree) => execFileSync(cmd, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 << 20 });
const fileHash = (p: string) => createHash("sha256").update(readFileSync(p)).digest("hex").slice(0, 16);
const person: Origin = { by: "person", grants: ["*"] };
const ok = (r: any) => { if (!r.ok) throw new Error(JSON.stringify(r.error)); return r; };

// ---- the design side: a page, an application frame, a story attached to the frame ----
const store = new Store(emptyDoc("Probe"));
const page = ok(store.dispatch("page.create", { name: "Application UI", folder: ["Product"] }, person)).value as Id;
const frame = ok(store.dispatch("node.create", { parent: page, node: { kind: "frame", name: "Notes panel", size: [390, 844], appFrame: true, appearance: [] } }, person)).value as Id;
const storyFile = "spec/app/notes.md", storyHeading = "Story: Keep short notes";
const storyText = `# Notes

Short notes a visitor keeps on the page.

## ${storyHeading}

> As a visitor, I want to save a short note and see my saved notes in a list,
> so that I do not lose an idea. I can keep at most five notes, an empty note
> is refused, and I can remove a note I no longer need.
`;

// ---- prepare: dependencies in the worktree, the story written into the spec ----
const timings: Record<string, number> = {};
const timed = <T>(label: string, f: () => T): T => { const t = performance.now(); try { return f(); } finally { timings[label] = Math.round(performance.now() - t); } };
if (!existsSync(join(worktree, "node_modules"))) timed("installMs", () => sh("pnpm", ["install", "--frozen-lockfile"]));
writeFileSync(join(worktree, storyFile), storyText);
const hasClaudeSettings = existsSync(join(worktree, ".claude", "settings.json"));

const prompt = `You are working in a Vibestack project, inside a git worktree made for this one task. Follow AGENTS.md in this folder, with these limits that override it: do not commit, do not merge, do not push, do not create branches or pull requests, and do not run accept. The host that started you does those after a person reviews your work.

Task: implement the story "Keep short notes" in ${storyFile}. The story has no rules yet.
1. Give the story its rules and Quint model in ${storyFile}.
2. Implement it in apps/app so the page shows a "Notes" panel below the greeting: a text field, an "Add note" button, the list of saved notes each with a "Remove" button, and a line saying how many of the five notes are used.
3. Design link: the root element of the notes panel must carry the attribute data-design-id="${frame}" exactly. Code and tests that implement the story cite the story the way this project requires.
4. Add the tests this project requires for a story.
5. Run \`pnpm check\` and fix what it reports until the only failing items are review items that wait for a person's sign-off (this project has signOff on). Do not edit generated or tool-owned files.
Finish with a short report: files changed, the last lines pnpm check printed, and anything you could not do.`;

const allowed = ["Read", "Edit", "Write", "Glob", "Grep", "Bash(pnpm check:*)", "Bash(pnpm exec vibestack check:*)", "Bash(pnpm exec spec check:*)", "Bash(pnpm gen:*)",
  "Bash(pnpm exec quint:*)", "Bash(pnpm typecheck:*)", "Bash(pnpm test:*)", "Bash(pnpm lint:*)", "Bash(pnpm lint\\:js:*)", "Bash(git status:*)", "Bash(git diff:*)"];
const denied = ["Bash(pnpm accept:*)", "Bash(pnpm run accept:*)", "Bash(pnpm exec vibestack accept:*)", "Bash(pnpm exec spec accept:*)", "Bash(git push:*)", "Bash(git merge:*)", "Bash(git commit:*)", "WebFetch", "WebSearch"];
const args = ["-p", "--output-format", "stream-json", "--verbose", "--permission-mode", "acceptEdits", "--model", model, "--max-budget-usd", "12",
  "--strict-mcp-config", "--setting-sources", "project,local", "--allowedTools", ...allowed, "--disallowedTools", ...denied];

// ---- run: the agent is a child process; the host loop stays free ----
const started = performance.now();
const child = spawn("claude", args, { cwd: worktree, env: { ...process.env, CLAUDECODE: "" }, stdio: ["pipe", "pipe", "pipe"] });
child.stdin.end(prompt);
const raw: string[] = [];
const events: Record<string, number> = {};
const tools: Record<string, number> = {};
const bashCommands: string[] = [];
let final: any = null, firstEventMs = 0, stderr = "";
child.stderr.on("data", (d) => { stderr += d; });
createInterface({ input: child.stdout }).on("line", (line) => {
  raw.push(line);
  if (!firstEventMs) firstEventMs = Math.round(performance.now() - started);
  let ev: any;
  try { ev = JSON.parse(line); } catch { events.unparsed = (events.unparsed ?? 0) + 1; return; }
  events[ev.type] = (events[ev.type] ?? 0) + 1;
  if (ev.type === "assistant") for (const block of ev.message?.content ?? []) if (block.type === "tool_use") {
    tools[block.name] = (tools[block.name] ?? 0) + 1;
    if (block.name === "Bash") bashCommands.push(String(block.input?.command ?? "").slice(0, 160));
  }
  if (ev.type === "result") final = ev;
});

// the designer keeps working: about 60 commands a second against the same host process
const loopDelay = monitorEventLoopDelay({ resolution: 5 });
loopDelay.enable();
const dispatchMs: number[] = [];
let designerCommands = 0, tick = 0;
const made: Id[] = [];
const designer = setInterval(() => {
  const t = performance.now();
  const pick = tick++ % 4;
  if (pick === 0) { const r = store.dispatch("node.create", { parent: frame, node: { kind: "path", name: `shape ${tick}`, d: "M0 0 L10 0 L10 10 Z", appearance: [] } }, person); if (r.ok) made.push(r.value as Id); }
  else if (pick === 1 && made.length) store.dispatch("node.setProperty", { id: made[tick % made.length]!, path: ["opacity"], value: (tick % 100) / 100 }, person);
  else if (pick === 2 && made.length > 200) store.dispatch("node.delete", { ids: [made.shift()!] }, person);
  else store.dispatch("node.setProperty", { id: frame, path: ["name"], value: "Notes panel" }, person);
  designerCommands++;
  dispatchMs.push(performance.now() - t);
}, 16);
const timeout = setTimeout(() => { child.kill("SIGTERM"); }, 45 * 60 * 1000);

const exitCode: number | null = await new Promise((res) => child.on("close", res));
clearInterval(designer); clearTimeout(timeout); loopDelay.disable();
const agentMs = Math.round(performance.now() - started);
writeFileSync(join(rawLogs, `agent-${name}.stream.jsonl`), raw.join("\n") + "\n");
dispatchMs.sort((a, b) => a - b);
const pct = (p: number) => Number((dispatchMs[Math.min(dispatchMs.length - 1, Math.floor(dispatchMs.length * p))] ?? 0).toFixed(3));

// ---- verify: the host runs the check itself and does not take the agent's word ----
let checkStages: any[] = [], checkFinal: any = null, checkExit = 0;
timed("hostCheckMs", () => {
  let out = "";
  try { out = sh("pnpm", ["exec", "vibestack", "check", "--json"]); } catch (e: any) { out = e.stdout ?? ""; checkExit = e.status ?? 1; }
  writeFileSync(join(rawLogs, `host-check-${name}.jsonl`), out);
  for (const line of out.split("\n")) { if (!line.startsWith("{")) continue; const j = JSON.parse(line); if (j.stage) checkStages.push(j); else checkFinal = j; }
});
const failing = checkStages.filter((s) => !s.ok).map((s) => ({ stage: s.stage, summary: String(s.summary).slice(0, 200), rules: s.rules?.length ?? 0 }));

// ---- collect: what changed, what the tool owns, where the design id and the story are cited ----
const status = sh("git", ["status", "--porcelain"]).split("\n").filter(Boolean);
const changed = status.map((l) => l.slice(3));
const ownedTouched = changed.filter((f) => /(^|\/)gen\/|\.spec-cache\/|\.studio\/|spec\/lock\.json$/.test(f));
const walk = (dir: string, out: string[] = []): string[] => {
  for (const e of readdirSync(dir)) {
    if (["node_modules", ".git", "gen", "dist", ".cache", ".vibe", ".spec-cache", ".turbo"].includes(e)) continue;
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p, out); else if (/\.(tsx?|vibex?|md)$/.test(e)) out.push(p);
  }
  return out;
};
const designRefs: { file: string; line: number }[] = [], storyRefs: { file: string; line: number }[] = [];
for (const file of [...walk(join(worktree, "apps")), ...walk(join(worktree, "packages"))]) {
  readFileSync(file, "utf8").split("\n").forEach((text, i) => {
    if (text.includes(`data-design-id="${frame}"`)) designRefs.push({ file: relative(worktree, file), line: i + 1 });
    if (text.includes(storyFile) && text.includes(storyHeading)) storyRefs.push({ file: relative(worktree, file), line: i + 1 });
  });
}

// the host commits on the run branch, with trailers that carry the trace
sh("git", ["add", "-A"]);
let commit = "";
try {
  sh("git", ["-c", "user.name=phase0-host", "-c", "user.email=host@localhost", "commit", "-q", "-m", `Implement ${storyHeading}\n\nRun: ${name}\nAssignment-Scope: frame\nDesign-Nodes: ${frame}`]);
  commit = sh("git", ["rev-parse", "--short", "HEAD"]).trim();
} catch (e: any) { commit = `commit failed: ${String(e.stderr ?? e.message).slice(0, 200)}`; }

// ---- trace: frame <- story, frame <- code, with real hashes; then drift on both sides ----
const run: Origin = { by: "agent", agent: "claude", run: name, grants: ["*"] };
const external: Record<string, string | null> = {};
const storyKey = `${storyFile}#${storyHeading}`;
external[`story:${storyKey}`] = fileHash(join(worktree, storyFile));
ok(store.dispatch("trace.link", { from: { type: "story", id: storyKey }, to: { type: "node", id: frame }, relation: "specifies", fromHash: external[`story:${storyKey}`] }, person));
for (const ref of designRefs) {
  external[`code:${ref.file}`] = fileHash(join(worktree, ref.file));
  ok(store.dispatch("trace.link", { from: { type: "code", id: ref.file }, to: { type: "node", id: frame }, relation: "implements", fromHash: external[`code:${ref.file}`], commit, file: ref.file, line: ref.line }, run));
}
const linkStates = () => Object.values(store.doc.links).map((l) => `${l.from.type} ${l.relation} -> ${l.state}`);
const afterLink = (ok(store.dispatch("trace.refresh", { external }, person)), linkStates());
ok(store.dispatch("node.setProperty", { id: frame, path: ["size"], value: [430, 932] }, person));
const afterDesignEdit = (ok(store.dispatch("trace.refresh", { external }, person)), linkStates());
store.undo(); store.undo();
const codeDrift = { ...external };
if (designRefs[0]) codeDrift[`code:${designRefs[0].file}`] = createHash("sha256").update(readFileSync(join(worktree, designRefs[0].file), "utf8") + "\n// edited later\n").digest("hex").slice(0, 16);
const afterCodeEdit = (ok(store.dispatch("trace.refresh", { external: codeDrift }, person)), linkStates());

const summary = {
  date: new Date().toISOString(), model, worktree: relative(join(probe, ".."), worktree), branch: sh("git", ["rev-parse", "--abbrev-ref", "HEAD"]).trim(), frame,
  prepare: { ...timings, claudeSettingsInWorktree: hasClaudeSettings },
  agent: {
    exitCode, wallMs: agentMs, firstEventMs, events, tools, bashCommands: bashCommands.length, distinctBash: [...new Set(bashCommands.map((c) => c.split(/\s+/).slice(0, 3).join(" ")))].slice(0, 30),
    result: final && { subtype: final.subtype, isError: final.is_error, turns: final.num_turns, durationMs: final.duration_ms, costUsd: final.total_cost_usd, usage: final.usage, permissionDenials: (final.permission_denials ?? []).map((d: any) => `${d.tool_name}: ${JSON.stringify(d.tool_input).slice(0, 120)}`) },
    report: String(final?.result ?? "").slice(0, 2500), stderr: stderr.slice(0, 500),
  },
  designerWhileAgentRan: { commands: designerCommands, perSecond: Number((designerCommands / (agentMs / 1000)).toFixed(1)), dispatchMs: { p50: pct(0.5), p99: pct(0.99), max: pct(1) },
    eventLoopDelayMs: { mean: Number((loopDelay.mean / 1e6).toFixed(2)), p99: Number((loopDelay.percentile(99) / 1e6).toFixed(2)), max: Number((loopDelay.max / 1e6).toFixed(2)) }, nodesInDocument: Object.keys(store.doc.nodes).length },
  hostCheck: { exit: checkExit, stages: checkStages.length, ok: checkFinal?.ok ?? null, next: String(checkFinal?.next ?? "").slice(0, 300), failing },
  changes: { files: changed, toolOwnedTouched: ownedTouched, commit },
  trace: { designRefs, storyRefs: storyRefs.slice(0, 20), afterLink, afterDesignEdit, afterCodeEdit },
  documentFiles: Object.keys(toFiles(store.doc)).length,
};
writeFileSync(join(results, `agent-run-${name}.json`), JSON.stringify(summary, null, 1) + "\n");
console.log(JSON.stringify(summary, null, 1));
