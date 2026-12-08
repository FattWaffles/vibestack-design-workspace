// Shared fixture for the Phase 0 probe tests: a project with a research page and a design page.
import assert from "node:assert/strict";
import { emptyDoc, type Id } from "../src/doc.ts";
import { Store, type Origin } from "../src/commands.ts";

export const person: Origin = { by: "person", grants: ["*"] };
export const ok = <T extends { ok: boolean }>(r: T) => { assert.equal(r.ok, true, JSON.stringify(r)); return r as Extract<T, { ok: true }>; };
const solid = (r: number, g: number, b: number) => ({ kind: "solid", space: "srgb", color: [r, g, b, 1] });

export function buildProject() {
  const s = new Store(emptyDoc("Probe"));
  const research = ok(s.dispatch("page.create", { name: "Research board", folder: ["Research"] }, person)).value as Id;
  const design = ok(s.dispatch("page.create", { name: "Application UI", folder: ["Product"] }, person)).value as Id;
  const make = (parent: Id, node: Record<string, unknown>, origin = person) => ok(s.dispatch("node.create", { parent, node }, origin)).value as Id;
  const sticky1 = make(research, { kind: "sticky", name: "Note 1", text: "People lose short ideas between meetings", color: "yellow" });
  const sticky2 = make(research, { kind: "sticky", name: "Note 2", text: "A list of at most five keeps it light", color: "yellow" });
  const connector = make(research, { kind: "connector", name: "leads to", from: sticky1, to: sticky2, label: "so" });
  const evidence = make(research, { kind: "evidence", name: "Interview 3", claim: "Wants to jot a note in under five seconds", basis: "observed",
    source: { type: "interview", uri: "research/interviews/03.md", locator: "line 41", quote: "I just need somewhere to dump it" } });
  const frame = make(design, { kind: "frame", name: "Notes panel", size: [390, 844], appFrame: true, appearance: [{ kind: "fill", id: "f1", paint: solid(1, 1, 1), opacity: 1, blend: "normal" }] });
  const logo = make(frame, { kind: "path", name: "Mark", d: "M0 0 L40 0 L40 40 L0 40 Z", appearance: [
    { kind: "fill", id: "f1", paint: { kind: "linearGradient", from: [0, 0], to: [40, 40], stops: [{ at: 0, color: [1, 0, 0, 1] }, { at: 1, color: [0, 0, 1, 1] }] }, opacity: 1, blend: "normal" },
    { kind: "fill", id: "f2", paint: solid(0, 0, 0), opacity: 0.2, blend: "multiply" },
    { kind: "stroke", id: "s1", paint: solid(0, 0, 0), width: 2, align: "center", opacity: 1, blend: "normal" },
    { kind: "effect", effect: { id: "e1", type: "dither", params: { method: "bayer", matrix: 4, levels: 2 }, seed: 7, visible: true } },
  ] });
  const title = make(frame, { kind: "text", name: "Title", content: "Notes", fontFamily: "Inter", fontSize: 21, appearance: [] });
  return { s, research, design, sticky1, sticky2, connector, evidence, frame, logo, title, make };
}

