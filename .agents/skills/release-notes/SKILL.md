---
name: release-notes
description: Writes user-facing release notes from the commits since the last tag. Use when the user asks for release notes or a changelog.
---

# Release notes

1. Run .agents/skills/release-notes/scripts/commits.sh to list the commits.
2. Group commits under Added, Changed and Fixed. Skip chores and merge commits.
3. Fill in .agents/skills/release-notes/resources/template.md,
   one line per change, written for users, not developers.
4. Show the notes. Don't edit files unless I ask.
