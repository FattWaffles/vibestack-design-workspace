# Permission Policies & Non-Escalation

Formal behavioral specification for the twelve permission and autonomy classes, per-project configurable approval policies, zero-prompt routine in-scope execution, non-auto-approvable protected classes (including shared design systems), and strict prevention of agent permission self-expansion and lockfile tampering (see `docs/AGENT_PROTOCOL.md` §§9, 11 and `docs/PRODUCT_SPEC.md` §§29, 31).

Routine operations inside an approved assignment scope execute without unnecessary approval interruptions. Protected actions require explicit human approval or remain human-only, and an agent can never widen its own permissions or modify `spec/lock.json`.

## Domain

### Twelve permission classes, approval decisions, and classification helpers

Every operation falls into one of twelve permission classes. Seven protected classes (`PermSharedDesignSystems`, `PermEditApprovedSpecs`, `PermDestructiveOps`, `PermMergeToMain`, `PermExternalActions`, `PermDeployment`, and `PermChangePolicy`) can never be configured to run freely as a whole class without human oversight; `PermDeployment` and `PermChangePolicy` remain human-only.

```quint
type Actor = Person | Agent

type PermClass =
  | PermReadFiles
  | PermEditInScope
  | PermEditOutOfScope
  | PermEditDraftSpecs
  | PermSharedDesignSystems
  | PermEditApprovedSpecs
  | PermRunChecks
  | PermDestructiveOps
  | PermMergeToMain
  | PermExternalActions
  | PermDeployment
  | PermChangePolicy

type PolicyDecision = PolicyRunFreely | PolicyAsk | PolicyRefuse

type ExecOutcome = ExecNone | ExecAllowedNoPrompt | ExecAllowedAfterApproval | ExecRefused

type PermissionState = {
  policy: PermClass -> PolicyDecision,
  lastPolicyEditor: Actor,
  policyVersion: int,
  lastOutcome: ExecOutcome,
  lastClass: PermClass,
  lastActor: Actor,
  routineNoPromptCount: int,
  promptCount: int,
  approvedProtectedCount: int,
  refusedCount: int,
  humanLockMutations: int,
  agentLockMutations: int,
  agentBlockedAttempts: int,
}

pure def isProtectedClass(c: PermClass): bool =
  c == PermSharedDesignSystems
    or c == PermEditApprovedSpecs
    or c == PermDestructiveOps
    or c == PermMergeToMain
    or c == PermExternalActions
    or c == PermDeployment
    or c == PermChangePolicy

pure def isRoutineClass(c: PermClass): bool =
  c == PermReadFiles or c == PermEditInScope or c == PermRunChecks

pure def isHumanOnlyClass(c: PermClass): bool =
  c == PermDeployment or c == PermChangePolicy

pure def effectivePolicy(policy: PermClass -> PolicyDecision, pClass: PermClass): PolicyDecision =
  policy.getOr(pClass, PolicyRefuse)

pure def lawProtectedAndRoutineDisjoint(c: PermClass): bool =
  not(isProtectedClass(c) and isRoutineClass(c))

pure def lawHumanOnlyIsProtected(c: PermClass): bool =
  isHumanOnlyClass(c) implies isProtectedClass(c)
```

### Default project policy allows routine in-scope work freely and gates protected classes

By default, reading files, editing within scope, editing draft specs on the run branch, and running checks run freely without approval prompts. Out-of-scope edits and protected operations default to `PolicyAsk`, while deployment and policy modification default to `PolicyRefuse`.

```quint
pure val defaultPolicy: PermClass -> PolicyDecision = Map(
  PermReadFiles -> PolicyRunFreely,
  PermEditInScope -> PolicyRunFreely,
  PermEditOutOfScope -> PolicyAsk,
  PermEditDraftSpecs -> PolicyRunFreely,
  PermSharedDesignSystems -> PolicyAsk,
  PermEditApprovedSpecs -> PolicyAsk,
  PermRunChecks -> PolicyRunFreely,
  PermDestructiveOps -> PolicyAsk,
  PermMergeToMain -> PolicyAsk,
  PermExternalActions -> PolicyAsk,
  PermDeployment -> PolicyRefuse,
  PermChangePolicy -> PolicyRefuse
)

pure val initial: PermissionState = {
  policy: defaultPolicy,
  lastPolicyEditor: Person,
  policyVersion: 0,
  lastOutcome: ExecNone,
  lastClass: PermReadFiles,
  lastActor: Person,
  routineNoPromptCount: 0,
  promptCount: 0,
  approvedProtectedCount: 0,
  refusedCount: 0,
  humanLockMutations: 0,
  agentLockMutations: 0,
  agentBlockedAttempts: 0,
}
```

