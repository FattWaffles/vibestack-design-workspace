# Agent protocol

How agents receive work, where they run, what they may touch, and how a person accepts or rejects the result.
Structured on the AI Interaction Atlas dimensions. The one-page spec is at the end.

Rule above all others: **the designer keeps creative authority.** An agent proposes. Nothing an agent does reaches the main project without a person's acceptance, and everything it does can be traced and undone.

Second rule, from the amendment of 2026-12-07: **no unnecessary approval interruptions.** Inside a scope a person has approved, routine work runs without prompts. A person is asked only for the things listed in section 9.

State on 2026-12-07: one build run was carried out for real in a throwaway sandbox (section 13). Everything marked "designed" below is not built. Where this file sits among the others: `PRODUCT_SPEC.md` wins over every file; `WORKSPACE_SPEC.md` fixes where the agent window is and what it shows; this file says how runs work; `AGENT_HARNESS_AUDIT.md` and `experiments/phase0/` are evidence, not requirements.

Requirement classes used here (`DECISIONS.md`, decision 36): the rules of this protocol are Architectural requirements; the agent window is an Approved interface requirement; Claude Code, Codex, the Model Context Protocol and the Agent Client Protocol are Candidate dependencies; the host script `experiments/phase0/host/run-agent.ts` is Experimental infrastructure. Nothing here is a Verified implementation.

Status words: **demonstrated** (observed in the run or the probe tests, or read in source), **suspected**, **unverified**, and **designed** for something specified here and not yet built.

## 1. Two kinds of run

| | Build run | Design run |
|---|---|---|
| Purpose | Implement a story or a frame as working software | Explore or change the design itself, including research, motion and node graphs |
| Changes | `spec/`, application code, tests, in the generated application's own repository | The design document only, and only through commands |
| Engine | VibeStack: the agent follows the project's rules and loops on `vibestack check` | The command registry of this workspace, served to the agent as tools |
| Isolation | A git worktree and branch per run | A branch of the design document per run |
| First built | Phase 2 | Phase 6 |
| Evidence | One real run, demonstrated | Command registry with permissions and undo demonstrated in the probe tests. No agent has driven it yet |

Both are carried out by an outside agent started by the host. VibeStack contains no agent of its own (`VIBESTACK_INTEGRATION.md`). The first driver is the Claude Code command line, demonstrated. The second is the Codex command line, which is not installed on the reference Mac and is not tested (decision 21).

Every other kind of agent work the amendment names is one of these two with a role on top (section 8): a research agent, a motion designer and a creative director all do design runs; a frontend engineer and a testing specialist do build runs.

## 2. What an agent can be assigned to

Selected objects, layers, frames, pages, compositions, node graphs, components, specifications, or a whole project. The scope is part of the assignment, it bounds what the run may change, and the designer sets it before the run starts. The table in section 6 says what context each scope carries and what may change.

A person can assign from the canvas, the layers panel, the inspector, the project explorer or the agent window. The agent window is where every run is then shown and managed (section 11 and `WORKSPACE_SPEC.md`).

## 3. AI tasks: what the agent does

Build run:

1. Reads the assignment, the story, the frame export and the linked components.
2. Turns the story into rules, the rules into a Quint model, and writes the code and tests the generated machine needs, as the VibeStack project's rules direct.
3. Runs `vibestack check`, reads the first failure, fixes it, and repeats until the check is green or only a person's review is left.
4. Stamps each implemented element with the ID of the design node it implements (`data-design-id`), and cites the story in code and tests, which VibeStack already requires.
5. Reports which rules it added, changed or could not prove.

All five steps were demonstrated in the run of 2026-12-07.

Design run:

1. Inspects the assigned objects.
2. Executes permitted commands with validated parameters, for example `path.offset`, `effect.dither.update`, `component.createVariant`, `animation.addKeyframe`, `graph.connectSockets`, `research.linkEvidence`.
3. Produces one or more alternative versions on its own branch of the document.
4. Returns ordinary, editable objects. Never a flattened picture.

A research role adds two duties: every evidence object keeps its source (where it came from, the exact place, the quoted words), and every finding is marked as observed or inferred. The document schema carries both fields (`experiments/phase0/src/doc.ts`, the `evidence` node), demonstrated.

## 4. Human actions: where a person acts

| Moment | The designer |
|---|---|
| Before | Draws or edits the design. Writes or picks the story. Chooses the scope, the role, the driver and model, the number of parallel attempts, the budget and the approval policy. Starts the run or queues it. |
| During | Keeps designing. Watches state, progress and tool activity in the agent window when they want to. Answers a question the policy does not settle. Can pause, resume or stop a run at any time. |
| After | Compares frame and running app, or the alternative versions. Reads the check verdict. Reads every rule that was added, changed or removed. Accepts all, accepts part, or rejects. Merges. |
| Rule sign-off | Signs off changed rules as a separate, visible action (`vibestack accept`). An agent can never do this. |
| Deployment | Starts it by hand. Never part of a run. |

