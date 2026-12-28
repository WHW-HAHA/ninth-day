// The 30-player district, about 400 x 400 m.
// ?view=pano|gate|tower|top   ?state=start (everything held) or battle (north-east has fallen)
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Builder, rng } from './builder.js';
import { STYLES } from './styles.js';
import { roof, rubble, lamp, tree, sandbags, car } from './city.js';
import { crawler, rocketTruck, duster, soldiers, boss, hordeMeshes } from './units.js';
import { VOL, lightVolume, streaks } from './lite.js';
import { M, N3, vol, addParts, blast, fire, muzzle, trail, cone, rain, stage } from './night.js';

const Q = new URLSearchParams(location.search), P = STYLES.A.pal;
const VIEWS = {
  pano: { pos: [-222, 232, 292], look: [0, 0, 14], fov: 38, fog: 0.00105, exposure: 1.75, beam: 0.62 },
  gate: { pos: [-13, 40, -128], look: [3, 0, -188], fov: 38, fog: 0.005, exposure: 1.4, beam: 0.62 },
  tower: { pos: [-52, 33, 47], look: [7, 17, -8], fov: 52, fog: 0.0036, exposure: 1.45, beam: 2.75 },
  top: { pos: [0, 800, 0], look: [0, 0, 0], up: [0, 0, -1], fov: 32, fog: 0, exposure: 1.9, vignette: 0.2 },
};
const VKEY = VIEWS[Q.get('view')] ? Q.get('view') : 'pano', view = VIEWS[VKEY], START = (Q.get('state') ?? (VKEY === 'top' ? 'start' : 'battle')) === 'start';
Object.assign(VOL, { min: [-216, 0, -216], size: [432, 20, 432], cell: 2 });

/* ---------------- plan ---------------- */
const RV = [[-140, 5], [-62, 6], [0, 9], [70, 6], [142, 5]], RH = [[-145, 5], [-70, 6], [0, 9], [72, 6]];      // roads: centre, half width
const EDGE = 204, CANAL = [117, 141], R = rng(30303);
const fallen = (x, z) => !START && x > 76 && z < -9;
const GATES = [                                                                                             // position of the barricade, direction the horde comes from
  { x: -62, z: -184, d: [0, -1] }, { x: 0, z: -184, d: [0, -1] }, { x: 70, z: -184, d: [0, -1] }, { x: 184, z: -70, d: [1, 0] }, { x: 184, z: 0, d: [1, 0] }, { x: 184, z: 72, d: [1, 0] },
  { x: 70, z: 144, d: [0, 1] }, { x: -62, z: 144, d: [0, 1] }, { x: -184, z: 72, d: [-1, 0] }, { x: -184, z: 0, d: [-1, 0] },
];
const MID = [[-62, -70], [0, -70], [70, -70], [70, 0], [70, 72], [0, 72], [-62, 72], [-62, 0]];
const BLOCKED = [[-140, -196, 0], [142, -196, 0], [-196, -145, 1], [196, -145, 1], [-196, -70, 1]];

const { renderer, scene, camera, composer } = stage(view);
const controls = new OrbitControls(camera, renderer.domElement); controls.target.set(...view.look); controls.maxPolarAngle = 1.5; if (VKEY === 'top') controls.enabled = false; else controls.update();
const b = new Builder(), U = new Builder({ ball: 'ball1' }), lamps = [], darkLamps = [], buildings = [];

