// Where the works is kept. The page only knows this shape, so a server can take the place of the browser's store without touching the page:
//   open()       → { state, now, found, kept }     the works, settled to `now`
//   send(order)  → { state, now, did, why, kept }  one order carried out (rules.js, apply)
//   watch(fn)                                      fn() when somebody else changed it (another tab)
// `now` is the desk's clock, not the page's: a server answers with its own, and then a clock put forward on the device gains nothing. An order carries no amounts, only what to do.
// The save holds no personal data: no name, no id, no device. The name under a delivery is read from the portal's own key when it is shown.
import { apply, fresh, read, settle } from './rules.js';
export const KEY = 'ls.forge';

export function localDesk({ storage, clock = () => Date.now() } = {}) {
  let box = storage, memory = null; if (box === undefined) try { box = localStorage; } catch { box = null; }                     // a private window may refuse
  const take = () => { try { const t = box.getItem(KEY); return t ?? memory; } catch { return memory; } };
  const put = (k, t) => { try { box.setItem(k, t); return true; } catch { return false; } };
  const save = s => { const t = JSON.stringify(s), ok = put(KEY, t); memory = ok ? null : t; return ok; };
  const load = () => { const text = take(), got = read(text); if (['broken', 'mended', 'newer'].includes(got.found)) put(KEY + '.old', text); return got; };        // the text as it was stays in the browser
  return {
    async open() { const { state, found } = load(), now = clock(), s = settle(state, now); return { state: s, now, found, kept: s.runs.length || found !== 'none' ? save(s) : put(KEY + '.try', '1') && (box.removeItem(KEY + '.try'), true) }; },
    async send(order) { const now = clock(), r = apply(load().state ?? fresh(), order, now); return { ...r, now, kept: save(r.state) }; },
    watch(fn) { globalThis.addEventListener?.('storage', e => { if (e.key === KEY || e.key === null) fn(); }); },
  };
}