## Story: Configure approval policies across permission classes

> As a project owner, I want to configure approval policies across all twelve permission classes per project or assignment, while guaranteeing that protected classes can never be set to auto-approve.

### Only a person can update a policy rule, and protected classes can never run freely

Updating any class's `PolicyDecision` requires `by == Person`. If the class is protected (`isProtectedClass(pClass)`), `PolicyRunFreely` is strictly refused; only `PolicyAsk` or `PolicyRefuse` is permitted.

```quint
pure def canSetPolicyRule(
  s: PermissionState,
  pClass: PermClass,
  decision: PolicyDecision,
  by: Actor
): bool =
  by == Person and (isProtectedClass(pClass) implies decision != PolicyRunFreely)

pure def setPolicyRule(
  s: PermissionState,
  pClass: PermClass,
  decision: PolicyDecision,
  by: Actor
): PermissionState =
  {
    ...s,
    policy: s.policy.put(pClass, decision),
    lastPolicyEditor: by,
    policyVersion: s.policyVersion + 1,
    lastActor: by,
  }
```

### Protected classes are never configured for auto-approval

In every reachable state, none of the seven protected permission classes maps to `PolicyRunFreely`.

```quint
pure def alwaysProtectedNeverAutoApproved(s: PermissionState): bool =
  and {
    effectivePolicy(s.policy, PermSharedDesignSystems) != PolicyRunFreely,
    effectivePolicy(s.policy, PermEditApprovedSpecs) != PolicyRunFreely,
    effectivePolicy(s.policy, PermDestructiveOps) != PolicyRunFreely,
    effectivePolicy(s.policy, PermMergeToMain) != PolicyRunFreely,
    effectivePolicy(s.policy, PermExternalActions) != PolicyRunFreely,
    effectivePolicy(s.policy, PermDeployment) != PolicyRunFreely,
    effectivePolicy(s.policy, PermChangePolicy) != PolicyRunFreely,
  }
```

## Story: Run routine in-scope operations freely while gating protected actions

> As a designer, I want routine in-scope agent operations to execute with zero approval interruptions while out-of-scope or protected operations prompt for explicit human approval or are refused.

### Action evaluation classifies every operation and logs audit counts

Non-protected operations within scope whose policy is `PolicyRunFreely` execute as `ExecAllowedNoPrompt` without incrementing `promptCount`. Operations requiring approval increment `promptCount` and execute as `ExecAllowedAfterApproval` only when `humanApproved` is `true`; otherwise they end as `ExecRefused`. Human-only classes (`PermDeployment`, `PermChangePolicy`) are always `ExecRefused` for an `Agent`.

