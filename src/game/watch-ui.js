// The god view on the page (GDD C.35, C-100): director.js says where to look, this carries it out. The camera, the hands that may take it at any time, the seat that goes to the computer meanwhile, the dark of a cut, and a few words.
// Everything it puts on the page is its own (the button on the start page, #watching, #veil, one sign beside the sound); what belongs to a unit is put away by the class body.watch while it is on.
import { layout as L } from '../shared/layout.js';
import { ZH, T, zoneName } from './text.js';
import { createWatch } from './director.js';
import { TOUCH } from './device.js';

const W = ZH ? { enter: '观战', at: '正在看', join: '回到小队', wait: '等重生时看战况', taken: n => `画面在你手里，${n} 秒后接回`, how: TOUCH ? '单指拖动 · 双指缩放' : '拖动或 WASD 自己看 · 滚轮缩放 · 1–9 看闸 · O 回到小队', only: '联网时，小队倒下等重生才能看战况', line: ['外闸', '中闸', '内闸'], tip: '按 O 看别处的战况', tap: '看别处的战况' }
  : { enter: 'Watch', at: 'Watching', join: 'Back to the squad', wait: 'Watching until you are back', taken: n => `Yours; takes over again in ${n} s`, how: TOUCH ? 'One finger drags · two zoom' : 'Drag or WASD to look yourself · wheel zooms · 1–9 gates · O back to the squad', only: 'Online you can watch while your squad is down', line: ['Outer gate', 'Middle gate', 'Inner gate'], tip: 'Press O to watch elsewhere', tap: 'Watch elsewhere' };
const CSS = `#veil{position:fixed;inset:0;background:#040608;opacity:0;pointer-events:none;display:none}
#watching{position:fixed;left:max(1.2em,env(safe-area-inset-left));bottom:max(1.2em,env(safe-area-inset-bottom));display:none;pointer-events:none;color:var(--ink);background:var(--plate);box-shadow:inset 3px 0 0 var(--amber);padding:.6em 1.1em .65em 1em;font:14px/1.4 var(--sans);z-index:2}body.watch.play:not(.done) #watching{display:block}
#watching p{margin:0;color:var(--dim);font-size:.92em}#watching b{display:block;font-size:1.35em;font-weight:600;line-height:1.35}#watching small{display:block;font-size:.86em;color:var(--dim);margin-top:.15em}
#watching button,#lookout{all:unset;pointer-events:auto;cursor:pointer;box-sizing:border-box;min-height:44px;display:none;align-items:center;padding:0 1em;margin-top:.45em;border:1px solid var(--amber);color:var(--amber);font-size:.95em}.mob #watching button,#watching.touch button{display:inline-flex}
#lookout{position:fixed;left:50%;transform:translateX(-50%);z-index:3;background:var(--plate);margin:0}#watchgo{all:unset;cursor:pointer;box-sizing:border-box;border:1px solid var(--rule);color:var(--ink);padding:0 1.2em;display:grid;place-items:center;min-height:44px;font-size:1.05em;white-space:nowrap}#watchgo:hover,#watchgo:focus-visible{border-color:var(--amber);color:var(--amber)}
body.watch :is(#unit,#calls,#ammo,#pings,#work,#offer,#fall,#hold,#back,#aimat,#depots,.edge,.stick,#pops,#shut,#score .k,#score .l span:first-child){display:none!important}body.watch #view{cursor:grab!important}`;
const $ = id => document.getElementById(id), two = n => String(n).padStart(2, '0');
const nameOf = p => { if (!p) return ''; if (p.gate === undefined) return zoneName(p.zone); const g = L.GATES[p.gate]; return L.free ? `${W.line[g.line ?? 0]}${ZH ? '-' : ' '}${two(g.no)}` : T.gate(p.gate + 1); };