/* ---------------- ground ---------------- */
b.box('ground', P.asphalt, 0, -0.5, (CANAL[0] - 400) / 2, 800, 0.5, CANAL[0] + 400); b.box('ground', P.asphalt, 0, -0.5, (CANAL[1] + 400) / 2, 800, 0.5, 400 - CANAL[1]);
b.box('water', '#1c2c34', 0, -3.2, (CANAL[0] + CANAL[1]) / 2, 800, 0.4, CANAL[1] - CANAL[0]);
for (const z of CANAL) { b.box('wall', P.concrete, 0, -3.2, z, 800, 3.4, 0.8); for (const [x0, x1] of [[-400, -68], [-56, 64], [76, 400]]) { b.box('wall', P.trim, (x0 + x1) / 2, 0.2, z, x1 - x0, 0.75, 0.5); } }
const spans = (roads, lo, hi) => { const o = []; let a = lo; for (const [c, w] of roads) { o.push([a, c - w]); a = c + w; } o.push([a, hi]); return o; };
const BX = spans(RV, -EDGE, EDGE), BZ = [...spans(RH, -EDGE, EDGE).slice(0, 4), [78, 116]];
for (const [x0, x1] of BX) for (const [z0, z1] of BZ) { const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, plaza = x0 > -60 && x1 < 66 && z0 > -66 && z1 < 68; b.box('ground', P.curb, cx, 0, cz, w, 0.17, d); b.box('ground', plaza ? P.paving : P.side, cx, 0.02, cz, w - 0.5, 0.17, d - 0.5); }
for (const [c, w] of RV) for (let z = -EDGE; z < 112; z += 6) if (!RH.some(([h, k]) => Math.abs(z - h) < k + 5)) { b.box('ground', P.lane, c, 0, z, 0.18, 0.02, 2.6); if (w > 8) for (const s of [-1, 1]) b.box('ground', P.lane, c + s * 4.5, 0, z, 0.14, 0.02, 2.6); }
for (const [c, w] of RH) for (let x = -EDGE; x < EDGE; x += 6) if (!RV.some(([h, k]) => Math.abs(x - h) < k + 5)) { b.box('ground', P.lane, x, 0, c, 2.6, 0.02, 0.18); if (w > 8) for (const s of [-1, 1]) b.box('ground', P.lane, x, 0, c + s * 4.5, 2.6, 0.02, 0.14); }
for (const [vx, vw] of RV) for (const [hz, hw] of RH) for (const s of [-1, 1]) { for (let i = -vw + 1; i < vw; i += 1.1) b.box('ground', P.lane, vx + i, 0, hz + s * (hw + 2), 0.5, 0.022, 2.4); for (let i = -hw + 1; i < hw; i += 1.1) b.box('ground', P.lane, vx + s * (vw + 2), 0, hz + i, 2.4, 0.022, 0.5); }
// bridges
for (const x of [-62, 70]) { b.box('ground', P.asphalt, x, -0.6, 129, 13, 0.65, 26); for (const s of [-1, 1]) { b.box('wall', P.trim, x + s * 6.3, 0, 129, 0.6, 1.1, 27); b.box('wall', P.concrete, x, -3, 129 + s * 5, 12, 2.5, 1.6); for (const z of [117, 141]) { b.box('wall', P.trim, x + s * 6.3, 0, z, 1.3, 2.6, 1.3); b.add('glow', 'ball', fallen(x, z) ? P.dark : P.lamp, x + s * 6.3, 3, z, 0.8, 0.8, 0.8); lamps.push([x + s * 6.3, 3, z]); } } }

