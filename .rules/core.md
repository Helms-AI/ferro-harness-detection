---
description: "Repository scope, zero-secret boundary, and verification gates for Helms-AI/ferro-harness-detection."
mode: always
priority: 70
---

# Repo Scope: `Helms-AI/ferro-harness-detection` (`@ferro/harness-discovery@1`)

- **Owns:** Pure-Ferro local AI harness discovery (`src/{model,catalog,discovery,tck,main}.ferro`), `~/.config/harness-detection/` registry reader, live PATH/config scanner, and `ferro-harness-detect` CLI (`status|scan|acp-ready [--json]`).
- **Excludes:** Strictly zero secret/API-key/token/`.env`/MCP-`env` reads; zero ACP session execution (belongs in `Helms-AI/ferro-acp`).
- **Verification:** `ferro check --json .`, `ferro test .`, GitFlow `main`/`develop` SemVer lockstep, and `node .rules/sync.mjs --check`.
