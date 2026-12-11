#!/usr/bin/env python3
import json, re, sys

RULES = [
    (r"git\s+push\b.*(--force(?!-)\b|\s-f\b)", "force-push is not allowed. Use --force-with-lease after you pull."),
    (r"\brm\s+-rf\s+(/|~|\$HOME)", "rm -rf on / or your home folder is not allowed."),
    (r"\bsqlite3\b.*prod", "Do not touch the production database. Use server/notes.db."),
]

data = json.load(sys.stdin)
cmd = data.get("tool_input", {}).get("command", "")
if isinstance(cmd, list):
    cmd = " ".join(cmd)
for pattern, reason in RULES:
    if re.search(pattern, cmd):
        print(json.dumps({"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": reason}}))
        break
sys.exit(0)
