// The interface of docs/design/hud.html, driven by the match state. Text and thin lines only; touches the DOM only when a value changed.
import { layout as L } from '../shared/layout.js';
import { MATCH, UNITS, UPGRADES, RESPAWN, ZONE, GATE } from '../shared/constants.js';
import { T, zoneName, upgradeLine } from './text.js';
import { CROWD_X } from './horde.js';

const els = {}, $ = id => (els[id]?.isConnected ? els[id] : (els[id] = document.getElementById(id))), fmt = n => Math.round(n).toLocaleString('en-US'), clock = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const memo = new WeakMap(), set = (el, key, v) => { let m = memo.get(el); if (!m) memo.set(el, m = {}); if (m[key] === v) return; m[key] = v; if (key === 'text') el.textContent = v; else if (key === 'html') el.innerHTML = v; else if (key === 'class') el.className = v; else if (key === 'hide') el.style.display = v ? 'none' : ''; else if (key[0] === '-') el.style.setProperty(key, v); else el.style[key] = v; };
/** Bars and labels move by transform and opacity only, so that the browser never lays the page out again during a fight. */
const bar = (el, v) => set(el, 'transform', `scaleX(${clamp(v, 0, 1).toFixed(3)})`), hide = (el, v) => set(el, 'opacity', v ? '0' : '');
export const ICON = {                                            // ability pictograms, 48 x 48
  anvil: '<path d="M24 34L13 15h22z" stroke-width="1.8" stroke-linejoin="round"/><path d="M24 34V15M24 34l-5.5-19M24 34l5.5-19"/>', rain: '<circle cx="24" cy="29" r="7.5" stroke-width="1.8"/><path d="M24 26v-13m-3 3l3-4 3 4M16 22v-9m-3 3l3-4 3 4M32 22v-9m-3 3l3-4 3 4"/>',
  wick: '<path d="M22 17h16M22 20.5h16M22 24h16" stroke-width="1.8"/><path d="M34 15v11M22 15v11h-7V15z" stroke-width="1.8" stroke-linejoin="round"/><circle cx="18" cy="31" r="4.5"/><path d="M25 26l-4 11M25 26l6 11M12 18h3"/>', owl: '<path d="M13 33l9-17M20 34l9-17M27 35l9-17" stroke-width="1.8"/><path d="M19 16h4v4M26 17h4v4M33 18h4v4"/>',
};
const ring = (id, r = 21) => `<circle cx="24" cy="24" r="${r}" fill="#0008" stroke="#fff3" stroke-width="1.5"/><circle id="${id}" cx="24" cy="24" r="${r}" fill="none" stroke="#ffb25a" stroke-width="2.5" stroke-dasharray="0 132" transform="rotate(-90 24 24)" stroke-linecap="round"/>`;