/* ---------------- buildings: all edges on a 3 m grid so the wall shader's windows never get cut ---------------- */
const up3 = v => Math.ceil(v / 3) * 3, dn3 = v => Math.floor(v / 3) * 3;
function house(x0, x1, z0, z1, floors, o = {}) {
  const h = floors * 3.2, dark = o.dark ?? fallen((x0 + x1) / 2, (z0 + z1) / 2), w = x1 - x0, d = z1 - z0;
  b.push((x0 + x1) / 2, 0, (z0 + z1) / 2); b.box(dark ? 'facadeDark' : 'facade', o.col ?? R.pick(P.walls), 0, 0, 0, w, h, d); b.box('wall', P.trim, 0, 3.15, 0, w + 0.5, 0.2, d + 0.5);
  if (o.plain) { b.box('wall', P.roof, 0, h, 0, w, 0.4, d); } else {
    roof(b, P, R, w, d, h);
    if (floors > 7) { b.box(dark ? 'facadeDark' : 'facade', P.walls[4], 0, h, 0, dn3(w * 0.5), 6.4, dn3(d * 0.5)); b.box('metal', P.dark, 0, h + 6.4, 0, 0.2, 9, 0.2); if (!dark) b.add('glow', 'ball', '#ff3020', 0, h + 15.4, 0, 0.7, 0.7, 0.7); }
    for (let i = 0; i < 4; i++) if (R() < 0.6) { const s = i % 2 ? 1 : -1, len = i < 2 ? w : d, u = (Math.floor(R() * (len / 3 - 2)) + 1.5) * 3 - len / 2, col = R.pick(P.awning), n = 8; b.push(i < 2 ? u : s * w / 2, 0, i < 2 ? s * d / 2 : u, i < 2 ? (s > 0 ? 0 : Math.PI) : s * Math.PI / 2); for (let k = 0; k < n; k++) b.box('cloth', k % 2 ? col : P.white, (k - n / 2 + 0.5) * 0.66, 2.7, 0.8, 0.66, 0.09, 1.7, 0, 0.32); b.pop(); }
    const sign = R() < 0.3, s = R() < 0.5 ? -1 : 1, neon = R.pick(P.neon);            // always draw the same numbers, lit or dark
    if (!dark && sign) { b.box('metal', P.dark, s * w / 2, 4.5, d / 2 + 0.7, 0.4, Math.min(h - 5, 9), 1.4); b.box('glow', neon, s * w / 2, 4.8, d / 2 + 0.7, 0.52, Math.min(h - 5.6, 8.4), 1.0); }
  }
  b.pop(); if (!o.outside) buildings.push([x0, x1, z0, z1, floors]);
}
const PARK = [4, 3], SQUARE = [0, 1];                                                                         // block indices left open
BX.forEach(([x0, x1], i) => BZ.forEach(([z0, z1], j) => {
  const a = up3(x0 + 3.5), c = dn3(x1 - 3.5), e = up3(z0 + 3.5), f = dn3(z1 - 3.5), W = c - a, D = f - e, mid = (i === 2 || i === 3) && (j === 2 || j === 3);
  if (i === PARK[0] && j === PARK[1]) { for (let k = 0; k < 34; k++) tree(b, P, R, R.range(x0 + 5, x1 - 5), R.range(z0 + 5, z1 - 5), R.range(1, 1.7)); return; }
  if (i === 1 && j === 1) {                                                                                  // hospital: one long building with a helipad
    house(a, c, e, e + 21, 6, { col: '#9a978c' }); house(a, a + 21, e + 21, f, 4, { col: '#9a978c' }); b.add('ground', 'cyl', '#55585a', c - 14, 0.2, f - 13, 20, 0.06, 20); b.box('ground', P.lane, c - 17, 0.27, f - 13, 1, 0.02, 8); b.box('ground', P.lane, c - 11, 0.27, f - 13, 1, 0.02, 8); b.box('ground', P.lane, c - 14, 0.27, f - 13, 6, 0.02, 1); return;
  }
  const nx = W > 36 ? 2 : 1, nz = D > 36 ? 2 : 1, wx = dn3((W - (nx - 1) * 6) / nx), wz = dn3((D - (nz - 1) * 6) / nz);
  for (let p = 0; p < nx; p++) for (let q = 0; q < nz; q++) {
    const X0 = p ? c - wx : a, Z0 = q ? f - wz : e, cx = X0 + wx / 2, cz = Z0 + wz / 2;
    if (mid && Math.hypot(cx - 2, cz) < 47) continue;
    if (!mid && R() < 0.07) { for (let k = 0; k < 7; k++) car(b, P, R, X0 + 3 + k * 3, cz + (k % 2 ? 5 : -5), k % 2 ? 0 : Math.PI, { y: 0.18 }); continue; }        // parking lot
    const near = Math.hypot(cx, cz) < 110, shrinkX = R() < 0.4 ? 3 : 0, shrinkZ = R() < 0.4 ? 3 : 0;
    house(X0, X0 + wx - shrinkX, Z0, Z0 + wz - shrinkZ, near ? 4 + Math.floor(R() * 5) : R() < 0.1 ? 9 : 3 + Math.floor(R() * 3));
  }
}));
// the rest of the world: black silhouettes beyond the barricades
const outerCols = [[-400, -330], [-320, -270], [-260, -211], ...BX.map(([a, c]) => [a + 2, c - 2]), [211, 260], [270, 320], [330, 400]], outerRows = [[-400, -340], [-330, -275], [-265, -211], ...BZ.slice(0, 4).map(([a, c]) => [a + 2, c - 2]), [82, 112], [152, 205], [215, 270], [280, 340]];
for (const [x0, x1] of outerCols) for (const [z0, z1] of outerRows) { if (x0 > -EDGE - 1 && x1 < EDGE + 1 && z0 > -EDGE - 1 && z1 < 116) continue; const mx = up3((x0 + x1) / 2); house(up3(x0), mx - 3, up3(z0), dn3(z1), z0 > 140 ? 2 : 3 + Math.floor(R() * 4), { dark: true, plain: true, outside: true }); house(mx + 3, dn3(x1), up3(z0), dn3(z1), z0 > 140 ? 2 : 3 + Math.floor(R() * 5), { dark: true, plain: true, outside: true }); }

