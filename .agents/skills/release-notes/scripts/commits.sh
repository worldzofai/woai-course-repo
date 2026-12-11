#!/usr/bin/env bash
# Commits since the last tag, or the last 20 if there are no tags yet.
last=$(git describe --tags --abbrev=0 2>/dev/null)
if [ -n "$last" ]; then
  git log --oneline --no-merges "$last"..HEAD
else
  git log --oneline --no-merges -20
fi
