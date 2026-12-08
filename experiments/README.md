# Experiments

Throwaway probes that test whether the plan can work. Nothing here is product code, and product code never imports from here.

- `phase0/`: the Phase 0 verification of 2026-12-07. What it showed is in `PHASE_0_REPORT.md` at the project root.
  - `src/`: a probe of the unified document, command registry, animation channels, node graph engine and expression language.
  - `test/`: its 16 tests. Run with `pnpm install && pnpm test` (Node 26 or newer).
  - `render/`: the CanvasKit operations probe and CPU benchmark.
  - `layout/`: the approved workspace arrangement in a dock library with a GPU canvas. Serve with `node layout/serve.ts`.
  - `host/`: a host process that runs a real coding agent in a VibeStack worktree while a simulated designer keeps editing.
  - `results/`: recorded results. Home folder paths are replaced with `<project>` and `<home>`.
- New spikes: one folder each, as described in `HANDOFF.md`.

  - `logs/`: the logs of the VibeStack runs and the lint spike, with home folder paths replaced.

Local and ignored by git: `.tools/` (a private Node 26) and `.sandbox/` (the VibeStack test project and the raw agent event stream).