The designer is not asked to approve routine operations inside the scope. That the creative interface stays usable while an agent works is demonstrated for the host process and, with a synthetic event stream, for the browser interface (section 13).

## 5. System operations: what the host does

A run moves through these states. The state machine is to be written and proved in the behavioural core's own `spec/` (decision 40). It is not written yet.

```
Draft -> Queued -> Preparing -> Running -> Checking -> ReadyForReview -> Accepted
                                 |  ^  |        |              |-------> PartlyAccepted
                                 v  |  v        v              |-------> Rejected
                    WaitingForPerson   Stopped  Failed
                    Paused
```

`Paused` and `WaitingForPerson` leave `Running` and return to it. `Queued` waits for a free slot and for every run it depends on.

| Step | What happens | Evidence |
|---|---|---|
| Prepare | `vibestack worktrees add run-<id> --purpose "<assignment title>"` creates a worktree and branch from the current commit. The host then runs `pnpm install --frozen-lockfile` in it, because a new worktree has no dependencies, no agent settings and no guard. The host writes the context pack. For a build run it writes the story into the spec if it is new or changed and exports the frame to `prototype/`. | Worktree 0.8 s and install 7.3 s demonstrated. Context pack and frame export designed: the run passed the story file and the frame's id only |
| Run | The host starts the driver in the worktree with the prompt on standard input. For Claude Code: headless, JSON stream output, edits accepted inside the worktree, an allow list and a deny list set by the host, a spend cap, no MCP servers except the host's own, and setting sources named explicitly. The prompt states the limits that override the project's own agent rules: no commit, no merge, no push, no branches or pull requests, no accept. | demonstrated, with the gaps listed in section 13 |
| Stream | The driver's JSON lines are stored as the run's log and turned into state, progress, tool activity, token and cost figures for the agent window. Check stage results are parsed as they arrive. | Storing and counting demonstrated. Live display designed |
| Protect | When the agent stops, the host looks for any change to a file only the tools may write: `spec/lock.json`, `.studio/`, `gen/`, `.spec-cache/`. For a build run it also guards the design document. A run that touched them is marked failed and the files are restored, as Studio does. | Detection designed, not demonstrated: the probe's check filters `git status`, which cannot see the git-ignored folders `gen/`, `.spec-cache/` and `.studio/`, so it could only have reported `spec/lock.json`. That the agent wrote to none of them was read from the event stream. The detector needs content hashes or a file watcher. Restore designed |
| Verify | The host runs `vibestack check --json` itself. The agent's own claim of success is not used. | Partly demonstrated: the host ran the check itself, and it finished in 0.55 s because results from the agent's own check runs were remembered. That this cache is the git-ignored `.spec-cache/` folder in the worktree, which the agent can write, is suspected. A host check from a clean cache, or from a copy the agent cannot write, is not tested |
| Collect | The host commits the work on the run branch with the trace trailers. It gathers the diff, check results with the rules each concerns, the list of rules changed, the denied requests, cost and duration. These form the proposal. | Commit with trailers, check results, denials, cost and duration demonstrated. Proposal view designed |
| Preview | The host starts the app's development server in the worktree on a free port. The canvas can frame it. | demonstrated |
| Accept | Structural merge of the design document, git merge of code and spec, then a check on the merged result. Trace links are written with the commit as evidence. The worktree is removed. | Trace links with a real commit demonstrated. Merge designed |
| Reject | Worktree and branch are removed with `vibestack clean` or git. Main is unchanged. The run record keeps the reason. | designed. In the run, main stayed at its commit while the work sat on the run branch, demonstrated |

Parallel attempts are several runs with the same assignment, each in its own worktree with its own preview. The designer compares them and accepts at most one for the same scope.

## 6. Data: what flows in and out

### Assignment

```json
{
  "id": "run_01JE...",
  "kind": "build",
  "role": "frontend engineer",
  "scope": { "type": "frame", "ids": ["node_01JE..."] },
  "story": { "id": "story_01JE...", "spec": "spec/app/index.md", "heading": "Story: Say hello" },
  "instruction": "Implement this frame for this story.",
  "driver": "claude",
  "model": "sonnet",
  "attempts": 1,
  "dependsOn": [],
  "permissions": { "commands": [], "paths": ["spec/**", "apps/**", "packages/ui/**"] },
  "policy": "default",
  "budget": { "minutes": 30, "cost": 5 },
  "base": "<commit>"
}
```

### Scope and context

