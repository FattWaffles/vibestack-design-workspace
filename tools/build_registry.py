#!/usr/bin/env python3
"""Builds FEATURE_REGISTRY.md from the data in registry/.

Run from anywhere:  python3 tools/build_registry.py
Standard library only, Python 3.9 or newer.

Data:
  registry/meta.txt          date, baseline count, phase names, change log
  registry/NN-name.txt       one file per section: a header, a line of three hyphens, then rows
  registry/crossref.txt      where an item listed again in the amendment already lives
  registry/baseline_ids.txt  the 412 identifiers of the first registry; none may ever go missing

A row is:  id | capability | key=value | key=value ...
  p  phase            c  class        d  depends on (identifiers, comma separated)
  a  accept           v  verify       l  known limits      n  note
  s  status           alias=1 marks a menu entry for a command counted elsewhere
A key left out takes the section's value. The build fails on a duplicate identifier, a missing
baseline identifier, an unknown identifier in a depends list or the cross-reference, a dependency
that arrives in a later phase, a dependency loop, an unknown class, status or phase, or a long
dash anywhere in the output.
"""
import os
import re
import sys
from collections import Counter, OrderedDict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "registry")
OUT = os.path.join(ROOT, "FEATURE_REGISTRY.md")
CLASSES = ("product", "interface", "architectural", "future")
STATUSES = ("Planned", "In development", "Implemented", "Verified", "Blocked")
KEYS = {"p": "phase", "c": "class", "d": "depends", "a": "accept", "v": "verify", "l": "limits", "n": "note", "s": "status", "alias": "alias"}


def fail(message):
    sys.exit("build_registry: " + message)


def read_meta():
    meta = {"phases": OrderedDict(), "log": []}
    for line in open(os.path.join(DATA, "meta.txt")):
        line = line.rstrip("\n")
        if not line.strip() or line.startswith("#"):
            continue
        key, _, value = line.partition(":")
        key, value = key.strip(), value.strip()
        m = re.match(r"^phase (\d+)$", key)
        if m:
            meta["phases"][int(m.group(1))] = value
        elif key == "log":
            meta["log"].append([part.strip() for part in value.split("|", 1)])
        else:
            meta[key] = value
    return meta


def read_sections():
    sections = []
    for name in sorted(os.listdir(DATA)):
        if not re.match(r"^\d\d-.*\.txt$", name):
            continue
        head, rows, in_rows = {}, [], False
        for number, line in enumerate(open(os.path.join(DATA, name)), 1):
            line = line.rstrip("\n")
            if not line.strip() or line.startswith("#"):
                continue
            if line.strip() == "---":
                in_rows = True
                continue
            if not in_rows:
                key, _, value = line.partition(":")
                head[key.strip()] = value.strip()
                continue
            parts = [part.strip() for part in line.split(" | ")]
            if len(parts) < 2:
                fail("%s line %d: a row needs an identifier and a capability" % (name, number))
            row = {"id": parts[0], "capability": parts[1]}
            for part in parts[2:]:
                key, sep, value = part.partition("=")
                if not sep or key not in KEYS:
                    fail("%s line %d: cannot read '%s'" % (name, number, part))
                row[KEYS[key]] = value.strip()
            rows.append(row)
        for key in ("section", "source", "class", "accept", "verify"):
            if key not in head:
                fail("%s: the header has no '%s'" % (name, key))
        m = re.match(r"^(\d+)\. (.+)$", head["section"])
        if not m:
            fail("%s: the section line must read 'section: 12. Title'" % name)
        head["number"], head["title"], head["file"] = int(m.group(1)), m.group(2), name
        for row in rows:
            row["phase"] = int(row.get("phase", head.get("phase", -1)))
            row["class"] = row.get("class", head["class"])
            if "depends" not in row:
                # the section's default applies, except that a capability never depends on itself
                inherited = [d.strip() for d in head.get("depends", "none").split(",") if d.strip() != row["id"]]
                row["depends"] = ", ".join(inherited) or "none"
            row["status"] = row.get("status", "Planned")
            row["limits"] = row.get("limits", head.get("limits", "none known"))
            row["alias"] = row.get("alias") == "1"
            row["section"] = head["number"]
        sections.append((head, rows))
    sections.sort(key=lambda pair: pair[0]["number"])
    return sections


def cell(text):
    return str(text).replace("|", "\\|")


def ids_cell(text):
    if text == "none":
        return "none"
    return ", ".join("`%s`" % part.strip() for part in text.split(",") if part.strip())