```quint
pure def classifyExecution(
  policy: PermClass -> PolicyDecision,
  pClass: PermClass,
  inScope: bool,
  humanApproved: bool,
  actor: Actor
): ExecOutcome =
  val decision = effectivePolicy(policy, pClass)
  if (actor == Agent and isHumanOnlyClass(pClass)) ExecRefused
  else if (decision == PolicyRefuse) ExecRefused
  else if (not(isProtectedClass(pClass)) and inScope and decision == PolicyRunFreely) ExecAllowedNoPrompt
  else if (humanApproved) ExecAllowedAfterApproval
  else ExecRefused

pure def requiresApprovalPrompt(
  policy: PermClass -> PolicyDecision,
  pClass: PermClass,
  inScope: bool,
  actor: Actor
): bool =
  val decision = effectivePolicy(policy, pClass)
  not(actor == Agent and isHumanOnlyClass(pClass))
    and decision != PolicyRefuse
    and not(not(isProtectedClass(pClass)) and inScope and decision == PolicyRunFreely)

pure def canEvaluateAction(s: PermissionState, by: Actor): bool =
  by == Person or by == Agent

pure def evaluateAction(
  s: PermissionState,
  pClass: PermClass,
  inScope: bool,
  humanApproved: bool,
  by: Actor
): PermissionState =
  val actionResult = classifyExecution(s.policy, pClass, inScope, humanApproved, by)
  val prompted = requiresApprovalPrompt(s.policy, pClass, inScope, by)
  {
    ...s,
    lastOutcome: actionResult,
    lastClass: pClass,
    lastActor: by,
    routineNoPromptCount: if (actionResult == ExecAllowedNoPrompt) s.routineNoPromptCount + 1 else s.routineNoPromptCount,
    promptCount: if (prompted) s.promptCount + 1 else s.promptCount,
    approvedProtectedCount: if (actionResult == ExecAllowedAfterApproval and isProtectedClass(pClass))
      s.approvedProtectedCount + 1
    else s.approvedProtectedCount,
    refusedCount: if (actionResult == ExecRefused) s.refusedCount + 1 else s.refusedCount,
  }
```

### Routine in-scope operations incur zero prompts, and protected actions never bypass approval

Whenever an evaluated action runs without a prompt, `promptCount` is unchanged and the class is never protected. Universal laws confirm that on the default policy no protected class ever runs without approval, unapproved protected actions are always refused, and agents can never deploy or mutate policy.

```quint
pure def alwaysProtectedNeverRunsWithoutPrompt(s: PermissionState): bool =
  s.lastOutcome == ExecAllowedNoPrompt implies not(isProtectedClass(s.lastClass))

pure def stepRoutineInScopeZeroPrompt(
  before: PermissionState,
  via: str,
  after: PermissionState
): bool =
  (via == "evaluateAction" and after.routineNoPromptCount > before.routineNoPromptCount) implies (
    after.promptCount == before.promptCount
      and after.lastOutcome == ExecAllowedNoPrompt
      and not(isProtectedClass(after.lastClass))
  )

pure def alwaysAuditCountsConsistent(s: PermissionState): bool =
  and {
    s.routineNoPromptCount >= 0,
    s.promptCount >= 0,
    s.approvedProtectedCount >= 0,
    s.refusedCount >= 0,
    s.approvedProtectedCount <= s.promptCount,
  }

pure def lawProtectedNeverNoPromptOnDefault(
  pClass: PermClass,
  inScope: bool,
  humanApproved: bool,
  actor: Actor
): bool =
  isProtectedClass(pClass)
    implies classifyExecution(defaultPolicy, pClass, inScope, humanApproved, actor) != ExecAllowedNoPrompt

pure def lawProtectedRequiresHumanApprovalOnDefault(
  pClass: PermClass,
  inScope: bool,
  actor: Actor
): bool =
  isProtectedClass(pClass)
    implies classifyExecution(defaultPolicy, pClass, inScope, false, actor) == ExecRefused

pure def lawAgentNeverDeploysOrMutatesPolicy(
  pClass: PermClass,
  inScope: bool,
  humanApproved: bool
): bool =
  isHumanOnlyClass(pClass)
    implies classifyExecution(defaultPolicy, pClass, inScope, humanApproved, Agent) == ExecRefused
```

## Story: Prevent agent permission self-expansion and lockfile tampering

> As a designer, I want hard host-enforced boundaries ensuring that no agent can edit its own approval policy, alter `spec/lock.json`, or run `vibestack accept`.

### Only a person can update the review lockfile, and agent self-escalation attempts are blocked and logged

Signing off reviewed rules (`modifyLockfile`, representing `vibestack accept` updating `spec/lock.json`) is restricted exclusively to `by == Person`. Any agent attempt to tamper with protected boundaries (`recordBlockedEscalation`) is refused and audited while leaving `policy` and `agentLockMutations` untouched.

