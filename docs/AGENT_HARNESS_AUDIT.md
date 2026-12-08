# Agent harness audit

What the workspace should reuse for agent orchestration instead of building a harness from nothing.

## Date and method

| Field | Answer |
|---|---|
| Date reviewed | 2026-12-07 |
| Decision this audit changes | Whether the workspace adopts an existing agent harness, reuses parts of several, or builds its own; and which seam the host uses to drive agents |
| What a good answer looks like | A named reuse source for every required capability, a seam that keeps drivers replaceable, and a list of what stays the product's own work |
| Metadata | `gh api` for repository state, licence, releases and contributors, read on 2026-12-07 |
| Source | Shallow or sparse clones, read at the commit listed for each candidate. The clones were temporary and are not kept |
| Documentation | Official pages for Claude Code and Codex, fetched on 2026-12-07 |
| Local help text | `claude --help` and the help of `claude agents`, `claude auto-mode`, `claude mcp`, `claude plugin`, version 2.1.334 |
| Not done | Nothing was installed, nothing was run, no test suite was executed, no model session was started |

How to read the status words in this file:

- **demonstrated**: read in source, in help text or in official documentation at the version given. It never means the feature was run.
- **suspected**: inferred from what was read.
- **unverified**: claimed by the project, or not confirmed in what was read.

Contributor concentration is the share of commits held by the most active account among the 100 most active accounts GitHub reports. It is a measurement, not a judgment. The Codex documentation at `developers.openai.com/codex` now redirects to `learn.chatgpt.com/docs`; the pages were read there and carry OpenAI Developers branding.

## Overall verdict

### 1. What is it?

An audit of the ten named harnesses and protocols and four added ones (Agent Client Protocol, the Vercel AI SDK harness packages, pi, Mastra), checked against thirty-one orchestration capabilities the workspace needs for build runs and design runs.

### 2. What is genuinely good or original?

| Finding | Source | Status |
|---|---|---|
| Codex enforces its permissions with an operating system sandbox on macOS, Linux and Windows, and its app server sends approval requests to the client as protocol messages | `codex-rs/sandboxing/src/seatbelt.rs`, `codex-rs/linux-sandbox/src/bwrap.rs`, `codex-rs/windows-sandbox-rs`, `codex-rs/app-server-protocol/src/protocol/common.rs` | demonstrated |
| Claude Code has a layered rule engine (deny, then ask, then allow), hooks that run before tool calls, a spend cap, and a documented control protocol over its JSON stream | `claude --help`; Claude Code permissions page; `src/claude_agent_sdk/_internal/query.py` in the Python SDK | demonstrated |
| The Agent Client Protocol already has adapters for both planned drivers, and two other products drive agents through it | `agentclientprotocol/claude-agent-acp`, `agentclientprotocol/codex-acp`; OpenHands `docs/ACP_AGENTS.md`; Eliza `packages/plugin-agent-orchestrator/src/acp.vibe` | demonstrated |
| Several projects say plainly what they do not protect against: opencode ("does not sandbox the agent"), pi (no permission system), the Agent Client Protocol (permission requests are advisory), Claude Code (a Bash rule "isn't a security boundary") | opencode `SECURITY.md`; pi `README.md` line 90; `docs/protocol/v1/security.mdx`; Claude Code permissions page | demonstrated |
| LangGraph's checkpoint plus interrupt design is the clearest model for a run that stops for a person and continues later | `libs/langgraph/langgraph/types.py` lines 100 and 976, `libs/checkpoint` | demonstrated |

### 3. What did the investigation uncover that is not obvious?

| Check | Result | Status |
|---|---|---|
| Moves and renames | `All-Hands-AI/OpenHands` is now `OpenHands/OpenHands` and is no longer the agent: it is Agent Canvas, a control center written in TypeScript. The agent moved to `OpenHands/software-agent-sdk` (Python). `sst/opencode` is now `anomalyco/opencode`. `lalalune/vibestack` now resolves to `SlopDotCash/vibestack`. `zed-industries/agent-client-protocol` is now `agentclientprotocol/agent-client-protocol` | demonstrated |
| Archived | `microsoft/autogen` is archived. Its README says no bug fixes and no security fixes, and points to Microsoft Agent Framework (Python and .NET) | demonstrated |
| Stalled | Aider: last commit 2026-05-22, last release v0.86.0 on 2025-08-09 | demonstrated |
| Eliza | The default branch is a rewrite, "Eliza on Vibestack", version 4.0.0-alpha.0, written in `.vibe` files with the VibeStack toolchain vendored in `vibestack/`. One account holds about 89 percent of commits | demonstrated |
| The Claude Agent SDK is the command line in a wrapper | The SDK starts the `claude` binary with `--output-format stream-json --input-format stream-json` and talks over standard input and output. So "SDK or child process" is one seam, not two | demonstrated in the Python SDK source; the TypeScript SDK source is not published |
| `claude -p` trusts the repository | In a `-p` or SDK run there is no trust dialog. Hooks, the `env` block and helper commands in a project's `.claude/settings.json` are used, and `.mcp.json` servers are connected without asking, unless project settings are switched off | demonstrated in documentation |
| Rule text is not a boundary | The Claude Code documentation says a Bash rule matches the command text and "isn't a security boundary around the program". An allow rule for `pnpm check` lets the agent run whatever the `check` script says, and the agent may edit that script | first part demonstrated, second part suspected |
| `canUseTool` does not see everything | The approval callback is not called for tools already allowed by `allowedTools`, by `acceptEdits` or by allow rules. Only a `PreToolUse` hook sees every call | demonstrated, `src/claude_agent_sdk/types.py` lines 2292 to 2350 and 2620 to 2636 |
| `codex exec` cannot ask a person | It "immediately rejects approval requests it receives". A person can only approve through the terminal interface or the app server | demonstrated, `codex-rs/exec/src/approval_warning.rs`, `codex-rs/exec/src/lib.rs` lines 2540 to 2690 |
| Protocol approvals are advisory | The Agent Client Protocol states that the agent "is responsible for honoring the user's decision" | demonstrated |
| Claude file checkpoints are partial | Rewind covers Write, Edit and NotebookEdit only. Changes made by shell commands or by subagents are not restored | demonstrated in documentation |
| Cost reporting differs | Claude Code reports `total_cost_usd` and says it is a client-side estimate. `codex exec` events report token counts only | demonstrated |
| Cline subagents skip approvals | "Configured subagents execute their available tools without inheriting the parent session's tool approval policies or approval callback"; a tool's `autoApprove` defaults to true | demonstrated, `sdk/ARCHITECTURE.md` lines 1286 to 1293, `sdk/packages/shared/src/llms/tools.ts` |
| OpenHands risk labels | The `LLMSecurityAnalyzer` returns the risk level the model wrote on its own action | demonstrated, `openhands-sdk/openhands/sdk/security/llm_analyzer.py` |
| Model Context Protocol changed shape | The 2026-07-28 revision removes the `initialize` handshake and protocol sessions and moves tasks to an extension | demonstrated, `docs/specification/2026-07-28/changelog.mdx` |
| Integrity by behaviour | AutoGen, opencode, pi, the Agent Client Protocol and the Claude Code documentation each state their own limits. Formal review and the community correction loop were not assessed: issue threads and advisories were not read | first part demonstrated, second part unverified |
| Testing | Test files exist in every repository that publishes source (counts in the sections). No test was run, no CI result was read | demonstrated that tests exist; unverified that they pass |
| Dependencies | Both planned drivers are closed or vendor-controlled binaries: Claude Code is proprietary, Codex is Apache-2.0 and four of its five most active accounts carry vendor suffixes. What would be lost by dropping one: that vendor's models and its subscription users | demonstrated |
| Baseline test | Not run. The task was research only, with no paid model session and nothing installed. It belongs in Phase 0: the same five tasks through each seam, see the recheck trigger | not run |
| Falsifiability test | The recommendation is wrong if a Phase 0 spike shows one host interface cannot carry start, stream, approve, interrupt and resume for both drivers, or if an existing harness is found to provide the design-document branch, selective acceptance and person-gated merge | named, not yet tested |
| Contradiction test | Three claims traced. (a) The plan says auto-accepted edits are acceptable "because the worktree is isolated": pi's `packages/coding-agent/docs/security.md` says the working folder "does not prevent commands from accessing other paths", and the Claude Code documentation sends readers to sandboxing for enforcement, so the claim holds for git history and fails for the machine. (b) `canUseTool` is presented as the approval gate: the SDK source says it is skipped for pre-allowed tools. (c) `codex exec --json` is planned as a driver: it cannot carry a person's approval. Own-rules check: VibeStack Studio's spawn line denies `pnpm accept` by command text, the kind of rule the Claude Code documentation says is not a boundary | demonstrated for the sources; the effect on a real run is suspected |
| Privacy flow check | Prompts, file contents and tool output go from the designer's machine to the model vendor of the chosen driver. The Claude Agent SDK README says it collects usage data and feedback. Codex app-server analytics are off unless enabled (`codex-rs/cli/src/main.rs` lines 613 to 627). Agent Canvas depends on `posthog-js`. For this audit, only public repositories and public documentation were read; no project or personal data was sent | demonstrated, except Agent Canvas telemetry behaviour, which is suspected |

