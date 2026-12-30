# Claude harness

The rules I want Claude Code to follow in every project, starter settings for the checks that go with them, and how to apply both to one project.

- **A project comes first.** Its own instructions win over these.
- **Broken rules are reported, not blocked.**

| | |
|---|---|
| `rules/working.md` | How we work: plans, small steps, names, git |
| `rules/design.md` | Design, accessibility and structure |
| `rules/comments.md` | Docblocks, and the dates in them |
| `rules/styles.md` | Loads with style files |
| `rules/markup.md` | Loads with templates and components |
| `checks/` | Starter settings to copy into a project: EditorConfig, Stylelint, ESLint (React, Angular), docblock dates |
| `APPLYING.md` | How to add the checks to a project and settle conflicts one by one |

## Using the rules

Claude Code reads personal rules from `~/.claude/rules/`. Link this repository's there:

```bash
mkdir -p ~/.claude/rules && ln -s ~/.claude-harness/rules ~/.claude/rules/harness
```

They then load in every project on this computer. Delete the link to stop.

## Using the checks

Ask Claude, in the project:

> Apply the harness to this project, following `~/.claude-harness/APPLYING.md`.

The checks are copied for now. They may become a package once a third project uses them.