/* ---------------- the lighthouse: lose it and the match is over ---------------- */
b.push(2, 0.18, 0); b.add('wall', 'cyl', P.concrete, 0, 0, 0, 26, 0.6, 26); b.add('wall', 'cyl', P.trim, 0, 0.6, 0, 20, 0.6, 20); b.box('facade', '#8a8170', 0, 0, 0, 12, 9.6, 12); b.pop();
b.push(2, 9.8, 0); b.box('wall', P.trim, 0, 0, 0, 13, 0.6, 13);
for (let i = 0; i < 7; i++) { const w = 7.6 - i * 0.55; b.add('tower', 'cyl', i % 2 ? '#a34632' : '#b9b2a2', 0, 0.6 + i * 4, 0, w, 4, w); }
b.add('metal', 'cyl', P.dark, 0, 28.6, 0, 7, 0.4, 7); b.add('metal', 'ring', P.dark, 0, 29.9, 0, 6.8, 1, 6.8); b.add('glow', 'cyl', '#fff2d0', 0, 29, 0, 3, 3.4, 3); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.box('metal', P.dark, Math.cos(a) * 1.8, 29, Math.sin(a) * 1.8, 0.16, 3.4, 0.16); } b.add('tower', 'cone', '#a34632', 0, 32.4, 0, 5, 2.6, 5); b.pop();
const BEACON = [2, 40.6, 0];
for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; if (Math.abs(Math.cos(a)) > 0.94 || Math.abs(Math.sin(a)) > 0.94) continue; tree(b, P, R, 2 + Math.cos(a) * 25, Math.sin(a) * 25, 1.1); }

/* ---------------- lamps, wrecks, walls ---------------- */
const nearRoad = (v, roads, pad) => roads.some(([c, w]) => Math.abs(v - c) < w + pad);
const putLamp = (x, z, ry) => { const out = fallen(x, z); lamp(b, P, x, z, ry, !out, out ? darkLamps : lamps); };
for (const [c, w] of RV) for (let z = -190, k = 0; z < 112; z += 27, k++) if (!nearRoad(z, RH, 3)) { const s = k % 2 ? 1 : -1; putLamp(c + s * (w + 0.8), z, -s * Math.PI / 2); }
for (const [c, w] of RH) for (let x = -190, k = 0; x < 195; x += 27, k++) if (!nearRoad(x, RV, 3)) { const s = k % 2 ? 1 : -1; putLamp(x, c + s * (w + 0.8), s > 0 ? Math.PI : 0); }
for (let x = -190; x < 195; x += 22) if (!nearRoad(x, RV, 2)) putLamp(x, 115, Math.PI);
for (let i = 0; i < 120; i++) { const v = R() < 0.5, [c, w] = R.pick(v ? RV : RH), t = R.range(-198, v ? 108 : 198), o = R.pick([-1, 1]) * (w - 1.3); if (nearRoad(t, v ? RH : RV, 6) || GATES.some(g => Math.hypot((v ? c : t) - g.x, (v ? t : c) - g.z) < 26)) continue; car(b, P, R, v ? c + o : t, v ? t : c + o, (v ? 0 : Math.PI / 2) + R.range(-.1, .1)); }
for (const [x, z, side] of BLOCKED) for (let i = -2; i <= 2; i++) for (let k = 0; k < (Math.abs(i) < 2 ? 2 : 1); k++) b.box('metal', R.pick(['#7a3326', '#2f5a66', '#8a6a2c', '#54585a']), x + (side ? 0 : i * 2.7), k * 2.6, z + (side ? i * 2.7 : 0), side ? 6.1 : 2.6, 2.5, side ? 2.6 : 6.1, R.range(-.06, .06));
if (!START) { const RB = rng(5); rubble(b, P, RB, 100, -30, 9, 160, 3); rubble(b, P, RB, 78, -100, 8, 120, 2); }

