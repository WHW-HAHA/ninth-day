// The small map of the two cities (C-090): blocks at their real angles instead of the squares of Block 8. Same language as the map in hud.js: a neighbourhood that is ours is a warm tile with its lamp, a lost one is black with a dull red edge.
import { layout as L } from '../shared/layout.js';
import { GATE } from '../shared/constants.js';
import { drawRuins } from './ruin.js';
import { drawSupport } from './support-view.js';
import { drawSea, seaRim } from './sea-map.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), W = 452, H = 392;
let shapes = null;
function prepare() {
  const B = seaRim(L.bounds, 48), s = Math.min((W - 14) / (B.x1 - B.x0), (H - 14) / (B.z1 - B.z0)), path = p => { const o = new Path2D(); p.forEach(([x, z], i) => (i ? o.lineTo(x, z) : o.moveTo(x, z))); o.closePath(); return o; };
  return { s, B, x: (B.x0 + B.x1) / 2, z: (B.z0 + B.z1) / 2, water: L.water.map(w => path(w.pts)), home: path(L.outline), zones: L.zones.map(z => { const o = new Path2D(); for (const b of z.blocks) if (L.blocks[b]) o.addPath(path(L.blocks[b])); return o; }) };
}
/** Heaps across streets (C-097): a short amber bar with a dark edge, ours and not for good. u: one unit of the picture in metres. */
export function drawPosts(g, s, u) { for (const o of s.posts) { const a = Math.max(o.cells.length * 1.6, 5 * u), x = Math.cos(o.dir) * a, z = -Math.sin(o.dir) * a; for (const [w, c] of [[6, '#040608'], [3, '#ffb25a']]) { g.strokeStyle = c; g.lineWidth = w * u; g.beginPath(); g.moveTo(o.x - x, o.z - z); g.lineTo(o.x + x, o.z + z); g.stroke(); } } }
/** Everything is drawn in metres of the city; u is one unit of the picture (452 wide) in metres, for things that keep their size. */
export function drawCityMap(g, mm, css, { s, me, units, power, boss, beasts, pings, now, ruins, numbers, figures }) {
  shapes ??= prepare(); const Q = shapes, dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(css * dpr), h = Math.round(w * H / W); if (mm.width !== w) { mm.width = w; mm.height = h; }
  const k = w / W * Q.s, u = 1 / Q.s; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(k, 0, 0, k, w / 2 - Q.x * k, h / 2 - Q.z * k); g.lineJoin = 'round'; g.lineCap = 'butt';
  g.fillStyle = '#17232e'; for (const p of Q.water) g.fill(p); drawSea(g, s.field); g.fillStyle = '#0a0d11'; g.fill(Q.home); g.globalAlpha = 0.5; g.fillStyle = '#17232e'; for (const p of Q.water) g.fill(p); g.globalAlpha = 1;
  L.zones.forEach((o, i) => { const z = s.zones[i], v = z.dark ? 0 : clamp(power[i], 0, 1), p = Q.zones[i];
    if (z.dark) { g.fillStyle = '#000'; g.fill(p); g.lineWidth = 1.2 * u; g.strokeStyle = '#8a2a18'; g.stroke(p); if (z.relayProgress > 0) { g.fillStyle = '#ffb25a'; g.globalAlpha = 0.6 * z.relayProgress; g.fill(p); g.globalAlpha = 1; } }
    else { const q = (0.3 + 0.7 * v) * (z.light < 0.6 ? 0.7 + 0.3 * Math.sin(now * 14) : 1); g.fillStyle = g.strokeStyle = '#ffb25a'; g.globalAlpha = (o.ring === 2 ? 0.5 : o.line === 0 ? 0.2 : 0.3) * q; g.fill(p); g.globalAlpha = 0.6 * q; g.lineWidth = 0.9 * u; g.stroke(p); g.globalAlpha = q; g.fillStyle = '#ffe2b0'; g.fillRect(o.relay[0] - 2.5 * u, o.relay[1] - 2.5 * u, 5 * u, 5 * u); g.globalAlpha = 1; } });
  g.strokeStyle = '#a9a69b'; g.lineWidth = 2.2 * u; g.stroke(Q.home);
  const { x: tx, z: tz } = L.TOWER; g.strokeStyle = '#e9e2d0';
  if (s.tower.hp > 0 && s.phase !== 'dawn') { g.lineWidth = 6 * u; for (const { a, k: b } of (s.tower.beams ?? [])) { const x = Math.sin(a), z = Math.cos(a); g.globalAlpha = 0.45 * clamp(b, 0, 1); g.beginPath(); g.moveTo(tx + x * 12 * u, tz + z * 12 * u); g.lineTo(tx + x * 230, tz + z * 230); g.stroke(); } }
  g.globalAlpha = 1; g.fillStyle = '#e9e2d0'; g.fillRect(tx - 6 * u, tz - 6 * u, 12 * u, 12 * u);
  const px = css / W * Q.s; L.GATES.forEach((q, i) => { const e = s.gates[i], hp = e.hp / e.maxHp, low = hp < GATE.low, big = q.line === 0, N = (big ? 24 : 12) * u, T = (big ? 6 : 3.4) * u; g.save(); g.translate(q.x, q.z); g.rotate(Math.atan2(q.d[1], q.d[0]) + Math.PI / 2);
    const bar = (f, c) => { g.fillStyle = c; g.fillRect(-N / 2, -T / 2, N * f, T); }; if (!e.broken) { bar(1, '#040608'); bar(Math.max(0.08, hp), low ? '#ff4a26' : big ? '#e9e2d0' : '#a9a69b'); } else if (!numbers.some(o => o.i === i)) { const r = big ? Math.max(7 * u, 3.6 / px) : 4 * u; g.strokeStyle = '#ff4a26'; g.lineWidth = (big ? 3.5 : 2.2) * u; g.beginPath(); g.moveTo(-r, -r); g.lineTo(r, r); g.moveTo(r, -r); g.lineTo(-r, r); g.stroke(); }
    g.restore(); });
  drawPosts(g, s, u); drawRuins(g, ruins); drawSupport(g, s, u, now); const B = Q.B, cx = x => clamp(x, B.x0, B.x1), cz = z => clamp(z, B.z0, B.z1), dot = (x, z, r, c) => { g.fillStyle = c; g.strokeStyle = '#040608'; g.lineWidth = 2 * u; g.beginPath(); g.arc(cx(x), cz(z), r * u, 0, 7); g.fill(); g.stroke(); }, ring = (x, z, r, c, w) => { g.strokeStyle = c; g.lineWidth = w * u; g.beginPath(); g.arc(cx(x), cz(z), r * u, 0, 7); g.stroke(); };
  L.depots.forEach((d, i) => { if (d.air !== (s.players[me].kind === 'owl')) return; const on = s.depots[i]?.on ?? true, r = (on ? 9 : 6.5) * u; g.fillStyle = on ? '#e9e2d0' : '#5d5f60'; g.strokeStyle = '#040608'; g.lineWidth = 2.2 * u; g.beginPath(); g.moveTo(d.x, d.z - r); g.lineTo(d.x + r, d.z); g.lineTo(d.x, d.z + r); g.lineTo(d.x - r, d.z); g.closePath(); g.fill(); g.stroke(); }); for (const o of s.crates ?? []) { const r = 4.5 * u; g.fillStyle = '#ffb25a'; g.strokeStyle = '#040608'; g.lineWidth = 1.8 * u; g.beginPath(); g.rect(o.x - r, o.z - r, r * 2, r * 2); g.fill(); g.stroke(); }
  units.forEach((o, i) => { if (i !== me && !s.players[i].down) dot(o.x, o.z, 4.6, o.team === 'mate' ? '#d8cfb8' : '#8f9296'); }); const m = units[me]; dot(m.x, m.z, 7.5, '#ffb25a'); ring(m.x, m.z, 14, '#040608', 5); ring(m.x, m.z, 14, '#ffb25a', 2);      // mine: the amber of my number, with a dark edge against the amber blocks (ART-162)
  if (beasts) { g.fillStyle = '#ff4a26'; for (const o of beasts.values()) if (o.type !== 'siege') { const r = (o.type === 'dog' ? 1.8 : 3.2) * u; g.fillRect(cx(o.x) - r, cz(o.z) - r, r * 2, r * 2); } }
  if (boss) { dot(boss.x, boss.z, 10, '#ff5a14'); ring(boss.x, boss.z, 14 + 6 * Math.sin(now * 5), '#ff5a14', 2); }
  for (const p of pings) { const t = (now - p.t) / 3; if (t < 1) { g.globalAlpha = 1 - t; ring(p.x, p.z, 8 + 26 * (t * 3 % 1), p.k === 1 || p.k === 2 ? '#ff4a26' : '#d8cfb8', 3); g.globalAlpha = 1; } }
  drawNumbers(g, css, css * H / W, dpr, (x, z) => [css / 2 + (x - Q.x) * px, css * H / W / 2 + (z - Q.z) * px], numbers, figures);
}
/** The numbers of the outer gates, drawn last and in pixels of the page (hud.js says what they mean). They stand outside the wall. Where two would touch, the lesser one moves along the wall away from the other; the figures never get smaller (ART-162).
    at(x, z): where a place of the city is on this picture. list: { i, no, own, hot, next, broken }. f: height of the figures. spot(gate): where the gate itself is drawn, if not where it stands. */
