---
name: ship-feature
description: Ship a small feature in the notes app from plan to pull request. Use when the user asks to build and ship a feature end to end. Do not use for questions, reviews or docs-only changes.
---

# Ship a feature

## 1. Plan
- Read AGENTS.md and the files the feature touches.
- Write a short plan: files to change, tests to add, risks.
- Do not edit any file until I reply OK.

## 2. Build
- Create a branch: `git checkout -b feature/<short-name>`.
- Make the smallest change that does the job. Follow the style in server/routes/.

## 3. Test
- Add or update tests for the new behavior.
- Run `bash .agents/skills/ship-feature/scripts/check.sh`. If anything fails, fix it and run again.
- Never skip, delete or weaken a failing test.

## 4. Pull request
- Show me the full diff and wait for my OK.
- Commit with a clear message, push the branch, and open a PR with `gh pr create`.
- Write the PR body from `references/pr-template.md` in this skill's folder.