/* ---------------- 30 players ---------------- */
const TEAM = { me: '#ff7a1a', mate: '#19c3e6', other: '#d9dde0' }, players = [], squadMen = [], KIT = [['tank', 'truck', 'squad'], ['tank', 'squad', 'heli'], ['tank', 'squad', 'truck'], ['squad', 'tank', 'heli'], ['tank', 'tank', 'squad']];
const posts = GATES.map((g, i) => { const lost = !START && (i === 2 || i === 3); return lost ? (i === 2 ? { ...g, x: 62, z: -78, d: [1, 0], lost } : { ...g, x: 84, z: 0, d: [0.35, -0.94], lost }) : g; });
posts.forEach((g, i) => {
  const [dx, dz] = g.d, ry = Math.atan2(dx, dz), sx = -dz, sz = dx, half = i === 1 || i === 4 || i === 9 ? 9 : 6, at = (f, s) => [g.x + dx * f + sx * s, g.z + dz * f + sz * s];
  for (const s of half > 7 ? [-6.4, 0, 6.4] : [-3.4, 3.4]) { const [x, z] = at(4 + Math.abs(s) * 0.12, s); sandbags(b, P, R, x, z, ry, 6, 3); }
  for (const s of [-1, 1]) { const [x, z] = at(5, s * (half + 1)); b.push(x, 0, z, ry); b.add('wall', 'hull', P.barrier[0], 0, 0, 0, 2.8, 1.05, 0.75); b.box('wall', P.barrier[1], 0, 0.55, 0.27, 2.2, 0.2, 0.16, 0, -0.1); b.pop(); const [lx, lz] = at(2, s * (half + 1.6)); b.box('metal', P.dark, lx, 0, lz, 0.18, 6, 0.18); b.box('glow', '#e6f1ff', lx + dx * 0.3, 5.7, lz + dz * 0.3, 0.9, 0.55, 0.9, ry); g.flood = [...(g.flood ?? []), [lx + dx, 6, lz + dz]]; }
  KIT[i % 5].forEach((kind, k) => {
    const team = i === 1 ? (k === 0 ? TEAM.me : TEAM.mate) : TEAM.other, off = [0, half * 0.62, -half * 0.62][k], [x, z] = at(kind === 'tank' ? (k ? -9 : -2.5) : kind === 'truck' ? -19 : kind === 'heli' ? -7 : -1.5, kind === 'heli' ? off * 1.9 : kind === 'tank' && !k ? 0 : off);
    players.push({ n: players.length + 1, gate: i + 1, kind, x, z, me: team === TEAM.me, mate: team === TEAM.mate });
    if (kind === 'tank') { crawler(U, P, team, x, z, ry, 0); U.add('glowp', 'ringthin', team, x, 0.26, z, 10.5, 1.4, 10.5); }
    if (kind === 'truck') { rocketTruck(U, P, team, x, z, ry); U.add('glowp', 'ringthin', team, x, 0.26, z, 10.5, 1.4, 10.5); }
    if (kind === 'heli') { duster(U, P, team, x, 15, z, ry, 0.14); }
    if (kind === 'squad') { for (let m = 0; m < 6; m++) { const [mx, mz] = at(1.6 - (m % 2) * 1.8, off + (m - 2.5) * 1.05); squadMen.push({ x: mx, z: mz, ry: ry + R.range(-.15, .15), kneel: m % 2 === 0, team }); } U.add('glowp', 'ringthin', team, x, 0.26, z, 8, 1.4, 8); }
  });
});
soldiers(U, P, squadMen);