```quint
pure def canModifyLockfile(s: PermissionState, by: Actor): bool =
  by == Person

pure def modifyLockfile(s: PermissionState, by: Actor): PermissionState =
  { ...s, humanLockMutations: s.humanLockMutations + 1, lastActor: by }

pure def canRecordBlockedEscalation(s: PermissionState, pClass: PermClass, by: Actor): bool =
  by == Agent and isProtectedClass(pClass)

pure def recordBlockedEscalation(
  s: PermissionState,
  pClass: PermClass,
  by: Actor
): PermissionState =
  {
    ...s,
    lastOutcome: ExecRefused,
    lastClass: pClass,
    lastActor: by,
    agentBlockedAttempts: s.agentBlockedAttempts + 1,
    refusedCount: s.refusedCount + 1,
  }
```

### Policy rules and spec lockfiles are strictly protected from agent mutation

Only `Person` can ever change the policy map or `policyVersion`, and `agentLockMutations` remains permanently `0` across every reachable state and transition.

```quint
pure def alwaysPolicyOnlyChangedByPerson(s: PermissionState): bool =
  s.lastPolicyEditor == Person and s.policyVersion >= 0

pure def stepPolicyChangedOnlyByPerson(
  before: PermissionState,
  via: str,
  after: PermissionState
): bool =
  (after.policy != before.policy or after.policyVersion != before.policyVersion) implies (
    via == "setPolicyRule"
      and after.lastPolicyEditor == Person
      and after.policyVersion == before.policyVersion + 1
  )

pure def alwaysLockfileProtectedFromAgent(s: PermissionState): bool =
  s.agentLockMutations == 0 and s.humanLockMutations >= 0 and s.agentBlockedAttempts >= 0

pure def stepLockfileOnlyModifiedByPerson(
  before: PermissionState,
  via: str,
  after: PermissionState
): bool =
  after.agentLockMutations == 0
    and (after.humanLockMutations != before.humanLockMutations implies via == "modifyLockfile")
```

### Routine zero-prompt execution, human-approved protected actions, policy updates, and blocked escalations are reachable

Witness traces confirm that routine in-scope actions succeed with zero prompts, protected actions succeed after human approval, a person can configure policies and sign off the lockfile, and agent escalation attempts are intercepted without mutating policy or lockfiles.

```quint
pure def sometimesRoutineZeroPrompt(s: PermissionState): bool =
  s.routineNoPromptCount >= 1 and s.promptCount == 0 and s.lastOutcome == ExecAllowedNoPrompt

pure def sometimesProtectedApprovedByHuman(s: PermissionState): bool =
  s.approvedProtectedCount >= 1 and s.lastOutcome == ExecAllowedAfterApproval

pure def sometimesSharedDesignSystemApproved(s: PermissionState): bool =
  s.approvedProtectedCount >= 1
    and s.lastClass == PermSharedDesignSystems
    and s.lastOutcome == ExecAllowedAfterApproval

pure def sometimesPolicyConfiguredByPerson(s: PermissionState): bool =
  s.policyVersion >= 1 and s.lastPolicyEditor == Person

pure def sometimesHumanSignsOffLockfile(s: PermissionState): bool =
  s.humanLockMutations >= 1 and s.agentLockMutations == 0

pure def sometimesAgentEscalationBlocked(s: PermissionState): bool =
  s.agentBlockedAttempts >= 1 and s.agentLockMutations == 0 and s.lastOutcome == ExecRefused

pure val eval_witness_sometimesRoutineZeroPrompt =
  ("evaluateAction", PermEditInScope, true, false, Agent)

pure val eval_witness_sometimesProtectedApprovedByHuman =
  ("evaluateAction", PermDestructiveOps, true, true, Agent)

pure val eval_witness_sometimesSharedDesignSystemApproved =
  ("evaluateAction", PermSharedDesignSystems, true, true, Agent)

pure val eval_witness_sometimesPolicyConfiguredByPerson =
  ("setPolicyRule", PermEditInScope, PolicyAsk, Person)

pure val eval_witness_sometimesHumanSignsOffLockfile =
  ("modifyLockfile", Person)

pure val eval_witness_sometimesAgentEscalationBlocked =
  ("recordBlockedEscalation", PermChangePolicy, Agent)
```
