#!/usr/bin/env bash
# scripts/format-changed.sh: PostToolUse hook
cd "$(jq -r '.workspacePaths[0] // "."')" || { echo '{}'; exit 0; }
files=$(git diff --name-only -- '*.js' '*.jsx' '*.css')
[ -n "$files" ] && npx prettier --write $files > /dev/null 2>&1
echo '{}'
