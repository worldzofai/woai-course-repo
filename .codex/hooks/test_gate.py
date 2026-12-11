#!/usr/bin/env python3
"""Stop hook: don't let Codex finish while npm test fails."""
import json, os, subprocess, sys, tempfile

MAX_TRIES = 3
data = json.load(sys.stdin)

# Nothing changed in this turn's working tree? Let Codex stop.
changed = subprocess.run(["git", "status", "--porcelain"], capture_output=True, text=True).stdout.strip()
if not changed:
    sys.exit(0)

counter = os.path.join(tempfile.gettempdir(), "codex-test-gate-" + data.get("session_id", "x"))
result = subprocess.run(["npm", "test", "--silent"], capture_output=True, text=True, shell=(os.name == "nt"))

if result.returncode == 0:
    if os.path.exists(counter):
        os.remove(counter)
    sys.exit(0)

tries = int(open(counter).read()) if os.path.exists(counter) else 0
if tries >= MAX_TRIES:
    os.remove(counter)
    print(json.dumps({"systemMessage": f"Test gate: tests still fail after {MAX_TRIES} tries. Stopping so a human can look."}))
    sys.exit(0)

with open(counter, "w") as f:
    f.write(str(tries + 1))
output = (result.stdout + result.stderr)[-1500:]
print(json.dumps({
    "decision": "block",
    "reason": "npm test is failing. Fix the failing tests before you finish. "
              "Do not skip, delete or weaken tests.\n\n" + output
}))
sys.exit(0)
