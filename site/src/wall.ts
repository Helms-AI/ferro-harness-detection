import example from './example.json';
import { places, type Place } from './places';
import { readScan, stateOf, type Found, type Scan, type State } from './scan';

const says: Readonly<Record<State, string>> = { missing: 'not found', found: 'found', ready: 'found, takes prompts' };
const code = (value: string): HTMLElement => { const el = document.createElement('code'); el.textContent = value; return el; };
const either = (values: readonly string[]): (string | Node)[] => values.flatMap((value, i) => (i ? [' or ', code(value)] : [code(value)]));

/** Says in words what the scan knows about one place. */
function facts(place: Place, found: Found | undefined): (string | Node)[] {
  if (!found?.detected) {
    return ['Not found. It looks for the command ', ...either(place.commands), ', the folder ', code(place.folder), ...(place.app ? [' and the app ', code(place.app)] : []), '.'];
  }
  const out: (string | Node)[] = [];
  if (found.binary_path) out.push('Found. Its command is at ', code(found.binary_path), '.');
  else if (found.config_dir) out.push('Probably. No command, but it has a folder at ', code(found.config_dir), '.');
  else out.push('Probably. The scan saw its app or an old list, but no command.');
  if (stateOf(found) === 'ready') out.push(' Your app can run ', code([found.acp.bin, found.acp.arg1, found.acp.arg2].filter(Boolean).join(' ')), '.');
  return out;
}

export function startWall(): void {
  const wall = document.querySelector<HTMLElement>('.wall');
  const picked = document.querySelector('.picked');
  const line = document.querySelector('.facts');
  const whose = document.querySelector('.whose');
  const dialog = document.querySelector<HTMLDialogElement>('.own');
  const field = dialog?.querySelector('textarea');
  const error = dialog?.querySelector('#scan-error');
  if (!wall || !picked || !line || !whose || !dialog || !field || !error) return;
  const buttons = [...wall.querySelectorAll<HTMLButtonElement>('.place')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const first = readScan(JSON.stringify(example));
  let scan: Scan = first.ok ? first.scan : new Map<string, Found>();

  const choose = (id: string): void => {
    const place = places.find(each => each.id === id);
    if (!place) return;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset['id'] === id));
    picked.textContent = place.name;
    line.replaceChildren(...facts(place, scan.get(id)));
  };

  /** The lamp crosses the wall once, and each place shows its answer as the light reaches it. */
  const hang = (next: Scan): void => {
    scan = next;
    wall.classList.remove('sweep');
    wall.classList.add('reset');
    for (const button of buttons) button.dataset['state'] = 'missing';
    void wall.offsetWidth;
    wall.classList.remove('reset');
    if (!calm.matches) wall.classList.add('sweep');
    for (const button of buttons) {
      const state = stateOf(scan.get(button.dataset['id'] ?? ''));
      button.dataset['state'] = state;
      const said = button.querySelector('.says');
      if (said) said.textContent = says[state];
    }
  };
  wall.addEventListener('animationend', event => { if (event.target === wall) wall.classList.remove('sweep'); });
  wall.addEventListener('click', event => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('.place') : null;
    if (button?.dataset['id']) choose(button.dataset['id']);
  });

  // The pointer is a lamp. Each place gets brighter as it comes near.
  let frame = 0;
  const light = (x: number, y: number): void => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const boxes = buttons.map(button => button.getBoundingClientRect());
      boxes.forEach((box, i) => {
        const away = Math.hypot(x - box.left - box.width / 2, y - box.top - box.height / 2) / (box.width * 2.1);
        buttons[i]?.style.setProperty('--lit', Math.max(0, 1 - away).toFixed(3));
      });
      const own = wall.getBoundingClientRect();
      wall.style.setProperty('--x', `${x - own.left}px`);
      wall.style.setProperty('--y', `${y - own.top}px`);
    });
  };
  wall.addEventListener('pointermove', event => { if (event.pointerType === 'mouse') { wall.dataset['lamp'] = ''; light(event.clientX, event.clientY); } });
  wall.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); delete wall.dataset['lamp']; });

  document.querySelector('[data-open]')?.addEventListener('click', () => { error.textContent = ''; dialog.showModal(); field.focus(); });
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('form')?.addEventListener('submit', event => {
    event.preventDefault();
    const result = readScan(field.value);
    if (!result.ok) { error.textContent = result.error; field.setAttribute('aria-invalid', 'true'); field.focus(); return; }
    field.removeAttribute('aria-invalid');
    dialog.close();
    hang(result.scan);
    const count = places.filter(place => result.scan.get(place.id)?.detected).length;
    whose.textContent = `Your computer: ${count} of ${places.length} found.`;
    choose(places.find(place => result.scan.get(place.id)?.detected)?.id ?? 'claude');
    wall.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
  });

  if (!calm.matches) hang(scan);
}
