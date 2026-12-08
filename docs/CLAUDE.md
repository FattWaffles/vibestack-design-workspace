# VibeStack Design Workspace

A unified professional creative development environment: Illustrator-class creative tools, Figma-class interface design, FigJam-class research, After Effects-class motion and compositing, Blender-style node editing, with VibeStack as the specification and verification dependency, Git, and agents that work in the background. The creative application is the product and works without AI; AI extends it. Working title; the name is not decided.

**State on 2026-12-07: the specification is written, Josie's master amendment is folded in, and Phase 0 verification has been run. No product code exists. The Phase 0 findings and decisions 23 to 40 wait for Josie's review. Do not start production implementation before she approves.** Verification spikes and specification drafting listed in `HANDOFF.md` may proceed in parallel.

If a file `SESSION_HANDOFF.md` exists in this folder, read it before anything else: it holds work that was in flight when the last session on this machine stopped. It is local and never committed.

## Read first

One order of authority. A lower file never overrides a higher one.

| File | Holds |
|---|---|
| `PRODUCT_SPEC.md` | What the product must be. The master specification. Wins over every other file |
| `WORKSPACE_SPEC.md` | The approved workspace arrangement and each panel's requirements |
| `FEATURE_REGISTRY.md` | Every capability with its phase and status. Generated: edit `registry/`, then run `python3 tools/build_registry.py` |
| `ARCHITECTURE.md` | Modules, document model, commands, rendering, storage, security, testing, dependencies |
| `MOTION_AND_NODES.md` | Motion engine, node engine, expressions, synchronized editing rules, media pipeline |
| `AGENT_PROTOCOL.md` | How agents are assigned, isolated, limited, reviewed and accepted |
| `VIBESTACK_INTEGRATION.md` | What VibeStack is and is not, from its source and from running it; the adapter |
| `DESIGN_SYSTEM.md` | The workspace's own interface: layout, proportion, type, color |
| `ROADMAP.md` | Nineteen phases and measurable acceptance criteria |
| `DECISIONS.md` | Every decision with its reason, and the open questions |
| `PHASE_0_REPORT.md`, `REPOSITORY_AUDIT.md`, `AGENT_HARNESS_AUDIT.md` | Evidence. Not requirements |
| `HANDOFF.md` | State and open tasks for other developers and their agents |

Keep them true: when code or a decision changes what one says, change the document in the same commit.

## Rules that do not bend

1. **Never drop, merge away or shrink a requirement.** If something in `PRODUCT_SPEC.md`, `WORKSPACE_SPEC.md` or `FEATURE_REGISTRY.md` cannot be done, mark it Blocked with the reason and tell Josie. Only she removes a feature. Research may change how the product is built, not what is built.
2. **Never fake a feature.** No menu item, button, panel or node that looks finished and does nothing. A control is enabled only when its capability is Implemented or Verified.
3. **Never change the product direction or the workspace.** The default arrangement is fixed: project explorer, creative tool rail, layers and components panel, canvas, inspector, agent window; menus and contextual toolbar on top; timeline, graph editor, node editor and versions at the bottom. Workspace presets may rearrange; the default stays available. The inspector is never replaced by a chat window.
4. **The designer keeps creative authority.** People draw directly. Agent output stays editable. Nothing of an agent's reaches `main` without a person.
5. **Verify before claiming.** Nothing about VibeStack or a library is stated as fact unless it was read in source or run. Say demonstrated, suspected or unverified. No numeric scores. A library's own claim is not verification.
6. **One command system.** Menus, shortcuts, inspectors, timelines, nodes, the command line and agents all dispatch registered commands. There is no separate editing path for agents.
7. **One document.** Research, illustration, interface design and motion are pages and objects in the same project format. Moving an object keeps its id and relationships. A copy gets new ids and records where it came from.
8. **Geometry is real.** Outline Stroke, Offset, Booleans and Expand Appearance return editable paths, never a picture of the result.
9. **Engines before effects.** Geometry and appearance are built and verified before advanced effects.
10. **Nothing is silently overwritten or discarded.** Not animation data when switching editors, not creative work when code changes, not effects on export.
11. **No Adobe, Figma or Blender code, assets, icons or branding.** Interaction conventions only.
12. **Check a library's licence before adding it.** See `DECISIONS.md`, decision 18. Nothing under GPL or AGPL is linked or copied.
13. **Agents do not widen their own permissions.** Routine work inside an approved scope needs no prompt. Changes to approved requirements, shared design systems, destructive operations, external actions, deployment and merging need a person.