/* ---------------- horde ---------------- */
const lists = Array.from({ length: 15 }, () => []), free = (x, z) => !buildings.some(([a, c, e, f]) => x > a - 0.5 && x < c + 0.5 && z > e - 0.5 && z < f + 0.5);
const put = (x, z, gx, gz, y = 0) => { const r = R(); lists[r < 0.1 ? 8 : r < 0.14 ? 9 : Math.floor(R() * 8)].push({ x, y, z, ry: Math.atan2(gx - x, gz - z) + R.range(-.35, .35), s: R.range(0.98, 1.2), rx: 0, rz: 0 }); };
const HOT_GATES = START ? {} : { 1: 1, 4: 0.9, 6: 0.75, 9: 0.8 };
const blasts = [];
GATES.forEach((g, i) => {
  if (!START && (i === 2 || i === 3)) return; const [dx, dz] = g.d, sx = -dz, sz = dx, half = i === 1 || i === 4 || i === 9 ? 12.5 : 6 + (g.z > 100 ? -0.6 : 3), k = HOT_GATES[i] ?? 0.42, len = START ? 70 : 125, hits = [];
  if (HOT_GATES[i]) for (const f of [20, 44]) { const s = R.range(-4, 4), B = [g.x + dx * f + sx * s, g.z + dz * f + sz * s]; hits.push(B); blasts.push([...B, f < 30 ? 0.9 : 1.15]); }
  for (let f = START ? 34 : 9; f < len; f += 0.85) for (let s = -half; s < half; s += 0.85) {
    const F = f + R.range(-.35, .35), S = s + R.range(-.35, .35), x = g.x + dx * F + sx * S, z = g.z + dz * F + sz * S, n = 0.7 + 0.45 * Math.sin(F * 0.4 + Math.sin(S) * 1.3) * Math.sin(S * 0.5 + F * 0.1);
    if (R() > k * n * Math.min(1, (F - 5) / 14) || hits.some(([a, c]) => Math.hypot(x - a, z - c) < 4) || (z > 116 && z < 142 && Math.abs(x - g.x) > 5.4)) continue; put(x, z, g.x, g.z);
  }
  if (!START) for (let n = 0; n < 60 * k; n++) { const x = g.x + dx * R.range(6, 22) + sx * R.range(-half, half) * 0.8, z = g.z + dz * R.range(6, 22) + sz * R.range(-half, half) * 0.8; lists[10 + Math.floor(R() * 3)].push({ x, y: 0.03, z, ry: R() * 6.28, s: 1.08, rx: 0, rz: 0 }); }
});
if (!START) {
  const step = 1.12; for (let x = 77; x < 250; x += step) for (let z = -250; z < -10; z += step) {
    const X = x + R.range(-.5, .5), Z = z + R.range(-.5, .5), onV = RV.some(([c, w]) => Math.abs(X - c) < w + 3.5), onH = RH.some(([c, w]) => Math.abs(Z - c) < w + 3.5); if (!onV && !onH && !(X < 204 && Z > -204 && R() < 0.35)) continue;
    const post = Math.min(Math.hypot(X - 62, Z + 78), Math.hypot(X - 84, Z)); if (post < 13 || R() > Math.min(0.62, (post - 10) / 30) * (0.65 + 0.5 * Math.sin(X * 0.21) * Math.sin(Z * 0.17 + X * 0.05)) || !free(X, Z)) continue;
    put(X, Z, Z < -50 ? 62 : 84, Z < -50 ? -78 : 0, onV || onH ? 0 : 0.18);
  }
  for (let z = -200; z < -76; z += 1) for (let x = 64; x < 77; x += 1) if (R() < Math.min(0.6, Math.hypot(x - 62, z + 78) / 40 - 0.25)) put(x + R.range(-.4, .4), z + R.range(-.4, .4), 62, -78);
  blasts.push([92, -62, 1.2], [110, -20, 1], [72, -112, 1.1]);
  boss(b, P, 124, -70, -Math.PI / 2, 1.9);
}
const horde = new THREE.Group(); hordeMeshes(horde, P, M, lists, { lite: true, eye: view.pos }); scene.add(horde);
addParts(scene, b, false); addParts(scene, U, true);

