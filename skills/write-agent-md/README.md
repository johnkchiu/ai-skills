# write-agent-md

Create or refactor a repository's `AGENTS.md` using progressive disclosure — a small root file that points to detailed docs only when they're needed.

## When to use it

- Your `AGENTS.md` has grown large or contradictory and needs a cleanup.
- A repo has no `AGENTS.md` and you want a minimal starting point.
- You're setting up agent instructions for a new or inherited codebase.

## How to use it

Invoke the skill by name in a coding agent that supports agent skills:

```
write-agent-md
```

or ask in natural language, e.g. "refactor my AGENTS.md to follow progressive disclosure" or "write an AGENTS.md for this repo".

The skill:

1. Fetches the [source article](https://www.aihero.dev/a-complete-guide-to-agents-md#fix-a-broken-agentsmd-with-this-prompt) to check whether the refactor prompt has been updated, falling back to the embedded copy if offline.
2. If `AGENTS.md` exists, runs the refactor prompt against it and shows you the proposed changes first.
3. If no `AGENTS.md` exists, drafts a minimal one (project description, package manager, non-standard commands) and asks for confirmation.
4. Reports files created/updated, contradictions resolved, and anything flagged for deletion — without deleting anything unless you approve.

## Example

> **You:** Fix my AGENTS.md, it's too big.
>
> **Agent:** I'll check the source prompt for updates, then look at your current `AGENTS.md` and repo. I found two contradictory instructions about testing — do you want integration tests required or optional? … Here's the proposed minimal root file and `docs/TESTING.md`; should I apply it?

## Notes

- Claude Code reads `CLAUDE.md` rather than `AGENTS.md`. To share one file, create a symlink yourself: `ln -s AGENTS.md CLAUDE.md`.
- Only the skills you invoke are loaded, so keep the root `AGENTS.md` lean.

## Attribution

The refactor prompt is quoted from [A Complete Guide To AGENTS.md](https://www.aihero.dev/a-complete-guide-to-agents-md) by Matt Pocock (aihero.dev).
