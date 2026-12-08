# VibeStack Design Workspace

A visual, specification-driven, agentic software development environment for designers: Illustrator-grade creative tools and Figma-grade interface design, with VibeStack as the specification and application engine. Working title; the name is not decided.

**State on 2026-12-07: planning complete and awaiting Josie's review. No application code exists. Do not start building until she approves the plan.**

## Read first

| File | Holds |
|---|---|
| `PRODUCT_SPEC.md` | What the product must be. The master specification. Wins over every other file |
| `FEATURE_REGISTRY.md` | Every capability with its status and phase |
| `ARCHITECTURE.md` | Modules, data model, command system, rendering, versions, testing and Git standards, libraries |
| `VIBESTACK_INTEGRATION.md` | What VibeStack is and is not, verified in its source; the adapter |
| `AGENT_PROTOCOL.md` | How agents are assigned, isolated, reviewed and accepted |
| `ROADMAP.md` | Phases and measurable acceptance criteria |
| `DESIGN_SYSTEM.md` | The workspace's own interface: layout, proportion, type, color |
| `DECISIONS.md` | Every decision with its reason, and the open questions |

These nine documents are the source of truth. Keep them true: when code or a decision changes what one says, change the document in the same commit.

## Rules that do not bend

1. **Never drop, merge away or shrink a requirement.** If something in `PRODUCT_SPEC.md` or `FEATURE_REGISTRY.md` cannot be done, mark it Blocked with the reason and tell Josie. Only she removes a feature.
2. **Never fake a feature.** No menu item, button or panel that looks finished and does nothing. A capability is enabled in the interface only when its status is Implemented or Verified.
3. **Never change the product direction.** It is a professional creative tool with an engineering system inside it. Not a Figma clone, not a chatbot with a canvas, not an AI preview generator.
4. **The designer keeps creative authority.** People draw directly. Agents propose; nothing of theirs reaches `main` without acceptance.
5. **Verify before claiming.** Nothing about VibeStack or a library is stated as fact unless it was read in source or run. Say demonstrated, suspected or unverified. No numeric scores.
6. **One command system.** Menus, shortcuts, the inspector, the palette, the headless command line and agent tools all dispatch registered commands. Interface code never changes the document directly.
7. **Geometry is real.** Outline Stroke, Offset, Booleans and Expand Appearance return editable paths, never a picture of the result.
8. **Engines before effects.** Geometry and appearance are built and verified before advanced effects.
9. **No Adobe or Figma code, assets, icons or branding.** Interaction conventions only.
10. **Check a library's licence before adding it.** See `DECISIONS.md`, decision 18.

## Status of a capability

Planned, In development, Implemented, Verified, Blocked. Implemented needs passing tests in the same commit. Verified needs the acceptance criteria in `ROADMAP.md` run, with date and commit in the registry. Change the status in `FEATURE_REGISTRY.md` in the same commit as the work.

## Working with VibeStack

- Pinned release, called only through `packages/vibestack-adapter`.
- In a VibeStack project: never edit `gen/`, `.spec-cache/`, `.studio/` or `spec/lock.json`. Never run `accept` unless Josie asks. Never weaken or delete a rule or a test to pass a check.
- VibeStack's hook blocks new Markdown files. Put what you learn in one of the nine documents or in a spec.
- Story and rule text lives only in `spec/**/*.md`.
- Tokens that reach code live only in `packages/design-system/tokens.json`.

## Testing

- Every command: input validation test, undo round-trip property test, the same test headless.
- Geometry: property-based tests and a corpus. Every defect becomes a corpus case.
- Renderer and effects: reference-image tests on the CPU path, in the engine packages only.
- Behavioural core: rules in `spec/`, proved; `vibestack check --frozen` in CI.
- Adapter: contract tests against the pinned VibeStack release.
- End to end: browser journeys that cite their story.
- Report results as they are. A failing test is reported with its output.

## Git

- `main` always passes. Work on branches. Small commits that name the capability IDs they touch.
- Agent runs live on `run/<run id>` branches in worktrees, never on `main`.
- Do not push and do not force push unless Josie asks.
- Never commit secrets or local settings.

## Writing in this project

Plain words. No em dashes. No invented codes. Paths in full from the project root, quoted when they hold a space. Dates as 2026-12-07.

## Where things are

- This project: `~/Documents/Claude/Projects/12-2026-VibeStack-Design-Workspace/`
- VibeStack: https://github.com/lalalune/vibestack (audited at commit `1d96f16d`, release v0.4.0)
- Origin note: https://github.com/eliza-research/thenetwork/issues/1678
- Proportion scripts: `~/.claude/skills/golden-ratio-design/scripts/`

## Next step

Josie reviews the plan and answers the open questions in `DECISIONS.md`. Then Phase 0 in `ROADMAP.md`: verification spikes, no product code.