export function createHud({ stage, input, on, faces }) {
  $('hud').innerHTML = `
    <div id="map"><canvas id="mm"></canvas><div class="cap"><span>${T.lit} <b class="n" id="lit" style="color:var(--amber)"></b>/${L.zones.length}</span><span class="n">M</span></div></div>
    <div id="night"><div class="wave"><span id="wv"></span><small id="wvs"></small></div><div class="bar" id="bar"><i id="pg"></i><b style="left:25%"></b><b style="left:50%"></b><b style="left:75%"></b></div>
      <div class="row"><span>${T.tower}<span class="tw"><i id="tw"></i></span></span><span id="lf">${T.left} <b class="n" id="tl"></b></span><span>${T.alive} <b class="n" id="al"></b></span></div></div>
    <div id="score"><div class="k n" id="ki"></div><div class="l">${T.kills} · ${T.team} <span class="n" id="tk"></span></div>
      <div class="ic"><svg id="snd" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M17 9a4 4 0 010 6"/><path class="off" d="M17 9.5l5 5m0-5l-5 5"/></svg><svg id="fs" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></div></div>
    <div id="feed"></div><div id="net"></div>
    <div class="edge" id="sos"><svg viewBox="0 0 24 24"><path d="M21 12l-10-8v5H3v6h8v5z"/></svg><span></span></div><div class="edge" id="home"><svg viewBox="0 0 24 24"><path d="M21 12l-10-8v5H3v6h8v5z"/></svg><span></span></div><div class="edge" id="self"><svg viewBox="0 0 24 24"><path d="M21 12l-10-8v5H3v6h8v5z"/></svg><span></span></div><div id="back"><kbd>F</kbd>${T.back}</div>
    <div id="tags"></div><div id="work"><span></span><i><b></b></i></div>
    <div id="unit"><div class="who"><b id="un"></b><span id="ug"></span></div><div class="bars"><div class="hp"><i id="hp"></i></div><div class="heat"><i id="ht"></i></div><div class="lbl"><span class="n" id="hv"></span><span id="hs"></span></div><!-- further lines of this unit (ammunition, stamina) go above .lbl, one block each: the panel grows downwards on touch and upwards on a desktop --></div>
      <div class="ability" id="ab"><svg viewBox="0 0 48 48">${ring('cd')}<g id="ai" fill="none" stroke="#eef2f5" stroke-width="1"></g></svg><kbd id="ak"></kbd></div></div>
    <div id="shut"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></div>
    <div id="pings"><i class="disc"><svg viewBox="0 0 24 24"><path d="M4 5h16v11h-9l-4 4v-4H4zM8 9h8M8 12h5"/></svg></i>${T.ping.map((p, i) => `<span><b>${i + 1}</b>${p}</span>`).join('')}</div>
    <div id="offer"><div class="cap">${T.pick} <span class="n" id="ot"></span></div><div class="cards"></div></div>
    <div id="swap"><div class="cap">${T.swap}</div><div class="row">${Object.keys(UNITS).map((k, i) => `<span data-k="${k}"><img alt="" src="${faces[k] ?? ''}"><b>${'ZXCV'[i]}</b>${T.kind[k]}</span>`).join('')}</div></div>
    <div id="fall"><b>${T.down}</b><span class="n"></span></div>
    <div class="stick" id="sl"><i></i></div><div class="stick" id="sr"><i></i></div>`;
  const mm = $('mm'), g = mm.getContext('2d'), kinds = [...document.querySelectorAll('#swap [data-k]')], feed = [], pings = [], cards = document.querySelector('#offer .cards'); let offerKey = '', mapT = 0, clockT = 0, now = 0;
  $('snd').onclick = () => { $('snd').classList.toggle('mute', on.mute()); }; if (on.muted()) $('snd').classList.add('mute'); $('fs').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : (document.documentElement.requestFullscreen ?? document.documentElement.webkitRequestFullscreen)?.call(document.documentElement); }; if (!(document.documentElement.requestFullscreen ?? document.documentElement.webkitRequestFullscreen)) $('fs').style.display = 'none';
  kinds.forEach(e => e.addEventListener('pointerdown', v => { v.preventDefault(); input().tap.kind = e.dataset.k; })); for (const id of ['map', 'shut']) $(id).addEventListener('pointerdown', e => { e.preventDefault(); on.map(); }); pingDisc();

  /* ---------- the four calls on touch: hold the disc, slide onto one and let go; or tap it and then tap one ---------- */
  function pingDisc() {
    const box = $('pings'), disc = box.firstChild, opts = [...box.querySelectorAll('span')]; let id = -1, at = -1, t0 = 0, timer = 0, rects = [];
    const open = v => { box.classList.toggle('open', v); clearTimeout(timer); if (v) timer = setTimeout(() => open(false), 3500); else mark(-1); }, mark = k => { if (k !== at) { at = k; opts.forEach((o, i) => o.classList.toggle('at', i === k)); } }, send = k => { input().tap.ping = k + 1; open(false); };
    disc.addEventListener('pointerdown', e => { e.preventDefault(); if (box.classList.contains('open')) { open(false); return; } id = e.pointerId; t0 = e.timeStamp; disc.setPointerCapture(id); open(true); rects = opts.map(o => o.getBoundingClientRect()); });
    disc.addEventListener('pointermove', e => { if (e.pointerId === id) mark(rects.findIndex(r => e.clientX >= r.left - 3 && e.clientX <= r.right + 3 && Math.abs(e.clientY - (r.top + r.bottom) / 2) < 60)); });
    const up = e => { if (e.pointerId !== id) return; id = -1; if (at >= 0) send(at); else if (e.timeStamp - t0 > 350) open(false); }; disc.addEventListener('pointerup', up); disc.addEventListener('pointercancel', () => { id = -1; open(false); });
    opts.forEach((o, k) => o.addEventListener('pointerdown', e => { e.preventDefault(); if (box.classList.contains('open')) send(k); }));
  }

  /* ---------- where the fixed panels are. Measured when the layout changes, never inside the game loop ---------- */
  let mapCss = 200, solid = [];
  const measure = () => { const r = $('map').getBoundingClientRect(), touch = $('hud').classList.contains('touch'); mapCss = mm.clientWidth || mapCss; solid = (touch ? ['map', 'unit', 'score', 'pings', 'sl', 'sr', 'ab'] : ['map']).map(id => $(id).getBoundingClientRect()).filter(b => b.width > 0); if (r.width) mapT = -9; };
  const watch = new ResizeObserver(measure); for (const id of ['map', 'hud', 'sl', 'unit', 'score']) watch.observe($(id));   // the unit panel and the score change their size with their content

  /* ---------- minimap: the light map ---------- */
  function drawMap(s, me, units, power, boss) {
    const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(mapCss * dpr), H = Math.round(W * 392 / 452); if (mm.width !== W) { mm.width = W; mm.height = H; } const k = W / 452; g.setTransform(k, 0, 0, k, 226 * k, 226 * k); g.clearRect(-226, -226, 452, 392);
    g.fillStyle = '#060a10cc'; g.beginPath(); g.roundRect(-216, -216, 432, 372, 4); g.fill(); g.fillStyle = '#1d3140'; g.fillRect(-216, 118, 432, 22);
    L.zones.forEach((o, i) => { const [x0, z0, x1, z1] = o.rect, z = s.zones[i], v = z.dark ? 0 : clamp(power[i], 0, 1); g.beginPath(); g.roundRect(x0, z0, x1 - x0, z1 - z0, 3); if (z.dark) { g.fillStyle = '#141c26'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#2a3644'; g.stroke(); if (z.relayProgress > 0) { g.fillStyle = '#ffb25a'; g.globalAlpha = 0.6; g.fillRect(x0, z1 - (z1 - z0) * z.relayProgress, x1 - x0, (z1 - z0) * z.relayProgress); g.globalAlpha = 1; } } else { g.globalAlpha = (o.ring === 2 ? 0.95 : 0.7) * (0.25 + 0.75 * v) * (z.light < 0.6 ? 0.7 + 0.3 * Math.sin(now * 14) : 1); g.fillStyle = '#ffb25a'; g.fill(); g.globalAlpha = 1; } });
    const { x: tx, z: tz } = L.TOWER; g.strokeStyle = '#fff'; g.lineCap = 'round';
    if (s.tower.hp > 0 && s.phase !== 'dawn') { g.lineWidth = 7;   // two lights, each on one side of the tower only; k is dimmer while a light turns
      for (const { a, k: b } of (s.tower.beams ?? [])) { const x = Math.sin(a), z = Math.cos(a), far = Math.min(175, z < 0 ? (tz + 200) / -z : z > 0 ? (140 - tz) / z : 175); g.globalAlpha = 0.5 * clamp(b, 0, 1); g.beginPath(); g.moveTo(tx + x * 20, tz + z * 20); g.lineTo(tx + x * far, tz + z * far); g.stroke(); } }
    g.globalAlpha = 0.6; g.lineWidth = 2; g.beginPath(); g.arc(tx, tz, 20, 0, 7); g.stroke(); g.globalAlpha = 1; g.fillStyle = '#fff'; g.beginPath(); g.arc(tx, tz, 9, 0, 7); g.fill();
    L.GATES.forEach((q, i) => { const e = s.gates[i], hp = e.hp / e.maxHp, x = q.d[0] ? Math.sign(q.x) * 212 : q.x, z = q.d[1] < 0 ? -212 : q.d[1] > 0 ? 150 : q.z, v = !!q.d[0], N = 26, low = hp < GATE.low; const bar = (f, c) => { g.fillStyle = c; g.beginPath(); v ? g.roundRect(x - 3, z - N / 2, 6, N * f, 2) : g.roundRect(x - N / 2, z - 3, N * f, 6, 2); g.fill(); };
      bar(1, '#0008'); if (!e.broken) bar(Math.max(0.06, hp), low ? '#ff5a48' : '#eef2f5'); else { g.strokeStyle = '#ff5a48'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x - 7, z - 7); g.lineTo(x + 7, z + 7); g.moveTo(x + 7, z - 7); g.lineTo(x - 7, z + 7); g.stroke(); } if (e.hot && Math.sin(now * 7) > -0.2) { g.strokeStyle = '#ff5a48'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, z, 17, 0, 7); g.stroke(); } });
    const dot = (x, z, r, c) => { g.fillStyle = c; g.strokeStyle = '#05080c'; g.lineWidth = 2; g.beginPath(); g.arc(clamp(x, -214, 214), clamp(z, -214, 154), r, 0, 7); g.fill(); g.stroke(); };
    L.depots.forEach((d, i) => { if (d.air !== (s.players[me].kind === 'owl')) return; const on = s.depots[i]?.on ?? true, r = on ? 11 : 8; g.fillStyle = on ? '#e8f4ff' : '#55616c'; g.strokeStyle = '#05080c'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(d.x, d.z - r); g.lineTo(d.x + r, d.z); g.lineTo(d.x, d.z + r); g.lineTo(d.x - r, d.z); g.closePath(); g.fill(); g.stroke(); });
    units.forEach((u, i) => { if (i !== me && !s.players[i].down) dot(u.x, u.z, 5.5, u.team === 'mate' ? '#39cdea' : '#fff'); }); const m = units[me]; dot(m.x, m.z, 8, '#ff8a2e'); g.strokeStyle = '#ff8a2e'; g.lineWidth = 2; g.beginPath(); g.arc(m.x, m.z, 15, 0, 7); g.stroke();
    if (boss) { dot(boss.x, boss.z, 11, '#ff5a14'); g.strokeStyle = '#ff5a14'; g.beginPath(); g.arc(clamp(boss.x, -214, 214), clamp(boss.z, -214, 154), 15 + 6 * Math.sin(now * 5), 0, 7); g.stroke(); }
    for (const p of pings) { const u = (now - p.t) / 3; if (u < 1) { g.globalAlpha = 1 - u; g.strokeStyle = p.k === 1 || p.k === 2 ? '#ff5a48' : '#39cdea'; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.z, 8 + 26 * (u * 3 % 1), 0, 7); g.stroke(); g.globalAlpha = 1; } }
  }

  /* ---------- labels that follow things in the world ---------- */
  const tags = Array.from({ length: 26 }, () => { const e = document.createElement('div'); e.className = 'tag'; e.innerHTML = '<span></span><i><b></b></i>'; $('tags').append(e); return { e, s: e.firstChild, i: e.children[1], b: e.children[1].firstChild }; }); let used = 0;
  const v = stage.camera.position.clone(), at = (x, y, z) => { v.set(x, y, z).project(stage.camera); return [(v.x + 1) / 2 * stage.W, (1 - v.y) / 2 * stage.H]; };
  const link = (e, k = '') => { if ((e.dataset.go ?? '') === k) return; if (k) e.dataset.go = k; else delete e.dataset.go; };      // a notice that can be clicked: goto.js sends the unit there
  function tag(x, y, z, text, color, hp = -1, cls = '', go = '') { const [px, py] = at(x, y, z); if (px < -60 || py < 0 || px > stage.W + 60 || py > stage.H + 40) return; plate(px, py, text, color, hp, cls, go); }
  function plate(px, py, text, color, hp, cls, go = '') { if (used >= tags.length) return; const t = tags[used++]; link(t.e, go); hide(t.e, false); set(t.e, 'class', 'tag ' + cls); set(t.s, 'text', text); set(t.e, 'color', color); set(t.e, 'transform', `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-100%)`); set(t.i, 'hide', hp < 0); if (hp >= 0) bar(t.b, hp); }
  const clear = (x, y) => { for (const b of solid) if (x > b.left - 72 && x < b.right + 72 && y > b.top - 16 && y < b.bottom + 16) return false; return true; };
  /** The boss is 22 m tall: its plate hangs over the lamp posts, and stays in the picture as long as any of the body does, under the wave line and beside the panels. */
  function bossTag(o) {
    const d = o.G.userData.drawn, there = d && (d.x || d.z), x = there ? d.x : o.x, z = there ? d.z : o.z, W = stage.W, H = stage.H, [fx, fy] = at(x, 0, z); if (v.z > 1 || fx < -30 || fx > W + 30 || fy < 0) return;
    const [hx, hy] = at(x, 24, z); if (hy > H) return; const X = clamp(hx, 84, W - 84); let Y = Math.max(hy, H < 520 ? 104 : 126); for (let i = 0; i < 40 && !clear(X, Y - 14); i++) Y += 8; if (Y < H - 10) plate(X, Y, T.boss, '#ff5a48', o.hp, 'big');
  }
  function edge(el, x, z, text, show) {                           // arrow at the rim of the screen, turned towards the place
    if (!show) { hide(el, true); return; } const [px, py] = at(x, 0, z), W = stage.W, H = stage.H, cx = W / 2, cy = H / 2, back = v.z > 1, dx = back ? (x - stage.rig.focus.x) * 9 : px - cx, dy = back ? (z - stage.rig.focus.z) * 7 : py - cy, // behind the camera the projection flips
      small = H < 520, mx = cx - (small ? 90 : 110), my = cy - (small ? 74 : dy > 0 && !touching ? 205 : dy > 0 ? 60 : 150), k = Math.min(mx / Math.abs(dx || 1), my / Math.abs(dy || 1)); if (k >= 1 && Math.abs(dx) < cx * 0.92) { hide(el, true); return; }
    const q = Math.min(1, k), Y0 = cy + dy * q; let X = cx + dx * q, Y = Y0; seek: for (let i = 0; i < 5; i++, X += X > cx ? -44 : 44) for (let d = 0; d < H; d += 10) for (const e of [Y0 + d, Y0 - d]) if (e > 60 && e < H - 24 && clear(X, e)) { Y = e; break seek; }   // the nearest height where no panel is in the way, else a little further in
    const left = dx < 0 && Math.abs(dx * q) > mx * 0.6; hide(el, false); set(el, 'class', 'edge' + (left ? '' : ' rev')); set(el, 'transform', `translate(${X.toFixed(0)}px,${Y.toFixed(0)}px) translate(-50%,-50%)`); set(el.firstChild, 'transform', `rotate(${Math.atan2(dy, dx).toFixed(1)}rad)`); set(el.children[1], 'text', text);
  }
  function say(text, cls = '', go = '') { feed.unshift({ text, cls, go, t: now }); if (feed.length > 3) feed.length = 3; paintFeed(); }
  const paintFeed = () => { set($('feed'), 'html', feed.map((f, i) => `<div class="${f.cls} ${i > 1 || now - f.t > 5 ? 'old' : ''}"${f.go ? ` data-go="${f.go}"` : ''}>${f.text.replace(/[<&]/g, '')}</div>`).join('')); };
  const URGENT = new Set(['gateLow', 'gateBroken', 'zoneLost', 'towerHalf', 'towerLow', 'boss', 'bossPlaza', 'hot']);

  /** The gate that needs hands most: about to break first, then broken ones close by. */
  function urgent(t, s, p, u, map) {
    let best = -1, bv = 0; s.gates.forEach((e, i) => { const o = L.GATES[i], hp = e.hp / e.maxHp, d = Math.hypot(o.x - u.x, o.z - u.z), w = (e.broken ? 0.7 : hp < GATE.low ? 1.6 : hp < 0.6 && e.hot ? 0.8 : 0) * (1.2 - d / 700) + (pings.some(x => x.k === 1 && t - x.t < 8 && Math.hypot(x.x - o.x, x.z - o.z) < 45) ? 0.9 : 0); if (w > bv) { bv = w; best = i; } }); return best;
  }
  /** What standing here is doing. */
  function aid(t, s, p, u, map, inp) {
    let line = '', prog = 0; if (!p.down && p.kind !== 'owl') { L.zones.forEach((z, i) => { const e = s.zones[i], d = Math.hypot(z.relay[0] - u.x, z.relay[1] - u.z); if (e.dark && d < 26) { if (d < ZONE.relightR && e.relayProgress > 0) { line = T.relay; prog = e.relayProgress; } else if (!line) line = e.crowd > ZONE.relightMax ? T.full : T.stay; } }); if (!line) { const e = s.gates[p.gate], near = s.gates.findIndex((e, i) => e.hp < e.maxHp && Math.hypot(L.GATES[i].x - u.x, L.GATES[i].z - u.z) < GATE.repairRange), n = s.gates[near]; if (n && (n.broken || !n.hot || p.kind === 'wick')) { line = T.fix; prog = n.hp / n.maxHp; } } }
    set($('work'), 'hide', !line || map); set($('work').firstChild, 'text', line); set($('work').children[1], 'hide', !prog); bar($('work').children[1].firstChild, prog);
  }
  let touching = false, target = -1, lastTick = -1;

  return {
    say,
    call(code, e = {}) { const f = T.call[code]; if (f) say(f((e.gate ?? 0) + 1, e.zone !== undefined ? zoneName(e.zone) : ''), URGENT.has(code) ? 'hot' : code === 'brute' || code === 'spitter' ? '' : 'ok', code === 'zoneLit' || code === 'gateRepaired' || code === 'waveEnd' ? '' : e.zone !== undefined ? 'zone:' + e.zone : e.gate !== undefined ? 'gate:' + e.gate : code.startsWith('tower') || code === 'bossPlaza' ? 'tower:0' : ''); },
    /** The line that answers a click on a notice. */
    going(k) { const [t, v] = k.split(':'); say(T.going(t === 'gate' ? T.gate(+v + 1) : t === 'zone' ? zoneName(+v) : t === 'depot' ? T.depot : t === 'tower' ? T.tower : T.there), 'ok'); },
    ping(e, p) { pings.push({ x: e.x, z: e.z, k: e.kind, t: now, n: p.name }); if (pings.length > 12) pings.shift(); },
    net(s) { set($('net'), 'text', s === 'live' ? '' : s === 'reconnecting' ? T.reconnect : T.offline); },
    clear() { feed.length = pings.length = 0; offerKey = ''; paintFeed(); },
    update(t, s, slot, actors, power, inp) {
      now = t; const p = s.players[slot], units = actors.units, u = units[slot], map = stage.rig.map > 0.5; used = 0; set($('hud'), 'class', (map ? 'whole' : '') + (inp.touch ? ' touch' : '')); if (touching !== inp.touch) { touching = inp.touch; clockT = mapT = -9; }
      const fresh = s.tick !== lastTick, fast = t - clockT > (fresh ? 0.2 : 0.1); lastTick = s.tick; if (fast) { // ten times a second: every word, number and bar; not in a frame that already carries a step of the match
        clockT = t; const boss = s.foes.find(f => f.type === 'boss'), end = s.phase === 'dawn' || s.phase === 'lost';
        set($('wv'), 'text', s.phase === 'muster' ? T.muster : s.phase === 'wave' ? T.wave(s.wave) : s.phase === 'lull' ? T.lull : s.phase === 'boss' ? T.boss : ''); set($('wvs'), 'text', s.phase === 'muster' ? T.gate(p.gate + 1) : s.phase === 'wave' ? T.of(MATCH.waves) : s.phase === 'lull' ? T.next(s.wave + 1) : s.phase === 'boss' ? T.bossSub : '');
        set($('bar'), 'class', 'bar' + (s.phase === 'boss' ? ' red' : '')); bar($('pg'), s.phase === 'boss' ? (boss ? boss.hp / boss.maxHp : 0) : s.phaseT / (s.phaseLen || 1)); set($('lf'), 'hide', s.phase === 'boss' || end); set($('tl'), 'text', clock(s.phaseLen - s.phaseT)); const tw = s.tower.hp / s.tower.maxHp; bar($('tw'), Math.ceil(tw * 100) / 100); set($('tw'), 'background', tw < 0.35 ? 'var(--red)' : 'var(--amber)'); set($('al'), 'text', fmt(s.stats.alive * CROWD_X));
        set($('ki'), 'text', fmt(p.kills * CROWD_X)); set($('tk'), 'text', fmt(s.stats.killed * CROWD_X)); set($('lit'), 'text', String(s.zones.filter(z => !z.dark).length));
        set($('un'), 'text', T.kind[p.kind]); set($('ug'), 'text', T.gate(p.gate + 1)); set($('hv'), 'text', `${Math.ceil(p.hp)} / ${Math.round(p.maxHp)}`); bar($('hp'), p.hp / p.maxHp); set($('hp'), 'background', p.hp < p.maxHp * 0.35 ? 'var(--red)' : 'var(--ink)');
        set($('ai'), 'html', ICON[p.kind]); if (feed.length && t - feed.at(-1).t > 14) feed.pop(); paintFeed();
        const k = p.offer ?? -1, key = k >= 0 ? p.kind + k : ''; if (key !== offerKey) { offerKey = key; if (key) { cards.innerHTML = UPGRADES[p.kind][k].map((o, i) => `<button data-i="${i + 1}"><b>${T.up[o.id] ?? o.id}</b><span>${upgradeLine(p.kind, k, i)}</span><kbd>${'QE'[i]}</kbd></button>`).join(''); cards.querySelectorAll('button').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); inp.tap.pick = +b.dataset.i; })); } } set($('offer'), 'hide', !key || end);
        set($('swap'), 'hide', end || !(p.down || Math.hypot(u.x - L.TOWER.x, u.z - L.TOWER.z) < RESPAWN.swapR)); kinds.forEach(e => set(e, 'class', e.dataset.k === p.kind ? 'on' : '')); set($('fall'), 'hide', !p.down || end); if (p.down) set($('fall').children[1], 'text', T.downBy(Math.ceil(p.respawnT)));
        const cd = UNITS[p.kind].ability.cd, heat = p.kind === 'owl', q = heat ? p.heat : 1 - p.cd / cd; bar($('ht'), q); set($('ht'), 'background', heat && (p.hot || p.heat > 0.75) ? 'var(--red)' : 'var(--amber)'); set($('hs'), 'text', heat ? T.heat : p.cd > 0 ? T.load : T.ready);
        const done = clamp(1 - p.cd / cd, 0, 1); set($('cd'), 'strokeDasharray', `${(done * 132).toFixed(0)} 132`); set($('ab'), 'class', 'ability' + (p.cd <= 0 && !p.down ? ' go' : '')); set($('ak'), 'text', inp.touch ? (p.cd > 0 ? String(Math.ceil(p.cd)) : T.ability[p.kind]) : p.cd > 0 ? `${T.space} · ${Math.ceil(p.cd)} ${T.sec}` : `${T.space} · ${T.ability[p.kind]}`);
        aid(t, s, p, u, map, inp); target = urgent(t, s, p, u, map);
      } else if (t - mapT > 0.21 && !map && (!fresh || t - mapT > 0.4)) { mapT = t; drawMap(s, slot, units, power, actors.boss); }   // never in the same frame as the numbers

      if (map) L.GATES.forEach((o, i) => { const e = s.gates[i]; tag(o.x, 8, o.z, String(o.id), e.broken ? '#ff5a48' : '#ffb25a', e.broken ? 0 : e.hp / e.maxHp, 'gate', 'gate:' + i); });
      else units.forEach((o, i) => { const e = s.players[i]; if (e.down || !o.shown || i === slot || (inp.touch && o.team !== 'mate')) return; const top = o.y + (o.kind === 'owl' ? 3 : o.kind === 'wick' ? 3.4 : 4.6); if (o.team === 'mate') tag(o.x, top, o.z, e.name, 'var(--cyan)', e.hp / e.maxHp); else { const [px, py] = at(o.x, top, o.z), m = inp.mouse; if (Math.hypot(px - m.x, py - m.y) < 70) tag(o.x, top, o.z, e.name, '#fff', e.hp / e.maxHp); } });
      for (const o of actors.foes.values()) if (o.G.parent && (o.hp < 1 || o.type === 'boss') && !map) { if (o.type === 'boss') bossTag(o); else tag(o.x, 4, o.z, '', '#ff5a48', o.hp); }
      for (const o of pings) { const a = t - o.t; if (a < 4) tag(o.x, 9 + Math.min(1, a * 6) * 1.5, o.z, `${o.n} · ${T.ping[o.k - 1]}`, o.k <= 2 ? '#ff5a48' : '#39cdea', -1, 'big', o.k === 1 ? `at:${o.x.toFixed(0)},${o.z.toFixed(0)}` : ''); }
      for (let i = used; i < tags.length; i++) hide(tags[i].e, true);

      const out = p.down || s.phase === 'dawn' || s.phase === 'lost' || map, best = target;
      const [sx, sy] = at(u.x, u.y, u.z), loose = inp.cam.detached && !map, away = loose && (v.z > 1 || sx < 0 || sy < 0 || sx > stage.W || sy > stage.H); hide($('back'), !loose); edge($('self'), u.x, u.z, T.self(T.kind[p.kind], Math.round(Math.hypot(u.x - stage.rig.x, u.z - stage.rig.z))), away);   // the picture has been dragged away
      link($('self'), 'self'); if (best >= 0) link($('sos'), 'gate:' + best); link($('home'), 'gate:' + p.gate); const o = L.GATES[best < 0 ? 0 : best], h = L.GATES[p.gate], hd = Math.hypot(h.x - u.x, h.z - u.z); edge($('sos'), o.x, o.z, T.toGate(o.id, Math.round(Math.hypot(o.x - u.x, o.z - u.z))), !out && best >= 0 && best !== p.gate); edge($('home'), h.x, h.z, T.mine(h.id, Math.round(hd)), !out && hd > 60 && !away && (best < 0 || best === p.gate || s.phase !== 'wave'));
    },
  };
}
