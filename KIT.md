# Kit for Codex Lesson 8.6: Lab: database MCP and a team plugin

This branch is the course repo's `main` plus the files the lab's "Before you start" asks for: the two skills from the Module 6 lab (Lesson 6.6) and the reviewer, test gate and force-push guard from the Module 7 lab (Lesson 7.5). Use it if you skipped or lost that work. It does none of this lab for you: the plugin, the marketplace and the MCP config are still yours to build.

## What's in it

Every file is copied word for word from the lessons, including the fixes they give right after the code.

- `.agents/skills/ship-feature/`: `SKILL.md`, `scripts/check.sh`, `references/pr-template.md` and `agents/openai.yaml` (Lesson 6.6)
- `.agents/skills/release-notes/`: `SKILL.md` and `references/style.md` (Lesson 6.6)
- `.codex/agents/reviewer.toml` (Lessons 7.1 and 7.5)
- `.codex/hooks/block_risky.py`, the longer guard from Lesson 7.4, with `--force(?!-)\b` so `git push --force-with-lease` isn't blocked
- `.codex/hooks/context.py`, the session-context hook from Lesson 7.4
- `.codex/hooks/test_gate.py` (Lesson 7.5), with `shell=(os.name == "nt")` on the npm call so the gate works on Windows
- `.codex/hooks.json`: the guard from Lesson 7.3, the SessionStart hook from Lesson 7.4 and the Stop hook from Lesson 7.5, kept together as Lesson 7.5 says

## How to use it

From your copy of the course repo, with no uncommitted changes:

```bash
git fetch https://github.com/worldzofai/woai-course-repo kit/codex-061:kit/codex-061
git switch kit/codex-061
```

If your clone already has the course repo as a remote (for example `upstream` after `gh repo fork --clone`), `git fetch upstream` and the same `git switch` work too. To keep your own branch instead, stay on it and run `git merge kit/codex-061` after the fetch.

Then start Codex from the repo root, trust the project, and review and trust both hooks in `/hooks` (Lesson 7.3). The lab also needs `uv` and the database at `server/notes.db`, which `npm run setup -- --course codex` creates.

## Not in it

- The pinned-notes feature and the `CHANGELOG.md` entry from Lesson 6.6. Your agent writes those.
- Anything in your home folder, such as the `notes-db` server from Lesson 8.1 in `~/.codex/config.toml`. Step 2 of the lab removes that copy anyway.