/* ---------------- light ---------------- */
const baked = lamps.map(p => ({ p, c: '#ff9d45', k: p[1] > 5 ? 290 : 90, r: 34, ...(p[1] > 5 ? { to: [p[0], 0, p[2]], ang: 1.2, pen: 0.7 } : {}) }));
posts.forEach(g => g.flood.forEach(p => baked.push({ p, c: '#dfeaff', k: 1500, r: 60, to: [p[0] + g.d[0] * 20, 0, p[2] + g.d[1] * 20], ang: 0.75, pen: 0.6 })));
for (const [x, z, k] of blasts) baked.push({ p: [x, 5, z], c: '#ff8a3a', k: 1500 * k, r: 60 });
baked.push({ p: [2, 14, 13], c: '#ffd9a0', k: 420, r: 60 }, { p: [2, 14, -13], c: '#ffd9a0', k: 420, r: 60 }, { p: [16, 14, 0], c: '#ffd9a0', k: 420, r: 60 }, { p: [-12, 14, 0], c: '#ffd9a0', k: 420, r: 60 });
const fires = START ? [] : [[96, -34], [150, -58], [101, -118], [176, -96], [118, -160], [88, -8], [6, -214], [206, 6], [-206, -4]]; for (const [x, z] of fires) baked.push({ p: [x, 2.6, z], c: '#ff7a2a', k: 420, r: 40 });
if (!START) baked.push({ p: [117, 17, -70], c: '#ffa030', k: 700, r: 50 });
Object.assign(vol, lightVolume(baked));
scene.background = new THREE.Color('#0a1018'); if (view.fog) scene.fog = new THREE.FogExp2('#101a26', view.fog);
scene.add(new THREE.HemisphereLight('#6f8fb5', '#1b1a1c', VKEY === 'top' ? 1.1 : 0.95));
const moon = new THREE.DirectionalLight('#8fb2e0', VKEY === 'top' ? 1.3 : 0.95); moon.position.set(170, 230, -120); moon.castShadow = true; Object.assign(moon.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 700 }); moon.shadow.mapSize.set(4096, 4096); moon.shadow.bias = -0.0005; moon.shadow.normalBias = 0.12; scene.add(moon);