### 4. What could it improve in this project?

Project: `12-2026-VibeStack-Design-Workspace`. Proposed changes, none made by this audit:

1. `AGENT_PROTOCOL.md`, section 4, Run: start Claude Code with project settings off (`--setting-sources` without `project`, or `--bare`), with `--strict-mcp-config`, with `--max-budget-usd`, and with a `PreToolUse` hook or a permission host owned by the workspace. Never `bypassPermissions`.
2. `AGENT_PROTOCOL.md`, section 8: add "a worktree is not a sandbox". Turn on the driver's operating system sandbox for shell commands (Claude Code `sandbox` settings, Codex `workspace-write`).
3. `AGENT_PROTOCOL.md`, section 4: give the agent the check through a tool the host owns (an MCP tool that runs `vibestack check`) instead of a Bash allow rule on a script the agent can edit.
4. `ARCHITECTURE.md`: name one driver interface owned by the host. Drive Codex through `codex app-server` when a person must approve, and through `codex exec --json` only for runs where every approval is denied by policy.
5. `ARCHITECTURE.md`: cost roll-up needs a price table kept by the host, because Codex reports tokens.
6. `DECISIONS.md`: a new open question on sign-in. The Agent SDK page says third parties may not offer claude.ai login or rate limits in their products without approval.
7. `VIBESTACK_INTEGRATION.md` and `CLAUDE.md`: the VibeStack repository address now resolves to `SlopDotCash/vibestack`.

### 5. Install, extract ideas, keep as reference, or ignore?

| Verdict | Candidates |
|---|---|
| Install, as pinned drivers and libraries behind the host's own seam, after the Phase 0 spike | Claude Code command line (through its JSON stream or the Agent SDK), Codex command line, the Model Context Protocol TypeScript SDK |
| Extract ideas | Agent Client Protocol (session vocabulary now, optional third driver later), LangGraph, opencode, Cline SDK, OpenHands agent SDK, Vercel harness specification, Eliza orchestrator specification, pi |
| Keep as reference | OpenHands Agent Canvas, Aider, Mastra |
| Ignore | AutoGen |

No candidate is a potential application foundation. The workspace should build a thin host and not adopt a framework.

Recheck trigger: see the last section.

### Conclusion

- Observation: each planned driver already provides most of what a single run needs, and no candidate provides the cross-run work: the run state machine tied to `vibestack check`, the design-document branch, selective acceptance, visual comparison, person-gated merge and cost roll-up across vendors.
- Source: the capability coverage table below, with a path or page for every cell.
- Interpretation: reuse the drivers as engines, reuse the Model Context Protocol for tools, and write the host. Shape the host's driver interface on the Agent Client Protocol's session vocabulary so a third driver is cheap.
- What would disprove it: a Phase 0 spike in which one interface cannot serve both drivers, or a harness that is shown to cover the product-specific rows.
- Status: suspected. The facts under it are demonstrated at source level; the fit is untested.

## Summary table

| Candidate | Commit or version | Licence | Runtime | Classification | Reuse mode | Reason |
|---|---|---|---|---|---|---|
| OpenHands (`OpenHands/OpenHands`, plus `OpenHands/software-agent-sdk`) | `a6cd7736`, v1.50.0; SDK `ef7303ff`, 1.66.0 | MIT; enterprise code is in separate repositories | TypeScript on Node 24 for Agent Canvas; Python 3.12 for the agent | Competitive reference | Adapting architectural patterns | The repository is now a control center for agents, the nearest existing product to the agent window; the agent itself is Python |
| LangGraph | `e37840c3`, 1.2.25; JavaScript port 1.7.7 | MIT | Python; a separate TypeScript port on Node 18 | Architectural reference | Adapting architectural patterns | A graph runtime with checkpoints and interrupts; it has no tools, sandbox or permissions of its own |
| AutoGen | `83909851`, last release python-v0.7.5 | MIT for code, CC-BY-4.0 for documentation | Python, .NET | Unsuitable | Independent implementation | Archived, no security fixes; the successor has no TypeScript runtime |
| opencode (`anomalyco/opencode`) | `7d1900c2`, v2.4.5 | MIT | TypeScript on Bun; a Node build target exists | Integration candidate | Integrating through APIs | Broad TypeScript engine, reachable as a child process over the Agent Client Protocol or its server; states it has no sandbox |
| Cline | `1abc0b82`, v4.1.28; SDK 0.2.2 | Apache-2.0 | TypeScript on Node 22 | Reusable engine | Importing a dependency | The only candidate built to be imported into a Node host; young, and approvals default to automatic |
| Aider | `5dc9490b`, v0.86.0 | Apache-2.0 | Python 3.10 to 3.14 | Architectural reference | Adapting architectural patterns | Good ideas (repository map, architect and editor model pair); no commits since 2026-05-22 |
| Eliza (`elizaOS/eliza`) | `b106ad2e`, 4.0.0-alpha.0 | MIT | VibeLang `.vibe` sources on Node 26 | Architectural reference | Adapting architectural patterns | A specified orchestrator built on VibeStack itself; alpha, one main author, not importable without the toolchain |
| Model Context Protocol (organisation) | Specification `1df64b25`, revision 2026-07-28; TypeScript SDK `bb3111ff`, v2.4.0 | Apache-2.0 for new work, MIT for older contributions | TypeScript on Node 20 for the SDK | Reusable library | Importing a dependency | The standard way to hand the command registry to any driver as tools |
| Claude Code headless mode and Claude Agent SDK | Local 2.1.334; latest v2.1.339; SDK v0.3.339; Python SDK `57b4e4be` | Proprietary, Anthropic Commercial Terms; the Python SDK wrapper is MIT | Native binary; SDK for Node, Bun, Deno | Reusable engine | Integrating through APIs | Planned first driver; richest permission and hook system; closed source |
| OpenAI Codex command line | `cf3c50ff`, rust-v0.176.0-alpha.38 | Apache-2.0 | Rust binary; TypeScript SDK on Node 18 | Reusable engine | Integrating through APIs | Planned first driver; operating system sandbox; approvals need the app server |
| Agent Client Protocol | `791a6153`, v1.23.1; schema v2 in beta | Apache-2.0 | Protocol; TypeScript SDK | Integration candidate | Integrating through APIs | One session protocol with adapters for both drivers; permissions are advisory |
| Vercel AI SDK | `23125e75`, ai 7.1.1; harness 1.0.203 | Apache-2.0 | TypeScript on Node | Reusable library | Importing a dependency | Provider adapters and usage types; its harness packages are marked experimental and assume a supplied sandbox |
| pi (`earendil-works/pi`) | `ff930c4e`, v1.8.0 | MIT | TypeScript on Node 22.19 | Reusable agent subsystem | Importing a dependency | Small agent loop and model layer; no permission system by design |
| Mastra | `879463f1`, core 1.87.0 | Apache-2.0, with `ee/` directories under a source-available enterprise licence | TypeScript on Node | Architectural reference | Adapting architectural patterns | Enterprise-licensed code sits inside core packages |

## Repository state on 2026-12-07

Read with `gh api`. "Share" is the most active account's part of the commits made by the 100 most active accounts.

| Candidate | Current home | Moved or renamed | Archived | Last commit read | Release cadence | Share |
|---|---|---|---|---|---|---|
| OpenHands | `OpenHands/OpenHands` | Yes, from `All-Hands-AI/OpenHands`; the content changed too | No | 2026-12-07 | Every two to four days | About 9 percent (most active person) |
| OpenHands agent SDK | `OpenHands/software-agent-sdk` | New home of the agent | No | 2026-12-08 | Not read | Not measured |
| LangGraph | `langchain-ai/langgraph` | No | No | 2026-12-07 | About weekly | About 15 percent |
| AutoGen | `microsoft/autogen` | No | Yes | 2026-11-12 | None since 2025-09-30 | About 16 percent |
| opencode | `anomalyco/opencode` | Yes, from `sst/opencode` | No | 2026-12-07 | Every few days | About 15 percent; five accounts about 64 percent |
| Cline | `cline/cline` | No | No | 2026-12-07 | About weekly | About 39 percent |
| Aider | `Aider-AI/aider` | No | No | 2026-05-22 | None since 2025-08-09 | About 97 percent |
| Eliza | `elizaOS/eliza` | No | No | 2026-12-07 | Irregular; v2.0.5 on 2026-11-11 | About 89 percent |
| Model Context Protocol specification | `modelcontextprotocol/modelcontextprotocol` | No; licence moving from MIT to Apache-2.0 | No | 2026-12-06 | Dated revisions, the last two on 2025-11-25 and 2026-07-28 | About 21 percent |
| Model Context Protocol TypeScript SDK | `modelcontextprotocol/typescript-sdk` | No; same licence move | No | 2026-12-07 | v2.4.0 and 1.32.2 on 2026-10-23 | About 23 percent |
| Claude Code | `anthropics/claude-code` | No | No | 2026-12-07 | Almost daily | Not meaningful: release automation |
| Claude Agent SDK, TypeScript | `anthropics/claude-agent-sdk-typescript` | Renamed from the Claude Code SDK, per its README | No | 2026-12-07 | Tracks the command line | Not meaningful |
| Claude Agent SDK, Python | `anthropics/claude-agent-sdk-python` | Same rename | No | 2026-12-07 | Several a week; v0.2.190 on 2026-12-04 | Not meaningful |
| Codex | `openai/codex` | No | No | 2026-12-08 | Several alpha tags a day | About 17 percent |
| Agent Client Protocol | `agentclientprotocol/agent-client-protocol` | Yes, from `zed-industries/agent-client-protocol` | No | 2026-12-07 | v1.22.0 on 2026-11-23, v1.23.1 on 2026-12-07 | A release bot about 45 percent; the most active person about 28 percent |
| Vercel AI SDK | `vercel/ai` | No | No | 2026-12-08 | Major lines 5, 6 and 7 all released on 2026-12-04 | About 26 percent |
| pi | `earendil-works/pi` | Yes, from `badlogic/pi-mono` | No | 2026-12-07 | About weekly | About 65 percent |
| Mastra | `mastra-ai/mastra` | No | No | 2026-12-07 | About weekly | About 11 percent (a bot); most active person about 9 percent |

