# Keep a saved list, or don’t

`status` can start from a list on disk. Most people don’t need one.

## When there is no list

`status` and `scan` give the same answer. This is how it works after you install it.

## Where the list lives

| File in `~/.config/harness-detection` | What it holds |
|---|---|
| `registry.json` | The platform, and a short entry for each tool. |
| `harnesses/<id>.json` | More about one tool. If this file exists, it is used instead of the short entry. |

Ferro Harness Detection reads this list but never writes it. Another program has to.

## Make one by hand

```sh
mkdir -p ~/.config/harness-detection && cat > ~/.config/harness-detection/registry.json <<'JSON'
{"platform":"darwin","harnesses":{"codex":{"detected":true,"confidence":"high","configDir":"/Users/you/.codex"}}}
JSON
```

## How the two are joined

| The list says | The scan says | `status` says |
|---|---|---|
| found | found | found, with the list’s details |
| found | not found | **found**, from the list |
| not found | found | found, from the scan |
| no list, or a broken one | anything | what the scan says |

The second row is the one to watch. A tool that you removed stays found until somebody changes the list. Use `scan` when it matters.

## Read only the list

```sh
ferro-harness-detect status --registry-dir ~/.config/harness-detection
```

With this option it doesn’t scan at all. If the list is missing or broken, it says so and ends with `1`.