const fx = new THREE.Group(); scene.add(fx);
if (VKEY !== 'top') {
  lamps.forEach(p => p[1] > 5 && cone(fx, p, [p[0], 0, p[2]], '#ff9d45', 5, 0.12));
  for (const g of posts) for (const p of g.flood) cone(fx, p, [p[0] + g.d[0] * 26, 0, p[2] + g.d[1] * 26], '#cfe2ff', 8, 0.13);
  for (const s of [1, -1]) { const a = view.beam; cone(fx, BEACON, [BEACON[0] + s * Math.cos(a) * 240, 40, BEACON[2] - s * Math.sin(a) * 240], '#ffeec4', 11, 0.34); }
  rain(fx, VKEY === 'pano' ? [-300, 260, 120, -260, 300] : [view.pos[0] - 40, view.pos[0] + 120, 60, view.pos[2] - 130, view.pos[2] + 30], VKEY === 'pano' ? 15000 : 9000, VKEY === 'pano' ? 3.2 : 1, VKEY === 'pano' ? 0.1 : 0.18);
}
for (const [x, z, k] of blasts) blast(fx, x, z, k); for (const [x, z] of fires) fire(fx, x, z, 1.5);
if (!START) {
  const t = new Builder(), RR = rng(9);
  posts.forEach((g, i) => { const [dx, dz] = g.d; if (!(HOT_GATES[i] || g.lost)) return; for (let n = 0; n < 16; n++) { const s = RR.range(-7, 7), f0 = RR.range(3, 16), a = [g.x + dx * f0 - dz * s, RR.range(0.9, 1.7), g.z + dz * f0 + dx * s], k = RR.range(3, 6), v = RR.range(-1, 1); t.bar('t', '#ffffff', a, [a[0] + dx * k - dz * v, a[1] - 0.1, a[2] + dz * k + dx * v], VKEY === 'pano' ? 0.08 : 0.022); } });
  const tm = new THREE.Mesh(t.geometry('t'), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9a3a').multiplyScalar(2.6) })); tm.layers.set(1); fx.add(tm);
  for (const p of players) { const g = posts[p.gate - 1]; if (p.kind === 'tank' && (HOT_GATES[p.gate - 1] || g.lost)) muzzle(fx, p.x + g.d[0] * 6.6, 2.8, p.z + g.d[1] * 6.6, 3.4);
    if (p.kind === 'truck') for (let n = 0; n < 3; n++) { const f = 48 + n * 16, a = [p.x, 4.5, p.z], e = [g.x + g.d[0] * f, 0, g.z + g.d[1] * f], head = [0.62, 0.78, 0.5][n], pts = []; for (let q = 0; q <= 46; q++) { const u = q / 46 * head; pts.push([a[0] + (e[0] - a[0]) * u, a[1] * (1 - u) + 4 * 24 * u * (1 - u), a[2] + (e[2] - a[2]) * u, u / head]); } trail(fx, pts); } }
}
scene.add(streaks([...lamps.map(p => ({ p, c: '#ff9d45', k: 0.55, w: 0.9, l: 3.6 })), ...lamps.filter(p => p[2] > 112).map(p => ({ p: [p[0], p[1] + 3, p[2]], c: '#ff9d45', k: 0.9, w: 1.2, l: 7 })), ...blasts.map(([x, z]) => ({ p: [x, 2.5, z], c: '#ff9a40', k: 0.9, w: 4, l: 6 })), { p: BEACON, c: '#fff0c8', k: 1.1, w: 3, l: 12 }], N3, ''));

/* ---------------- run ---------------- */
let dirty = 6, frames = 0; controls.addEventListener('change', () => { dirty = 3; });
function draw() { composer.render(); }
(function loop() { requestAnimationFrame(loop); if (dirty-- > 0) { draw(); if (++frames === 2) renderer.shadowMap.autoUpdate = false; if (frames >= 6) window.__ready ??= info(); } else dirty = 0; })();
function info() {
  const v = new THREE.Vector3(), px = (x, z) => { v.set(x, 0, z).project(camera); return [+((v.x + 1) * 50).toFixed(2), +((1 - v.y) * 50).toFixed(2)]; };
  return { buildings: buildings.length, players: players.length, horde: horde.userData.count, hordeTris: horde.userData.tris, lamps: lamps.length,
    plan: { gates: GATES.map(g => px(g.x, g.z)), mid: MID.map(m => px(...m)), centre: px(2, 0), blocked: BLOCKED.map(([x, z]) => px(x, z)), players: players.map(p => ({ ...p, at: px(p.x, p.z) })), corner: [px(-EDGE, -EDGE), px(EDGE, EDGE)] } };
}
window.__bench = n => { const g = renderer.getContext(), q = new Uint8Array(4), t = () => { g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, q); return performance.now(); }; for (let i = 0; i < 5; i++) draw(); const a = t(); for (let i = 0; i < n; i++) draw(); return (t() - a) / n; };
addEventListener('resize', () => location.reload());
const bar = document.getElementById('bar');
if (bar && Q.get('ui') !== '0') bar.innerHTML = [['pano', '全景'], ['gate', '北门'], ['tower', '灯塔广场']].map(([k, n]) => `<a class="${k === VKEY ? 'on' : ''}" href="?view=${k}">${n}</a>`).join('') + '<a style="pointer-events:none">拖动旋转 · 滚轮缩放</a>';
