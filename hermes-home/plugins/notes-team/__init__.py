"""notes-team plugin: tools for the notes app team."""
import json
from pathlib import Path

DATA = Path(__file__).parent / "data"

SCHEMA = {
    "name": "team_conventions",
    "description": (
        "Return the notes app team's branch, commit and PR conventions. "
        "Use before creating a branch, writing a commit message or opening a PR."
    ),
    "parameters": {"type": "object", "properties": {}, "required": []},
}

def team_conventions(args, **kwargs):
    text = (DATA / "conventions.md").read_text(encoding="utf-8")
    return json.dumps({"success": True, "conventions": text})

def register(ctx):
    ctx.register_tool(
        name="team_conventions",
        toolset="notes_team",
        schema=SCHEMA,
        handler=team_conventions,
    )
