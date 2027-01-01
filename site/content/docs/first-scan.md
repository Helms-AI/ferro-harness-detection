# Your first scan

Run one command and read the answer line by line.

```sh
ferro-harness-detect scan
```

On a Mac with six of the tools, it prints this:

```text
ferro-harness-detect (darwin): 6/16 detected
  - opencode (OpenCode, high, acp=acp_native) /opt/homebrew/bin/opencode
  - claude (Claude Code, high, acp=cli_json) /opt/homebrew/bin/claude
  - gemini-cli (Gemini CLI, high, acp=cli_json) /opt/homebrew/bin/gemini
  - cursor (Cursor, medium, acp=none) 
  - aider (Aider, high, acp=none) /opt/homebrew/bin/aider
  - zed (Zed, medium, acp=none) 
```

## What each part means

| Part | Meaning |
|---|---|
| `6/16` | It found six of the sixteen tools it knows. |
| `claude` | The name to use in a program. It never changes. |
| `high` | It found a command that you can run. |
| `medium` | It found a folder or an app, but no command. |
| `acp=cli_json` | It takes a prompt on the command line and answers in JSON. |
| `acp=acp_native` | It can start a server for the Agent Client Protocol. |
| `acp=none` | It gives your app no command to start it with. |
| The path | The first match in your `PATH`. |

Tools that it didn’t find are left out. To see all sixteen, [add `--json`](json).

## See it on the wall

Copy your scan, then choose **Show my own scan** on the front page and paste it:

```sh
ferro-harness-detect scan --json | pbcopy
```

![The front page with a scan on the wall of lockers. Red doors take prompts, blue ones are installed, and dark ones are missing.](../../shots/wall.avif)

The page reads what you paste in your browser. It sends nothing.
