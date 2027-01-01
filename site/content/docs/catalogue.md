# All sixteen tools

What it looks for, tool by tool. This is the list in version 0.1.0.

Under each name is the one that programs use, the `id` in the [JSON](json). If a tool has two commands, it looks for the first one first.

| Tool | Command | Folder | App |
|---|---|---|---|
| OpenCode<br>`opencode` | `opencode` | `~/.opencode` | – |
| Claude Code<br>`claude` | `claude`<br>`claude-agent-acp` | `~/.claude` | `Claude.app` |
| Codex CLI<br>`codex` | `codex`<br>`codex-acp` | `~/.codex` | – |
| Antigravity<br>`antigravity` | `agy`<br>`antigravity` | `~/.gemini/antigravity` | `Antigravity.app` |
| Gemini CLI<br>`gemini-cli` | `gemini` | `~/.gemini` | – |
| Cursor<br>`cursor` | `cursor`<br>`cursor-agent` | `~/.cursor` | `Cursor.app` |
| GitHub Copilot CLI<br>`copilot` | `copilot`<br>`github-copilot-cli` | `~/.copilot` | – |
| Windsurf<br>`windsurf` | `windsurf` | `~/.codeium/windsurf` | `Windsurf.app` |
| Cline<br>`cline` | `cline` | `~/.cline` | – |
| Roo Code<br>`roo-code` | `roo` | `~/.roo` | – |
| Aider<br>`aider` | `aider` | `~/.aider` | – |
| Continue<br>`continue` | `cn` | `~/.continue` | – |
| Goose<br>`goose` | `goose` | `~/.config/goose` | `Goose.app` |
| Kiro<br>`kiro` | `kiro`<br>`kiro-cli` | `~/.kiro` | `Kiro.app` |
| Amp<br>`amp` | `amp` | `~/.config/amp` | – |
| Zed<br>`zed` | `zed` | `~/.config/zed` | `Zed.app` |

## Which ones take a prompt

OpenCode starts a server. Claude Code, Codex CLI, Gemini CLI and Goose take a prompt on the command line. [Run a tool from your app](run-a-tool) shows how. The other eleven have no command for it in version 0.1.0.

## When a name is shared

Two tools use folders that start the same way. Gemini CLI looks for `~/.gemini`, and Antigravity for `~/.gemini/antigravity`. So a computer with only Antigravity also shows Gemini CLI as `medium`.

`amp`, `goose` and `continue`’s `cn` are short names. Another program with the same name counts as a match.

## Add a tool

The list is part of the program, so you can’t add one with a setting. In a Ferro app, [write your own detector](own-detector). To add one for everybody, change `src/catalog.ferro` and open a pull request.