/** The button on the start page works from the first moment on, like the one beside it. Returns { wanted }. */
export function watchButton() {
  const go = $('enter'), o = { wanted: false }, b = Object.assign(document.createElement('button'), { type: 'button', id: 'watchgo', textContent: W.enter }); go.after(b); go.addEventListener('click', e => { if (e.isTrusted) o.wanted = false; }, true); $('nick').addEventListener('keydown', e => { if (e.key === 'Enter') o.wanted = false; }, true);
  b.onclick = () => { o.wanted = true; go.click(); }; return o;
}
export function createWatchUi({ stage, input, session, say, click = () => {} }) {
  const s = document.createElement('style'); s.textContent = CSS; document.head.append(s); const veil = document.createElement('div'); veil.id = 'veil'; $('hud').before(veil);
  const box = document.createElement('div'); box.id = 'watching'; box.innerHTML = '<p></p><b></b><small></small><button type="button"></button>'; document.body.append(box); const [head, place, note, leave] = box.children; head.textContent = W.at; leave.textContent = W.join;
  const eye = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); eye.setAttribute('viewBox', '0 0 24 24'); eye.id = 'eye'; eye.innerHTML = '<path d="M3 12c3-5 6-7 9-7s6 2 9 7c-3 5-6 7-9 7s-6-2-9-7zM12 9a3 3 0 100 6 3 3 0 000-6z"/>'; document.querySelector('#score .ic')?.prepend(eye);
  const look = document.createElement('button'); look.id = 'lookout'; look.type = 'button'; document.body.append(look);
  const { rig } = stage, { cam } = input, D = createWatch(L), aspect = () => stage.W / stage.H, last = { zoom: 0, at: null, note: '', veil: 0, look: '' };
  let on = false, short = false, seat = null, who = null, back = null, next = 0;       // short: only until the squad is back; seat: to take back when it is over; back: the cut home
  const V = {
    stage, input, get on() { return on; }, get name() { return who?.name; }, get core() { return D; },
    /** Another match has begun. name, arsenal: whom to seat when the watcher wants to fight. watch: begins in the god view. */
    begin(name, arsenal, watch) { D.clear(); if (on) stop(); back = null; who = { name, arsenal }; if (watch) { seat = who; go(false); } },
    toggle() {
      const q = session(), p = q?.state?.players[q.me]; if (!p || !document.body.classList.contains('play') || document.body.classList.contains('done')) return; if (back && !back.cut) return; click(); if (on) return home(true);
      if (p.down) go(true); else if (q.local) { if (!p.bot) { seat = { ...who, name: p.name }; q.sim.leave(q.me); } go(false); } else say(W.only, 'hot');
    },
    hear(list, s) { D.hear(list, s); }, fell(b, n) { D.fell(b.mx, b.mz, n); },
    /** Once a frame. True: the camera has been looked after. */
    frame(dt, s, map, homeAt) {
      const q = session(), p = s.players[q.me]; if (on && !back && s.phase !== 'dawn' && s.phase !== 'lost' && short && !p.down) home(false); offer(p);
      if (back) { back.t += dt; veiled(back.t < 0.16 ? back.t / 0.16 : back.t < 0.22 ? 1 : Math.max(0, 1 - (back.t - 0.22) / 0.18)); if (back.t < 0.16) { rig.shake = 0; rig.update(dt, rig.x, rig.z, false); D.idle(dt, s); return true; } if (!back.cut) { back.cut = true; off(); rig.zoom = back.zoom; cam.home(); rig.shake = 0; rig.wantMap = map; rig.update(dt, homeAt.x, homeAt.z, true); return true; } if (back.t >= 0.4) { back = null; veiled(0); } }
      if (!on) { D.idle(dt, s); return false; }
      if (!document.body.classList.contains('watch')) document.body.classList.add('watch'); if (last.zoom && Math.abs(rig.zoom - last.zoom) > 1e-6) D.wheel(); rig.shake = 0; rig.wantMap = map;
      const { mx, mz } = input.cmd, keys = Math.hypot(mx, mz) > 0.05; if (cam.dragging || keys) D.take(true);
      if (cam.dragging) cam.update(dt, 0, 0, false); else if (keys) { const v = Math.min(60, rig.d * 0.24) * dt; cam.detached = true; rig.x += mx * v; rig.z += mz * v; cam.update(dt, 0, 0, false); }
      const c = D.update(dt, s, rig, aspect()); if (!D.taken) { if (cam.detached) cam.home(); const m = L.EDGE + 28; rig.x = Math.min(m, Math.max(-m, c.x)); rig.z = Math.min(m, Math.max(-m, c.z)); rig.update(dt, rig.x, rig.z, c.cut); } else if (!cam.dragging && !keys) cam.update(dt, 0, 0, false);
      last.zoom = rig.zoom; veiled(D.veil); words(); return true;
    },
  };
  function go(until) { on = true; back = null; short = until; last.zoom = 0; last.at = null; last.note = ''; last.home = rig.zoom; cam.watching = true; cam.home(); D.start(rig.x, rig.z, rig, aspect(), session()?.state); document.body.classList.add('watch'); box.classList.toggle('touch', input.touch); next = 0; }
  function off() { on = short = false; cam.watching = false; document.body.classList.remove('watch'); }
  function stop() { off(); seat = null; veiled(0); }
  /** Back to the squad: through the dark, as every long way. */
  function home(ask) { const q = session(); if (ask && seat) q.sim?.join(q.me, seat);      /* also while the squad is down: it comes back as his */ if (ask) seat = null; back = { t: 0, cut: false, zoom: last.home ?? rig.zoom }; }
  function veiled(k) { k = Math.round(k * 50) / 50; if (k === last.veil) return; last.veil = k; veil.style.display = k ? 'block' : 'none'; veil.style.opacity = k; }
  function words() {
    if (D.at !== last.at && !(D.veil > 0 && D.veil < 1)) { last.at = D.at; place.textContent = nameOf(D.at); } if (D.now < next) return; next = D.now + 0.25;
    const t = D.taken ? W.taken(Math.ceil(D.back)) : short ? W.wait : W.how; if (t !== last.note) { last.note = t; note.textContent = t; }
  }
  /** While the squad is down: a button under the notice. */
  function offer(p) { const q = p.down && !on && !back && !p.bot && document.body.classList.contains('play') && !document.body.classList.contains('done') ? (input.touch ? W.tap : W.tip) : ''; if (q === last.look) return; const r = q && $('fall').getBoundingClientRect(); if (q && !r.height) return; last.look = q; look.style.display = q ? 'inline-flex' : 'none'; look.textContent = q; if (q) look.style.top = Math.round(r.bottom + 10) + 'px'; }
  look.addEventListener('pointerdown', e => { e.preventDefault(); V.toggle(); }); leave.addEventListener('pointerdown', e => { e.preventDefault(); V.toggle(); }); eye.addEventListener('pointerdown', e => { e.preventDefault(); V.toggle(); });
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.repeat || e.ctrlKey || e.metaKey) return; if (e.code === 'KeyO') return V.toggle(); if (!on) return; if (e.code === 'KeyF' || e.code === 'Home') return D.resume();
    const n = /^(?:Digit|Numpad)([1-9])$/.exec(e.code); if (!n) return; const s = session().state, front = L.free ? Math.max(0, (s.lines ?? []).findIndex(o => !o.lost)) : 0, list = L.GATES.map((g, i) => i).filter(i => !L.free || (L.GATES[i].line ?? 0) === front); const i = list[+n[1] - 1]; if (i !== undefined) { cam.home(); D.look('gate:' + i, rig, aspect()); }
  });
  return V;
}
