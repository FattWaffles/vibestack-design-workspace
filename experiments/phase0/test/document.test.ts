// Phase 0 experiments 7, 8 and 10: serialize and restore, persistent relationships,
// research and design objects in one schema. Also the command rules of the amendment.
import { test } from "node:test";
import assert from "node:assert/strict";
import { toFiles, fromFiles, Doc, contentHash, pageOf, type Id } from "../src/doc.ts";
import { listCommands, type Origin } from "../src/commands.ts";
import { buildProject, person, ok } from "./fixture.ts";

const agent: Origin = { by: "agent", agent: "product designer", run: "run_1", grants: ["document.edit", "document.read", "animation.edit", "graph.edit"] };

test("7. a document serializes to files and restores to an equal document", () => {
  const { s } = buildProject();
  const files = toFiles(s.doc);
  const restored = fromFiles(files);
  assert.deepEqual(restored, s.doc);
  assert.deepEqual(toFiles(restored), files, "writing the restored document gives the same bytes");
  assert.equal(Object.keys(files).filter((f) => f.startsWith("design/pages/")).length, 2, "one file per page");
});

test("7. an edit on one page changes only that page's file", () => {
  const { s, title } = buildProject();
  const before = toFiles(s.doc);
  ok(s.dispatch("node.setProperty", { id: title, path: ["content"], value: "My notes" }, person));
  const after = toFiles(s.doc);
  const changed = Object.keys(after).filter((f) => after[f] !== before[f]);
  assert.deepEqual(changed, [`design/pages/${pageOf(s.doc, title)}.json`]);
});

test("7. a file that breaks the schema is refused, not half loaded", () => {
  const { s, frame } = buildProject();
  const files = toFiles(s.doc);
  const page = `design/pages/${pageOf(s.doc, frame)}.json`;
  files[page] = files[page]!.replace('"appFrame": true', '"appFrame": "yes"');
  assert.throws(() => fromFiles(files));
});

test("10. research objects and design objects sit in one schema, on any page", () => {
  const { s, research, design, sticky1, sticky2, connector, frame } = buildProject();
  assert.equal(Doc.safeParse(s.doc).success, true);
  // a sticky note can be created straight on a production design page, inside an application frame
  const r = ok(s.dispatch("node.create", { parent: frame, node: { kind: "sticky", name: "Question", text: "Is five the right limit?", color: "pink" } }, person));
  assert.equal(pageOf(s.doc, r.value as Id), design);
  // copy editable research onto the design page: new identities, provenance kept, the connector follows the copies
  const map = ok(s.dispatch("node.duplicate", { ids: [sticky1, sticky2, connector], parent: design }, person)).value as Record<Id, Id>;
  const copy = s.doc.nodes[map[connector]!]!;
  assert.equal(copy.kind, "connector");
  assert.equal((copy as any).from, map[sticky1]);
  assert.equal((copy as any).to, map[sticky2]);
  assert.equal(copy.provenance.derivedFrom, connector);
  assert.notEqual(map[sticky1], sticky1);
  assert.equal((s.doc.nodes[map[sticky1]!] as any).text, "People lose short ideas between meetings", "the copy is still editable text, not a picture");
  assert.equal(pageOf(s.doc, sticky1), research, "the originals stay where they were");
});

test("8. links connect evidence, a frame, a story and code, and survive a move between pages", () => {
  const { s, research, evidence, frame } = buildProject();
  const story = { type: "story", id: "spec/app/notes.md#Story: Keep short notes" } as const;
  const code = { type: "code", id: "apps/app/src/Notes.tsx" } as const;
  ok(s.dispatch("research.linkEvidence", { evidence, target: { type: "node", id: frame } }, person));
  ok(s.dispatch("trace.link", { from: story, to: { type: "node", id: frame }, relation: "specifies", fromHash: "story-v1" }, person));
  ok(s.dispatch("trace.link", { from: code, to: { type: "node", id: frame }, relation: "implements", fromHash: "code-v1", commit: "abc1234", file: "apps/app/src/Notes.tsx", line: 12 }, { ...agent, grants: ["*"] }));
  const external = { [`story:${story.id}`]: "story-v1", [`code:${code.id}`]: "code-v1" };
  assert.deepEqual(ok(s.dispatch("trace.refresh", { external }, person)).value, {}, "nothing has drifted yet");

  // moving the frame to another page keeps its identity, so every link still points at it
  const idBefore = frame, hashBefore = contentHash(s.doc, frame);
  ok(s.dispatch("page.moveObject", { ids: [frame], parent: research }, person));
  assert.equal(pageOf(s.doc, idBefore), research);
  assert.equal(contentHash(s.doc, frame), hashBefore);
  assert.deepEqual(ok(s.dispatch("trace.refresh", { external }, person)).value, {});

  // design drift: the designer edits the frame after the code was written
  ok(s.dispatch("node.setProperty", { id: frame, path: ["size"], value: [430, 932] }, person));
  const afterDesign = Object.values(ok(s.dispatch("trace.refresh", { external }, person)).value as Record<string, string>);
  assert.deepEqual(afterDesign, ["stale", "stale", "stale"], "every link that touches the frame is flagged");

  // code drift: the file changes on disk; deletion of the story file breaks its link
  s.undo(); s.undo(); // back to the unedited frame and current links
  const drift = ok(s.dispatch("trace.refresh", { external: { [`story:${story.id}`]: null, [`code:${code.id}`]: "code-v2" } }, person)).value as Record<string, string>;
  assert.deepEqual(Object.values(drift).sort(), ["broken", "stale"]);
  assert.equal(Object.values(s.doc.links).filter((l) => l.state === "current").length, 1, "the evidence link is untouched");
});

