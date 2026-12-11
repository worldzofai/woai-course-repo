---
name: release-notes
description: Write user-facing release notes from git commits since the last tag. Use when the user asks for release notes, a changelog entry or what's new in a version. Not for commit messages, PR descriptions or weekly reports.
---

# Release notes

1. Find the last tag: `git describe --tags --abbrev=0`. If there is none, use the last 20 commits.
2. List commits since then: `git log <tag>..HEAD --no-merges --pretty="%h %s"`.
3. Group them under **Added**, **Changed** and **Fixed**. Skip chores, merges and test-only commits.
4. Write one line per change for users, following `references/style.md`.
5. Show me the notes. Only add them to the top of CHANGELOG.md after I say OK.
