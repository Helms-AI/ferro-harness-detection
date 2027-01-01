/** The sixteen tools, in the order of `src/catalog.ferro` in Ferro Harness Detection 0.1.0. */
export interface Place { readonly id: string; readonly name: string; readonly maker: string; readonly commands: readonly string[]; readonly folder: string; readonly app: string }

export const places: readonly Place[] = [
  {"id": "opencode", "name": "OpenCode", "maker": "SST", "commands": ["opencode"], "folder": "~/.opencode", "app": ""},
  {"id": "claude", "name": "Claude Code", "maker": "Anthropic", "commands": ["claude", "claude-agent-acp"], "folder": "~/.claude", "app": "Claude.app"},
  {"id": "codex", "name": "Codex CLI", "maker": "OpenAI", "commands": ["codex", "codex-acp"], "folder": "~/.codex", "app": ""},
  {"id": "antigravity", "name": "Antigravity", "maker": "Google DeepMind", "commands": ["agy", "antigravity"], "folder": "~/.gemini/antigravity", "app": "Antigravity.app"},
  {"id": "gemini-cli", "name": "Gemini CLI", "maker": "Google", "commands": ["gemini"], "folder": "~/.gemini", "app": ""},
  {"id": "cursor", "name": "Cursor", "maker": "Anysphere", "commands": ["cursor", "cursor-agent"], "folder": "~/.cursor", "app": "Cursor.app"},
  {"id": "copilot", "name": "GitHub Copilot CLI", "maker": "GitHub", "commands": ["copilot", "github-copilot-cli"], "folder": "~/.copilot", "app": ""},
  {"id": "windsurf", "name": "Windsurf", "maker": "Codeium", "commands": ["windsurf"], "folder": "~/.codeium/windsurf", "app": "Windsurf.app"},
  {"id": "cline", "name": "Cline", "maker": "Cline", "commands": ["cline"], "folder": "~/.cline", "app": ""},
  {"id": "roo-code", "name": "Roo Code", "maker": "Roo", "commands": ["roo"], "folder": "~/.roo", "app": ""},
  {"id": "aider", "name": "Aider", "maker": "Aider", "commands": ["aider"], "folder": "~/.aider", "app": ""},
  {"id": "continue", "name": "Continue", "maker": "Continue", "commands": ["cn"], "folder": "~/.continue", "app": ""},
  {"id": "goose", "name": "Goose", "maker": "Block", "commands": ["goose"], "folder": "~/.config/goose", "app": "Goose.app"},
  {"id": "kiro", "name": "Kiro", "maker": "AWS", "commands": ["kiro", "kiro-cli"], "folder": "~/.kiro", "app": "Kiro.app"},
  {"id": "amp", "name": "Amp", "maker": "Sourcegraph", "commands": ["amp"], "folder": "~/.config/amp", "app": ""},
  {"id": "zed", "name": "Zed", "maker": "Zed Industries", "commands": ["zed"], "folder": "~/.config/zed", "app": "Zed.app"},
];
