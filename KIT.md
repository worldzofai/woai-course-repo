# Kit for Hermes Lesson 8.2: pre_tool_call: block, ask, rewrite

This branch is the course repo's `main` plus what you would have after Lesson 8.1 (The four hook systems): the command-logging shell hook, and the `notes-team` plugin from Module 7 with Lesson 8.1's plugin hook added. Use it if you skipped or lost that work. Hermes reads hooks and plugins from your Hermes home, not from the repo, so the files sit in `hermes-home/` for you to copy. The `pre_tool_call` hooks in Lesson 8.2 are still yours to write.

## What's in it

- `hermes-home/agent-hooks/log-commands.sh`: the shell hook script from Lesson 8.1, word for word
- `hermes-home/plugins/notes-team/plugin.yaml` and `__init__.py`: version 1.1.0 from Lessons 7.5 and 7.6, plus Lesson 8.1's `log_tool` function, registered with `ctx.register_hook("post_tool_call", log_tool)` at the end of `register(ctx)`, and the `provides_hooks: [post_tool_call]` line Lesson 8.1 adds to `plugin.yaml`

## How to use it

From your copy of the course repo, with no uncommitted changes (on Windows, use Git Bash):

```bash
git fetch https://github.com/worldzofai/woai-course-repo kit/hermes-062:kit/hermes-062
git switch kit/hermes-062
mkdir -p ~/.hermes/plugins ~/.hermes/agent-hooks
cp -r hermes-home/plugins/notes-team ~/.hermes/plugins/
cp hermes-home/agent-hooks/log-commands.sh ~/.hermes/agent-hooks/
chmod +x ~/.hermes/agent-hooks/log-commands.sh
git switch -
```

Use your `HERMES_HOME` instead of `~/.hermes` if you set one, and move any old copies out of the way first. Then add the shell hook from Lesson 8.1 to your own `~/.hermes/config.yaml` (merge it in, don't replace the file):

```yaml
hooks:
  post_tool_call:
    - matcher: "terminal"
      command: "~/.hermes/agent-hooks/log-commands.sh"
      timeout: 10
```

Write a few lines with your team's branch and commit rules in `~/.hermes/plugins/notes-team/data/conventions.md` (Lesson 7.5 leaves the wording to you), run `hermes plugins doctor ~/.hermes/plugins/notes-team` and `hermes plugins enable notes-team`, then start `hermes chat` and approve the shell hook when it asks. The hook needs `jq`.

## Not in it

- `data/conventions.md` (see above).
- Your Module 3 approval settings. They live in your own `~/.hermes/config.yaml`.
- The gateway hook and the outbound webhook from Lesson 8.1. The lesson shows them as examples and doesn't give the gateway hook's `handler.py`.