Status of this table: demonstrated.

## Capability coverage

The four strongest candidates for a Node and TypeScript host. Every cell is demonstrated at source, help-text or documentation level unless it says suspected, unverified or not checked. "Absent" means not observed in what was read on 2026-12-07. Nothing here was run.

| Capability | Claude Code and Agent SDK | Codex command line | opencode | Cline SDK |
|---|---|---|---|---|
| Agent lifecycle management | Provided. `--bg`, `claude agents --json`, `attach`, `logs`, `stop`, `rm`, `respawn` in help text | Provided. `thread/start`, `thread/list`, `thread/archive`, `thread/delete` in `codex-rs/app-server-protocol/src/protocol/common.rs` | Provided. `packages/core/src/session/`, `packages/server/src/routes.ts` | Provided. `sdk/packages/core/src/session/`, `sdk/packages/core/src/hub/` |
| Autonomous execution | Provided. `-p`, `--permission-mode`, `--permission-prompts none` | Provided. `codex exec`, `codex-rs/exec/src/cli.rs` | Provided. `packages/cli/src/run/noninteractive.ts` | Provided. `sdk/packages/agents/src/agent-runtime.ts` |
| Parallel execution | Provided. Background sessions and subagents; one process per run is the host's choice | Provided. Several threads per app server; `codex-rs/core/src/tools/handlers/multi_agents_v2.rs` | Provided. `packages/core/src/session/background.ts`, `run-coordinator.ts` | Provided. Hub sessions and `sdk/packages/core/src/session/team` |
| Task delegation | Provided. `--agents`, `AgentDefinition` in `types.py` line 108 | Provided. `multi_agents.rs`, `codex-rs/core/src/codex_delegate.rs` | Provided. `packages/core/src/session/subagent-job.ts` | Provided. Subagents and teams, `sdk/ARCHITECTURE.md` |
| Task dependencies | Absent | Absent. `thread/queue/*` queues messages, not dependent tasks | Absent | Partly. Hub task queue with priority and expiry, `sdk/ARCHITECTURE.md` lines 876 to 953; no dependency edges seen |
| Model routing | Partly. `--model`, `--fallback-model`, per-subagent `model`; Claude models only | Partly. Model per thread, `model/rerouted`, `list_agent_models.rs` | Partly. `packages/core/src/model-resolver.ts`, per-agent model in `agent.ts` | Partly. Provider and model per agent; no routing policy seen |
| Model stacking | Partly. Subagents may use other models and effort levels; no cheap-first escalation | Partly, suspected. `codex-rs/agent-roles`, `compact_model_fallback.rs` | Partly, suspected. Per-agent models allow a planner and an executor | Absent in the files read |
| Provider adapters | Partly. Anthropic, Bedrock, Vertex, Foundry named in help text | Partly. `codex-rs/model-provider`, `ollama`, `lmstudio`, Bedrock notes in `codex-rs/app-server/README.md` | Provided. `packages/ai/src/providers`, `packages/core/src/models-dev.ts` | Provided. `sdk/packages/llms/src/providers` |
| Context management | Provided. `--autocompact`, `PreCompact` hook, `get_context_usage` request | Provided. `codex-rs/core/src/compact.rs`, `thread/compact/start` | Provided. `packages/core/src/session/compaction.ts` | Provided. `sdk/ARCHITECTURE.md` section "Context Compaction" |
| Persistent project memory | Provided. `CLAUDE.md` discovery and auto memory named in help text | Provided. `codex-rs/core/src/agents_md.rs`, `codex-rs/memories/README.md` | Provided. `packages/core/src/instruction-discovery.ts` | Partly, unverified. Rules files were not located in the SDK |
| Scoped memory | Provided. User, project and local scopes; `memory` field per subagent | Partly. `thread/memoryMode/set`; `AGENTS.md` by directory | Partly. `packages/core/src/session/cwd-instructions.ts`, plugin storage | Not checked |
| Tool registration | Provided. In-process tools through `sdk_mcp_bridge.py`; `--mcp-config` | Partly. Through MCP servers; client tools through `item/tool/call`, stability unverified | Provided. `packages/core/src/tool.ts`, `packages/sdk/src/tool.ts` | Provided. `tools` in the agent config, `sdk/packages/core/src/extensions/tools` |
| MCP integration | Provided. `claude mcp`, `--mcp-config`, `--strict-mcp-config` | Provided. `codex-rs/rmcp-client`, `codex mcp` | Provided. `packages/core/src/mcp/` | Provided. `sdk/packages/core/src/extensions/mcp` |
| Skills and plugins | Provided. `--plugin-dir`, `claude plugin`, `skills` option | Provided. `codex-rs/skills`, `codex-rs/plugin` | Provided. `packages/core/src/skill.ts`, `packages/plugin` | Provided. `sdk/packages/core/src/extensions/plugin` |
| Permissions | Provided. Rules, modes, hooks, `--restricted`; enforced by the binary, optional sandbox for shell commands on macOS and Linux | Provided. Sandbox mode, approval policy and `codex-rs/execpolicy`; enforced by the operating system | Partly. `packages/core/src/permission.ts`; `SECURITY.md` says it is not a security boundary | Partly. `ToolPolicy` and `requestToolApproval`; `autoApprove` defaults to true; no sandbox seen |
| Execution budgets | Partly. `--max-budget-usd`; `--max-turns` is passed by the SDK but not listed in help text; no time limit | Absent. No spend or time cap in `codex-rs/exec/src/cli.rs` | Partly. `packages/core/src/session/subagent-depth.ts`; no per-run spend cap seen | Partly. `maxIterations`, `maxConsecutiveMistakes` in `sdk/packages/shared/src/agents/types.ts` |
| Token monitoring | Provided. `usage` and `model_usage` on the result message | Provided. `usage` on `turn.completed`, `thread/tokenUsage/updated` | Provided. `packages/core/src/session/usage.ts` | Provided. `sdk/packages/agents/src/agent-runtime.ts` |
| Cost monitoring | Provided. `total_cost_usd`, stated to be a client-side estimate | Partly. Tokens only in `exec` events; `account/usage/read` exists | Provided. `packages/ai/src/cost.ts`, `packages/core/src/session/usage.ts` | Provided. `totalCost` in `sdk/packages/shared/src/agents/types.ts` line 178 |
| Checkpointing | Partly. File checkpoints for Write and Edit only; shell and subagent changes are not covered | Partly. `thread/revert`, `thread/fork`; whether files are restored is unverified | Provided. `packages/core/src/snapshot.ts`, `packages/core/src/session/revert.ts` | Provided. `sdk/packages/core/src/session/checkpoint-restore.ts` |
| Cancellation | Provided. `interrupt` control request, SIGINT, `claude stop` | Provided. `turn/interrupt`; abort signal in `sdk/typescript/src/exec.ts` | Provided. `packages/core/src/session/stop-tree.ts` | Provided. `task.cancel` and session cancellation, `sdk/ARCHITECTURE.md` |
| Resumption | Provided. `--resume`, `--continue`, `--fork-session`, `--session-id` | Provided. `codex exec resume`, `thread/resume` | Provided. Sessions in SQLite, `packages/core/src/job/recovery.ts` | Provided. `session.resume`, `Agent.continue` |
| Error recovery | Partly. `system/api_retry` events, fallback model | Partly. `turn.failed`; retry policy not read | Partly. `packages/core/src/model-retry.ts`, `packages/core/src/mcp/resilience.ts` | Partly. `sdk/packages/core/src/runtime/safety/loop-detection.ts` |
| Evaluation | Partly. `claude plugin eval` evaluates plugins, not run results | Absent | Absent | Partly. `evals/` measures Cline itself |
| Verification | Partly. A `Stop` hook can block completion; the check is the host's | Partly. `codex review`, `review/start` | Absent | Partly. `sdk/packages/shared/src/ux-verifier.ts`, a record format for checks with screenshot evidence |
| Execution logs | Provided. JSON stream, transcripts, `--include-hook-events` | Provided. JSON lines, `codex-rs/rollout`, `codex-rs/otel` | Provided. `packages/core/src/event-logger.ts`, `packages/server/src/event-feed.ts` | Provided. `sdk/packages/core/src/hub/server/hub-event-log.ts` |
| Isolated worktrees | Provided. `--worktree`; a git worktree, not a sandbox | Partly. `codex-rs/worktree/src/lib.rs`; no `exec` flag seen | Provided. `packages/core/src/worktree.ts` | Partly. References only; no worktree manager confirmed |
| Visual output comparison | Absent | Absent | Absent | Partly. Screenshot evidence format only, no comparison |
| Human-controlled merging | Absent | Absent | Absent | Absent |
| Pause and resume | Partly. Interrupt, then resume by session id; no pause verb | Partly. `turn/interrupt`, `turn/steer`, `thread/resume` | Partly. Stop and resume; a pending permission waits | Partly. Queue steering; tasks wait in `pending_approval` |
| Approval policy by scope | Provided as a mechanism. Allow, ask and deny rules, `canUseTool`, `PreToolUse` hooks; the scope rules are the host's | Provided as a mechanism. `AskForApproval` with a granular form, `protocol.rs` line 1164; a person needs the app server | Partly. Rules by action and resource, `packages/core/src/permission/policy.ts`, saved approvals | Partly. Per-tool `autoApprove`; hub task approval bound to a revision |
| Agent cannot widen its own permissions | Partly. Protected paths prompt or are denied; `--restricted`; but repository hooks run in `-p` unless project settings are off | Provided. Sandbox outside the model's control; `.git`, `.codex`, `.agents` protected in `codex-rs/protocol/src/permissions.rs` lines 54 to 57; `request_permissions` goes through approval | Absent. "Malicious config files" are out of scope in `SECURITY.md` | Absent. Subagents do not inherit the parent's approval policy |

