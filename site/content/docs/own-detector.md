# Write your own detector

Look for a tool that isn’t in the list, and check that your detector behaves.

## The three questions

A detector answers `scan`, `find_by_id` and `find_acp_ready`, and has a name. This one adds a tool to what the real scan finds:

```ferro
namespace app;

pub struct WithHouseTool { pub live: harness.LiveSystemDiscovery }

impl harness.HarnessDiscovery for WithHouseTool {
    fn discovery_id(self) -> str { "with-house-tool" }

    fn scan(mut self) -> Result<harness.DetectionSnapshot, str> {
        match self.live.scan() {
            .Err(reason) => Result<harness.DetectionSnapshot, str>.Err(reason),
            .Ok(found) => {
                let here: bool = std.sys.Fs.exists("/opt/house/bin/house")
                found.harnesses.push(harness.HarnessRecord {
                    id: "house", display_name: "House Tool", vendor: "Us", detected: here,
                    confidence: if here { harness.ConfidenceLevel.High } else { harness.ConfidenceLevel.None },
                    binary_path: if here { "/opt/house/bin/house" } else { "" }, config_dir: "",
                    acp: harness.AcpAdapterSpec { mode: harness.AcpMode.None, bin: "", arg1: "", arg2: "" },
                })
                found.catalog_count = found.catalog_count + 1u64
                if here { found.detected_count = found.detected_count + 1u64 }
                Result<harness.DetectionSnapshot, str>.Ok(found)
            },
        }
    }

    fn find_by_id(mut self, id: str) -> Option<harness.HarnessRecord> {
        match self.scan() {
            .Ok(found) => {
                let i: u64 = 0u64
                while i < found.harnesses.len() {
                    if found.harnesses[i].id == id { return Option<harness.HarnessRecord>.Some(found.harnesses[i]) }
                    i = i + 1u64
                }
                Option<harness.HarnessRecord>.None
            },
            .Err(_) => Option<harness.HarnessRecord>.None,
        }
    }

    fn find_acp_ready(mut self) -> Vec<harness.HarnessRecord> { self.live.find_acp_ready() }
}

pub fn main() -> u8 {
    let detector: WithHouseTool = WithHouseTool { live: harness.LiveSystemDiscovery.system() }
    let report: harness.HarnessTckReport = harness.run_harness_discovery_tck(mut detector)
    std.sys.Stdio.write_out("${report.passed} passed, ${report.failed} failed\n")
    if report.ok { 0u8 } else { 1u8 }
}
```

It prints `5 passed, 0 failed`.

## What the check looks at

`run_harness_discovery_tck` runs five checks on any detector:

1. It has a name.
2. `scan` works, and gives format 1.
3. There are at least sixteen tools, and the count is right.
4. The number of tools found matches the entries.
5. An unknown name gives `None`, and `find_acp_ready` holds only found tools that take a prompt.

A detector with fewer than sixteen tools fails the third check. Add to the list, as above, and don’t replace it.
