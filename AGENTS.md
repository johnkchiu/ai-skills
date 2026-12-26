# AGENTS.md

A public collection of agent skills published for anyone to install. Each skill lives in `skills/<name>/` with `SKILL.md` (agent instructions) and `README.md` (human guide).

## Validate

- Run `node scripts/validate-skills.mjs` (Node 22 in CI; zero dependencies, no package manager or build step).
- CI (`.github/workflows/validate.yml`) runs only this script on push/PR.

## Adding or editing a skill

- Directory name must equal frontmatter `name` (lowercase alphanumerics and hyphens, max 64 chars).
- `description` is required, max 1024 chars, and must be a single `key: value` line — the validator does not parse multi-line YAML.
- Both `SKILL.md` and `README.md` are required; all relative markdown links in them must resolve.
- Add a row to the root `README.md` skills table — the validator does not check that it is in sync.
- Keep `SKILL.md` self-contained (no external prompt/template files).
- Any quoted third-party text needs attribution in the skill's files and in the root `README.md` Credits section.
