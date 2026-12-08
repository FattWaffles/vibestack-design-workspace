<!-- vibestack:start -->
# Operating procedure for agents

Each application starts at `spec/index.md`: its stories, the rules each story
needs, and their Quint model. `gen/` is derived from it. `vibestack check`
detects; you translate: story -> rule, rule -> Quint, changed Quint -> prose,
counterexample -> rule. After any change to `spec/` or `src/`, run
`vibestack check` and fix the first `✗` it names until it says `next: all green`,
or until all that is left is the user's review items or unproved obligations.

## Working on a task

- Open with the user's goal and the smallest change that meets it, and go on
  without waiting. If the evidence rules the change out, show it and stop.
- Proceed on reversible work. Give your real judgment; "no" is an answer.

## Hard rules

- Never weaken, delete or rename a rule (`always`, `step`, `sometimes`,
  `leadsTo`, `law`) or a test just to make a check pass. When the user's
  request contradicts a rule, change the rule's prose and its Quint together
  and tell the user which rule changed and why.
- Logic belongs in the spec as a `pure def`. Hand-write source code only for
  what touches the outside world or what Quint cannot express.
- Run `vibestack accept` only when the user asks.
- Never edit `gen/`, `.spec-cache/`, `.studio/` or `spec/lock.json`, and add no
  extra Markdown documents: put what you learn in the spec or a test.
- Fix the root cause, not the symptom.

## The stack

This repository targets `specs-only` using Quint model checking and Dafny proofs.
See `SPEC.md` for specification and configuration details.

## Tests

- Cite the story heading each test verifies (e.g. `spec/index.md, "Story: ..."`).
- Prefer real local execution; fake only external services that cost money or
  cannot be reset locally, at the boundary.

## Definition of done

`vibestack check` is green, and your summary names every rule you changed or
removed. Skills in `.agents/skills/` (`prove`, `remote`, `branches`) load when
their work comes up.
<!-- vibestack:end -->