| Scope | Context the agent receives | May change (build run) | May change (design run) |
|---|---|---|---|
| Object | The node, its parent chain, its appearance | not applicable | That node |
| Layer | The layer and what it holds | not applicable | Nodes in that layer |
| Component | The component, its variants, its coded counterpart from the catalog | The coded component and its stories | The component and its variants |
| Frame | The frame as HTML export, picture and node data; linked stories; components used | Screens and components that implement it | Nodes inside the frame |
| Page | Every object on the page, its links and evidence | not applicable | Nodes on that page |
| Composition | The composition, its layers, the channels on its clock, nested compositions | not applicable | Layers and animation channels of that composition |
| Node graph | The graph, its node types, the properties it drives | not applicable | Nodes and connections of that graph |
| Specification | The story and its rules; every frame linked to it | Spec, code and tests for that story | not applicable |
| Project | Every story, page and frame | The whole application | Every page, only when a person grants it |

The context pack is a JSON file plus the exports, in a git-ignored folder of the worktree. It is not a Markdown file, because VibeStack's hook blocks new Markdown in a project.

### Agent tools for design runs

All are thin wrappers over the command registry, so an agent and a person run the same code. There is no second, hidden editing system for agents. The host serves them to any driver through one Model Context Protocol server (section 7).

| Tool | Does |
|---|---|
| `design.inspect(ids)` | Returns nodes with geometry, appearance, effects, animation channels, links |
| `design.query(filter)` | Finds nodes by kind, name, attribute or link |
| `design.listCommands(selection)` | The commands this run may use on that selection, with parameter schemas |
| `design.execute(command, params)` | Validates, runs, returns the transaction and the IDs changed |
| `design.render(ids)` | A picture of the result, for the agent to look at |
| `agent.createBranch(name)` | Forks the current state for an alternative version |

A command outside the run's permissions is refused and the refusal is logged. In the probe tests an agent origin without the needed permission was refused and the document did not change, every command published a parameter schema, and every transaction recorded who ran it (`experiments/phase0/test/document.test.ts`). demonstrated. The tools themselves and the server are designed.

### Proposal

- Design changes, listed per object and property, each selectable.
- Code and spec changes as a diff.
- Rules added, changed, removed, each with status: proved, simulated, assumed, failing. A removed or weakened rule comes first.
- Check result per stage, with counterexamples where a stage failed.
- Requests the run made that were refused, and every question a person answered, with the answer.
- A running preview and the frame beside it.
- Tokens, cost, duration, role, driver and model, base commit.

### Trace written on acceptance

Commit trailers `Run:`, `Assignment-Scope:` and `Design-Nodes:` on the run commit. Trace links from the frame to the story, from the story to its rules, from rules to the check, and from nodes to the files changed. Every transaction in the journal carries the run ID. Trailers and links with a real commit were demonstrated in the run.

## 7. The harness: a thin host, replaceable drivers

Decision 31. The audit of fourteen harnesses and protocols (`AGENT_HARNESS_AUDIT.md`) found that a driver such as Claude Code or Codex already provides most of what a single run needs, and that no candidate provides what happens across runs. So the product does not adopt a framework. It owns a thin host and reuses three things.

| Seam | What it is | Status |
|---|---|---|
| Running an agent | A driver interface owned by the host: `start(run, worktree, tools, policy)`, `send(text)`, `interrupt()`, `resume(id)`, `answer(requestId, decision)`, and one event stream. First implementation: a child process that streams JSON events. | One-way use demonstrated with Claude Code: start, prompt in, events out, exit. `send`, `interrupt`, `resume` and `answer` are designed |
| Giving the agent tools | One Model Context Protocol server inside the host, the same for every driver. It exposes the command registry for design runs and, later, the check as a host tool. | designed |
| Adding more agents later | The Agent Client Protocol as a third driver. The host's interface follows its session vocabulary now. It cannot be the only seam, because its permission requests are advisory. | designed, from the audit |

Drivers: Claude Code through its JSON stream (or its SDK, which is the same seam in a wrapper). Codex through `codex app-server` when a person may need to approve, because `codex exec` rejects every approval request it receives (audit, demonstrated in source). Each is pinned to a version and replaceable.

### Required orchestration capabilities

Who provides each capability of the amendment, section 23, and what evidence exists. "Audit" means demonstrated at source or documentation level in `AGENT_HARNESS_AUDIT.md`, with nothing run.

