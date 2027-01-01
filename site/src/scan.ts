/** One tool in the JSON of `ferro-harness-detect scan --json`. */
export interface Found {
  readonly id: string;
  readonly detected: boolean;
  readonly confidence: string;
  readonly binary_path: string;
  readonly config_dir: string;
  readonly acp: { readonly mode: string; readonly bin: string; readonly arg1: string; readonly arg2: string };
}
export type Scan = ReadonlyMap<string, Found>;
export type ScanResult = { readonly ok: true; readonly scan: Scan } | { readonly ok: false; readonly error: string };
export type State = 'missing' | 'found' | 'ready';

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const text = (value: unknown): string => (typeof value === 'string' ? value.slice(0, 400) : '');

function tool(value: unknown): Found | null {
  if (!isObject(value) || typeof value['id'] !== 'string' || typeof value['detected'] !== 'boolean') return null;
  const acp = isObject(value['acp']) ? value['acp'] : {};
  return {
    id: value['id'], detected: value['detected'], confidence: text(value['confidence']), binary_path: text(value['binary_path']), config_dir: text(value['config_dir']),
    acp: { mode: text(acp['mode']), bin: text(acp['bin']), arg1: text(acp['arg1']), arg2: text(acp['arg2']) },
  };
}

/** Reads what a visitor pasted. Every value is checked, because it can be anything. */
export function readScan(pasted: string): ScanResult {
  if (!pasted.trim()) return { ok: false, error: 'Paste the JSON first.' };
  let value: unknown;
  try { value = JSON.parse(pasted); } catch { return { ok: false, error: 'That isn’t JSON. Did you add --json to the command?' }; }
  if (!isObject(value) || !Array.isArray(value['harnesses'])) return { ok: false, error: 'That JSON isn’t a scan. Use the scan command, not acp-ready.' };
  const tools = value['harnesses'].map(tool).filter(found => found !== null);
  if (!tools.length) return { ok: false, error: 'That scan lists no tools.' };
  return { ok: true, scan: new Map(tools.map(found => [found.id, found])) };
}

export function stateOf(found: Found | undefined): State {
  if (!found?.detected) return 'missing';
  return found.acp.mode === 'acp_native' || found.acp.mode === 'cli_json' ? 'ready' : 'found';
}
