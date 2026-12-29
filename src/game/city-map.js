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
export function drawCityMap(g, mm, css, { s, me, units, power, boss, beasts, pings, now, ruins }) {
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
  L.GATES.forEach((q, i) => { const e = s.gates[i], hp = e.hp / e.maxHp, low = hp < GATE.low, big = q.line === 0, N = (big ? 24 : 12) * u, T = (big ? 6 : 3.4) * u; g.save(); g.translate(q.x, q.z); g.rotate(Math.atan2(q.d[1], q.d[0]) + Math.PI / 2);
    const bar = (f, c) => { g.fillStyle = c; g.fillRect(-N / 2, -T / 2, N * f, T); }; if (!e.broken) { bar(1, '#040608'); bar(Math.max(0.08, hp), low ? '#ff4a26' : big ? '#e9e2d0' : '#a9a69b'); } else { const r = (big ? 7 : 4) * u; g.strokeStyle = '#ff4a26'; g.lineWidth = (big ? 3.5 : 2.2) * u; g.beginPath(); g.moveTo(-r, -r); g.lineTo(r, r); g.moveTo(r, -r); g.lineTo(-r, r); g.stroke(); }
    if (e.hot && Math.sin(now * 7) > -0.2) { g.strokeStyle = '#ff4a26'; g.lineWidth = 2.5 * u; g.strokeRect(-14 * u, -14 * u, 28 * u, 28 * u); } g.restore(); });
  drawPosts(g, s, u); drawRuins(g, ruins); drawSupport(g, s, u, now); const B = Q.B, cx = x => clamp(x, B.x0, B.x1), cz = z => clamp(z, B.z0, B.z1), dot = (x, z, r, c) => { g.fillStyle = c; g.strokeStyle = '#040608'; g.lineWidth = 2 * u; g.beginPath(); g.arc(cx(x), cz(z), r * u, 0, 7); g.fill(); g.stroke(); }, ring = (x, z, r, c, w) => { g.strokeStyle = c; g.lineWidth = w * u; g.beginPath(); g.arc(cx(x), cz(z), r * u, 0, 7); g.stroke(); };
  L.depots.forEach((d, i) => { if (d.air !== (s.players[me].kind === 'owl')) return; const on = s.depots[i]?.on ?? true, r = (on ? 9 : 6.5) * u; g.fillStyle = on ? '#e9e2d0' : '#5d5f60'; g.strokeStyle = '#040608'; g.lineWidth = 2.2 * u; g.beginPath(); g.moveTo(d.x, d.z - r); g.lineTo(d.x + r, d.z); g.lineTo(d.x, d.z + r); g.lineTo(d.x - r, d.z); g.closePath(); g.fill(); g.stroke(); }); for (const o of s.crates ?? []) { const r = 4.5 * u; g.fillStyle = '#ffb25a'; g.strokeStyle = '#040608'; g.lineWidth = 1.8 * u; g.beginPath(); g.rect(o.x - r, o.z - r, r * 2, r * 2); g.fill(); g.stroke(); }
  units.forEach((o, i) => { if (i !== me && !s.players[i].down) dot(o.x, o.z, 4.6, o.team === 'mate' ? '#39cdea' : '#e9e2d0'); }); const m = units[me]; dot(m.x, m.z, 7.5, '#ff8a2e'); ring(m.x, m.z, 14, '#ff8a2e', 2);
  if (beasts) { g.fillStyle = '#ff4a26'; for (const o of beasts.values()) if (o.type !== 'siege') { const r = (o.type === 'dog' ? 1.8 : 3.2) * u; g.fillRect(cx(o.x) - r, cz(o.z) - r, r * 2, r * 2); } }
  if (boss) { dot(boss.x, boss.z, 10, '#ff5a14'); ring(boss.x, boss.z, 14 + 6 * Math.sin(now * 5), '#ff5a14', 2); }
  for (const p of pings) { const t = (now - p.t) / 3; if (t < 1) { g.globalAlpha = 1 - t; ring(p.x, p.z, 8 + 26 * (t * 3 % 1), p.k === 1 || p.k === 2 ? '#ff4a26' : '#39cdea', 3); g.globalAlpha = 1; } }
}
