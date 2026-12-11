# Kit for OpenCode Lesson 18.5: Lab: ship a quick win and package it as a skill

This branch is the course repo's `main` plus the tooling the capstone asks for from earlier labs: the skill from the Module 6 lab (Lesson 6.5), the reviewer subagent and test-gate hook from Lab 7.6, and the PR review workflow from Module 11 (Lessons 11.2 and 11.6). Use it if you skipped or lost that work. It holds no capstone: the issue, the plan, the feature and the merged PR are still yours (Module 12, Lesson 6), and so is the skill Part A of this lab has you write.

## What's in it

- `.opencode/skills/ship-feature/SKILL.md`, `.opencode/skills/ship-feature/references/definition-of-done.md` and `.opencode/commands/write-changelog.md` (Lesson 6.5)
- `.opencode/agents/reviewer.md` and `.opencode/plugins/test-gate.ts` (Lab 7.6)
- `.opencode/agents/ci-review.md`, `.github/prompts/review.md` and `.github/workflows/opencode-review.yml` (Lesson 11.2, committed in the Lesson 11.6 lab)

Every file is copied word for word, with two changes. `ci-review.md` leaves out the lesson's first line, `<!-- .opencode/agents/ci-review.md -->`, which only names the file: OpenCode needs the front matter on the first line, or the agent loses its read-only rules. And `test-gate.ts` runs `npm test` through a shell, the Windows fix Lab 7.6 gives right after its code: `await run("npm test", { cwd, timeout: 300_000, shell: true })`.

## How to use it

From your copy of the course repo, with no uncommitted changes:

```bash
git fetch https://github.com/worldzofai/woai-course-repo kit/opencode-135:kit/opencode-135
git switch kit/opencode-135
```

If your clone already has the course repo as a remote (for example `upstream`), `git fetch upstream` works in place of the first line. Start your capstone on a new branch from here. For the review workflow, add a repository secret with your provider key (for example `ANTHROPIC_API_KEY`) and a repository variable `OPENCODE_MODEL`, as in Lesson 11.6.

## Not in it

- `.github/workflows/opencode-triage.yml` from Lesson 11.6. The capstone doesn't use it, and it runs every night at a model cost.
- `CHANGELOG.md` and the sort-by-title feature from Lesson 6.5, and the `pinned` change from Lab 7.6. Your agent writes those.
- Your capstone work and the podcast-master skill from this lab.
