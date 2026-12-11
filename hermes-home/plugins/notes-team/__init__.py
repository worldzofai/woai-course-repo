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
    ctx.register_tool(
        name="notes_db_summary",
        toolset="notes_team",
        schema=SUMMARY_SCHEMA,
        handler=notes_db_summary,
    )
    ctx.register_hook("post_tool_call", log_tool)

import sqlite3
from agent.runtime_cwd import resolve_agent_cwd

SUMMARY_SCHEMA = {
    "name": "notes_db_summary",
    "description": (
        "Summarize the notes app SQLite database: every table with its row count. "
        "Read-only. Use when asked about the size or shape of the notes data."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "db_path": {
                "type": "string",
                "description": "Database path, relative to the repo root. Default: data/notes.db",
            }
        },
        "required": [],
    },
}

def notes_db_summary(args, **kwargs):
    path = Path(args.get("db_path") or "data/notes.db").expanduser()
    if not path.is_absolute():
        path = resolve_agent_cwd() / path
    if not path.is_file():
        return json.dumps({"success": False, "error": f"No database at {path}"})
    try:
        con = sqlite3.connect(f"file:{path}?mode=ro", uri=True)  # read-only
        try:
            names = [r[0] for r in con.execute(
                "SELECT name FROM sqlite_master WHERE type='table' "
                "AND name NOT LIKE 'sqlite_%' ORDER BY name")]
            counts = {}
            for n in names:
                quoted = n.replace('"', '""')
                counts[n] = con.execute(f'SELECT COUNT(*) FROM "{quoted}"').fetchone()[0]
        finally:
            con.close()
    except sqlite3.Error as exc:
        return json.dumps({"success": False, "error": str(exc)})
    return json.dumps({"success": True, "db": str(path), "tables": counts})

import logging
logger = logging.getLogger("notes-team")

def log_tool(tool_name, args, result, **kwargs):
    logger.info("tool called: %s", tool_name)
