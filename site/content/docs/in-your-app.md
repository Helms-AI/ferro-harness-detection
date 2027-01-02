# Use it in a Ferro app

Add four files, and ask from your own code.

## Add the library

Run this in the folder that holds your `package.ferro`:

```sh
mkdir -p src/harness && curl -fsSL https://github.com/Helms-AI/ferro-harness-detection/archive/refs/tags/v0.1.0.tar.gz | tar -xz --strip-components=2 -C src/harness ferro-harness-detection-0.1.0/src/model.ferro ferro-harness-detection-0.1.0/src/catalog.ferro ferro-harness-detection-0.1.0/src/discovery.ferro ferro-harness-detection-0.1.0/src/tck.ferro
```

It leaves out `main.ferro`, because your app has its own. Your package needs the `.Env`, `.Fs` and `.Stdio` capabilities.

## Find one tool

```ferro
namespace app;

pub fn main() -> u8 {
    let detector: harness.LiveSystemDiscovery = harness.LiveSystemDiscovery.system()
    match detector.find_by_id("claude") {
        .Some(tool) => {
            if tool.detected { std.sys.Stdio.write_out("${tool.display_name}: ${tool.binary_path}\n") }
            else { std.sys.Stdio.write_out("${tool.display_name} isn't here.\n") }
        },
        .None => { std.sys.Stdio.write_out("No tool has that name.\n") },
    }
    0u8
}
```

`find_by_id` gives you a tool that it knows, found or not. Look at `detected` as well. The path is empty when only a folder or an app was found.

## The four detectors

| Detector | Where it looks |
|---|---|
| `LiveSystemDiscovery.system()` | The computer, like `scan`. |
| `RegistryFileDiscovery.default_home()` | The [saved list](saved-list) only. |
| `CompositeDiscovery.system()` | Both, like `status`. |
| `MockDiscovery.demo()` | Nowhere. It always finds OpenCode, Claude Code and Codex CLI. |

Each one can `scan()`, `find_by_id(id)` and `find_acp_ready()`. So you can use `MockDiscovery` in tests and a real one in your app.

## Look somewhere else

Give it three folders of your own, such as a test folder:

```ferro
namespace app;

pub fn main() -> u8 {
    let detector: harness.LiveSystemDiscovery = harness.LiveSystemDiscovery.with_roots("/tmp/home", "/tmp/bin", "/tmp/apps")
    match detector.scan() {
        .Ok(found) => { std.sys.Stdio.write_out("${found.detected_count} found\n"); 0u8 },
        .Err(reason) => { std.sys.Stdio.write_err("${reason}\n"); 1u8 },
    }
}
```

The three are the home folder, the `PATH` and the apps folder.