const RED = '#ff4a26', INK = '#040608'; let laid = null, laidFor = '';
export function drawNumbers(g, w, h, dpr, at, list, f, spot = q => [q.x, q.z]) {
  g.setTransform(dpr, 0, 0, dpr, 0, 0); const k = w / W, r = Math.max(7 * k, 3.6), key = [w, f, ...list.map(o => o.no + +o.own + +o.hot + +o.next + +o.broken)].join(); if (key !== laidFor) { laidFor = key; laid = lay(w, h, r, at, list, f, spot); }
  for (const p of laid) { const { o, x, y } = p, pw = f * 1.24, ph = f * 1.12, l = x - pw / 2, t = y - ph / 2, both = o.hot && o.next, m = both ? 3.5 : o.next ? 1.5 : 0;
    g.fillStyle = 'rgb(4 6 8/.92)'; g.fillRect(l - m - 1, t - m - 1, pw + 2 * m + 2, ph + 2 * m + 2 + (o.own ? 4 : 0)); if (o.hot) { g.fillStyle = RED; g.fillRect(l, t, pw, ph); }
    if (o.next) { const e = both ? 2.75 : 0.75; g.strokeStyle = RED; g.lineWidth = 1.5; g.strokeRect(l - e, t - e, pw + 2 * e, ph + 2 * e); } if (o.own) { g.fillStyle = '#ffb25a'; g.fillRect(l - m, t + ph + m + 1.5, pw + 2 * m, 2); }
    g.globalAlpha = o.broken && !o.hot ? 0.55 : 1; g.fillStyle = o.hot ? INK : o.own ? '#ffb25a' : '#e9e2d0'; g.font = `700 ${f}px "LS Cond","Bahnschrift","Arial Narrow",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(o.no, x, y + f * 0.355); g.globalAlpha = 1;
    if (p.cross) { const [a, b] = p.cross; g.fillStyle = 'rgb(4 6 8/.92)'; g.fillRect(a - r - 1.5, b - r - 1.5, 2 * r + 3, 2 * r + 3); g.strokeStyle = RED; g.lineWidth = Math.max(1.8, 3.5 * k); g.beginPath(); g.moveTo(a - r, b - r); g.lineTo(a + r, b + r); g.moveTo(a + r, b - r); g.lineTo(a - r, b + r); g.stroke(); } }
}
/** For the test (tools/hud-check.mjs): the plates as they lie, left, top, right, bottom. */
export const numberBoxes = () => (laid ?? []).map(p => ({ no: p.o.no, own: p.o.own, hot: p.o.hot, box: [p.x - p.a, p.y - p.b, p.x + p.a, p.y + p.b + p.c], cross: p.cross ?? null }));
function lay(w, h, r, at, list, f, spot) {
  const out = [], rank = o => (o.own ? 4 : 0) + (o.hot ? 3 : 0) + (o.next ? 2 : 0) + (o.broken ? 0 : 1), hit = (p, x, y) => out.some(q => Math.abs(q.x - x) < q.a + p.a + 1 && y - p.b < q.y + q.b + q.c + 1 && q.y - q.b < y + p.b + p.c + 1), clampX = (p, x) => Math.min(w - p.a, Math.max(p.a, x)), clampY = (p, y) => Math.min(h - p.b - p.c, Math.max(p.b, y));
  for (const o of [...list].sort((a, b) => rank(b) - rank(a))) {
    const q = L.GATES[o.i], m = o.hot && o.next ? 4.5 : o.next ? 2.5 : 1, p = { o, a: f * 0.62 + m, b: f * 0.56 + m, c: o.own ? 4 : 0 }, l = Math.hypot(...q.d) || 1, dx = q.d[0] / l, dy = q.d[1] / l, [gx, gy] = at(...spot(q)), off = 6 + Math.abs(dx) * p.a + Math.abs(dy) * p.b, X = gx + dx * off, Y = gy + dy * off - (o.own && dy < 0 ? 3 : 0); let best = null;
    seek: for (let d = 0; d <= 60; d += 1) for (const e of d ? [d, -d] : [0]) for (const n of [0, 8, 16]) { const x = clampX(p, X - dy * e - dx * n), y = clampY(p, Y + dx * e - dy * n); if (!hit(p, x, y)) { best = [x, y]; break seek; } }      // along the wall first; a little inwards where the edge of the picture leaves no room
    [p.x, p.y] = best ?? [clampX(p, X), clampY(p, Y)]; p.g = [gx, gy]; out.push(p);
  }
  for (const p of out) { if (!p.o.broken) continue;      // a gate that is written has its cross beside the number, never on the gate: there the plate and the dots of the squads covered half of it
    const free = ([x, y]) => x > r + 1 && x < w - r - 1 && y > r + 1 && y < h - r - 1 && out.every(q => q === p || Math.abs(q.x - x) > q.a + r + 1 || y - q.y > q.b + q.c + r + 1 || q.y - y > q.b + r + 1) && out.every(q => !q.cross || Math.hypot(q.cross[0] - x, q.cross[1] - y) > 2 * r + 3), sx = p.x > w / 2 ? -1 : 1, sy = p.g[1] > p.y ? 1 : -1, ax = p.a + r + 2, ay = p.b + r + 2;
    p.cross = [[p.x + sx * ax, p.y], [p.x - sx * ax, p.y], [p.x, p.y + sy * (ay + (sy > 0 ? p.c : 0))], [p.x, p.y - sy * (ay + (sy < 0 ? p.c : 0))]].find(free) ?? [clampX({ a: r + 1 }, p.x + sx * ax), p.y]; }
  return out;
}
