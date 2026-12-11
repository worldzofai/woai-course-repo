# Kit for Antigravity Lesson 9.6: Lab: reviewer subagent and a test gate

This branch is the course repo's `main` plus what the `tooling/agents-hooks` branch holds when this lab starts: the two skills from the Module 8 lab (Lesson 8.6), the researcher agent from Lesson 9.1, the block-dangerous hook from Lesson 9.4, and the session-context and format-on-edit hooks from the Lesson 9.5 lab. Use it if you skipped or lost that work. The reviewer agent and the test gate are this lab's own steps, so they're not here.

## What's in it

Every file is copied word for word from the lesson that creates it.

- `.agents/skills/ship-feature/`: `SKILL.md` and `resources/pr-template.md` (Lesson 8.6)
- `.agents/skills/release-notes/`: `SKILL.md`, `scripts/commits.sh` and `resources/template.md` (Lesson 8.6)
- `.agents/agents/researcher.md` (Lesson 9.1)
- `scripts/block-dangerous.sh` (Lesson 9.4)
- `scripts/session-context.sh` (Recipe 3) and `scripts/format-changed.sh` (Recipe 1) from Lesson 9.5
- `.agents/hooks.json`: the `block-dangerous` entry from Lesson 9.4, plus the `session-context` and `format-on-edit` entries the Lesson 9.5 lab adds

The scripts are committed as executable, as the lessons' `chmod +x` makes them.

## How to use it

From your copy of the course repo, with no uncommitted changes:

```bash
git fetch https://github.com/worldzofai/woai-course-repo kit/antigravity-064:kit/antigravity-064
git switch kit/antigravity-064
git switch -c tooling/agents-hooks
```

If you already have a `tooling/agents-hooks` branch, rename it first: `git branch -m tooling/agents-hooks tooling/agents-hooks-old`. If your clone already has the course repo as a remote (for example `upstream`), `git fetch upstream` works in place of the first line. The hooks need `jq`, and format-on-edit needs Prettier from `npm install`.

When the lab has you add the `test-gate` entry to `.agents/hooks.json`, add it next to the entries already there. The lab's example file shows only `block-dangerous` and `test-gate`.

## Not in it

- `.agents/agents/security-auditor.md` from Lesson 9.3. The lesson gives its settings but not its description or instructions, and this lab doesn't use it.
- `scripts/notify-done.sh` (Lesson 9.5, Recipe 5). The lesson puts it in your personal `~/.gemini/config/hooks.json`.
- The archive feature from Lesson 8.6. Your agent builds it.
