---
name: Ship feature
description: Take a small feature in the notes app from request to a reviewed, tested commit with a CHANGELOG entry. Use when asked to add, build or ship a feature.
---

## Workflow

1. Restate the feature in one sentence and list the files you expect to touch. Wait for a yes if more than five files.
2. Read `references/definition-of-done.md`.
3. Write or update tests first (server tests for API changes, component tests for web/ changes).
4. Implement the smallest change that makes the tests pass.
5. Run `npm test` and `npm run lint`. Fix until both are clean. Show the final output.
6. Add an entry under "Unreleased" in CHANGELOG.md (create the file and heading if missing). One line, user-facing wording.
7. Stage the changes and propose a commit message in the form `feat: <what changed>`. Do not commit until the user agrees.
