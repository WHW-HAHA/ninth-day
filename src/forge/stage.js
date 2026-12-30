// The picture of the line on the works page (C-299): the assembly line of src/portal/make/works/line2.js in a frame with its buttons and the row of bays. It goes round for ever; the number lit on the floor is the bay the person's own machine has reached (owner, 30 December).
// Its files are asked for the first time a line that has a picture is shown, never before. The element stays the same one as long as the page is open (main.js builds everything around it anew), so the picture never starts again.
import { stations } from '../portal/make/works/cars/anvil.json';                  // the bays, their names and their order are written once, in the table the parts are cut by (C-303); line-build.mjs stops the build if parts.js was cut by another
const FILES = ['three.js', 'parts.js', 'line.js'].map(f => 'assets/works/' + f), BAYS = stations.length, PITCH = 10.8, two = n => String(n).padStart(2, '0');
/** What has a picture so far. */
export const PICTURED = ['anvil'];
const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.append(s); });

export function stage(h) {
  let names = [], line = null, asked = false, failed = false, T = null, done = null, state = '', looked = -1, scrolled = -1e9;
  const canvas = h('canvas', { tabindex: 0, role: 'img' }), wait = h('p', { class: 'wait' }), tool = (key, act) => h('button', { type: 'button', 'data-key': 'line-' + key, onclick: () => line && act() }), out = tool('out', () => line.by(1 / 1.6)), into = tool('in', () => line.by(1.6)), reset = tool('reset', () => line.reset());
  const name = h('h2', { class: 'zh' }), latin = h('span', { class: 'en' }), where = h('small'), note = h('p', { class: 'note' }), at = h('p', { class: 'at' });
  const bays = Array.from({ length: BAYS }, (_, i) => h('button', { type: 'button', 'data-key': 'bay' + i, onclick: () => line?.go(i * PITCH + .8, Math.max(1, line.look.z)) }, h('b', { class: 'num' }, two(i + 1)), h('span')));
  const host = h('section', { class: 'floor' }, h('div', { class: 'k' }, name, latin, where), h('div', { class: 'view' }, canvas, wait, h('div', { class: 'tools' }, out, into, reset)), h('div', { class: 'bays', style: `--bays:${BAYS}` }, bays), at, note);
  document.addEventListener('scroll', () => { scrolled = performance.now(); }, { capture: true, passive: true });
  const own = () => (done === null ? -1 : Math.min(BAYS - 1, Math.floor(done * BAYS)));
  function label() { if (!T) return; at.textContent = looked < 0 ? '' : T.at(two(looked + 1), names[looked]); bays.forEach((b, i) => { b.toggleAttribute('aria-current', i === looked); if (i === looked) b.setAttribute('aria-current', 'true'); b.classList.toggle('mine', i === own()); }); }
  async function start() {
    asked = true; try { for (const f of FILES) await load(f);
      line = LSLINE.mount(canvas, { p: done, leave: () => performance.now() - scrolled < 250, onDraw: api => { const s = Math.max(0, Math.min(BAYS - 1, Math.round(api.look.x / PITCH))); if (s !== looked) { looked = s; label(); } } }); host.classList.add('up'); } catch (e) { failed = true; host.classList.add('failed'); wait.textContent = T.failed; console.info('the picture of the line:', e.message); }
  }
  return {
    host,
    /** The words, and which of the three states the note speaks of: idle, on, full. */
    say(words, mood) { T = words; state = mood; names = stations.map(s => (document.documentElement.lang.startsWith('zh') ? s.name : s.en)); name.textContent = T.name[0]; latin.textContent = T.name[1]; latin.hidden = !T.name[1]; canvas.setAttribute('aria-label', T.hint); wait.textContent = failed ? T.failed : T.wait; out.textContent = '−'; into.textContent = '＋'; reset.textContent = T.reset; out.setAttribute('aria-label', T.out); into.setAttribute('aria-label', T.into); bays.forEach((b, i) => { b.lastChild.textContent = names[i]; b.setAttribute('aria-label', T.at(two(i + 1), names[i])); }); note.textContent = T.note[state]; this.follow(done, true); if (!asked) start(); },
    /** How far the person's own machine is, 0..1, or null when none is being made. Called every second. */
    follow(p, always) { const was = own(); done = p; if (own() === was && !always) return; where.textContent = own() < 0 ? '' : T?.mine(two(own() + 1)) ?? ''; where.classList.toggle('mine', own() >= 0); line?.set(p); label(); },
    info: () => ({ up: !!line, failed, bay: own() + 1, looked: looked + 1 }), get line() { return line; },
  };
}