Rows no candidate provides: task dependencies (one partial), visual output comparison, human-controlled merging.

## Claude Code headless mode and Claude Agent SDK

Repositories: `anthropics/claude-code` (`a8714575`), `anthropics/claude-agent-sdk-typescript` (`9ca73755`), `anthropics/claude-agent-sdk-python` (`57b4e4be`). Local binary 2.1.334; latest release v2.1.339 on 2026-12-07.

| Field | Finding | Status |
|---|---|---|
| Exists, moved, licence | All three exist, not archived. `anthropics/claude-code` holds a changelog, plugins and examples, no product source. Its `LICENSE.md` and the TypeScript SDK's read "All rights reserved. Use is subject to Anthropic's Commercial Terms of Service". The Python SDK is MIT | demonstrated |
| Maintenance | Releases almost daily (v2.1.333 on 2026-11-30 to v2.1.339 on 2026-12-07). SDK version numbers track the command line. Commits are mostly from release automation, so contributor concentration says nothing here | demonstrated |
| Implemented functionality | Flags in help text: `-p`, `--output-format stream-json`, `--input-format stream-json`, `--permission-mode`, `--permission-prompts`, `--allowedTools`, `--disallowedTools`, `--tools`, `--max-budget-usd`, `--mcp-config`, `--strict-mcp-config`, `--settings`, `--setting-sources`, `--restricted`, `--bare`, `--worktree`, `--bg`, `--resume`, `--fork-session`, `--fallback-model`, `--agents`, `--plugin-dir`, `--json-schema` | demonstrated |
| Advertised versus demonstrated | Advertised: "the same tools, agent loop, and context management that power Claude Code". Demonstrated: the SDK builds a `claude` command line (`src/claude_agent_sdk/_internal/transport/subprocess_cli.py` lines 576 to 843) and exchanges control messages. The behaviour of the binary itself rests on documentation | demonstrated for the wrapper, unverified for the binary |
| Architecture | A native binary runs the loop. A host talks to it over standard input and output with JSON lines: messages out, and control requests both ways (`initialize`, `interrupt`, `set_permission_mode`, `set_model`, `rewind_files`, `mcp_status`, `stop_task`, `get_context_usage` to the binary; `can_use_tool`, `hook_callback`, `mcp_message` from it), `src/claude_agent_sdk/_internal/query.py` | demonstrated |
| Language and runtime | Native binary per platform; TypeScript SDK runs on Node, Bun or Deno and bundles the binary as an optional dependency | demonstrated in documentation |
| Embedding | Child process with a JSON event stream, or the TypeScript SDK (`query()`), which is the same thing | demonstrated |
| Redistribution limits | Proprietary. Branding rules forbid presenting a product as "Claude Code". The Agent SDK page says third parties may not offer claude.ai login or rate limits without approval. Whether starting the designer's own installed `claude` under their own login is allowed for a commercial product was not settled | first two demonstrated, last unverified |
| Dependency risks | Closed source, one vendor, fast release cadence, flags that exist but are not in help text (`--max-turns`, `--permission-prompt-tool`, `--rewind-files`) | demonstrated |
| Documentation | Extensive and specific, including limits | demonstrated |
| Tests | 39 test files in the Python SDK `tests/`; none for the binary are public | demonstrated that they exist |
| Platforms | macOS and Linux; Windows is inferred from the PowerShell tool named in help text. Shell sandbox on macOS and Linux only (`SandboxSettings`, `types.py` line 1192) | demonstrated; Windows suspected |
| Integration complexity | Low for the stream; medium for approvals, because the control protocol has no published specification apart from the SDKs | suspected |
| Context assembly | System prompt presets, `--append-system-prompt`, `CLAUDE.md`, skills, automatic compaction | demonstrated |
| Memory | `CLAUDE.md` files, auto memory, per-subagent memory scope | demonstrated |
| Tool execution | Built-in tools inside the binary; MCP tools; host tools through an in-process MCP bridge | demonstrated |
| Permission enforcement | In the binary. Order is deny, ask, allow. Deny at any level cannot be overridden. Protected paths (`.git`, `.claude`, `.mcp.json`, shell profiles and more) prompt in `default` and `acceptEdits`, are denied in `dontAsk`, and are allowed in `bypassPermissions`. Can the agent change it: it can try to write settings files; those writes are protected-path writes | demonstrated in documentation |
| Prompt architecture | Default prompt with optional replacement or appended text; subagent prompts in `--agents` | demonstrated |
| Model routing | `--model`, `--fallback-model`, per-subagent model | demonstrated |
| Multi-agent coordination | Subagents, background sessions, task notifications in the stream | demonstrated |
| Execution isolation | `--worktree` creates a git worktree. Optional sandbox for shell commands. No container | demonstrated |
| Checkpointing | File checkpoints for Write, Edit and NotebookEdit; conversation is not rewound | demonstrated in documentation |
| Recovery | Retry events, session resume, interrupted turn left as is on resume | demonstrated in documentation |
| Evaluation | `claude plugin eval` for plugins only | demonstrated |
| Observability | JSON stream with `system/init`, tool calls, hook events, `permission_denied`, result message | demonstrated |
| Cost controls | `--max-budget-usd`; result carries `total_cost_usd` and per-model usage | demonstrated |
| Human approval | `canUseTool` callback, `--permission-prompt-tool`, `PermissionRequest` and `PreToolUse` hooks; MCP tools marked `requiresUserInteraction` are never auto-approved in any mode | demonstrated in documentation |

Classification: Reusable engine. Reuse mode: integrating through APIs (child process with a structured event stream).

## OpenAI Codex command line

Repository: `openai/codex` at `cf3c50ff`. Not installed on this machine.

