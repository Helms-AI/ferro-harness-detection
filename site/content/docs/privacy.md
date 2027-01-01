# What it reads, line by line

A scan checks whether paths exist. It opens no file.

## A scan

For each of the sixteen tools, it asks:

- is there a file with the command’s name in each folder of your `PATH`?
- is there a folder such as `~/.claude`?
- is there an app such as `/Applications/Cursor.app`?

It reads two settings of your shell to do this: `HOME` and `PATH`.

## A saved list

`status` and `acp-ready` also read `registry.json` and `harnesses/*.json` in `~/.config/harness-detection`, if they exist. They take only the fields on the [saved list](saved-list) page.

## What it never does

- It doesn’t open a tool’s settings, keys, tokens or `.env` files.
- It doesn’t run any of the tools.
- It doesn’t use the network.
- It doesn’t write a file.

One of the project’s own tests puts false keys in a settings folder, and checks that they never show up in the answer.

## What the answer gives away

The answer holds full paths, and those often hold your user name. It also lists which AI tools you use. Look at it before you paste it into a bug report.

## Read the code

The scan is [`src/discovery.ferro`](https://github.com/Helms-AI/ferro-harness-detection/blob/v0.1.0/src/discovery.ferro). It is one file, with no other libraries.
