#!/usr/bin/env bash
payload="$(cat -)"
echo "$payload" | jq -c '{cwd, cmd: .tool_input.command}' >> ~/.hermes/logs/commands.log
printf '{}\n'