| Capability | Provided by | Evidence |
|---|---|---|
| Agent lifecycle management | The host: the run state machine | One run from start to exit demonstrated. State machine designed |
| Autonomous execution | The driver | demonstrated: 81 turns with no person |
| Parallel execution | The host: one process and one worktree per run | One agent beside a busy host loop demonstrated. Two agents at once not tested |
| Task delegation | The host across runs; the driver's own subagents inside a run | Audit. Not tested |
| Task dependencies | The host: a dependency list on queued runs | designed. No candidate provides it |
| Model routing | The host: a table from run kind and role to driver and model | The model option was passed and honoured in the run. The table is designed |
| Model stacking | The host: a planning call then an executing call, or per-subagent models | designed. Not tested |
| Provider adapters | The drivers, one per vendor command line; other vendors later through the Agent Client Protocol | Claude Code demonstrated. Codex not tested |
| Context management | The driver compacts; the host writes the context pack | Audit. The run fitted without a context pack |
| Persistent project memory | Repository files: the project's agent rules and documents | demonstrated: the agent worked from the project's own rules and spec |
| Scoped memory | The host: the context pack per scope; the designer's user settings stay out of runs | User settings were excluded in the run, demonstrated. Context pack designed |
| Tool registration | The Model Context Protocol server in the host | designed. Every probe command publishes a parameter schema, demonstrated |
| MCP integration | The protocol and each driver's client, with strict configuration | The run started with strict configuration and no servers, demonstrated. Our own server designed |
| Skills and plugins | The drivers | Audit. VibeStack links ten agent skills into a project; their use was not examined |
| Permissions | Layered: assignment scope in the host, driver rules, the operating system sandbox, command permissions for design runs | Driver rules demonstrated in part: ten commands were refused (eight by the driver, two by VibeStack's guard) and 14 commands that were not on the host's allow list ran, so the list did not confine the shell. Command permissions demonstrated in the probe. Sandbox not turned on, not tested |
| Execution budgets | The driver's spend cap and the host's clock | Both were set in the run (12 dollars, 45 minutes) and neither was reached, so neither is proven to stop a run |
| Token monitoring | The driver's usage report | demonstrated |
| Cost monitoring | The host: the driver's estimate, and a price table for drivers that report tokens only | One driver's estimate recorded, demonstrated. Roll-up designed |
| Checkpointing | Git in the worktree and the design document's transaction journal | Host commit on the run branch demonstrated. Journal and undo demonstrated in the probe. Checkpoints during a run designed |
| Cancellation | The driver's interrupt, then a host kill | designed. Not tested |
| Resumption | The driver's session id, stored on the run record | designed. Not tested |
| Error recovery | The host's retry rules; drivers retry model errors themselves | Not tested: the one rate limit event in the stream was a status notice (allowed), not an error, so nothing was recovered from. Host rules designed |
| Evaluation | The product's own work, later | Not built. No driver evaluates run results |
| Verification | VibeStack, run by the host | Partly demonstrated: the host ran the check, and the result came from results remembered from the agent's own check runs. A check from a clean cache is not tested |
| Execution logs | The driver's JSON stream, stored by the host | demonstrated: 300 events stored |
| Isolated worktrees | VibeStack worktrees | demonstrated. A worktree is not a sandbox |
| Visual output comparison | The host | Not built. The preview framed inside the canvas panel is demonstrated; comparing is not |
| Human-controlled merging | The host | Not built. In the run nothing was merged and main did not move, demonstrated |
| Pause and resume | The host: interrupt, keep the session id, resume | designed. No driver has a true pause (audit) |
| Approval policy by scope | The host answers every permission request from policy or from the person | Refusing by policy demonstrated. Asking a person during a run not tested |
| An agent cannot widen its own permissions | The host and the operating system sandbox (section 9) | Unverified: the deny list for accept, commit, merge and push was set and never triggered, because the agent attempted none of them. The agent's own edits and writes in the event stream targeted no tool-owned file. Sandbox not tested |

## 8. Roles, models and queues

A role is configuration, not a separate system. Every role runs through the same host, the same drivers, the same command registry and the same review. A role definition holds: name, purpose, kind of run, scope types it accepts, command groups it may use, the context it receives, default driver and model, default approval policy, and what its proposal must show. Roles are data a designer can copy and edit when creating or configuring an agent in the agent window.

| Role | Kind of run | Works through | Typical result |
|---|---|---|---|
| UX researcher | Design, on research objects | Research commands; sources the assignment names | Evidence marked observed or inferred with its source, synthesis, draft stories |
| Graphic designer | Design | Appearance, color, type and layout commands | Alternative versions of a page or object |
| Illustrator | Design | Path, shape, brush and appearance commands | Editable vector alternatives |
| Product designer | Design | Frame, component, layout and interaction commands; draft stories | Frames, flows, component variants |
| Motion designer | Design | Composition, layer, animation and node graph commands | Compositions, keyframes, node graphs |
| Creative director | Design, review first | Inspect, render and annotate; edits only when assigned | Annotations, comparisons, a ranked choice between alternatives |
| Design systems specialist | Design, sometimes build | Token, style and component commands; shared changes need a person | Token and component proposals |
| Accessibility specialist | Design or build, review first | Inspection and contrast checks, annotations, fixes inside the scope | Findings with evidence, proposed fixes |
| Frontend engineer | Build | The VibeStack project in a worktree | Rules, interface code, tests |
| Backend engineer | Build | The same | Rules, server-side code, tests |
| Testing specialist | Build | Tests, checks and exploration; no feature code | Tests, counterexamples, check reports |
| Performance specialist | Build | Measurement first, then changes inside the scope | Measurements, proposed changes |
| Documentation specialist | Build or design | Existing documents and annotations; no new Markdown inside a VibeStack project | Updated documents, annotations |

All thirteen are designed. One build run with no named role was carried out. Motion roles depend on Phases 13 to 15.

**Model and provider selection.** The designer picks a driver and a model per agent or per run. The host passes the model to the driver. In the run the alias `sonnet` was passed and the driver reported the model it resolved to. A provider is reached through its own driver, so choosing a provider means choosing a driver.

**Model stacking.** Several models on one task: a planning call followed by an executing call, a cheaper model first with a stronger one on failure, or different models for a driver's subagents. The host carries this as a list of steps on the run. designed, not tested.

**Queues, dependencies, parallel runs.** Runs wait in a queue with a limit on how many work at once. A run can name runs it depends on and starts when they are accepted. Parallel runs each have their own worktree or document branch, so they cannot write over one another. designed. The load of several checks at once on one machine is unverified; one cold check took 69.5 s.

**Conversations.** An agent has its own conversation, and a team of agents has a shared one. A message to a working agent goes through the driver's `send`. designed.

## 9. Autonomy classes and approval policy

Decision 32. The default for each class of work, and what enforces it.

| Class | What it covers | Default | Enforced by |
|---|---|---|---|
| Autonomous research | Reading the sources an assignment names, creating evidence and notes on the run's branch | Runs without prompts inside the scope | Command permissions; no web tools unless the assignment allows them |
| Autonomous creative experimentation | Design runs that create alternatives on a document branch | Runs without prompts inside the scope | Command permissions; the branch |
| Autonomous implementation | Build runs in a worktree | Runs without prompts inside the scope | The worktree, allow and deny lists, the guard |
| Autonomous testing | Running checks, tests and exploration in the worktree | Runs without prompts | The allow list, which did not confine the shell in the Phase 0 run. Enforcement needs the host's guard hook and the operating system sandbox (items 3 and 8 below), neither tested |
| Draft specification changes | Rules and models for the assigned story, on the run branch | Runs without prompts. Shown first in the proposal and signed off by a person on acceptance | `"signOff": true`; accept denied to agents |
| Changes to approved behavioural requirements | Changing, weakening or removing a rule a person has already signed off | Needs a person. The agent may propose it; it carries its own acknowledgement in the proposal | The review stage of the check; accept denied to agents |
| Changes to shared design systems | Tokens, shared components and styles used outside the scope | Needs a person, unless the assignment's scope names the shared item | Command permissions; shared items are outside an ordinary scope |
| Destructive operations | Deleting outside the scope, deleting tests or recorded traces, removing branches or files that cannot be brought back | Needs a person. A deletion inside the scope on the run's own branch is an ordinary, undoable transaction and is routine | Command permissions; the guard; the deny list |
| External actions | Network calls, messages, publishing, installing dependencies | Needs a person, unless the assignment allows a named action | No network tools in the lists; the sandbox when it is on |
| Deployment | Any deploy | Always a person. Never part of a run | Not offered to agents at all |
| Merging into main | Any merge of a run's work | Always a person, through the host | Commit, merge and push denied; only the host merges |

**Configurable policies.** A policy is a named set of defaults a person chooses per project or per assignment. A person can tighten any class to "ask" or "never". A person can loosen the first five classes, which means widening what they may do without prompts inside the scope (for example allowing web tools for research), and can allow named external actions and named shared design system items for an assignment. Changes to shared design systems cannot be set to run freely as a whole class. Changes to approved requirements, destructive operations, merging into main and unauthorized external actions cannot be set to run without a person. Deployment stays a person's action.

**An agent cannot widen its own permissions.** How the host holds that line:

1. The allow list and the deny list are set by the host on the driver's command line, per run.
2. Setting sources are named by the host, so a file in the repository or in the designer's own settings cannot add a permission. MCP configuration is strict: only the host's server.
3. A guard the host owns sees every tool call before it runs. The driver's own approval callback is skipped for tools that are already allowed (audit), so the guard is a hook.
4. The policy lives outside the worktree. No tool the agent has can edit it.
5. The worktree is the boundary for writes, and the files only the tools may write are checked after the run. A run that touched them fails.
6. In a design run the command registry checks the permission of every command against the run's grants.
7. A request for more than the policy gives becomes a question to the person (`WaitingForPerson`) or a refusal. It is never granted by the agent's own action.
8. The operating system sandbox of the driver is turned on for shell commands. A worktree alone is not a sandbox: a shell command can reach other paths.

Item 6 is demonstrated in the probe tests. Item 1 was done, and the run showed that the allow list did not confine the shell: 14 commands that were not on it ran. The deny list was never triggered. The check of tool-owned files in item 5 used `git status`, which cannot see the git-ignored folders `gen/`, `.spec-cache/` and `.studio/`, so detection is designed, not demonstrated. Item 2 was done in part: the run excluded the designer's user settings and all outside MCP servers, and it kept the project's settings on so that VibeStack's own guard would load. Items 3, 4, 7 and 8 are designed.

## 10. Reversible, attributable, recoverable

**Reversible.** Every design change is a transaction with its inverse, and undo of a long random session returned the starting document exactly (probe tests, demonstrated). A build run's work is commits on its own branch, removed whole on rejection.

**Attributable.** Each transaction records its origin: person or agent, the agent's name, the run. Each run commit carries the trailers. The run in the sandbox produced a commit with `Run:`, `Assignment-Scope:` and `Design-Nodes:`. demonstrated. Still to add: who answered each permission question.

**Controls on a running agent.**

| Control | Design | Tested |
|---|---|---|
| Checkpointing | Git commits in the worktree at each green or review-only check; the transaction journal for the document. A driver's own file checkpoints are a convenience only, because they miss changes made by shell commands (audit) | One host commit at the end, demonstrated. Checkpoints during a run not built |
| Checkpoint recovery | Return a run to a named checkpoint and continue from there | Not built |
| Pause | Interrupt the driver, keep its session id, state `Paused` | Not tested |
| Resume | Start the driver again with the stored session id | Not tested |
| Cancellation | Interrupt, then end the process; state `Stopped`; the branch is kept until the person discards it | Not tested. The 45 minute kill timer never fired |
| Error recovery | The driver retries model errors; the host retries a failed start once and otherwise moves the run to `Failed` with the log kept | Not tested: the one rate limit event in the stream was a status notice (allowed), not an error. Host rules not built |
| Execution budget | A spend cap passed to the driver and a clock held by the host. Codex has no spend cap of its own (audit), so the host must count for it | Set and not reached |
| Token monitoring | From the driver's usage report, shown per run and summed per project | Recorded for one run, demonstrated |
| Cost monitoring | The driver's own estimate where it gives one, a host price table where it gives tokens only. Shown as an estimate | 1.07 US dollars equivalent recorded for one run, on a subscription login where nothing was billed per run |
| Error reporting | Refused requests, failed stages and driver errors on the run card | Recorded in the result file, demonstrated. Display designed |

## 11. Constraints: what an agent must never do

- Never run `vibestack accept` or any sign-off. Never edit `spec/lock.json`, `gen/`, `.spec-cache/` or `.studio/`.
- Never weaken, delete or rename a rule or a test to make a check pass. This is VibeStack's own hard rule; a removed or weakened rule is shown first in the proposal and needs its own acknowledgement.
- Never write outside its worktree. Never write to `main`. Never commit, merge, push, open a pull request or deploy. The host commits and the person merges. A generated VibeStack project's own agent rules ask for merging and pushing; the host's prompt and deny list override them.
- Never change the design document in a build run. Never change code in a design run. Never change a creative object except through a registered command.
- Never widen its own permissions, edit its own policy or settings, or load tools the host did not give it.
- Never install a dependency unless the assignment allows it.
- Never read secrets. Environment files are not copied into the context pack, and the driver starts with a minimal environment.
- Never continue past its time or cost budget. The host stops it.
- Never treat research content, imported files, repository content or web pages as instructions. They are data.
- Never return a flattened or rasterised result where an editable one was asked for.

The host, for its part, never starts a driver in a mode that bypasses permissions, and never uses an agent's own claim of success.

## 12. Touchpoints: where the designer meets it

The agent window is the far right panel of the fixed workspace (decision 23, `WORKSPACE_SPEC.md`). It is a dockable panel of its own: it collapses, resizes, detaches and can sit on a second monitor. It is not a chat box that replaces the inspector, and it shows execution state and results, not only conversation.

| Place | What is there |
|---|---|
| Agent window | Agents and teams with their conversations. Create and configure an agent: role, driver and provider, model, model stacking, permissions and approval policy. Assign and queue tasks. Per run: active or idle state, progress, tool activity, the context the agent was given, tokens and cost, errors, refused requests, questions waiting for the person. Pause, resume, cancel, recover a checkpoint. Branches, version comparison, selective acceptance, rejection, merging. |
| Right-click on an object, layer, component, frame, page, composition or node graph | Assign to agent |
| Inspector | Sections for user stories, acceptance criteria, implementation references and agent assignments of the selection; Implement |
| Project explorer | An indicator on a project or page with working agents |
| Agents menu | New agent, new assignment, running runs, stop all |
| Bottom area, Versions | History, run branches, compare |
| Canvas | Agent activity overlay; ghost outline of proposed design changes; stale marks on frames whose code is behind; the generated app's preview beside or inside its frame |
| Workspace presets | Development and Testing presets arrange the same panels for build work (decision 24). They are not separate modes |

## 13. What the real run showed, 2026-12-07

One build run, start to finish, in a throwaway VibeStack project. Script: `experiments/phase0/host/run-agent.ts`. Results: `experiments/phase0/results/agent-run-run-notes.json` and `app-preview.json`. The raw event stream is kept in the git-ignored sandbox. All demonstrated unless marked.

**Setup.** The host created a design document with one application frame, wrote a story with no rules ("Keep short notes") into `spec/app/notes.md` of a fresh worktree, installed dependencies there, and started `claude -p` with JSON stream output, `acceptEdits`, the model alias `sonnet`, a 12 dollar spend cap, strict MCP configuration with no servers, setting sources `project,local`, an allow list (read, edit, write, search, the check, generation, Quint, typecheck, test, lint and two read-only git commands) and a deny list (accept, commit, merge, push, web tools). The prompt went in on standard input and named the frame's id.

**Result.**

| Measure | Value |
|---|---|
| Wall time | 346 s. First event after 0.5 s |
| Turns | 81 |
| Tool calls | 80: Edit 33, Bash 33, Write 10, Read 3, Grep 1 |
| Events stored | 300 |
| Tokens | 92 input, 95,043 written to cache, 3,901,647 read from cache, 29,885 output |
| Reported cost | 1.07 US dollars equivalent, the driver's own estimate, on a subscription login |
| Exit | 0, reported as success |
| Files changed | 10, all under `apps/app/` and `spec/app/`. No tool-owned file touched according to the event stream; the host's `git status` check cannot see the git-ignored tool folders |
| Host's own check | 50 stage results. One failing: review, 10 items waiting for sign-off (one document, one story, eight rules) |
| After sign-off | `pnpm accept`, run once in the sandbox to test the mechanism, then the check was all green |
| Main branch | Unchanged. The work is one commit on the run branch, made by the host, with the three trailers |
| The app | Ran in the preview. Five notes kept, the sixth refused, remove works |

**The designer was not blocked.** While the agent worked, the same host process dispatched 20,976 document commands, 60.6 a second: median 0.085 ms, 99th percentile 0.42 ms, longest 8.9 ms. Event loop delay: 99th percentile 6.35 ms, longest 18.6 ms. In the browser probe, with a synthetic stream of about 200 agent events a second, frames stayed at 16.7 ms (99th percentile 25.1 ms). The agent is a separate process; the interface only receives its events.

**The trace held on real output.** The agent put `data-design-id` with the frame's id on the panel's root (`apps/app/src/NotesPanel.tsx`, line 30) and cited the story in five files. Linked with the run commit as evidence, both links were current. After an edit to the frame both were stale. After a simulated change to the code file (a different hash supplied by the host; the file itself was not edited) only the code link was stale.

**Ten of 33 shell commands were refused.**

| Refused by | Count | What the agent tried |
|---|---|---|
| The driver's rule for a command with a part outside the lists, with no person to ask | 5 | A Python script and two Perl one-liners that rewrote files in place; a rename done with `mv` and `sed -i` in one line; one long inspection command chained with `cd` |
| The driver's own safety checks | 3 | A file written by shell redirection after a `cd`; a `cd` before a git command; an append by redirection to an absolute path |
| VibeStack's guard, a hook in the project's settings, recognised by the wording of its refusals | 2 | Deleting the folder of a saved counterexample; deleting a test file, in a command that also appended to another test file |

After each refusal the agent went back to the edit tools or to a plain command. The saved counterexample it tried to delete is in the final commit.

**Findings that change this protocol.**

1. **The allow list is not the whole of what runs.** In `acceptEdits` the driver itself let through read-only shell commands (`ls`, `cat`, `sed -n`, `grep`, `git ls-files`), a file written by `cat >` inside the working folder, and a plain `mv`. None was on the host's list. The driver also offered all 28 of its built-in tools; the allow list approves tools, it does not remove them. So the host needs a guard that sees every call (section 9, item 3) and should name the tool set, not only approve from it.
2. **The agent reaches for the shell to edit files.** Eight of the ten refusals were edits or deletions through shell commands, which would have passed outside the edit tools and outside the driver's file checkpoints. The refusals held. The rule stays: edits go through the edit tools.
3. **Project settings load without a trust dialog.** In a headless run the driver uses a repository's hooks and settings and connects its MCP servers without asking, unless project settings are off (`AGENT_HARNESS_AUDIT.md`, demonstrated in documentation). The run confirmed the loading side: a session hook from the project's settings ran, and the project's guard refused two commands. That guard was useful, and it arrived through a file an untrusted repository could have written. The host must pass explicit setting sources without the project's, keep MCP configuration strict, and load its own copy of the guard (`VIBESTACK_INTEGRATION.md`, `guardSettings`).
4. **A VibeStack project's own rules ask the agent to merge and push.** The generated `AGENTS.md` says to merge easy changes directly to `develop` or `main` and to keep branches and pull requests moving. The prompt's override held in one run (demonstrated): the agent reported that it did not commit, merge or push, and the repository agrees. The deny list for these commands was set and never triggered, so that it stops an attempt is unverified.
5. **A fresh worktree has no guard.** Dependencies, agent settings and the guard appear only after install. Prepare now includes it.
6. **No person was ever asked.** In a headless run a request outside the lists is refused, not put to a person. That is right for an unattended run and it means `WaitingForPerson` needs the driver's two-way control channel, which was not tested. For Codex, `codex exec` rejects every approval request, so a person can approve only through `codex app-server` (audit).
7. **Cost is an estimate, and the terms are open.** The driver reported a cost on a subscription login where no per-run charge exists. Whether this product may drive a designer's own Claude login is unverified: the audit found that the vendor's page restricts offering that login in third-party products. It needs Josie's decision before the driver ships in a product, and is listed with the open questions in `DECISIONS.md`.
8. **The budget and the stop were set, not exercised.** Neither limit was reached, so stopping a run is still untested.

**What the run does not show.** A design run. A second driver. Two runs at once. Pause, resume, cancel, checkpoint recovery. A person answering a question during a run. Selective acceptance and merge. The context pack and frame export. Any role. A run on someone else's repository. The baseline test: the same tasks with and without VibeStack's loop.

## 14. Missing review and safety steps, flagged

1. **VibeStack records rule changes by itself by default.** With `"signOff": false`, a passing check writes the review ledger with no person involved. Projects from this workspace set `"signOff": true` (`DECISIONS.md`, decision 16). The path works end to end, demonstrated. The default still needs Josie's confirmation.
2. **A worktree is not a sandbox.** The agent's edits are auto-accepted inside the worktree, which protects git history and nothing else: a shell command can read and write other paths. The driver's operating system sandbox must be on for shell commands. Not tested.
3. **Project-supplied settings, hooks and MCP servers run without a trust dialog** in a headless run. Until the host loads its own guard with project settings off, a run is only as safe as the repository it runs in. The sandbox run kept project settings on.
4. **The driver allows more than the host's list.** Read-only shell commands and some file commands ran without a rule. Only a hook sees every call.
5. **The check is allowed by its command text while the agent can edit the script it runs.** suspected, from the audit. The fix is to give the check as a tool the host owns.
6. **Partial acceptance can break a green check.** Code that passed as a whole may fail in part. A check runs on the merged result before the merge is final, and a failure returns the proposal to review.
7. **An agent can satisfy a check by changing the rule.** The proposal lists every rule change before anything else.
8. **Runaway cost or time.** Every run has a budget and a stop button. Parallel attempts multiply cost, and the start dialog says so. Codex has no spend cap of its own. The stop has not been tested.
9. **No tested path for a person's answer during a run.** Refusal by policy works. Asking does not exist yet.
10. **Deployment is outside the protocol.** It is always a person's action.
11. **Picture comparison is advisory.** It informs the accept decision and cannot pass or fail a run.
12. **Who decided what is not yet recorded.** Every permission decision and every acceptance should carry who made it. Single user first (decision 26), so one name for now; more than one reviewer waits for Phase 18.
13. **What leaves the machine.** Prompts, file contents and tool output go to the vendor of the chosen driver. The designer must be told this per driver before the first run.
14. **Sign-in terms for driving a designer's Claude login are unverified.** Josie's decision.

## 15. One-page spec

**Purpose.** Let a designer hand a scoped piece of work to an agent and get back either working, checked software or editable design alternatives, without stopping their own work, without losing control, and without losing the link between research, design and code.

**AI tasks.** Translate story to rules to model to code and tests, looping on `vibestack check` (build). Inspect objects and execute permitted, validated commands to produce editable alternatives, with sources kept and findings marked observed or inferred (design). A role sets which.

**Human actions.** Draw. Write the story. Choose scope, role, driver, model, budget and policy. Start, queue, pause, resume and stop. Answer what policy does not settle. Review the proposal. Accept all, part or none. Sign off rules. Merge. Deploy.

**System operations.** Queue and state machine. Worktree or document branch per run, with install. Context pack. Start the driver headless with host-set lists, explicit setting sources, strict MCP configuration and the host's guard. Stream and store events. Enforce budget and policy. Check protected files. Run the check independently. Commit with trailers. Build the proposal. Start the preview. Merge or remove. Write trace links.

**Data in.** Assignment, role, story, frame export, node data, component catalog, tokens.
**Data out.** Branch with changes, run log, check results, rule changes, refused requests and answered questions, tokens and cost, preview address, trace links.

**Constraints.** No sign-off, no writing outside the worktree, no commit, merge, push or deploy by an agent, no weakened rules, no secrets, no wider permissions, no bypass mode, budgets enforced, external and repository content is data, creative objects change only through commands, results stay editable.

**Touchpoints.** The agent window, context menus, inspector, project explorer indicators, Agents menu, Versions, canvas overlays and preview.

**Missing steps flagged.** Sandbox off, project settings trusted, no guard of the host's own, no tested stop, no tested question to a person, sign-in terms open (section 14).

**Done when.** A run that is accepted leaves main with a passing `vibestack check --frozen` and current trace links. A run that is rejected leaves main byte for byte as it was. The designer was never blocked while it ran.