test("8. deleting an object does not silently drop its links", () => {
  const { s, evidence, frame } = buildProject();
  ok(s.dispatch("research.linkEvidence", { evidence, target: { type: "node", id: frame } }, person));
  ok(s.dispatch("node.delete", { ids: [frame] }, person));
  assert.deepEqual(Object.values(ok(s.dispatch("trace.refresh", { external: {} }, person)).value as object), ["broken"]);
});

test("commands: people and agents use the same registry, with validation, permissions, provenance and undo", () => {
  const { s, frame, logo } = buildProject();
  const snapshot = structuredClone(s.doc);
  // the same command id, run by an agent, records who ran it
  const r = ok(s.dispatch("node.setProperty", { id: logo, path: ["opacity"], value: 0.5 }, agent));
  assert.deepEqual(r.tx!.origin, { by: "agent", agent: "product designer", run: "run_1" });
  assert.deepEqual(r.affected, [logo]);
  assert.equal(s.history.get(logo)!.at(-1), r.tx!.id, "object-level history");
  // an agent without the permission is refused and nothing changes
  const denied = s.dispatch("node.delete", { ids: [frame] }, agent);
  assert.equal(denied.ok === false && denied.error.code, "denied");
  // bad parameters are refused with a readable message
  const bad = s.dispatch("node.setProperty", { id: logo, path: [], value: 1 }, person);
  assert.equal(bad.ok === false && bad.error.code, "invalid_params");
  // structural fields cannot be set behind the model's back
  const structural = s.dispatch("node.setProperty", { id: logo, path: ["parent"], value: "x" }, person);
  assert.equal(structural.ok === false && structural.error.code, "failed");
  // a failing transaction rolls back completely
  const half = s.dispatch("page.moveObject", { ids: [logo, "missing"], parent: frame }, person);
  assert.equal(half.ok, false);
  // undo restores the exact earlier document, redo restores the change
  assert.equal(s.undo(), true);
  assert.deepEqual(s.doc, snapshot);
  assert.equal(s.redo(), true);
  assert.equal(s.doc.nodes[logo]!.opacity, 0.5);
  // every command publishes a parameter schema an agent tool can use
  const list = listCommands();
  assert.ok(list.length >= 19);
  assert.ok(list.every((c) => c.params && typeof c.params === "object" && c.version >= 1 && c.permission));
});

test("commands: undo of every command in a long random session returns the starting document", () => {
  const { s, research, design, frame, logo, sticky1 } = buildProject();
  const start = structuredClone(s.doc);
  const depth = s.undoStack.length;
  let seed = 42;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const made: Id[] = [];
  for (let i = 0; i < 300; i++) {
    const pick = Math.floor(rnd() * 5);
    if (pick === 0) { const r = s.dispatch("node.create", { parent: rnd() < 0.5 ? frame : research, node: { kind: "sticky", name: `n${i}`, text: "x", color: "blue" } }, person); if (r.ok) made.push(r.value as Id); }
    else if (pick === 1) s.dispatch("node.setProperty", { id: logo, path: ["opacity"], value: rnd() }, person);
    else if (pick === 2 && made.length) s.dispatch("page.moveObject", { ids: [made[Math.floor(rnd() * made.length)]!], parent: rnd() < 0.5 ? design : research, index: 0 }, person);
    else if (pick === 3) s.dispatch("node.duplicate", { ids: [sticky1], parent: design }, person);
    else if (made.length) { const id = made.splice(Math.floor(rnd() * made.length), 1)[0]!; s.dispatch("node.delete", { ids: [id] }, person); }
  }
  assert.ok(s.undoStack.length - depth > 200);
  while (s.undoStack.length > depth) s.undo();
  assert.deepEqual(s.doc, start);
});
