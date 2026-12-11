# Kit for Hermes Lesson 8.1: The four hook systems

This branch is the course repo's `main` plus the `notes-team` plugin as it stands at the end of Module 7: version 1.1.0, with `team_conventions` (Lesson 7.5) and `notes_db_summary` (Lesson 7.6, Part B). Use it if you skipped or lost that plugin. Hermes loads plugins from your Hermes home, not from the repo, so the plugin sits in `hermes-home/` for you to copy. The hooks in Lesson 8.1 are still yours to write.

## What's in it

- `hermes-home/plugins/notes-team/plugin.yaml`: Lesson 7.5's file with `notes_db_summary` added under `provides_tools` and `version` bumped to 1.1.0, as Part B of Lesson 7.6 says
- `hermes-home/plugins/notes-team/__init__.py`: Lesson 7.5's file with Lesson 7.6's code added below it and the `notes_db_summary` tool registered inside `register(ctx)`, as Part B of Lesson 7.6 says

All the code is copied word for word from the two lessons.

## How to use it

From your copy of the course repo, with no uncommitted changes (on Windows, use Git Bash):

```bash
git fetch https://github.com/worldzofai/woai-course-repo kit/hermes-061:kit/hermes-061
git switch kit/hermes-061
mkdir -p ~/.hermes/plugins
cp -r hermes-home/plugins/notes-team ~/.hermes/plugins/
git switch -
```

Use your `HERMES_HOME` instead of `~/.hermes` if you set one, and move any old `notes-team` folder out of the way first. Then write a few lines with your team's branch and commit rules in `~/.hermes/plugins/notes-team/data/conventions.md` (Lesson 7.5 leaves the wording to you), run `hermes plugins doctor ~/.hermes/plugins/notes-team` and `hermes plugins enable notes-team`, and start a new session. Lesson 8.1 also needs `jq`.

## Not in it

- `data/conventions.md` (see above).
- The `notes_db` MCP server from Lesson 7.6, Part A. It goes in your own `~/.hermes/config.yaml`, and Lesson 8.1 doesn't use it.
- The plugin's own Git repo and its push to GitHub (the end of Lesson 7.6, Part B).
