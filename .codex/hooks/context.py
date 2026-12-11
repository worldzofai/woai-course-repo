#!/usr/bin/env python3
# .codex/hooks/context.py
import json, subprocess, sys
json.load(sys.stdin)
branch = subprocess.run(["git", "branch", "--show-current"], capture_output=True, text=True).stdout.strip()
status = subprocess.run(["git", "status", "--short"], capture_output=True, text=True).stdout.strip() or "clean"
print(json.dumps({"hookSpecificOutput": {
    "hookEventName": "SessionStart",
    "additionalContext": f"Current branch: {branch}. Working tree: {status[:500]}"}}))