| Field | Finding | Status |
|---|---|---|
| Exists, moved, licence | Exists, not archived. Apache-2.0 with a `NOTICE` file. Vendored third-party code under `third_party/` and `codex-rs/vendor/bubblewrap` | demonstrated |
| Maintenance | Several alpha tags a day (rust-v0.176.0-alpha.33 to alpha.38 on 2026-12-07 and 2026-12-08). The most active account holds about 17 percent; four of the five most active accounts carry vendor suffixes | demonstrated |
| Implemented functionality | `codex exec` with `--json`, `--output-schema`, `--ephemeral`, `--ignore-user-config`, `--ignore-rules`, `resume`; `codex app-server`; `codex review`; `codex sandbox`; `codex execpolicy`; `codex mcp`; `codex plugin`, in `codex-rs/cli/src/main.rs` | demonstrated |
| Advertised versus demonstrated | Described as a "lightweight coding agent". The source tree has more than one hundred packages under `codex-rs`. The documentation says `--full-auto` is no longer supported | demonstrated |
| Architecture | Rust core; threads contain turns, turns contain items. The app server speaks JSON-RPC 2.0 over standard input and output by default, with a Unix socket and an experimental WebSocket. `codex exec` is itself a client of the same protocol and prints a reduced event stream | demonstrated |
| Language and runtime | Rust binary; `@openai/codex-sdk` for Node 18 starts `codex exec --experimental-json` (`sdk/typescript/src/exec.ts`) | demonstrated |
| Embedding | Child process with JSON lines (`exec`), or child process with JSON-RPC (`app-server`), with TypeScript types generated by `codex app-server generate-ts` for the installed version | demonstrated |
| Redistribution limits | Apache-2.0 allows redistribution and forking with notices. Model access is under OpenAI's terms, not read | first part demonstrated, second unverified |
| Dependency risks | The app server is labelled "[experimental]" in `codex-rs/cli/src/main.rs` line 174. The protocol is large and changes with each version. Alpha release train | demonstrated |
| Documentation | The in-repository `docs/exec.md` and `docs/sandbox.md` only point to the website; protocol notes in `codex-rs/app-server/README.md` | demonstrated |
| Tests | Test modules sit beside most sources (files ending `_tests.rs`) | demonstrated that they exist |
| Platforms | macOS, Linux, Windows; platform packages listed in `sdk/typescript/src/exec.ts` | demonstrated |
| Integration complexity | Low for `exec`; medium to high for the app server | suspected |
| Context assembly | `AGENTS.md` discovery, compaction, skills | demonstrated |
| Memory | `codex-rs/memories` (two-phase write and read path), per-thread memory mode | demonstrated |
| Tool execution | Built-in shell and patch tools run inside the sandbox; MCP tools; client tools through `item/tool/call` | demonstrated |
| Permission enforcement | Sandbox mode (`read-only` default, `workspace-write`, `danger-full-access`), `codex-rs/protocol/src/config_types.rs` line 116. Approval policy (`untrusted`, `on-request`, granular, `never`). Rule files in `codex-rs/execpolicy`. The agent can ask for more through `request_permissions`; that request needs approval and can be switched to automatic rejection | demonstrated |
| Prompt architecture | Not read | not checked |
| Model routing | Model per thread and per turn; provider packages for OpenAI, Ollama, LM Studio, Bedrock | demonstrated |
| Multi-agent coordination | `multi_agents` and `multi_agents_v2` tool handlers, agent roles, a message board | demonstrated that the code exists |
| Execution isolation | Operating system sandbox: Seatbelt profiles on macOS, bubblewrap and seccomp on Linux, a Windows sandbox. Network is off by default in the read-only and `workspace-write` policies (`codex-rs/protocol/src/protocol.rs` lines 1378 to 1391). A managed worktree package exists | demonstrated |
| Checkpointing | `thread/revert` and `thread/fork` in `codex-rs/app-server-protocol/src/protocol/common.rs`; a "Thread rollback" note in `codex-rs/app-server/README.md` | demonstrated that the methods exist; effect on files unverified |
| Recovery | `turn.failed` and `error` events; resume by thread id | demonstrated |
| Evaluation | None seen | not observed |
| Observability | JSON lines, stored rollouts, OpenTelemetry package | demonstrated |
| Cost controls | Token usage per turn; no spend cap seen | demonstrated |
| Human approval | Server requests `item/commandExecution/requestApproval`, `item/fileChange/requestApproval`, `item/permissions/requestApproval` over the app server. `codex exec` rejects them all. An automatic reviewer can stand in for the person (`approvals_reviewer = "auto_review"`) | demonstrated |

Classification: Reusable engine. Reuse mode: integrating through APIs (child process; `app-server` when a person approves, `exec` when policy decides everything).

## OpenHands

Repositories: `OpenHands/OpenHands` at `a6cd7736` (Agent Canvas v1.50.0) and `OpenHands/software-agent-sdk` at `ef7303ff` (1.66.0).

| Field | Finding | Status |
|---|---|---|
| Exists, moved, licence | Moved from `All-Hands-AI/OpenHands`. MIT. The older Python application is in `OpenHands/legacy`, archived 2026-07-27. Enterprise code is in separate repositories (`OpenHands/enterprise`, `OpenHands/OpenHands-Cloud`) with other licences. No enterprise directory inside the two repositories read | demonstrated |
| Maintenance | A release every two to four days. Commits spread across many accounts; the most active human account holds about 9 percent | demonstrated |
| Implemented functionality | Agent Canvas: a React and Electron front end that talks to an agent server (`src/api/`, `electron/`). Agent SDK: agent loop, tools, conversation store, condenser, security analyzers, confirmation policies, model router, critic, subagents, workspaces in Docker and remote hosts, a REST and WebSocket agent server | demonstrated |
| Advertised versus demonstrated | The repository description still says "AI-Driven Development"; the README describes a "self-hosted developer control center". The agent is not in this repository | demonstrated |
| Architecture | Front end, then agent server (Python, `openhands-agent-server/openhands/agent_server/`), then either the OpenHands agent or an outside agent started as a child process over the Agent Client Protocol (`docs/ACP_AGENTS.md`) | demonstrated |
| Language and runtime | TypeScript on Node 24 for the front end; Python 3.12 for everything that runs agents | demonstrated |
| Embedding | The agent server as a separate Python process with a REST API; `@openhands/typescript-client` 1.66.0 (MIT) is a client for it | demonstrated |
| Dependency risks | A Python runtime beside a Node host; `uv` or Docker to install; `posthog-js` in the front end | demonstrated |
| Tests | 965 test files in Agent Canvas, 763 in the SDK | demonstrated that they exist |
| Platforms | macOS and Linux; a Windows guide exists (`README.windows.md`) | demonstrated |
| Integration complexity | High: a second runtime and a server | suspected |
| Permission enforcement | `ConfirmationPolicy` in `openhands-sdk/openhands/sdk/security/confirmation_policy.py`: always, never, or confirm above a risk threshold. Risk comes from analyzers; the simplest one trusts the model's own label. Deterministic analyzers exist in `security/defense_in_depth/`. Policy is set by the host on the conversation | demonstrated |
| Model routing | `RouterLLM` in `openhands-sdk/openhands/sdk/llm/router/base.py`; two sample routers (multimodal, random) | demonstrated |
| Execution isolation | Docker, Apptainer and remote workspaces in `openhands-workspace/`; the README warns that the default local mode gives the agent the whole file system | demonstrated |
| Cost controls | `accumulated_cost` and `max_budget_per_task` in `openhands-sdk/openhands/sdk/llm/utils/metrics.py` | demonstrated |
| Evaluation | `critic/` package; separate `OpenHands/benchmarks` repository, not read | first demonstrated, second unverified |
| Other harness fields | Context: condenser pipeline. Memory: conversation event store. Recovery: `stuck_detector.py`. Checkpointing, prompt architecture, observability: not read | partly demonstrated, rest not checked |

Classification: Competitive reference. Reuse mode: adapting architectural patterns. Worth copying: agents chosen per backend, confirmation by risk threshold, a spend cap per task. The Python SDK on its own would be an architectural reference.

## LangGraph

Repository: `langchain-ai/langgraph` at `e37840c3` (1.2.25). TypeScript port: `langchain-ai/langgraphjs` at `8169e17b` (`@langchain/langgraph` 1.7.7), metadata only.

| Field | Finding | Status |
|---|---|---|
| Exists, licence | Exists, not archived, MIT in the root and in each library. The hosted platform's licence was not read | demonstrated; platform unverified |
| Maintenance | Releases about weekly. The two most active accounts hold about 15 percent each | demonstrated |
| Implemented functionality | Graph execution (`libs/langgraph/langgraph/pregel`), checkpoint stores for memory, SQLite and Postgres (`libs/checkpoint`, `libs/checkpoint-sqlite`, `libs/checkpoint-postgres`), `interrupt()` for a person's input (`types.py` line 976), `Send` and `Command` for fan-out and routing (lines 811 and 906), durability modes (line 100), a long-term store with namespaces (`libs/checkpoint/langgraph/store/base/__init__.py`) | demonstrated |
| Advertised versus demonstrated | "Build resilient agents". It is a runtime for state machines with saved state. It ships no file tools, shell, sandbox or permission system | demonstrated |
| Language and runtime | Python; the TypeScript port is a separate code base on Node 18 | demonstrated; the port's source was not read |
| Embedding | Library import | demonstrated |
| Tests | 201 test files; a checkpoint conformance library | demonstrated that they exist |
| Harness fields | Checkpointing, resumption, pause for a person, parallel branches, scoped memory: provided. Tool execution, permissions, isolation, cost controls, evaluation: not provided by this library | demonstrated |
| Integration complexity | Medium. It would duplicate the run state machine the workspace plans to write and prove in its own `spec/` | suspected |

Classification: Architectural reference. Reuse mode: adapting architectural patterns (checkpoint after every step, interrupt with a typed question, resume with the answer).

## AutoGen

Repository: `microsoft/autogen` at `83909851`.

| Field | Finding | Status |
|---|---|---|
| Status | Archived. README: "Microsoft is not providing bug fixes, security fixes, new features, or support". Last code release python-v0.7.5 on 2025-09-30; later commits are documentation notices | demonstrated |
| Successor | Microsoft Agent Framework, `microsoft/agent-framework`, MIT, Python and .NET, releases about weekly (python-1.26.0 on 2026-11-13). No TypeScript runtime. Not read at source level | metadata demonstrated |
| Licence | `LICENSE` is CC-BY-4.0 for documentation, `LICENSE-CODE` is MIT | demonstrated |
| Runtime | Python 3.10 or later, .NET | demonstrated |
| Other fields | Not audited further: an archived project with no security fixes cannot be a dependency | not checked |

Classification: Unsuitable. Reuse mode: independent implementation.

## opencode

Repository: `anomalyco/opencode` at `7d1900c2` (v2.4.5). `sst/opencode` redirects here. The earlier Go project `opencode-ai/opencode` is a different code base and is archived.

