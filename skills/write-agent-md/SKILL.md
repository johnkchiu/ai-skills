---
name: write-agent-md
description: Create or refactor a repository's AGENTS.md using progressive disclosure. Use when asked to write, fix, shrink, or restructure AGENTS.md, or to set up agent instructions for a repo.
---

# Write AGENTS.md

Create or refactor an `AGENTS.md` file so it is small, focused, and points the agent to more detailed docs when needed (progressive disclosure).

## Source

The refactor prompt below is quoted from:

- **Article**: [A Complete Guide To AGENTS.md](https://www.aihero.dev/a-complete-guide-to-agents-md) by Matt Pocock (aihero.dev)
- **Section**: "Fix A Broken `AGENTS.md` With This Prompt"
- **URL**: https://www.aihero.dev/a-complete-guide-to-agents-md#fix-a-broken-agentsmd-with-this-prompt
- **Embedded copy updated**: 2026-12-26

## Before you start

1. **Check for updates.** Fetch the source URL above. If the "Fix A Broken `AGENTS.md` With This Prompt" section differs from the embedded prompt below, follow the updated version and tell the user what changed and that you used the newer prompt. If the fetch fails, use the embedded prompt and mention that you could not verify it online.
2. **Inspect the repo.** Look for an existing `AGENTS.md` (and any nested `AGENTS.md` files, `README.md`, `package.json`, lockfiles, build scripts, CI config). Do not guess at commands — read them from the repo.

## Branch on what exists

### If `AGENTS.md` exists: refactor it

Run the prompt below against the existing `AGENTS.md`. Do not delete or move anything until the user approves. Show the user your proposed changes (including contradictions you found and resolved) before writing, unless they have already told you to just apply it.

### If no `AGENTS.md` exists: draft a minimal one

Do **not** auto-generate a large file. Draft only the essentials, based on evidence from the repo:

- One-sentence project description (what this repo is / who it is for)
- Package manager, if not npm
- Non-standard build / typecheck / test commands (only if they are not obvious)

Show the draft to the user and get confirmation before writing it. If the repo would benefit from domain-specific docs, suggest separate files with links from the root `AGENTS.md` instead of putting them inline.

## How to apply it

- Keep the root `AGENTS.md` minimal. Everything loaded on every request spends the instruction budget.
- Move domain-specific rules (e.g. TypeScript conventions, testing patterns, API design, git workflow) into separate files and link to them conversationally, e.g. `For TypeScript conventions, see docs/TYPESCRIPT.md`.
- Prefer describing capabilities over exact file paths; paths go stale and poison agent context.
- In monorepos, a root `AGENTS.md` covers the purpose and navigation, and package-level `AGENTS.md` files cover package specifics. Each level stays focused.
- Flag instructions that are redundant, too vague to act on, or overly obvious (like "write clean code").
- Never delete files or instructions without explicit approval from the user.
- Finish with a short report: files created/updated, contradictions resolved, and items flagged for deletion (left untouched pending approval).

## The refactor prompt

Verbatim from the source section above:

```txt
I want you to refactor my AGENTS.md file to follow progressive disclosure principles.

Follow these steps:

1. **Find contradictions**: Identify any instructions that conflict with each other. For each contradiction, ask me which version I want to keep.

2. **Identify the essentials**: Extract only what belongs in the root AGENTS.md:
   - One-sentence project description
   - Package manager (if not npm)
   - Non-standard build/typecheck commands
   - Anything truly relevant to every single task

3. **Group the rest**: Organize remaining instructions into logical categories (e.g., TypeScript conventions, testing patterns, API design, Git workflow). For each group, create a separate markdown file.

4. **Create the file structure**: Output:
   - A minimal root AGENTS.md with markdown links to the separate files
   - Each separate file with its relevant instructions
   - A suggested docs/ folder structure

5. **Flag for deletion**: Identify any instructions that are:
   - Redundant (the agent already knows this)
   - Too vague to be actionable
   - Overly obvious (like "write clean code")
```
