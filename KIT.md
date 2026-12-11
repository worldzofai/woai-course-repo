# Kit for Codex Lesson 16.5: Research briefs with web search

This branch is the course repo's `main` plus a `vault/` folder with the files Lesson 16.4 (An AI second brain in Obsidian) has you create in `~/vault`. Use it if you skipped or lost that vault. The research profile and the research-brief skill are Lesson 16.5's own steps, so they're not here.

## What's in it

Every file is copied word for word from Lesson 16.4.

- `vault/AGENTS.md`: the vault rules
- `vault/.gitignore`: the two lines the lesson's `printf` command writes
- `vault/.agents/skills/daily-review/SKILL.md`: the daily-review skill, in the tightened version the lesson shows

## How to use it

From your copy of the course repo, with no uncommitted changes (on Windows, use Git Bash):

```bash
git fetch https://github.com/worldzofai/woai-course-repo kit/codex-116:kit/codex-116
git switch kit/codex-116
mkdir -p ~/vault && cp -r vault/. ~/vault/
git switch -
cd ~/vault
mkdir -p Inbox Daily Weekly Projects Areas Resources Archive Templates
git init && git add -A && git commit -m "Vault baseline"
```

`git switch -` puts the course repo back on the branch you were on. If you already have a vault, copy in only the files you're missing instead. Then open `~/vault` in Obsidian (**Open folder as vault**).

## Not in it

- The weekly-review skill and `Templates/daily.md`. Lesson 16.4 describes them but doesn't give their text.
- Notes. Your vault starts empty, as it does in the lesson.
- Your `~/.codex/` settings from Module 3.
