# Reference Documentation (`docs/`)

These sixteen Markdown documents are preserved verbatim from the upstream specification workspace (`FattWaffles/vibestack-design-workspace`, commit `919a658`, 2026-12-07). They serve as the complete product, interface, architecture, roadmap, audit, and decision reference alongside the formal VibeStack models in `spec/` and the interactive prototype in `prototype/index.html`.

> Note: The upstream repository's top-level `README.md` is preserved here as `SOURCE_README.md` so this directory can carry its own index.

## Order of Authority

A lower document never overrides a higher one (`PRODUCT_SPEC.md`, section 14):

1. `PRODUCT_SPEC.md` — Master product specification (consolidates all four briefs and the master amendment). Wins over every other file.
2. `WORKSPACE_SPEC.md` — Approved fixed six-column workspace arrangement, top menus, bottom dock, presets, and per-panel requirements.
3. `FEATURE_REGISTRY.md` — Generated catalog of all 1,199 capabilities across 62 sections and 19 phases (built from `registry/` via `python3 tools/build_registry.py`).
4. `ARCHITECTURE.md` and `MOTION_AND_NODES.md` — Three-layer architecture, 29 planned packages, canonical document model, storage, commands, renderer, motion engine, node engine, expressions, and media pipeline.
5. `AGENT_PROTOCOL.md`, `VIBESTACK_INTEGRATION.md`, and `DESIGN_SYSTEM.md` — Agent run lifecycle, roles, autonomy classes, VibeStack adapter contract, and the workspace's own golden-proportion OKLCH design system.
6. `ROADMAP.md` and `DECISIONS.md` — Phases 0 to 18 with measurable acceptance criteria, 40 architectural decisions, and open questions.
7. Evidence (not requirements): `PHASE_0_REPORT.md`, `REPOSITORY_AUDIT.md`, and `AGENT_HARNESS_AUDIT.md`.
8. Operational reference: `CLAUDE.md`, `HANDOFF.md`, and `SOURCE_README.md`.

## Formal Specifications

The behavioural core derived from these documents is formalized and machine-checked with VibeStack (Quint + Dafny) under `spec/`:

- `spec/index.md` — Root overview and navigation index
- `spec/shared/types.md` — Shared sum types, predicates, and universal laws
- `spec/workspace/index.md`, `spec/commands/index.md`, `spec/document/index.md`, `spec/trace/index.md`, `spec/agents/index.md`, `spec/permissions/index.md`, `spec/motion/index.md`, `spec/nodes/index.md`, `spec/designSystem/index.md`
