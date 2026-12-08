# VibeStack Design Workspace

Formally specified, interactive design workspace built on [Vibestack](https://github.com/SlopDotCash/vibestack) (`specs-only` mode).

## Repository Layout

- `spec/` — Formal stories, rules, and Quint state-machine models (verified by Quint simulation + Dafny proofs, reconciled in `spec/lock.json`)
- `prototype/index.html` — Interactive VibeStack Studio prototype (live preview, `data-proto-id` click-to-comment anchoring, responsive Desktop/Mobile viewports, zero external CDN dependencies)
- `prototype.html` — Standalone root entry prototype mirroring `prototype/index.html` for direct browser opening
- `docs/` — Preserved product specifications, architectural decisions, roadmap, and design references
- `registry/` — Master capability registry and supporting schemas (`tools/build_registry.py`)

## Prerequisites

- Node 26+ (`.nvmrc`: `26.13.0`)
- `pnpm@10.24.0`
- Formal toolchain (`Dafny 4.11`, `Z3`, Quint evaluator) — installed and verified via `pnpm exec vibestack doctor --install`

## Commands

```bash
# Install dependencies and verify formal toolchain
pnpm install
pnpm exec vibestack doctor --install

# Simulate models, replay generated core, run Dafny proofs, and check review/prototype gates
pnpm check

# CI check (refuses unwritten spec/lock.json changes)
pnpm check --frozen

# Regenerate gen/ modules only
pnpm gen

# Launch Vibestack Studio (Specs, States graph, and Prototypes view)
pnpm studio
```
