---
description: Draft CHANGELOG entries from commits since the last tag
---

Update the "Unreleased" section of CHANGELOG.md from these commits since the last tag:

!`git log --oneline --no-merges "$(git describe --tags --abbrev=0 2>/dev/null || git rev-list --max-parents=0 HEAD)"..HEAD`

Rules:
- Group lines under Added, Changed and Fixed. Skip chores, refactors and test-only commits.
- Write for users of the notes app, not for developers. One line per change.
- Keep existing entries; do not duplicate a change that is already listed.
- Extra instructions from me (may be empty): $ARGUMENTS
