#!/usr/bin/env bash
# PreToolUse hook: block rm -r on /, ~, . or * (the repo root, home, everything).
input=$(cat)
cmd=$(printf '%s' "$input" | jq -r '.toolCall.args.CommandLine // empty')
if printf '%s' "$cmd" | grep -Eq 'rm +-[a-zA-Z]*r[a-zA-Z]* +(/|~|\.|\./|\*)( |$)'; then
  echo '{"decision":"deny","reason":"rm -r on /, ~, . or * is blocked in this repo. Delete a specific folder instead."}'
else
  echo '{"decision":"allow"}'
fi
