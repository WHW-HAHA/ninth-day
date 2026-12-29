// The interface of docs/design/hud/sheet.html (C-087: ink plates, bone lettering, serif names, condensed numerals), driven by the match state. Touches the DOM only when a value changed.
// The markup is in ui-frame.js, the look in docs/play/index.html; the fonts and the two pages before and after the match in ui-shell.js.
import { layout as L } from '../shared/layout.js';
import { MATCH, UNITS, UPGRADES, ZONE, GATE, CITY, LINES } from '../shared/constants.js';
import { T, zoneName, gateNo, upgradeLine } from './text.js';
import { CROWD_X } from './horde.js';
import { drawRuins } from './ruin.js';
import { drawCityMap, drawPosts } from './city-map.js';
import { drawSea } from './sea-map.js';
import { drawSupport } from './support-view.js';
import { sealing } from './works.js';
import { badge, hudHTML } from './ui-frame.js';
import { PLACE } from './ui-shell.js';
import { panels, WHOLE } from './panels.js';
import { lesson } from './tapwalk.js';
const CHIEF = CITY[L.id]?.beasts?.siege ? T.siege : T.boss;             // what the match ends with here

const els = {}, $ = id => (els[id]?.isConnected ? els[id] : (els[id] = document.getElementById(id))), fmt = n => Math.round(n).toLocaleString('en-US'), clock = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const memo = new WeakMap(), set = (el, key, v) => { let m = memo.get(el); if (!m) memo.set(el, m = {}); if (m[key] === v) return; m[key] = v; if (key === 'text') el.textContent = v; else if (key === 'html') el.innerHTML = v; else if (key === 'class') el.className = v; else if (key === 'hide') el.style.display = v ? 'none' : ''; else if (key[0] === '@') el.setAttribute(key.slice(1), v); else if (key[0] === '-') el.style.setProperty(key, v); else el.style[key] = v; };
/** Bars and labels move by transform and opacity only, so that the browser never lays the page out again during a fight. */
const bar = (el, v) => set(el, 'transform', `scaleX(${clamp(v, 0, 1).toFixed(3)})`), hide = (el, v) => set(el, 'opacity', v ? '0' : '');
export const ICON = {                                            // ability pictograms, 48 x 48
  anvil: '<path d="M24 34L13 15h22z" stroke-width="1.8" stroke-linejoin="round"/><path d="M24 34V15M24 34l-5.5-19M24 34l5.5-19"/>', rain: '<circle cx="24" cy="29" r="7.5" stroke-width="1.8"/><path d="M24 26v-13m-3 3l3-4 3 4M16 22v-9m-3 3l3-4 3 4M32 22v-9m-3 3l3-4 3 4"/>',
  mule: '<path d="M12 25h24v13H12zM12 25l4-5h16l4 5M20 25v13M28 25v13" stroke-width="1.8" stroke-linejoin="round"/><path d="M24 6v9m-4-4l4 4 4-4" stroke-width="1.8"/>', herd: '<path d="M33 12l3-3v5h5l-3 3-5 0zM33 17L17 33" stroke-width="1.8" stroke-linejoin="round"/><path d="M22 28l-7-1-4 4 7 2 2 7 4-4-1-7" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 39l4-4"/>',
  wick: '<path d="M24 9c1.9 2 2.5 4.2 2.5 6.5V31h-5V15.5c0-2.3.6-4.5 2.5-6.5zM21.5 19h5M21.5 25l-3.5 4v4l3.5-2M26.5 25l3.5 4v4l-3.5-2M24 34.5v4" stroke-width="1.8" stroke-linejoin="round"/><path d="M11 33v-7.5c0-2 .8-3.5 2-4.5 1.2 1 2 2.5 2 4.5V33zM33 33v-7.5c0-2 .8-3.5 2-4.5 1.2 1 2 2.5 2 4.5V33z" stroke-width="1.8" stroke-linejoin="round"/>', owl: '<path d="M13 33l9-17M20 34l9-17M27 35l9-17" stroke-width="1.8"/><path d="M19 16h4v4M26 17h4v4M33 18h4v4"/>',
};