| Field | Finding | Status |
|---|---|---|
| Exists, licence | Exists, not archived, MIT in the root and in the packages read. No enterprise directory seen | demonstrated |
| Maintenance | A release every few days. Five accounts, one of them a bot, hold about 64 percent of commits. The package layout differs from version 1 (`packages/core`, `packages/server`, `packages/sdk`, `packages/protocol`, `packages/cli`) | demonstrated |
| Implemented functionality | Sessions, subagents, compaction, instructions, skills, plugins, MCP client, permission policy, snapshots and revert, worktrees, usage and cost, an HTTP server, an Agent Client Protocol server (`packages/cli/src/acp/`), an in-process host (`packages/sdk`) | demonstrated |
| Advertised versus demonstrated | "The open source coding agent". `SECURITY.md`: the permission system "exists as a UX feature" and "is not designed to provide security isolation" | demonstrated |
| Architecture | Services built on the Effect library; SQLite storage; an event bus; clients over HTTP or in process | demonstrated |
| Language and runtime | TypeScript. Bun 1.4.4 is the package manager and main runtime; the SDK build targets Node, and files with Bun-only code have Node variants (for example `packages/core/src/database/sqlite.node.ts`) | demonstrated; running on Node unverified |
| Embedding | `opencode acp` as a child process; `opencode serve` with an HTTP API; `@opencode/sdk` imported in process | demonstrated that all three exist |
| Dependency risks | Effect throughout; Bun first; rapid restructuring | demonstrated |
| Tests | 414 test files in `packages/core/test`, 68 in `packages/server/test` | demonstrated that they exist |
| Permission enforcement | `packages/core/src/permission.ts` with layered rules (`packages/core/src/permission/policy.ts`), saved approvals, managed policy. Prompts, not enforcement. Configuration files in the workspace are trusted | demonstrated |
| Execution isolation | Git worktrees (`packages/core/src/worktree.ts`). No sandbox, by its own statement | demonstrated |
| Checkpointing and recovery | `packages/core/src/snapshot.ts`, `packages/core/src/session/revert.ts`, `packages/core/src/job/recovery.ts` | demonstrated |
| Cost controls | Cost computed from model price data (`packages/ai/src/cost.ts`); no per-run cap seen | demonstrated |
| Model routing | Many providers through `packages/ai/src/providers`; model per agent | demonstrated |
| Evaluation, prompt architecture | Not read | not checked |

Classification: Integration candidate. Reuse mode: integrating through APIs (a third driver over the Agent Client Protocol, giving models from other vendors). Importing `@opencode/sdk` into a Node host needs a spike first.

## Cline

Repository: `cline/cline` at `1abc0b82` (v4.1.28; SDK packages 0.2.2).

| Field | Finding | Status |
|---|---|---|
| Exists, licence | Exists, not archived, Apache-2.0 in the root and in each SDK package | demonstrated |
| Maintenance | Releases about weekly for the extension, the command line, the desktop app and the SDK. The most active account holds about 39 percent of commits | demonstrated |
| Implemented functionality | `@cline/shared`, `@cline/llms`, `@cline/agents` (stateless loop), `@cline/core` (sessions, storage, plugins, compaction, hub daemon, scheduled runs), `@cline/sdk`. A command line with an Agent Client Protocol mode (`apps/cli/src/acp`) | demonstrated |
| Advertised versus demonstrated | "The same engine that powers Cline, packaged as a library". The packages exist at 0.2.2. Whether the editor extension runs on them was not checked | first part demonstrated, second unverified |
| Architecture | Layered packages, documented in `sdk/ARCHITECTURE.md` (1332 lines); a WebSocket hub daemon for shared sessions | demonstrated |
| Language and runtime | TypeScript, Node 22 or later | demonstrated |
| Embedding | Library import (`import { Agent } from "@cline/sdk"`), or child process over the Agent Client Protocol | demonstrated |
| Dependency risks | Version 0.2.2; a large surface (hub, cloud sessions, connectors) that a design tool does not need | demonstrated |
| Tests | 367 test files under `sdk/packages` | demonstrated that they exist |
| Permission enforcement | `ToolPolicy { enabled, autoApprove }` per tool, `requestToolApproval` callback, called in `sdk/packages/agents/src/agent-runtime.ts` line 2514. Default is automatic approval. Subagents do not inherit the parent's policy. A command guard exists (`sdk/packages/core/src/extensions/tools/command-guard.ts`) | demonstrated |
| Execution isolation | No sandbox seen | not observed |
| Checkpointing | `sdk/packages/core/src/session/checkpoint-restore.ts`, `checkpoint-diff.ts` | demonstrated |
| Recovery | Loop detection and a mistake counter in `sdk/packages/core/src/runtime/safety/` | demonstrated |
| Human approval | Hub tasks start at `pending_approval`, and approval is bound to the exact task revision, so an edit revokes it | demonstrated in `sdk/ARCHITECTURE.md` lines 925 to 953 |
| Cost controls | `totalCost` tracked; iteration limit; no spend cap seen | demonstrated |
| Evaluation | `evals/` for Cline itself; a record format for checks with screenshots (`sdk/packages/shared/src/ux-verifier.ts`) | demonstrated |

Classification: Reusable engine. Reuse mode: importing a dependency. It is the fallback if design runs ever need a loop the host owns across vendors. Worth copying now: approval bound to a revision.

## Aider

Repository: `Aider-AI/aider` at `5dc9490b`.

| Field | Finding | Status |
|---|---|---|
| Exists, licence | Exists, not archived, Apache-2.0 (`LICENSE.txt`) | demonstrated |
| Maintenance | Last commit 2026-05-22. Last release v0.86.0 on 2025-08-09. One account holds about 97 percent of commits | demonstrated |
| Implemented functionality | Edit formats in `aider/coders/`, a repository map (`aider/repomap.py`), git commits per change (`aider/repo.py`), an architect and editor model pair (`aider/coders/architect_coder.py`; `weak_model_name` and `editor_model_name` in `aider/models.py` lines 132 and 145), a benchmark harness (`benchmark/`) | demonstrated |
| Advertised versus demonstrated | "AI pair programming in your terminal": an interactive tool for one person. No MCP, no permission system, no event protocol found in the top-level modules | demonstrated by search |
| Runtime | Python 3.10 to 3.14 | demonstrated |
| Embedding | Command line with a message flag; no structured event stream seen | suspected |
| Tests | 33 files in `tests/basic` | demonstrated that they exist |
| Other harness fields | Not audited further | not checked |

Classification: Architectural reference. Reuse mode: adapting architectural patterns (model stacking by role; a commit per change as the undo unit).

## Eliza

Repository: `elizaOS/eliza` at `b106ad2e`, default branch `develop`, sparse checkout.

| Field | Finding | Status |
|---|---|---|
| Exists, licence | Exists, not archived, MIT. `vibestack/studio/LICENSE` is MIT under a different copyright holder | demonstrated |
| Maintenance | The last tagged release is v2.0.5 on 2026-11-11. The default branch is "Eliza v4 on Vibestack", packages at 4.0.0-alpha.0. One account holds about 89 percent of commits | demonstrated |
| Implemented functionality | `packages/plugin-agent-orchestrator/src/` (about 7,800 lines in twelve `.vibe` files): child agents over the Agent Client Protocol (`acp.vibe`), workspaces and git (`workspace.vibe`), lanes and routing with concurrency and budget caps (`routing.vibe`), verification against evidence (`verification.vibe`), disk and admission limits (`security.vibe`). Specifications with Quint models in `spec/agentOrchestrator/` | demonstrated |
| Advertised versus demonstrated | The repository description says "agentic operating system". The branch read is a rewrite in progress. The stable version 2 line was not read | demonstrated; version 2 not checked |
| Language and runtime | VibeLang (`.vibe`), which reads like TypeScript with module blocks; Node 26, pnpm 10.24.0, Dafny 4.11 | demonstrated |
| Embedding | Not as a normal dependency: the sources need the VibeStack toolchain to build | suspected |
| VibeStack inside | The toolchain is vendored in `vibestack/`. `vibestack/studio/src/server.vibe` lines 37 to 44 contain the two spawn lines the plan quotes (`claude -p --output-format stream-json ... --permission-mode acceptEdits` and `codex exec --json -s workspace-write`) | demonstrated |
| Permission enforcement | The orchestrator answers a child agent's permission request from a preset (`answerAcpPermission` in `acp.vibe`); presets named `autonomous` and `permissive` choose "allow once", every other preset chooses "reject once" | demonstrated |
| Verification | A task passes its gate only with evidence for every required criterion, and stale evidence fails (`spec/agentOrchestrator/index.md`) | demonstrated as a specification |
| Tests | 118 `.test.vibe` files in the packages checked out | demonstrated that they exist |
| Other harness fields | Not audited further | not checked |

Classification: Architectural reference. Reuse mode: adapting architectural patterns. It is the closest relative of the planned host: an orchestrator specified and proved with VibeStack. Its acceptance gate and admission caps are worth writing into this product's own `spec/`.

## Model Context Protocol

Organisation: `modelcontextprotocol`. Specification at `1df64b25`; TypeScript SDK at `bb3111ff`.

