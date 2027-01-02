# Commands and options

Three commands, three options and two exit codes.

## Commands

| Command | What it does |
|---|---|
| `scan` | Looks at the computer now, and ignores a saved list. |
| `status` | Starts from your [saved list](saved-list), then fills the gaps with a scan. This is the default. |
| `acp-ready` | Lists only the tools that take a prompt. It looks the same way as `status`. |

## Options

| Option | What it does |
|---|---|
| `--json` | Prints [JSON](json) instead of text. |
| `--registry-dir <folder>` | Reads the saved list in this folder, and nothing else. It has no effect on `scan`. |
| `--version`, `-V` | Prints the version. |
| `--help`, `-h` | Prints the commands. |

## Exit codes

| Code | Meaning |
|---|---|
| `0` | It has an answer, even if it found nothing. |
| `1` | You named a folder with `--registry-dir`, and its list is missing or broken. |

`acp-ready` always ends with `0`. With a broken list and `--registry-dir`, it prints an empty list.

## Spelling mistakes are not errors

It ignores a word that it doesn’t know. `ferro-harness-detect scna` runs `status`, and ends with `0`. Check your spelling when you write a script.