export function createHud({ stage, input, on }) {
  $('hud').innerHTML = hudHTML(T, L.zones.length); $('pl').textContent = PLACE.no; if (PLACE.roman) $('pl').classList.add('rm'); $('pn').textContent = PLACE.name; $('ps').textContent = PLACE.sub; badge($('um'), PLACE.mark);      // where this match is, and whose arms the player wears
  const mm = $('mm'), g = mm.getContext('2d'), feed = [], pings = [], cards = document.querySelector('#offer .cards'); let offerKey = '', mapT = 0, clockT = 0, now = 0;
  $('snd').onclick = () => { $('snd').classList.toggle('mute', on.mute()); }; if (on.muted()) $('snd').classList.add('mute'); $('fs').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : (document.documentElement.requestFullscreen ?? document.documentElement.webkitRequestFullscreen)?.call(document.documentElement); }; if (!(document.documentElement.requestFullscreen ?? document.documentElement.webkitRequestFullscreen)) $('fs').style.display = 'none';
  $('hp').parentElement.parentElement.dataset.l = T.hp; const learn = document.createElement('div'); learn.id = 'learn'; learn.textContent = T.learn; $('hud').append(learn); let taught = 0;      // the one line that teaches a finger to walk (tapwalk.js); taught: seconds it has been up in this match
  for (const id of ['map', 'shut']) $(id).addEventListener('pointerdown', e => { e.preventDefault(); on.map(); }); pingDisc();

  /* ---------- the four calls on touch: hold the disc, slide onto one and let go; or tap it and then tap one ---------- */
  function pingDisc() {
    const box = $('pings'), disc = box.firstChild, opts = [...box.querySelectorAll('span')]; let id = -1, at = -1, t0 = 0, timer = 0, rects = [];
    const open = v => { box.classList.toggle('open', v); clearTimeout(timer); if (v) timer = setTimeout(() => open(false), 3500); else mark(-1); }, mark = k => { if (k !== at) { at = k; opts.forEach((o, i) => o.classList.toggle('at', i === k)); } }, send = k => { input().tap.ping = k + 1; open(false); };
    disc.addEventListener('pointerdown', e => { e.preventDefault(); if (box.classList.contains('open')) { open(false); return; } id = e.pointerId; t0 = e.timeStamp; disc.setPointerCapture(id); open(true); rects = opts.map(o => o.getBoundingClientRect()); });
    disc.addEventListener('pointermove', e => { if (e.pointerId === id) mark(rects.findIndex(r => e.clientX >= r.left - 3 && e.clientX <= r.right + 3 && Math.abs(e.clientY - (r.top + r.bottom) / 2) < 60)); });
    const up = e => { if (e.pointerId !== id) return; id = -1; if (at >= 0) send(at); else if (e.timeStamp - t0 > 350) open(false); }; disc.addEventListener('pointerup', up); disc.addEventListener('pointercancel', () => { id = -1; open(false); });
    opts.forEach((o, k) => o.addEventListener('pointerdown', e => { e.preventDefault(); if (box.classList.contains('open')) send(k); }));
  }

  /* ---------- where the fixed panels are. Measured when the layout changes, never inside the game loop. The unit's card says how tall it is (--uh, --ch): what stands above or below it at the edge follows ---------- */
  let mapCss = 200, solid = [], tall = '';
  let row = null, seenMap = ''; const outer = ['hold', 'lookout', 'watching'], known = new Set(), boxes = ids => ids.flatMap(id => { const e = document.getElementById(id); if (!e) return []; return ['unit', 'score', 'pings', 'feed', 'calls', 'offer'].includes(id) ? [...(id === 'offer' ? e.querySelectorAll('.cap,button') : e.children)].filter(c => c.id !== 'calls') : [e]; }).filter(e => { const c = getComputedStyle(e); return c.display !== 'none' && +c.opacity > 0; }).map(e => e.getBoundingClientRect()).filter(b => b.width > 0).map(b => [b.left, b.top, b.right, b.bottom]);
  const measure = () => { for (const id of outer) if (!known.has(id) && $(id)) { known.add(id); watch.observe($(id)); }
    const r = $('map').getBoundingClientRect(), touch = $('hud').classList.contains('touch'); mapCss = mm.clientWidth || mapCss; if (!row && $('calls')) watch.observe(row = $('calls')); const uh = $('unit').querySelector('.bars').offsetHeight, ch = row?.offsetHeight ?? 0; if (tall !== uh + ' ' + ch) { tall = uh + ' ' + ch; $('hud').style.setProperty('--uh', uh + 'px'); $('hud').style.setProperty('--ch', ch + 'px'); } solid = (touch ? ['map', 'unit', 'calls', 'score', 'pings', 'sl', 'sr', 'ab', 'night', 'feed', 'work', 'learn', 'hold'] : ['map', 'unit', 'calls', 'score', 'pings', 'night', 'feed', 'work']).map(id => $(id)).filter(Boolean).map(e => e.getBoundingClientRect()).filter(b => b.width > 0); panels.set(boxes(['map', 'unit', 'calls', 'score', 'pings', 'ab', 'ak', 'night', 'feed', 'work', 'learn', 'fall', 'offer', 'net', ...outer]), boxes(touch ? ['night', 'shut'] : ['night', 'score'])); if (seenMap !== r.width + '|' + touch) { seenMap = r.width + '|' + touch; mapT = -9; } };
  // The observer only notes that something changed; the measuring waits for the next frame. Done inside the notice it begins to watch #hold and #away, which lie no deeper than #hud: that round cannot deliver them, and WebKit reports a loop.
  let due = 0; const watch = new ResizeObserver(() => { due ||= requestAnimationFrame(() => { due = 0; measure(); }); }); for (const id of ['map', 'hud', 'night', 'sl', 'unit', 'score', 'feed', 'work', 'fall', 'offer', 'learn', 'net', 'ab', 'ak', 'shut']) watch.observe($(id));   // the unit panel and the score change their size with their content

  /* ---------- minimap: the light map ---------- */
  function drawMap(s, me, units, power, boss, beasts) {
    if (L.free) return drawCityMap(g, mm, mapCss, { s, me, units, power, boss, beasts, pings, now, ruins: stage.ruins });
    const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(mapCss * dpr), H = Math.round(W * 392 / 452); if (mm.width !== W) { mm.width = W; mm.height = H; } const k = W / 452; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(k * 0.92, 0, 0, k * 0.92, 226 * k, 226 * k); drawSea(g, s.field);
    g.fillStyle = '#141b22'; g.fillRect(-216, 118, 432, 22);      // the plate under the map is the page's (#map); only the river is painted here
    L.zones.forEach((o, i) => { const [x0, z0, x1, z1] = o.rect, z = s.zones[i], v = z.dark ? 0 : clamp(power[i], 0, 1), w = x1 - x0, h = z1 - z0;      // a block that is ours: a warm tile, an amber edge and its lamp. A lost one: black, edged in dull red
      if (z.dark) { g.fillStyle = '#000'; g.fillRect(x0, z0, w, h); g.lineWidth = 1.5; g.strokeStyle = '#8a2a18'; g.strokeRect(x0 + 0.75, z0 + 0.75, w - 1.5, h - 1.5); if (z.relayProgress > 0) { g.fillStyle = '#ffb25a'; g.globalAlpha = 0.6; g.fillRect(x0, z1 - h * z.relayProgress, w, h * z.relayProgress); g.globalAlpha = 1; } }
      else { const k = (0.3 + 0.7 * v) * (z.light < 0.6 ? 0.7 + 0.3 * Math.sin(now * 14) : 1); g.fillStyle = g.strokeStyle = '#ffb25a'; g.globalAlpha = (o.ring === 2 ? 0.5 : 0.26) * k; g.fillRect(x0, z0, w, h); g.globalAlpha = 0.75 * k; g.lineWidth = 1.5; g.strokeRect(x0 + 0.75, z0 + 0.75, w - 1.5, h - 1.5); g.globalAlpha = k; g.fillStyle = '#ffe2b0'; g.fillRect(o.relay[0] - 5, o.relay[1] - 5, 10, 10); g.globalAlpha = 1; } });
    const { x: tx, z: tz } = L.TOWER; g.strokeStyle = '#e9e2d0'; g.lineCap = 'butt';
    if (s.tower.hp > 0 && s.phase !== 'dawn') { g.lineWidth = 7;   // two lights, each on one side of the tower only; k is dimmer while a light turns
      for (const { a, k: b } of (s.tower.beams ?? [])) { const x = Math.sin(a), z = Math.cos(a), far = Math.min(175, z < 0 ? (tz + 200) / -z : z > 0 ? (140 - tz) / z : 175); g.globalAlpha = 0.5 * clamp(b, 0, 1); g.beginPath(); g.moveTo(tx + x * 20, tz + z * 20); g.lineTo(tx + x * far, tz + z * far); g.stroke(); } }
    g.globalAlpha = 0.7; g.lineWidth = 2; g.strokeRect(tx - 16, tz - 16, 32, 32); g.globalAlpha = 1; g.fillStyle = '#e9e2d0'; g.fillRect(tx - 7, tz - 7, 14, 14);
    L.GATES.forEach((q, i) => { const e = s.gates[i], hp = e.hp / e.maxHp, x = q.d[0] ? Math.sign(q.x) * 212 : q.x, z = q.d[1] < 0 ? -212 : q.d[1] > 0 ? 150 : q.z, v = !!q.d[0], N = 26, low = hp < GATE.low; const bar = (f, c) => { g.fillStyle = c; g.beginPath(); v ? g.rect(x - 3, z - N / 2, 6, N * f) : g.rect(x - N / 2, z - 3, N * f, 6); g.fill(); };
      bar(1, '#000a'); if (!e.broken) bar(Math.max(0.06, hp), low ? '#ff4a26' : '#e9e2d0'); else { g.strokeStyle = '#ff4a26'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x - 7, z - 7); g.lineTo(x + 7, z + 7); g.moveTo(x + 7, z - 7); g.lineTo(x - 7, z + 7); g.stroke(); } if (e.hot && Math.sin(now * 7) > -0.2) { g.strokeStyle = '#ff4a26'; g.lineWidth = 2.5; g.strokeRect(x - 15, z - 15, 30, 30); } });
    drawPosts(g, s, 1); drawRuins(g, stage.ruins); drawSupport(g, s, 1, now); const dot = (x, z, r, c) => { g.fillStyle = c; g.strokeStyle = '#040608'; g.lineWidth = 2; g.beginPath(); g.arc(clamp(x, -214, 214), clamp(z, -214, 154), r, 0, 7); g.fill(); g.stroke(); };
    L.depots.forEach((d, i) => { if (d.air !== (s.players[me].kind === 'owl')) return; const on = s.depots[i]?.on ?? true, r = on ? 11 : 8; g.fillStyle = on ? '#e9e2d0' : '#5d5f60'; g.strokeStyle = '#040608'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(d.x, d.z - r); g.lineTo(d.x + r, d.z); g.lineTo(d.x, d.z + r); g.lineTo(d.x - r, d.z); g.closePath(); g.fill(); g.stroke(); }); for (const o of s.crates ?? []) { const r = 5.5; g.fillStyle = '#ffb25a'; g.strokeStyle = '#040608'; g.lineWidth = 2; g.beginPath(); g.rect(o.x - r, o.z - r, r * 2, r * 2); g.fill(); g.stroke(); }
    units.forEach((u, i) => { if (i !== me && !s.players[i].down) dot(u.x, u.z, 5.5, u.team === 'mate' ? '#39cdea' : '#e9e2d0'); }); const m = units[me]; dot(m.x, m.z, 8, '#ff8a2e'); g.strokeStyle = '#ff8a2e'; g.lineWidth = 2; g.beginPath(); g.arc(m.x, m.z, 15, 0, 7); g.stroke();
    if (beasts) { g.fillStyle = '#ff4a26'; for (const o of beasts.values()) if (o.type !== 'siege') { const r = o.type === 'dog' ? 2 : 3.5; g.fillRect(clamp(o.x, -214, 214) - r, clamp(o.z, -214, 154) - r, r * 2, r * 2); } }      // a pack runs in file: a thin red thread
    if (boss) { dot(boss.x, boss.z, 11, '#ff5a14'); g.strokeStyle = '#ff5a14'; g.beginPath(); g.arc(clamp(boss.x, -214, 214), clamp(boss.z, -214, 154), 15 + 6 * Math.sin(now * 5), 0, 7); g.stroke(); }
    for (const p of pings) { const u = (now - p.t) / 3; if (u < 1) { g.globalAlpha = 1 - u; g.strokeStyle = p.k === 1 || p.k === 2 ? '#ff4a26' : '#39cdea'; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.z, 8 + 26 * (u * 3 % 1), 0, 7); g.stroke(); g.globalAlpha = 1; } }
  }

  /* ---------- labels that follow things in the world ---------- */
  const tags = Array.from({ length: Math.max(26, L.GATES.length) }, () => { const e = document.createElement('div'); e.className = 'tag'; e.innerHTML = '<span></span><i><b></b></i>'; $('tags').append(e); return { e, s: e.firstChild, i: e.children[1], b: e.children[1].firstChild }; }); let used = 0;
  const v = stage.camera.position.clone(), at = (x, y, z) => { v.set(x, y, z).project(stage.camera); return [(v.x + 1) / 2 * stage.W, (1 - v.y) / 2 * stage.H]; };
  const link = (e, k = '') => { if ((e.dataset.go ?? '') === k) return; if (k) e.dataset.go = k; else delete e.dataset.go; };      // a notice that can be clicked: goto.js sends the unit there
  let em = 12; /** Names and marks give way to the panels and to each other: a little higher, or not at all (panels.js). must: small marks that may lie on another label, but never on a panel. */
  function tag(x, y, z, text, color, hp = -1, cls = '', go = '', must = false) { let [px, py] = at(x, y, z); if (px < -60 || py < 0 || px > stage.W + 60 || py > stage.H + 40 || v.z > 1) return; const big = cls === 'big' ? 1.05 : cls === 'gate' ? 1.4 : 0.8, f = Math.max(12, em * big), w = text ? panels.wide(text, f, big > 1 ? '600' : '400') + f * 1.2 : f * 3.2, h = (text ? f * 1.55 : 0) + (hp < 0 ? 0 : 6); if (must) { if (!panels.wall(px - w / 2, py - h, px + w / 2, py)) plate(px, text || cls !== 'gate low' ? py : panels.put(3, px, py, 16, 6, 40) ?? py, text, color, hp, cls, go); return; } if (cls === 'gate') { py += h / 2; const o = panels.wall(px - w / 2, py - h, px + w / 2, py, 3); if (o && o[1] < 60) py = o[3] + h + 4; }      // a number stands on the city side of its gate, so that the stroke outside stays free; under the clock if the gate is behind it
    const Y = panels.put(3, px, py, w, h); if (Y !== null) plate(px, Y, text, color, hp, cls, go); }
  function plate(px, py, text, color, hp, cls, go = '') { if (used >= tags.length) return; const t = tags[used++]; link(t.e, go); hide(t.e, false); set(t.e, 'class', 'tag ' + cls); set(t.s, 'text', text); set(t.e, 'color', color); set(t.e, 'transform', `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-100%)`); set(t.i, 'hide', hp < 0); if (hp >= 0) bar(t.b, hp); }
  const clear = (x, y, w = 72, h = 16) => { for (const b of solid) if (x > b.left - w && x < b.right + w && y > b.top - h && y < b.bottom + h) return false; return !panels.other(1, x - w, y - h, x + w, y + h); };
  /** The boss is 22 m tall: its plate hangs over the lamp posts, and stays in the picture as long as any of the body does, under the wave line and beside the panels. */
  function bossTag(o, top = 24) {
    const d = o.G.userData.drawn, there = d && (d.x || d.z), x = there ? d.x : o.x, z = there ? d.z : o.z, W = stage.W, H = stage.H, [fx, fy] = at(x, 0, z); if (v.z > 1 || fx < -30 || fx > W + 30 || fy < 0) return;
    const [hx, hy] = at(x, top, z); if (hy > H) return; const X = clamp(hx, 84, W - 84); let Y = Math.max(hy, H < 520 ? 104 : 126); for (let i = 0; i < 40 && !clear(X, Y - 14); i++) Y += 8; if (Y < H - 10) { const w = panels.wide(CHIEF, em * 1.05) / 2 + 12; plate(X, Y, CHIEF, '#ff4a26', o.hp, 'big'); panels.claim(3, X - w, Y - 28, X + w, Y); }
  }
  function edge(el, x, z, text, show) {                           // arrow at the rim of the screen, turned towards the place
    if (!show) { hide(el, true); return; } const [px, py] = at(x, 0, z), W = stage.W, H = stage.H, cx = W / 2, cy = H / 2, back = v.z > 1, dx = back ? (x - stage.rig.focus.x) * 9 : px - cx, dy = back ? (z - stage.rig.focus.z) * 7 : py - cy, // behind the camera the projection flips
      small = H < 520, mx = cx - (small ? 90 : 110), my = cy - (small ? 74 : dy > 0 ? 60 : 150), k = Math.min(mx / Math.abs(dx || 1), my / Math.abs(dy || 1)); if (k >= 1 && Math.abs(dx) < cx * 0.92) { hide(el, true); return; }
    const half = (panels.wide(text, Math.max(12, em * 0.92)) + 44) / 2 + 12, q = Math.min(1, k), Y0 = cy + dy * q;      // twelve pixels of air between an arrow and a panel
    let X = cx + dx * q, Y = Y0; seek: for (let i = 0; i < 5; i++, X += X > cx ? -44 : 44) for (let d = 0; d < H; d += 10) for (const e of [Y0 + d, Y0 - d]) if (e > 60 && e < H - 24 && clear(X, e, half, 25)) { Y = e; break seek; }   // the nearest height where no panel is in the way, else a little further in
    const left = dx < 0 && Math.abs(dx * q) > mx * 0.6; hide(el, false); panels.claim(1, X - half + 12, Y - 13, X + half - 12, Y + 13); set(el, 'class', 'edge' + (left ? '' : ' rev')); set(el, 'transform', `translate(${X.toFixed(0)}px,${Y.toFixed(0)}px) translate(-50%,-50%)`); set(el.firstChild, 'transform', `rotate(${Math.atan2(dy, dx).toFixed(1)}rad)`); set(el.children[1], 'text', text);
  }
  /** over(state, slot): true once what the line says no longer holds; it then goes at once. Alarms stay as they are until then, the rest pales (only the lettering, never the plate: ART-044) and goes sooner. */
  function say(text, cls = '', go = '', over = null) { feed.unshift({ text, cls, go, t: now, over }); if (feed.length > 3) feed.length = 3; paintFeed(); }
  const paintFeed = () => { set($('feed'), 'html', feed.map((f, i) => `<div class="${f.cls} ${/line|count/.test(f.cls) ? now - f.t > 9 ? 'old' : '' : /hot/.test(f.cls) ? '' : i > 1 || now - f.t > 5 ? 'old' : ''}${!i && touching && stage.H < 520 && panels.wide(f.text, 12.5) > stage.W - 345 ? ' two' : ''}"${f.go ? ` data-go="${f.go}"` : ''}>${f.text.replace(/[<&]/g, '')}</div>`).join('')); };
  /** When the news of a call are over. */
  const OVER = { gateLow: e => s => s.gates[e.gate]?.broken || s.gates[e.gate]?.hp > s.gates[e.gate]?.maxHp * 0.6, gateBroken: e => s => !s.gates[e.gate]?.broken, hot: e => s => !s.gates[e.gate]?.hot, zoneLost: e => s => !s.zones[e.zone]?.dark, zoneLit: e => s => s.zones[e.zone]?.dark, lineLost: e => s => !s.lines?.[e.line]?.lost, lineBack: e => s => s.lines?.[e.line]?.lost };
  const URGENT = new Set(['gateLow', 'gateBroken', 'zoneLost', 'towerHalf', 'towerLow', 'boss', 'bossPlaza', 'siege', 'siegePlaza', 'siegeRage', 'hot', 'lineLost']);

  /** The gate that needs hands most: about to break first, then broken ones close by. */
  function urgent(t, s, p, u, map) {
    let best = -1, bv = 0; s.gates.forEach((e, i) => { const o = L.GATES[i], hp = e.hp / e.maxHp, d = Math.hypot(o.x - u.x, o.z - u.z), w = (e.broken ? 0.7 : hp < GATE.low ? 1.6 : hp < 0.6 && e.hot ? 0.8 : 0) * (1.2 - d / 700) + (pings.some(x => x.k === 1 && t - x.t < 8 && Math.hypot(x.x - o.x, x.z - o.z) < 45) ? 0.9 : 0); if (w > bv) { bv = w; best = i; } }); return best;
  }
  /** What standing here is doing. */
  let mending = -1, hpWas = 0, rose = -9;
  function aid(t, s, p, u, map, inp) {
    let line = '', prog = 0; const w = p.down ? null : sealing(s, p.slot, u); if (w) { line = w.text; prog = Math.max(0.01, w.prog); } else if (!p.down && p.kind !== 'owl') { L.zones.forEach((z, i) => { const e = s.zones[i], d = Math.hypot(z.relay[0] - u.x, z.relay[1] - u.z); if (e.dark && d < 26) { if (d < ZONE.relightR && e.relayProgress > 0) { line = T.relay; prog = e.relayProgress; } else if (!line) line = e.crowd > ZONE.relightMax ? T.full : T.stay; } }); if (!line) { const e = s.gates[p.gate], near = s.gates.findIndex((e, i) => e.hp < e.maxHp && Math.hypot(L.GATES[i].x - u.x, L.GATES[i].z - u.z) < GATE.repairRange), n = s.gates[near];
      // only while hands are really on it (sim.js, stepGates): a standing one that is worn, not a scratch; a fallen one while its number goes up
      if (n) { if (near !== mending) { mending = near; hpWas = n.hp; rose = -9; } if (n.hp > hpWas + 0.01) rose = t; hpWas = n.hp; const calm = s.phase === 'lull' || s.phase === 'muster' || !n.hot, k = n.hp / n.maxHp, was = $('work').dataset.fix === '1'; if (n.broken ? t - rose < 0.8 : UNITS[p.kind].repair && (calm || p.kind === 'wick') && k < (was ? 0.995 : 0.96)) { line = n.broken ? T.rebuild : T.fix; prog = n.broken ? k / GATE.sealAt : k; } } else mending = -1; } } set($('work'), '@data-fix', line === T.fix ? '1' : '0');
    set($('work'), 'hide', !line || map);
    { const on = inp.touch && !line && !map && !p.down && !p.bot && !(p.offer >= 0) && s.phase !== 'dawn' && s.phase !== 'lost' && (lesson.done ? performance.now() - lesson.at < 2500 : taught < 25); if (on) taught += 0.1; set(learn, 'hide', !on); } set($('work').firstChild, 'text', line); set($('work').children[1], 'hide', !prog); bar($('work').children[1].firstChild, prog);
  }
  let looks = '', lent = false, awayW = 0, awayH = 0, touching = false, target = -1, lastTick = -1, foot = true, worst = [];

  return {
    say,
    call(code, e = {}) { const f = T.call[code]; if (f) say(f((e.gate ?? 0) + 1, e.zone !== undefined ? zoneName(e.zone) : '', e.line), code === 'lineLost' ? 'hot line' : code === 'lineBack' ? 'ok line' : URGENT.has(code) ? 'hot' : code === 'brute' || code === 'spitter' || code === 'dog' || code === 'charger' ? '' : 'ok', code === 'zoneLit' || code === 'gateRepaired' || code === 'waveEnd' ? '' : e.zone !== undefined ? 'zone:' + e.zone : e.gate !== undefined ? 'gate:' + e.gate : code.startsWith('tower') || code === 'bossPlaza' || code === 'siegePlaza' ? 'tower:0' : '', OVER[code]?.(e)); },
    /** The line that answers a click on a notice. */
    going(k) { const [t, v] = k.split(':'); say(T.going(t === 'gate' ? T.gate(+v + 1) : t === 'zone' ? zoneName(+v) : t === 'depot' ? (foot ? T.depot : T.mend) : t === 'call' ? T.callin.to(T.kind[v]) : t === 'tower' ? T.tower : T.there), 'ok'); },
    ping(e, p) { pings.push({ x: e.x, z: e.z, k: e.kind, t: now, n: p.name }); if (pings.length > 12) pings.shift(); },
    net(s) { set($('net'), 'text', s === 'live' ? '' : s === 'reconnecting' ? T.reconnect : T.offline); },
    /** The Tally at the start of a wave: what the machine counts, and how many of that were ours tonight. */
    tally(q) { say(T.tally.wave(fmt(q.n), q.less), 'count'); },
    clear() { feed.length = pings.length = 0; offerKey = ''; taught = 0; paintFeed(); },
    update(t, s, slot, actors, power, inp) {
      now = t; const p = s.players[slot]; foot = p.kind === 'wick'; const units = actors.units, u = units[slot], map = stage.rig.map > 0.5, whole = map || stage.rig.d > WHOLE; used = 0; panels.whole(map); panels.round(1); panels.round(3); set($('hud'), 'class', (map ? 'whole' : '') + (inp.touch ? ' touch' : '') + (foot ? ' foot' : '') + ($('pings').classList.contains('open') ? ' asking' : '') + ($('net').textContent ? ' cut' : '')); if (touching !== inp.touch) { touching = inp.touch; clockT = mapT = -9; } if (looks !== $('hud').className) { looks = $('hud').className; setTimeout(measure, 260); }      // what fades in is measured once it stands: the marks of the disc
      { const o = $('away'), on = !!o?.classList.contains('on'); if (on !== lent) { lent = on; awayW = on ? o.offsetWidth : 0; awayH = on ? o.offsetHeight : 0; } const q = on && /\((-?\d+)px, ?(-?\d+)px/.exec(o.style.transform); if (q) panels.claim(1, +q[1], +q[2], +q[1] + awayW, +q[2] + awayH); }      // the line of takeover.js walks with the squad: everything else gives way to it
      const fresh = s.tick !== lastTick, fast = t - clockT > (fresh ? 0.2 : 0.1); lastTick = s.tick; if (fast) { // ten times a second: every word, number and bar; not in a frame that already carries a step of the match
        clockT = t; const boss = s.foes.find(f => f.type === 'boss' || f.type === 'siege'), end = s.phase === 'dawn' || s.phase === 'lost';
        { const w = s.phase === 'muster' ? T.muster : s.phase === 'wave' ? T.wave(s.wave) : s.phase === 'lull' ? T.lull : s.phase === 'boss' ? CHIEF : ''; set($('wv'), 'text', w); if (w) PLACE.wave = w; }      // the bulletin after the match says how far it got
        set($('wvs'), 'text', s.phase === 'muster' ? T.gate(p.gate + 1) : s.phase === 'wave' ? T.of(MATCH.waves) : s.phase === 'lull' ? T.next(s.wave + 1) : s.phase === 'boss' ? T.bossSub : '');
        set($('bar'), 'class', 'bar' + (s.phase === 'boss' ? ' red' : '')); set($('night'), 'class', s.phase === 'boss' ? 'boss' : ''); bar($('pg'), s.phase === 'boss' ? (boss ? boss.hp / boss.maxHp : 0) : s.phaseT / (s.phaseLen || 1)); set($('lf'), 'hide', s.phase === 'boss' || end); set($('tl'), 'text', clock(s.phaseLen - s.phaseT)); const tw = s.tower.hp / s.tower.maxHp; bar($('tw'), Math.ceil(tw * 100) / 100); set($('tw'), 'background', tw < 0.35 ? 'var(--red)' : 'var(--amber)'); set($('al'), 'text', fmt(Math.max(0, s.stats.alive) * CROWD_X));
        set($('ki'), 'text', fmt(p.kills * CROWD_X)); set($('tk'), 'text', fmt(s.stats.killed * CROWD_X)); { const lit = s.zones.filter((z, i) => !z.dark && !s.lines?.[L.zones[i].line]?.lost).length; set($('lit'), 'text', String(lit)); set($('mh'), '@data-lit', `${lit}/${s.zones.length}`); }
        set($('un'), 'text', T.kind[p.kind]); set($('ug'), 'text', T.gate(p.gate + 1)); set($('hv'), 'text', `${Math.ceil(p.hp)} / ${Math.round(p.maxHp)}`); set($('aid'), 'class', !p.down && p.hp < p.maxHp && s.players.some(o => o.tend === slot + 1) ? 'on' : ''); bar($('hp'), p.hp / p.maxHp); set($('hp'), 'background', p.hp < p.maxHp * 0.35 ? 'var(--red)' : 'var(--ink)');
        set($('ai'), 'html', ICON[p.kind]); for (let i = feed.length; i--;) if (t - feed[i].t > (/hot|line|count/.test(feed[i].cls) ? 14 : 9) || feed[i].over?.(s, slot)) feed.splice(i, 1); paintFeed(); em = Math.max(touching ? 12 : 11, Math.min(18, 0.013 * Math.min(stage.W, stage.H) + 5));
        const k = p.offer ?? -1, key = k >= 0 ? p.kind + k : ''; if (key !== offerKey) { offerKey = key; if (key) { cards.innerHTML = UPGRADES[p.kind][k].map((o, i) => `<button data-i="${i + 1}"><b>${T.up[o.id] ?? o.id}</b><span>${upgradeLine(p.kind, k, i)}</span><kbd>${'QE'[i]}</kbd></button>`).join(''); cards.querySelectorAll('button').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); inp.tap.pick = +b.dataset.i; })); } } set($('offer'), 'hide', !key || end);
        set($('fall'), 'hide', !p.down || end); if (p.down) set($('fall').children[1], 'html', T.downBy(Math.ceil(p.respawnT), p.kind !== 'wick').replace(/\d+/, '<em>$&</em>'));
        const cd = UNITS[p.kind].ability.cd, heat = p.kind === 'owl', q = heat ? p.heat : 1 - p.cd / cd; bar($('ht'), q); set($('ht'), 'background', heat && (p.hot || p.heat > 0.75) ? 'var(--red)' : 'var(--amber)'); set($('hs'), 'text', heat ? T.heat : p.cd > 0 ? T.load : T.ready);
        const done = clamp(1 - p.cd / cd, 0, 1); set($('cd'), 'strokeDasharray', `${(done * 132).toFixed(0)} 132`); set($('ab'), 'class', 'ability' + (p.cd <= 0 && !p.down ? ' go' : '')); set($('ak'), 'text', inp.touch ? (p.cd > 0 ? String(Math.ceil(p.cd)) : T.ability[p.kind]) : p.cd > 0 ? `${T.space} · ${Math.ceil(p.cd)} ${T.sec}` : `${T.space} · ${T.ability[p.kind]}`);
        aid(t, s, p, u, map, inp); target = urgent(t, s, p, u, map);
      } else if (t - mapT > 0.21 && !map && (!fresh || t - mapT > 0.4)) { mapT = t; drawMap(s, slot, units, power, actors.boss ?? actors.beasts?.boss, actors.beasts?.foes); }   // never in the same frame as the numbers

      const out = p.down || s.phase === 'dawn' || s.phase === 'lost' || map, best = target;
      const [sx, sy] = at(u.x, u.y, u.z), loose = inp.cam.detached && !map, away = loose && (v.z > 1 || sx < 0 || sy < 0 || sx > stage.W || sy > stage.H); hide($('back'), !loose); edge($('self'), u.x, u.z, T.self(T.kind[p.kind], Math.round(Math.hypot(u.x - stage.rig.x, u.z - stage.rig.z))), away);   // the picture has been dragged away
      link($('self'), 'self'); if (best >= 0) link($('sos'), 'gate:' + best); link($('home'), 'gate:' + p.gate); const o = L.GATES[best < 0 ? 0 : best], h = L.GATES[p.gate], hd = Math.hypot(h.x - u.x, h.z - u.z); edge($('sos'), o.x, o.z, T.toGate(o.id, Math.round(Math.hypot(o.x - u.x, o.z - u.z))), !out && best >= 0 && best !== p.gate); edge($('home'), h.x, h.z, T.mine(h.id, Math.round(hd)), !out && hd > 60 && !away && (best < 0 || best === p.gate || s.phase !== 'wave'));

      for (const o of actors.foes.values()) if (o.type === 'boss' && o.G.parent && !whole) bossTag(o); if (actors.beasts && !whole) for (const o of actors.beasts.foes.values()) if (o.type === 'siege' && o.G?.position && o.G.parent) bossTag(o, 9);
      for (const o of pings) { const a = t - o.t; if (a < 4) tag(o.x, 9 + Math.min(1, a * 6) * 1.5, o.z, `${o.n} · ${T.ping[o.k - 1]}`, o.k <= 2 ? '#ff4a26' : '#39cdea', -1, 'big', o.k === 1 ? `at:${o.x.toFixed(0)},${o.z.toFixed(0)}` : ''); }
      if (whole) {   // the whole city: a number only at the two gates that are worst off, on M a small bar at every other one (ART-071). How hard each is pressed, where the squads are and where I am: overview.js
        if (fast) worst = L.GATES.map((o, i) => { const e = s.gates[i]; return [i, (e.broken ? 2.2 : 0) + (e.hot ? 1.5 : 0) + (e.hp < e.maxHp * GATE.low ? 1.8 : 0) + 1 - e.hp / e.maxHp - (o.line ?? 0) * 0.2]; }).filter(q => q[1] > 0.35).sort((q, r) => r[1] - q[1]).slice(0, 2).map(q => q[0]);
        const mark = i => { const o = L.GATES[i], e = s.gates[i], named = worst.includes(i), in_ = named ? 40 : 0; tag(o.x - o.d[0] * in_, named ? 0 : 8, o.z - o.d[1] * in_, named ? gateNo(i) : '', e.broken || e.hp < e.maxHp * GATE.low ? '#ff4a26' : '#e9e2d0', e.broken ? 0 : e.hp / e.maxHp, named ? 'gate' : 'gate low', map || named ? 'gate:' + i : '', !named); }; for (const i of worst) mark(i); if (map) L.GATES.forEach((o, i) => { if (!worst.includes(i)) mark(i); });
      } else {
        units.forEach((o, i) => { const e = s.players[i]; if (e.down || !o.shown || i === slot || (inp.touch && o.team !== 'mate')) return; const top = o.y + (o.kind === 'owl' ? 3 : o.kind === 'wick' ? 3.4 : 4.6); if (o.team === 'mate') tag(o.x, top, o.z, e.name, 'var(--cyan)', e.hp / e.maxHp); else { const [px, py] = at(o.x, top, o.z), m = inp.mouse; if (Math.hypot(px - m.x, py - m.y) < 70) tag(o.x, top, o.z, e.name, '#e9e2d0', e.hp / e.maxHp); } });
        for (const o of actors.foes.values()) if (o.G.parent && o.hp < 1 && o.type !== 'boss') tag(o.x, 4, o.z, '', '#ff4a26', o.hp, '', '', true); if (actors.beasts) for (const o of actors.beasts.foes.values()) if (o.type !== 'dog' && o.type !== 'siege' && o.G?.parent && o.hp < 1) tag(o.x, 3.4, o.z, '', '#ff4a26', o.hp, '', '', true);
        L.GATES.forEach((o, i) => { const e = s.gates[i]; if (e.seal && e.seal !== slot + 1) tag(o.x, 7, o.z, T.works.going, 'var(--amber)', 1 - e.sealT / LINES.seal.time); }); for (const o of s.posts) if (o.hp < o.maxHp * 0.99 && Math.hypot(o.x - u.x, o.z - u.z) < 70) tag(o.x, 3.4, o.z, '', '#e9e2d0', o.hp / o.maxHp, '', '', true);
      }
      for (let i = used; i < tags.length; i++) hide(tags[i].e, true);
    },
  };
}
