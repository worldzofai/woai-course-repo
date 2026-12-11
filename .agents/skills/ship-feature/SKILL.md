---
name: ship-feature
description: Ships a small feature in the notes app from plan to pull request. Only use when the user runs /ship-feature.
---

# Ship a feature

The user's message after /ship-feature describes the feature.

## 1. Plan
- Read AGENTS.md and the files the feature touches.
- Write an implementation plan: files to change, tests to add, risks.
- Stop. Wait for me to approve the plan before editing anything.

## 2. Build
- Create a branch: git checkout -b feature/<short-name>
- Make the smallest change that does the job. Follow the rules in .agents/rules/.

## 3. Test
- Add or update tests for the new behavior.
- Run npm test. If anything fails, fix it and run again.
- Never skip, delete or weaken a failing test.

## 4. Pull request
- Show me the full diff and wait for my OK.
- Commit with a clear message and push the branch.
- Open a PR with gh pr create. Write the body from
  .agents/skills/ship-feature/resources/pr-template.md.
