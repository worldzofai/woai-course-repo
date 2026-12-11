# Kit for Codex Lesson 8.5: Build and share a team plugin

This branch is the course repo's `main` plus the files you would have after the Module 6 lab (Lesson 6.6) and the Module 7 lab (Lesson 7.5). Use it if you skipped or lost that work. It does none of Lesson 8.5 for you.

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
git fetch https://github.com/worldzofai/woai-course-repo kit/codex-060:kit/codex-060
git switch kit/codex-060
```

If your clone already has the course repo as a remote (for example `upstream` after `gh repo fork --clone`), `git fetch upstream` and the same `git switch` work too. To keep your own branch instead, stay on it and run `git merge kit/codex-060` after the fetch.

Then start Codex from the repo root, trust the project, and review and trust both hooks in `/hooks` (Lesson 7.3). The hooks run `python3`.

## Not in it

- The pinned-notes feature and the `CHANGELOG.md` entry from Lesson 6.6. Your agent writes those.
- Anything in your home folder, such as `~/.codex/config.toml`.