def main():
    meta = read_meta()
    sections = read_sections()
    rows = [row for _, section_rows in sections for row in section_rows]
    real = [row for row in rows if not row["alias"]]
    known = Counter(row["id"] for row in real)
    doubled = sorted(i for i, n in known.items() if n > 1)
    if doubled:
        fail("duplicate identifiers: " + ", ".join(doubled))
    baseline = [line.strip() for line in open(os.path.join(DATA, "baseline_ids.txt")) if line.strip()]
    if len(baseline) != int(meta["baseline"]):
        fail("baseline_ids.txt holds %d identifiers, meta.txt says %s" % (len(baseline), meta["baseline"]))
    missing = [i for i in baseline if i not in known]
    if missing:
        fail("baseline identifiers missing: " + ", ".join(missing))
    for row in rows:
        where = "%s (section %d)" % (row["id"], row["section"])
        if row["class"] not in CLASSES:
            fail("%s: unknown class '%s'" % (where, row["class"]))
        if row["status"] not in STATUSES:
            fail("%s: unknown status '%s'" % (where, row["status"]))
        if row["phase"] not in meta["phases"]:
            fail("%s: unknown phase %s" % (where, row["phase"]))
        if row["alias"] and row["id"] not in known:
            fail("%s: a menu entry for a command that is not in the registry" % where)
        if row["depends"] != "none":
            for dep in (part.strip() for part in row["depends"].split(",")):
                if dep not in known:
                    fail("%s: depends on unknown identifier '%s'" % (where, dep))
                if dep == row["id"] and not row["alias"]:
                    fail("%s: depends on itself" % where)
    # dependencies must be deliverable: nothing may wait on a later phase, and there may be no loop
    by_id = {row["id"]: row for row in real}
    deps_of = {i: ([] if r["depends"] == "none" else [d.strip() for d in r["depends"].split(",")]) for i, r in by_id.items()}
    for i, deps in deps_of.items():
        for dep in deps:
            if by_id[dep]["phase"] > by_id[i]["phase"]:
                fail("%s (phase %d) depends on %s, which arrives later (phase %d)" % (i, by_id[i]["phase"], dep, by_id[dep]["phase"]))
    done, open_now = set(), []

    def walk(i):
        if i in done:
            return
        if i in open_now:
            fail("dependency loop: " + " -> ".join(open_now[open_now.index(i):] + [i]))
        open_now.append(i)
        for dep in deps_of[i]:
            walk(dep)
        open_now.pop()
        done.add(i)

    sys.setrecursionlimit(10000)
    for i in deps_of:
        walk(i)
    crossref = []
    path = os.path.join(DATA, "crossref.txt")
    if os.path.exists(path):
        for number, line in enumerate(open(path), 1):
            line = line.rstrip("\n")
            if not line.strip() or line.startswith("#"):
                continue
            parts = [part.strip() for part in line.split(" | ")]
            if len(parts) != 3:
                fail("crossref.txt line %d: needs group | item | identifiers" % number)
            for ref in (part.strip() for part in parts[2].split(",")):
                if ref not in known:
                    fail("crossref.txt line %d: unknown identifier '%s'" % (number, ref))
            crossref.append(parts)

    base = set(baseline)
    total, added = len(real), len(real) - len(baseline)
    status = Counter(row["status"] for row in real)
    aliases = len(rows) - len(real)
    out = []
    w = out.append
    w("# Feature registry")
    w("")
    w("Every capability asked for in the briefs and in the master amendment, with one explicit status each. Nothing asked for is left out, and nothing here is a visual placeholder for a function.")
    w("The requirement text is `PRODUCT_SPEC.md`, with `WORKSPACE_SPEC.md` for the workspace; if this file disagrees with either, they win and this one is corrected in the same change.")
    w("")
    w("## How this file is made")
    w("")
    w("This file is generated. Do not edit it by hand. Edit the data in `registry/` and run `python3 tools/build_registry.py` (decision 37). The build refuses to write the file if an identifier is duplicated, if any of the %d identifiers of the first registry is missing (`registry/baseline_ids.txt`), if a depends list names an identifier that does not exist or one that arrives in a later phase, if dependencies form a loop, or if a long dash appears." % len(baseline))
    w("")
    w("## Status")
    w("")
    w("| Status | Meaning | Evidence needed |")
    w("|---|---|---|")
    w("| Planned | Listed, no code | none |")
    w("| In development | Work has started | a branch |")
    w("| Implemented | The command exists, validates its input, can be undone, runs headless | passing tests, in the same commit |")
    w("| Verified | Its acceptance criteria were run and passed | date and commit recorded in the Note column |")
    w("| Blocked | Cannot proceed | the blocker named in the Note column |")
    w("")
    w("A menu item is enabled only when its capability is Implemented or Verified (`DECISIONS.md`, decision 7).")
    w("Phase 0 built probes under `experiments/phase0/`, not product code, so it moved no status. Where a probe showed that something is feasible or found a limit, the row says so in Limits or Note.")
    w("")
    w("## Reading a row")
    w("")
    w("Every capability carries nine things: identifier, description (Capability), category (its section), dependencies, phase, acceptance criteria, verification method, status and known limitations.")
    w("")
    w("- **Accept** and **Verify**: each section opens with the acceptance rule and the verification method that hold for every row in it. A row that reads \"section rule\" uses them as written. A row with its own text sharpens or replaces the rule for that capability.")
    w("- **Class** is the requirement class (decision 36) in one word: product (approved product requirement), interface (approved interface requirement), architectural (architectural requirement), future (future capability: the architecture must leave room, delivery is late). No row is a verified implementation yet. Candidate dependencies and experimental infrastructure are not capabilities and live in `ARCHITECTURE.md` and the audits.")
    w("- **Depends on** names the capabilities that must exist first.")
    w("- **Phase** is the phase of `ROADMAP.md` in which the capability is first delivered. A note says where it is completed later.")
    w("- **Limits** records a known limitation, most of them found in Phase 0, or \"none known\".")
    w("")
    w("## Count on %s" % meta["date"])
    w("")
    w("%d capabilities: %d from the first registry, all kept, and %d added by the master amendment." % (total, len(baseline), added))
    w(" ".join("%s: %d." % (name, status.get(name, 0)) for name in STATUSES))
    w("%d further rows marked \"(menu)\" are Object menu entries for a command already counted in section 6." % aliases)
    w("")
    w("| Phase | Name | From the first registry | Added by the amendment | Total |")
    w("|---:|---|---:|---:|---:|")
    for number, name in meta["phases"].items():
        mine = [row for row in real if row["phase"] == number]
        old = sum(1 for row in mine if row["id"] in base)
        w("| %d | %s | %d | %d | %d |" % (number, name, old, len(mine) - old, len(mine)))
    w("")
    w("| Section | Capabilities |")
    w("|---|---:|")
    for head, section_rows in sections:
        w("| %d. %s | %d |" % (head["number"], head["title"], sum(1 for row in section_rows if not row["alias"])))
    w("")
    for head, section_rows in sections:
        w("## %d. %s" % (head["number"], head["title"]))
        w("")
        w("Source: %s." % head["source"].rstrip("."))
        w("Acceptance rule for every row here: %s" % head["accept"])
        w("Verification method: %s" % head["verify"])
        if head.get("intro"):
            w(head["intro"])
        w("")
        w("| ID | Capability | Class | Depends on | Phase | Accept | Verify | Status | Limits | Note |")
        w("|---|---|---|---|---:|---|---|---|---|---|")
        for row in section_rows:
            name = "`%s`" % row["id"] + (" (menu)" if row["alias"] else "")
            w("| %s | %s | %s | %s | %d | %s | %s | %s | %s | %s |" % (
                name, cell(row["capability"]), row["class"], ids_cell(row["depends"]), row["phase"],
                cell(row.get("accept", "section rule")), cell(row.get("verify", "section rule")), row["status"],
                cell(row["limits"]), cell(row.get("note", ""))))
        w("")
    if crossref:
        w("## Where items listed again by the amendment live")
        w("")
        w("The amendment repeats many requirements that the first registry already held, and names some by a broader word. They are not counted twice. This table shows, for each such item, the rows that carry it, so that nothing is lost by deduplication.")
        w("")
        w("| Amendment list | Item as written | Carried by |")
        w("|---|---|---|")
        for group, item, refs in crossref:
            w("| %s | %s | %s |" % (cell(group), cell(item), ids_cell(refs)))
        w("")
    w("## Change log")
    w("")
    for date, text in meta["log"]:
        w("- %s: %s" % (date, text))
    w("")
    text = "\n".join(out)
    for dash in ("—", "–"):
        if dash in text:
            line = next(i for i, l in enumerate(out, 1) if dash in l)
            fail("a long dash appears in the output, line %d: %s" % (line, out[line - 1][:120]))
    open(OUT, "w").write(text)
    per_phase = Counter(row["phase"] for row in real)
    print("FEATURE_REGISTRY.md written: %d capabilities (%d baseline kept, %d added), %d menu entries, %d sections" % (total, len(baseline), added, aliases, len(sections)))
    print("per phase: " + ", ".join("%d: %d" % (n, per_phase.get(n, 0)) for n in meta["phases"]))


if __name__ == "__main__":
    main()
