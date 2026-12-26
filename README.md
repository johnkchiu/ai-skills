# ai-skills

A collection of general-purpose agent skills I use, published so others can use them too.

Each skill follows the [Agent Skills](https://agentskills.io) layout: one directory under `skills/` with a `SKILL.md` (instructions for the agent) and a `README.md` (how to use it, for humans).

## Skills

| Skill | What it does |
| --- | --- |
| [write-agent-md](skills/write-agent-md/README.md) | Create or refactor a repository's `AGENTS.md` using progressive disclosure. |

## Install

With the [Agent Skills CLI](https://github.com/vercel-labs/skills) (or any tool that supports `skills add`):

```bash
npx skills add johnkchiu/ai-skills
```

Manual install: clone the repo and symlink the skills you want into your agent's skills directory.

```bash
git clone https://github.com/johnkchiu/ai-skills.git
ln -s "$(pwd)/ai-skills/skills/write-agent-md" ~/.agents/skills/write-agent-md
```

(Adjust the target directory for your tool — e.g. `~/.claude/skills` for Claude Code.)

## Contributing

New skills go in `skills/<name>/` with `SKILL.md` and `README.md`. Run `node scripts/validate-skills.mjs` before committing (CI runs it on every push and PR).

## Credits

- `write-agent-md` is based on [A Complete Guide To AGENTS.md](https://www.aihero.dev/a-complete-guide-to-agents-md) by Matt Pocock (aihero.dev). The refactor prompt is quoted verbatim from that article with attribution.

## License

MIT — see [LICENSE](LICENSE).
