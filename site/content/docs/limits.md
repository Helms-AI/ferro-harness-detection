# Known limits

What to check before you rely on version 0.1.0.

| Limit | What to do |
|---|---|
| A file with the right name counts as `high`, even if it can’t run. | Run the tool once with `--version`. |
| It doesn’t know versions, or whether you are signed in. | Ask the tool itself. |
| With a saved list, `status` can show a tool that is gone. | Use `scan`. |
| If only an app was found, the JSON doesn’t say so. | Treat empty paths with `medium` as “an app, probably”. |
| Antigravity’s folder makes Gemini CLI look installed. | Accept only `high` for Gemini CLI. |
| It looks in `/Applications`, but not in `~/Applications`. | Look there yourself. |
| A misspelled command runs `status` and ends with `0`. | Check your script’s spelling. |
| `platform` says `darwin` on Linux. | Use `uname` instead. |
| The ready-made program is for Apple silicon only. | [Build it yourself](install#build-it-yourself). |
| The list of sixteen is fixed. | [Write your own detector](own-detector). |
| The repository has no licence. | Ask Helms AI before you put it in a product. |

These come from running version 0.1.0, and from reading its source.
