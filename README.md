# Ferro Harness Detection

Clean-room, 100% pure-Ferro, zero-vtable local AI CLI & harness discovery library and CLI implementing `@ferro/harness-discovery@1`.

## Architecture
- `src/model.ferro` — Canonical `@ferro/harness-discovery@1` types (`ConfidenceLevel`, `AcpMode`, `AcpAdapterSpec`, `HarnessRecord`, `DetectionSnapshot`) and RFC 8259 JSON serializer.
- `src/catalog.ferro` — Built-in 16-harness catalog (`claude`, `codex`, `antigravity`, `gemini-cli`, `cursor`, `copilot`, `windsurf`, `opencode`, `cline`, `roo-code`, `aider`, `continue`, `goose`, `kiro`, `amp`, `zed`).
- `src/discovery.ferro` — Zero-vtable `HarnessDiscovery` trait + `RegistryFileDiscovery` (`~/.config/harness-detection/registry.json` + `harnesses/*.json`), `LiveSystemDiscovery` (PATH / config dir / macOS `.app` scanner), `CompositeDiscovery` (GoF Chain of Responsibility), and `MockDiscovery`.
- `src/tck.ferro` — Executable `run_harness_discovery_tck<D: HarnessDiscovery>`.
- `src/main.ferro` — Native CLI: `ferro-harness-detect status|scan|acp-ready [--json] [--registry-dir <dir>]`.

## Security Boundary
Never reads API keys, auth tokens, `.env` files, credential files, or MCP `env` maps.

## Quickstart
```sh
ferro check --json .
ferro test .
ferro build src -o target/release/ferro-harness-detect
target/release/ferro-harness-detect status --json
```