## Status of a capability

Planned, In development, Implemented, Verified, Blocked. Implemented needs passing tests in the same commit. Verified needs the acceptance criteria run, with date and commit in the registry. Change the status in `registry/` and regenerate in the same commit as the work. A probe under `experiments/` never changes a status.

## Working with VibeStack

- Pinned by release tarball address, called only through `packages/vibestack-adapter`. The version flag of the scaffolder looks on npm and fails.
- **Never scaffold or initialise VibeStack inside this repository or any other.** It registers a git hook in the repository it finds itself in. A generated application is its own repository (decision 38).
- In a VibeStack project: never edit `gen/`, `.spec-cache/`, `.studio/` or `spec/lock.json`. Never run `accept` unless Josie asks. Never weaken or delete a rule or a test to pass a check. Its generated `AGENTS.md` asks agents to merge and push: do not.
- A new worktree needs `pnpm install` before an agent starts in it.
- Story and rule text lives only in `spec/**/*.md`. Tokens that reach code live only in `packages/design-system/tokens.json`.
- VibeStack's lint refuses effect hooks, timers, animation frames and literal colors. Engines and interface code live outside it (decision 40).
- On 2026-12-07 `packages/`, `spec/` and CI do not exist, and they are not to be created before the Phase 0 review (`HANDOFF.md`, rule 4). The lines here and under Testing that name them describe the product once Josie approves it, and several rest on decisions that are still Proposed (14, 15, 38, 40). Until then a spike calls VibeStack directly, from a sandbox in its own folder outside this repository.

## Experiments

- `experiments/phase0/` holds the Phase 0 probes and their results. They are throwaway. Product code never imports them.
- A new spike gets its own folder `experiments/<short-name>/` and its own branch `spike/<short-name>`. See `HANDOFF.md`.
- `experiments/.tools/` and `experiments/.sandbox/` are local and ignored by git. Logs and results are committed only with home folder paths replaced.

## Testing

- Every command: input validation test, undo round-trip property test, the same test headless.
- Geometry: property-based tests and a corpus. Every defect becomes a corpus case.
- Renderer and effects: reference-image tests on the CPU path, in the engine packages only.
- Motion, nodes and expressions: evaluation against a reference, cache counts, and a hostile-input suite for expressions.
- Behavioural core: rules in `spec/`, proved; `vibestack check --frozen` in CI.
- Adapter: contract tests against the pinned VibeStack release.
- End to end: browser journeys that cite their story.
- Break the code on purpose once to see the test fail. Report results as they are. A failing test is reported with its output.

## Git

- `main` always passes. Work on branches. Small commits that name the capability IDs they touch.
- Agent runs live on `run/<run id>` branches in worktrees, never on `main`.
- Do not push to `main` and do not force push. Push a `spike/<short-name>` branch only to open a pull request for Josie's review (`HANDOFF.md`, rules 2 and 3), and only when the developer you work for asks. Any other push needs Josie to ask. Only Josie decides what merges.
- Never commit secrets, local settings, logs that still hold home folder paths, or `LOCAL_INFRASTRUCTURE_AUDIT.md`.

## Writing in this project

Plain words. No em dashes. No invented codes. Paths in full from the project root, quoted when they hold a space. Dates as 2026-12-07.

## Where things are

- This project: `~/Documents/Claude/Projects/12-2026-VibeStack-Design-Workspace/`
- VibeStack: https://github.com/lalalune/vibestack, which now resolves to `SlopDotCash/vibestack` (audited at commit `1d96f16d`, release v0.4.0, run on 2026-12-07)
- Conceptual reference: https://github.com/eliza-research/thenetwork/issues/1678
- Proportion scripts: `~/.claude/skills/golden-ratio-design/scripts/`
- Node 26 for the probes: `experiments/.tools/node/bin` (local, not in git)
- The paths above that start with `~`, and the Node under `experiments/.tools/`, exist on Josie's machine only. The proportion scripts are not in this repository, so a fresh clone cannot run the `golden_lint.py` check that `DESIGN_SYSTEM.md` names.

## Next step

Josie reviews `PHASE_0_REPORT.md` and decisions 23 to 40 and answers the open questions in `DECISIONS.md`. Then Phase 1 in `ROADMAP.md`: the workspace foundation.
