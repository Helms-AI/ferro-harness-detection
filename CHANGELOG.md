# Changelog

All notable changes to `ferro-harness-detection` are documented in this file.

## [Unreleased]

## [0.2.0] - 2027-01-02

### Added
- The plugin runs on Linux (Intel and ARM) as well as macOS. Its launcher already promised this, but only the Mac program was included.

### Fixed
- A live scan names the real platform. It always said `darwin`.

### Changed
- `ferro-kit` builds and checks every platform from `ferro.product.json`.

## [0.1.0] - 2026-12-28

### Added
- Canonical `@ferro/harness-discovery@1` data model (`src/model.ferro`) with strict zero-secret boundary (never reads API keys, tokens, `.env`, or MCP `env` values).
- Built-in 16-harness catalog (`src/catalog.ferro`) with ACP/CLI invocation specs (`opencode acp`, `claude-agent-acp`/`claude -p`, `codex-acp`/`codex exec`, and 13 more).
- Zero-vtable `HarnessDiscovery` trait and 4 swappable providers (`src/discovery.ferro`): `RegistryFileDiscovery`, `LiveSystemDiscovery`, `CompositeDiscovery`, and `MockDiscovery`.
- Executable `@ferro/harness-discovery@1` TCK (`src/tck.ferro`) and CLI binary `ferro-harness-detect status|scan|acp-ready [--json]` (`src/main.ferro`).
- Strict TDD suite (`tests/discovery_tests.ferro`) and macOS CI workflow using Ferro v0.2.0.
