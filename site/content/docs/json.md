# The JSON, field by field

`scan` and `status` print the same shape, with all sixteen tools in the same order.

## One scan

```json
{
  "schema_version": 1,
  "contract_id": "@ferro/harness-discovery@1",
  "platform": "darwin",
  "catalog_count": 16,
  "detected_count": 6,
  "harnesses": [
    {
      "id": "claude",
      "display_name": "Claude Code",
      "vendor": "Anthropic",
      "detected": true,
      "confidence": "high",
      "binary_path": "/opt/homebrew/bin/claude",
      "config_dir": "/Users/you/.claude",
      "acp": {
        "mode": "cli_json",
        "bin": "claude",
        "arg1": "-p",
        "arg2": "--output-format=json"
      }
    }
  ]
}
```

This shows one tool of the sixteen.

## The scan

| Field | What it holds |
|---|---|
| `schema_version` | `1`. It changes if a field changes its meaning. |
| `contract_id` | `@ferro/harness-discovery@1`, the name of this format. |
| `platform` | `darwin` from a scan, even on Linux. With a saved list, the value in that list. |
| `catalog_count` | How many tools it knows. |
| `detected_count` | How many it found. |
| `harnesses` | One entry for each tool, found or not. |

## A tool

| Field | What it holds |
|---|---|
| `id` | The name to use in a program. |
| `display_name`, `vendor` | The names to show to people. |
| `detected` | `true` if there was any clue. |
| `confidence` | `high`, `medium`, `low` or `none`. A scan never gives `low`. |
| `binary_path` | The command’s full path, or empty text. |
| `config_dir` | The settings folder if it exists, or empty text. |
| `acp` | How to send it a prompt. |

If only the app was found, both paths are empty. The JSON doesn’t say that it was the app.

## How to send a prompt

| Field | What it holds |
|---|---|
| `mode` | `acp_native`, `cli_json` or `none`. |
| `bin` | The command to run. |
| `arg1`, `arg2` | Its first two arguments. Either can be empty. |

## The short list

`acp-ready --json` has its own shape: `schema_version`, `contract_id`, `count` and `acp_ready`. Each entry in `acp_ready` is a tool, as above. Tools that start a server come first.

## An error

```json
{"schema_version":1,"ok":false,"error":"harness-detection: registry.json not found"}
```

An answer has no `ok` field. Check the exit code, or look for `error`.

## Pick what you need

With [`jq`](https://jqlang.org):

```sh
ferro-harness-detect scan --json | jq -r '.harnesses[] | select(.confidence == "high") | .display_name'
```