| Field | Finding | Status |
|---|---|---|
| Exists, licence | Active. The `LICENSE` in both repositories describes a move from MIT to Apache-2.0: new contributions are Apache-2.0, older ones stay MIT until their authors agree; documentation is CC-BY-4.0. A product must carry both notices | demonstrated |
| Maintenance | Dated specification revisions: 2025-03-26, 2025-06-18, 2025-11-25, 2026-07-28. SDKs in ten languages. The most active account on the specification holds about 21 percent | demonstrated |
| Implemented functionality | TypeScript packages `@modelcontextprotocol/server`, `client`, `core` and `server-legacy`, with adapters for Node, Express, Fastify and Hono under `packages/middleware`; Node 20 or later; 311 test files | demonstrated |
| Advertised versus demonstrated | A protocol for tools, resources and prompts. The 2026-07-28 revision is a breaking change: no handshake, no protocol sessions, tasks moved to an extension, a new pattern for requests that need more input | demonstrated |
| Embedding | Library import in the host; the server runs in the host process and is reached over standard input and output or HTTP | demonstrated |
| Security model | The specification says there "SHOULD always be a human in the loop with the ability to deny tool invocations" and that tool annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`) are untrusted unless the server is trusted. Enforcement is the client's job | demonstrated |
| Dependency risks | Each driver supports its own set of revisions; which ones `claude` 2.1.334 and current Codex accept was not checked | unverified |

Classification: Reusable library. Reuse mode: importing a dependency. The command registry becomes an MCP server inside the host, so the same tools reach any driver.

## Agent Client Protocol (added candidate)

`agentclientprotocol/agent-client-protocol` at `791a6153`, v1.23.1, Apache-2.0, moved from `zed-industries`. Schema version 2 is in beta.

| Field | Finding | Status |
|---|---|---|
| What it is | JSON-RPC between a client and an agent process. Stable methods in `schema/v1/meta.json`: `session/new`, `session/load`, `session/resume`, `session/prompt`, `session/cancel`, `session/list`, `session/close`, `session/set_mode`; from the agent: `session/update`, `session/request_permission`, file and terminal requests | demonstrated |
| Usage and cost | `usage_update` carries context use and an optional cost | demonstrated |
| Adapters | `agentclientprotocol/claude-agent-acp` v0.115.1 (Apache-2.0, built on the Claude Agent SDK 0.3.337); `agentclientprotocol/codex-acp` v2.13.0 (Apache-2.0). Both released in the week of the audit. Not read at source level | metadata demonstrated |
| Security model | "ACP itself does not sandbox" the agent; "Permission requests are advisory" (`docs/protocol/v1/security.mdx`) | demonstrated |
| Limits for this product | Driver-specific controls (spend cap, hooks, sandbox settings, setting sources) are outside the protocol and would have to pass through adapter configuration | suspected |

Classification: Integration candidate. Reuse mode: integrating through APIs.

## Vercel AI SDK (added candidate)

`vercel/ai` at `23125e75`, Apache-2.0, sparse checkout.

| Field | Finding | Status |
|---|---|---|
| Harness packages | `@ai-sdk/harness` 1.0.203 defines a harness interface with adapters for Claude Code, Codex, the Agent Client Protocol, opencode, pi and others. The README says "This package is experimental" | demonstrated |
| Design | The caller supplies a sandbox session and the adapter runs the agent inside it (`architecture/harness-abstraction.md`). Built for remote sandboxes; a local implementation was not found in the packages checked out | first demonstrated, second unverified |
| Useful parts | Three permission modes (`allow-reads`, `allow-edits`, `allow-all`), approvals as stream parts with a continuation, a careful write-protected path check that follows symlinks (`packages/harness/src/bridge/is-write-protected-path.ts`) | demonstrated |
| Core library | `packages/ai` and `packages/provider`: provider adapters and usage types, useful only if the host ever calls a model directly | demonstrated that they exist |

Classification: Reusable library. Reuse mode: importing a dependency for the core, adapting architectural patterns for the harness interface.

## pi (added candidate)

`earendil-works/pi` at `ff930c4e`, v1.8.0, MIT, moved from `badlogic/pi-mono`. One account holds about 65 percent of commits.

| Field | Finding | Status |
|---|---|---|
| What it is | `@earendil-works/pi-ai` (one model API), `pi-agent-core` (the loop, `packages/agent/src/agent-loop.ts`), `pi-coding-agent` (command line with a JSON mode, a child-process mode with a typed client, and an in-process SDK), `pi-mcp`, `pi-durable`, `pi-evals`. Node 22.19 or later. 1125 test files | demonstrated |
| Security model | "Pi does not include a built-in permission system" (`README.md` line 90); `packages/coding-agent/docs/security.md` says to use a container or sandbox | demonstrated |
| Fit | A small loop with only the product's own commands as tools would not need file or shell permissions | suspected |

Classification: Reusable agent subsystem. Reuse mode: importing a dependency.

## Mastra (added candidate)

`mastra-ai/mastra` at `879463f1`, core 1.87.0, sparse checkout.

| Field | Finding | Status |
|---|---|---|
| Licence | `LICENSE.md`: Apache-2.0, except every directory named `ee/`, including `@mastra/core/auth/ee`, `@mastra/core/agent-builder/ee` and `@mastra/editor/ee`, which fall under `ee/LICENSE`. That licence forbids production use and redistribution without a contract and a key | demonstrated |
| Relevant parts | Wrappers that expose the Claude Agent SDK and Agent Client Protocol agents through one interface (`agent-sdks/claude`, `agent-sdks/acp`) | demonstrated that they exist |
| Risk | Enterprise-licensed code ships inside packages a product would install | suspected |

Classification: Architectural reference. Reuse mode: adapting architectural patterns.

## Answers to the five questions

### Question 1. Could an existing harness provide the majority of the orchestration infrastructure?

For one run, yes. For the product, no.

- Inside a single run, Claude Code and Codex each provide the loop, context management, memory files, tools, MCP, skills, permissions, logs, cancellation and resumption. Status: demonstrated at source and documentation level.
- Across runs, no candidate provides what makes this product: a run state machine tied to `vibestack check`, parallel attempts compared side by side, a design-document branch, selective acceptance, visual comparison, person-gated merge, and one cost figure across vendors. Status: demonstrated as absent in the coverage table.
- opencode and the Cline SDK cover the widest range in TypeScript, but adopting either as the foundation would put a second agent loop between the host and the two vendor command lines the plan starts with, and neither enforces permissions. Status: suspected.

So the host stays the product's own, and it can be thin: it starts drivers, relays events, answers permission requests, enforces budgets and owns everything after the run.

### Question 2. Which source to reuse for each capability

| Capability | Best source | Note |
|---|---|---|
| Agent lifecycle management | Product's own host | Run states proved in `spec/`; use the thread, turn and item vocabulary of Codex and the session methods of the Agent Client Protocol |
| Autonomous execution | The drivers | `claude -p`; `codex exec` or the app server |
| Parallel execution | Product's own host | One process and one worktree per run |
| Task delegation | Product's own host across runs; the driver's subagents inside a run | Subagent edits escape Claude Code file checkpoints, so keep git as the record |
| Task dependencies | Product's own host | A dependency list on queued runs; LangGraph as the pattern |
| Model routing | Product's own host | A table from run kind to driver and model; passed as `--model` |
| Model stacking | Product's own host | Two driver calls (plan, then execute) or per-subagent models; Aider's architect and editor pair as the pattern |
| Provider adapters | The drivers themselves | One driver per vendor command line; opencode over the Agent Client Protocol for other vendors; the Vercel AI SDK only if the host calls a model directly |
| Context management | The drivers | The host writes the context pack; the driver compacts |
| Persistent project memory | Repository files | `AGENTS.md`, `CLAUDE.md` and the project documents; no separate memory store |
| Scoped memory | Product's own host | The context pack per scope; driver user settings switched off for runs |
| Tool registration | Model Context Protocol TypeScript SDK | The command registry as a server inside the host |
| MCP integration | Model Context Protocol, plus each driver's client | `--mcp-config` with `--strict-mcp-config`; Codex MCP configuration |
| Skills and plugins | The drivers | Claude Code plugins and skills, Codex skills; no plugin system in the host yet |
| Permissions | Layered: host, driver, operating system | Assignment scope in the host; driver rules; Codex sandbox and Claude Code sandbox settings; command validation for design runs |
| Execution budgets | Claude Code `--max-budget-usd` plus the host | The host owns the clock and the Codex spend limit |
| Token monitoring | The drivers | Result usage in Claude Code; `turn.completed` or `thread/tokenUsage/updated` in Codex |
| Cost monitoring | Product's own host | Claude Code's estimate plus a host price table for Codex tokens |
| Checkpointing | git in the worktree, and the design document's transaction journal | Driver checkpoints are a convenience only |
| Cancellation | The drivers, with a host kill as the last step | `interrupt` or SIGINT for Claude Code; `turn/interrupt` for Codex |
| Resumption | The drivers | The host stores the session or thread id on the run record |
| Error recovery | Product's own host | Retry rules in the state machine; drivers retry API errors themselves |
| Evaluation | Product's own work, later | No driver evaluates run results; the OpenHands critic and `pi-evals` as references |
| Verification | VibeStack | `vibestack check` run by the host; Eliza's evidence gate as the pattern |
| Execution logs | The drivers' JSON streams, stored by the host | One append-only log per run |
| Isolated worktrees | VibeStack `worktrees`, as planned | Add the operating system sandbox for real isolation |
| Visual output comparison | Product's own host | Cline's check record with screenshot evidence as a format idea |
| Human-controlled merging | Product's own host | |
| Pause and resume | Product's own host | Interrupt, keep the id, resume; no driver has a true pause |
| Approval policy by scope | Product's own host | The host answers every driver permission request; Codex's granular policy and Claude Code's rule order as models |
| Agent cannot widen its own permissions | Operating system sandbox plus host checks | Project settings off, protected files restored and the run failed if touched, never a bypass mode |

### Question 3. What remains the product's own work

Described with the AI Interaction Atlas dimensions.

| Dimension | The host's choice |
|---|---|
| AI Tasks | None of its own. The host does not call a model. It may later run a planner call or a reviewer call through a driver |
| Human Actions | Scope and start a run; set the budget; answer permission requests that policy does not settle; stop or pause; compare attempts; accept all, part or none; sign off rules; merge; deploy |
| System Operations | Queue and state machine; worktree and branch per run; context pack; start and supervise the driver process; normalise events; policy engine for approvals; clock and spend limits; restore protected files; run `vibestack check` itself; build the proposal; preview server; design-document branch and structural merge; visual comparison; cost roll-up; trace links |
| Data | In: assignment, story, frame export, node data, tokens. Out: branch, run log, check results, rule changes, usage and cost, proposal, trace links. Stored per run: driver name and version, session or thread id, base commit, every permission decision with who made it |
| Constraints | Nothing reaches `main` without a person. No bypass mode. Project-supplied settings, hooks and MCP servers are not loaded in a run. The agent's own claim of success is never used. External content is data. Design runs change the document only through validated commands |
| Touchpoints | The agent window: one card per run with state, log, pending approvals, cost and stop; the branches and testing tabs; canvas overlays for proposed changes |

Missing review and safety steps, flagged:

1. No step in the current protocol stops a repository's own `.claude/settings.json` hooks from running in a `-p` session. Status: demonstrated in documentation.
2. The agent's check command is allowed by command text while the agent may edit the script it runs. Status: suspected.
3. A person's approval during a Codex run has no path while the driver is `codex exec`. Status: demonstrated.
4. A parallel-attempt run multiplies spend, and Codex has no spend cap of its own. Status: demonstrated.
5. Who answered each permission request is not yet in the trace. Status: demonstrated as missing from `AGENT_PROTOCOL.md`.
6. Sign-in terms for driving a designer's Claude subscription from this product are not settled. Status: unverified.

One-page spec for the driver seam:

- Purpose: let the host run any agent command line as a replaceable driver.
- Driver interface: `start(run, worktree, tools, policy)`, `send(text)`, `interrupt()`, `resume(id)`, `answer(requestId, decision)`, and one event stream.
- Events: started with session id, message, tool call, tool result, permission request, usage, result, error, exited.
- Driver one: Claude Code, child process with JSON lines in both directions, or the TypeScript SDK.
- Driver two: Codex, `app-server` over standard input and output; `exec --json` for runs with no person.
- Tools: one MCP server in the host, the same for every driver.
- Never: a bypass mode, project settings in a run, a merge by a driver.
- Done when: the same five assignments pass through both drivers with the same proposal shape, and a rejected run leaves `main` byte for byte unchanged.

### Question 4. Which integration seam keeps drivers replaceable

Three seams, each for one job.

| Job | Seam | Why |
|---|---|---|
| Running an agent | A driver interface owned by the host, implemented first as a child process with a JSON event stream | Both planned drivers speak one natively. The Claude Agent SDK is this seam in a wrapper. For Codex, the app server is the form that can carry approvals |
| Giving the agent tools | Model Context Protocol | The command registry and the check become tools any driver can call; nothing about them depends on the vendor |
| Adding more agents later | Agent Client Protocol | Adapters exist for Claude Code and Codex, and opencode, Cline, pi and Gemini speak it. Shape the host's interface on its session methods now, and add it as a third driver when needed |

The Agent Client Protocol alone is not enough as the only seam today: its permission requests are advisory, and spend caps, hooks, sandbox settings and setting sources are outside it. Status: demonstrated for the protocol text, suspected for the effect on this product.

### Question 5. Security implications

| Threat | Claude Code | Codex | opencode | Cline SDK | What the host must do |
|---|---|---|---|---|---|
| Prompt injection through repository content | Hooks, `env` and helpers in project settings are used in `-p` without a trust dialog; `.mcp.json` servers connect without asking. Documented fixes: `--setting-sources` without `project`, `--bare`, `disableAllHooks`. Auto mode adds a classifier and a probe on tool results | Projects have a trust setting; rule files can be skipped with `--ignore-rules`; the sandbox limits what an injected command can reach | Workspace configuration is trusted; out of scope by its own statement | Not read | Start every run with project settings off and only the host's MCP configuration. Treat the context pack as data |
| Prompt injection through web content | WebFetch needs approval outside a list of documentation domains; a tool can be removed with `--tools` or `--disallowedTools` | Network off by default in `workspace-write`; web search is a setting | No sandbox | Not read | No web tools in build runs unless the assignment allows them; research content enters only through the context pack |
| Permission escalation | Deny beats allow at every level. Protected paths prompt or are denied except in bypass mode. `canUseTool` is skipped for pre-allowed tools. Bash rules are not a boundary | The sandbox is outside the model's reach. `request_permissions` needs approval and can be set to reject. `.git`, `.codex`, `.agents` are protected | A permission prompt is a convenience, not a control | Subagents run tools without the parent's approval policy | Use a `PreToolUse` hook or the app server's approval requests so the host sees every call. Turn on the sandbox. Restore protected files and fail the run if they changed. Give the check as a host tool |
| Secrets exposure | In `--bare` the keychain and OAuth credentials are never read. Otherwise the process inherits the host environment unless `env` is replaced | `CODEX_API_KEY` guidance warns against job-level variables where repository code runs. `.aws` is a protected name | Not read | Not read | Start drivers with a minimal environment. Keep environment files out of the worktree and the context pack. Deny reads of secret paths |
| External actions (push, deploy, publish) | Only by rule text, which the documentation says is not a boundary, or by sandbox network rules | Network off blocks them at the system level | No control | Not read | No network for shell commands in a run. Push, merge and deploy exist only in the host, behind a person |

Status for the table: Claude Code and Codex cells are demonstrated in documentation or source; opencode cells are demonstrated in `SECURITY.md`; Cline cells are demonstrated in `sdk/ARCHITECTURE.md` where filled. None was tested.

## Not checked

- Nothing was run. No test suite, no CI result, no benchmark, no baseline test.
- The source of the Claude Code binary and of the TypeScript Agent SDK is not published. The Python SDK source stood in for the control protocol.
- The full text of Anthropic's Commercial Terms and of OpenAI's terms. Whether a commercial desktop product may start a designer's own `claude` under their subscription login.
- The Codex app-server documentation beyond its first part: approval decision values, client tools, token notifications. Whether `thread/revert` restores files.
- Which Model Context Protocol revisions `claude` 2.1.334 and current Codex accept, and how a server marks a tool `requiresUserInteraction` for Claude Code.
- opencode's SDK on Node rather than Bun. Windows behaviour of every candidate.
- The source of `langgraphjs`, of the two Agent Client Protocol adapters, of Agent Canvas `src/`, of Eliza beyond the orchestrator plugin, and of Eliza version 2.
- Goose (`aaif-goose/goose`, Apache-2.0, moved from `block/goose`): cloned in part, not read. CrewAI and Microsoft Agent Framework: metadata only.
- Issue trackers, security advisories, and how maintainers answer criticism. Formal review processes.
- Lock files, transitive dependencies and their licences.
- Prices.
- Depth against section 28 of the master amendment. All fourteen harness points are filled only for Claude Code and Codex. For OpenHands, LangGraph, opencode, Cline, Aider, Eliza and the Model Context Protocol, the points their records do not list were not evaluated: they are not judged absent. AutoGen was stopped early for the reason in its record. Of the general points, performance and reproducible evidence were not evaluated for any candidate, because nothing was run; extensibility and compatibility with the approved product requirements have no row of their own and appear only inside each record's classification and fit. Security was read in depth for Claude Code, Codex, opencode and Cline, and as a security model row for the Model Context Protocol, the Agent Client Protocol and pi. These are open items for a second pass before any candidate other than the two planned drivers is adopted.

## Recheck trigger

Reopen this audit when any of these happens:

1. The Phase 0 spike runs the baseline test: the same five assignments through the Claude Code JSON stream, the Codex app server and one Agent Client Protocol adapter.
2. Claude Code or Codex changes licence, sign-in rules for third-party products, or its headless interface in a major version.
3. The Codex app server loses its experimental label, or version 2 of the Agent Client Protocol schema leaves beta.
4. A new Model Context Protocol revision is published, or a driver drops a revision the host's server speaks.
5. Eliza version 4 leaves alpha, or VibeStack ships an orchestrator of its own.
6. A third driver is proposed.
