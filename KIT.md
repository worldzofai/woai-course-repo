# Kit for Codex Lesson 12.5: Lab: a team starter kit

This branch is the course repo's `main` plus the team pieces this lab packages: `AGENTS.md` (Module 2), the rules (Module 3), the skills (Module 6), and the reviewer agent and test-gate hook (Module 7). Use it if you skipped or lost that work. The lab's own steps are still yours: `.codex/config.toml`, the "Codex setup" section, the profile template and the fresh-clone test.

## What's in it

Every line is copied word for word from the lessons, including the fixes they give right after the code.

- `AGENTS.md`: the four sections from Lesson 2.4 (Commands, Conventions, Gotchas, Done means) and nothing else. Your own file from `/init` may have had more.
- `server/AGENTS.md` (Lesson 2.3)
- `.codex/rules/course-repo.rules`, the five-rule version from Lesson 3.6
- `.agents/skills/ship-feature/` and `.agents/skills/release-notes/` (Lesson 6.6)
- `.codex/agents/reviewer.toml` (Lessons 7.1 and 7.5)
- `.codex/hooks/block_risky.py`, the longer guard from Lesson 7.4, with `--force(?!-)\b` so `git push --force-with-lease` isn't blocked
- `.codex/hooks/context.py`, the session-context hook from Lesson 7.4
- `.codex/hooks/test_gate.py` (Lesson 7.5), with `shell=(os.name == "nt")` on the npm call so the gate works on Windows
- `.codex/hooks.json`: the guard from Lesson 7.3, the SessionStart hook from Lesson 7.4 and the Stop hook from Lesson 7.5, kept together as Lesson 7.5 says

## How to use it

From your copy of the course repo, with no uncommitted changes:

```bash
git fetch https://github.com/worldzofai/woai-course-repo kit/codex-086:kit/codex-086
git switch kit/codex-086
git switch -c chore/team-starter-kit
```

The last line makes the branch the lab's first step asks for, starting from the kit instead of `main`. If your clone already has the course repo as a remote (for example `upstream`), `git fetch upstream` works in place of the first line. To keep your own branch instead, stay on it and run `git merge kit/codex-086` after the fetch.

## Not in it

- `docs/ARCHITECTURE.md` from Lesson 2.5. Codex writes it from your repo, so the lessons don't give its text.
- `~/.codex/safe.config.toml` from Lesson 3.6. Profiles are personal and live in your home folder.
- The `course-toolkit` plugin from Module 8. This lab uses `.agents/skills/` and `.codex/hooks.json` directly.
- The pinned-notes feature from Lesson 6.6 and the `PATCH /notes/:id` change from Lesson 7.5. Your agent writes those.
