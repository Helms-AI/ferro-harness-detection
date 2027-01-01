# Install Ferro Harness Detection

One small program with nothing else to set up.

## On a Mac with Apple silicon

```sh
mkdir -p ~/.local/bin && curl -fsSL https://raw.githubusercontent.com/Helms-AI/ferro-marketplace/v0.141.0/plugins/ferro-harness-detection/runtime/ferro-harness-detect-macos-arm64 -o ~/.local/bin/ferro-harness-detect && chmod +x ~/.local/bin/ferro-harness-detect && ~/.local/bin/ferro-harness-detect
```

This copies the program to `~/.local/bin` and runs it. You see the tools it found. If your shell can’t find `ferro-harness-detect` later, add that folder to your `PATH`:

```sh
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc && exec zsh
```

## As a plugin for Claude Code

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-harness-detection@ferro
```

The plugin holds the same program, and a skill that tells Claude when to use it. The ready-made program in it is for Apple silicon only.

## Build it yourself

You need this on Linux, where there is no ready-made program. You need [Ferro](#get-ferro) first.

```sh
curl -fsSL https://github.com/Helms-AI/ferro-harness-detection/archive/refs/tags/v0.1.0.tar.gz | tar -xz && ferro build ferro-harness-detection-0.1.0/src -o ferro-harness-detect && ./ferro-harness-detect --version
```

It builds in under a second. These pages were checked on a Mac only. On Linux the `/Applications` check finds nothing, and the answer still says `darwin`.

## Get Ferro

On a Mac with Apple silicon:

```sh
mkdir -p ~/.local/bin && curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.5.2/ferro-v0.5.2-macos-arm64.tar.gz | tar -xz -C ~/.local/bin ferro ferro-pkg && ~/.local/bin/ferro --version
```

On Linux with an Intel or AMD processor:

```sh
mkdir -p ~/.local/bin && curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.5.2/ferro-v0.5.2-linux-x86_64.tar.gz | tar -xz -C ~/.local/bin ferro ferro-pkg && ~/.local/bin/ferro --version
```

## Remove it

```sh
rm ~/.local/bin/ferro-harness-detect
```

It leaves nothing else behind.
