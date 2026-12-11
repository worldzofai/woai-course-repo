# Kit for Antigravity Lesson 9.5: Hook recipes

This branch is the course repo's `main` plus what the `tooling/agents-hooks` branch holds when Lesson 9.5 starts: the two skills from the Module 8 lab (Lesson 8.6), the researcher agent from Lesson 9.1, and the block-dangerous hook from Lesson 9.4. Use it if you skipped or lost that work. The recipes in Lesson 9.5 are still yours to add.

## What's in it

Every file is copied word for word from the lesson that creates it.

- `.agents/skills/ship-feature/`: `SKILL.md` and `resources/pr-template.md` (Lesson 8.6)
- `.agents/skills/release-notes/`: `SKILL.md`, `scripts/commits.sh` and `resources/template.md` (Lesson 8.6)
- `.agents/agents/researcher.md` (Lesson 9.1)
- `scripts/block-dangerous.sh` and `.agents/hooks.json` with the `block-dangerous` entry (Lesson 9.4)

The scripts are committed as executable, as the lessons' `chmod +x` makes them.

## How to use it

From your copy of the course repo, with no uncommitted changes:

```bash
git fetch https://github.com/worldzofai/woai-course-repo kit/antigravity-063:kit/antigravity-063
git switch kit/antigravity-063
git switch -c tooling/agents-hooks
```

If you already have a `tooling/agents-hooks` branch, rename it first: `git branch -m tooling/agents-hooks tooling/agents-hooks-old`. If your clone already has the course repo as a remote (for example `upstream`), `git fetch upstream` works in place of the first line. Start a new conversation so the hook loads, and check it with `/hooks` in the CLI. The hooks need `jq`.

## Not in it

- `.agents/agents/security-auditor.md` from Lesson 9.3. The lesson gives its settings but not its description or instructions, and Lesson 9.5 doesn't use it.
- The archive feature from Lesson 8.6. Your agent builds it.
