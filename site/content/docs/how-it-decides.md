# How it decides

It looks for three things, and the best one sets how sure it is.

## The three clues

| Clue | Result |
|---|---|
| A file with the command’s name in a folder of your `PATH` | `high` |
| The tool’s settings folder in your home | `medium` |
| The tool’s app in `/Applications` | `medium` |
| None of these | not found, `none` |

The order of your `PATH` matters. The first match wins, as it does in your shell. Some tools have two commands. The second one counts only if the first is missing.

## What `medium` tells you

The tool was here, and may still be. Most tools leave their settings folder behind when you remove them. An editor such as Cursor can also be installed as an app without its command.

If your app needs to run the tool, accept only `high`.

## What `high` doesn’t prove

It sees that the file is there. It doesn’t run it, so it can’t tell you:

- that the file is a program. A file that you can’t run still counts.
- which version it is.
- that you are signed in.

[Run the tool once](run-a-tool) to be sure.
