#!/usr/bin/env bash
# scripts/session-context.sh: SessionStart hook
cd "$(jq -r '.workspacePaths[0] // "."')" || { echo '{}'; exit 0; }
msg="Branch: $(git branch --show-current). Uncommitted files: $(git status --porcelain | wc -l | tr -d ' ')."
jq -n --arg m "$msg" '{injectSteps: [{systemMessage: {systemMessage: $m}}]}'
