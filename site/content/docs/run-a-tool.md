# Run a tool from your app

Find a tool that takes a prompt, then send it one.

## List them

```sh
ferro-harness-detect acp-ready
```

```text
opencode	acp_native	opencode acp
claude	cli_json	claude -p
gemini-cli	cli_json	gemini -p
```

The text leaves out the second argument. Use `--json` in a program.

## Ask the first one that answers

Save this as `ask.sh`. It needs [`jq`](https://jqlang.org).

```sh
#!/bin/sh
# ask.sh "your question": sends it to Claude Code or Codex, whichever is installed
set -eu
tool=$(ferro-harness-detect scan --json | jq -r '
  [.harnesses[] | select(.confidence == "high" and (.id == "claude" or .id == "codex"))][0].id // empty')
case "$tool" in
  claude) claude -p --output-format=json "$1" | jq -r .result ;;
  codex) codex exec --json "$1" ;;
  *) echo "Install Claude Code or Codex first." >&2; exit 1 ;;
esac
```

Then ask:

```sh
sh ask.sh "Say hello in five words."
```

The tool runs under your own account, so it counts against your plan and keeps its own rules about what it may touch.

## Each tool has its own way

| Tool | Command | What to know |
|---|---|---|
| Claude Code | `claude -p --output-format=json` | The prompt goes last. |
| Codex CLI | `codex exec --json` | The prompt goes last. Outside a Git repository, add `--skip-git-repo-check`. |
| OpenCode | `opencode acp` | Starts a server. Send messages to it, not a prompt on the command line. |
| Gemini CLI | `gemini -p --output-format=json` | Not tried for these pages. Check where it wants the prompt with `gemini --help`. |
| Goose | `goose run --text` | Not tried for these pages. |

## Before you run anything

Show the person which tool you found, and ask once. A scan says what is installed. It doesn’t say that they want your app to use it.
