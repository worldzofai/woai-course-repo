# Kit for Hermes Lesson 7.6: Lab: database MCP and a team plugin

This branch is the course repo's `main` plus the `notes-team` plugin from Lesson 7.5 (Plugins: plugin.yaml and a custom tool): version 1.0.0, with the `team_conventions` tool. Use it if you skipped or lost that plugin. Hermes loads plugins from your Hermes home, not from the repo, so the plugin sits in `hermes-home/` for you to copy. Parts A and B of this lab are still yours.

## What's in it

Both files are copied word for word from Lesson 7.5.

- `hermes-home/plugins/notes-team/plugin.yaml`: the manifest
- `hermes-home/plugins/notes-team/__init__.py`: the `team_conventions` tool and `register(ctx)`

## How to use it

From your copy of the course repo, with no uncommitted changes (on Windows, use Git Bash):

```bash
git fetch https://github.com/worldzofai/woai-course-repo kit/hermes-059:kit/hermes-059
git switch kit/hermes-059
mkdir -p ~/.hermes/plugins
cp -r hermes-home/plugins/notes-team ~/.hermes/plugins/
git switch -
```

Use your `HERMES_HOME` instead of `~/.hermes` if you set one, and move any old `notes-team` folder out of the way first. `git switch -` puts the course repo back on the branch you were on. Then:

1. Write a few lines with your team's branch and commit rules in `~/.hermes/plugins/notes-team/data/conventions.md`. Lesson 7.5 leaves the wording to you, so the kit can't include it, and `team_conventions` fails until the file exists.
2. Run `hermes plugins doctor ~/.hermes/plugins/notes-team`, then `hermes plugins enable notes-team`, then start a new session.

The lab also needs `data/notes.db` in the course repo, which `npm run setup -- --course hermes-agent` creates.

## Not in it

- `data/conventions.md` (see above).
- Changes to your own `~/.hermes/config.yaml` from Lessons 7.1 and 7.2. This lab doesn't need them.
