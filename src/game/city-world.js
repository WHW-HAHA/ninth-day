// The two cities as the match draws them (C-090): Shanghai and Tokyo built from their map (src/shared/city) with the approved kits of src/art/make. Same handles as worldSteps() in world.js, which calls this for every free map.
// How it stays cheap. Everything a house or a wall is made of goes into one material (M.wall), lit windows and rims too: their corners carry alpha 0, "this shines". Towers have their own (M.hi) because src/ruin never breaks them. Every corner knows its house, so a house in the way goes down as a whole (lower.js).
// So a tile of 160 m costs one or two draws, however much stands on it; ground, water, letters and street furniture are one mesh each.
import * as THREE from 'three';
import { Builder, rng } from '../builder.js';
import { layout as L } from '../shared/layout.js';
import { M, VOL, G, GATE0, C_TOWER, C_ON, C_OFF, CIRCUITS, bakeLights, lampCones, streaks, surface, onlyNear, QUIET } from './look.js';
import { unit, together, numbers, tint, watch, letters, WIRE } from './lower.js';
import * as X from './models.js';
import { createBank, turned } from './bank.js';
import { shared, farBank } from './world-far.js';
import * as dress from './city-dress.js';
import { bakeAsh, ASH_PAINT } from './ash-map.js';
import { wrecks } from './wrecks.js';
import { DAY, SUN } from './day.js';
import * as S from '../art/make/shanghai.js';
import { shTower, hospital } from '../art/make/shanghai-marks.js';
import { TK, pencil, machiya, station } from '../art/make/tokyo.js';
import { silentTower, torii, shrine, shotArch, zebra, camphor } from '../art/make/tokyo-land.js';
import { fortC, gateHouse, megaTower, wallBlock, skyBridge, gunTruck } from '../art/make/tokyo-fort.js';
import { strip } from '../art/make/city-ground.js';
import { Marks, loadMarkFonts, flat, onWall } from '../art/make/style-marks.js';

const { slab, slabless, beam, tris, deck, ring } = S, { sin, cos, atan2, hypot, abs, min, max, round, floor, ceil, sign, PI } = Math;
const SH = L.city === 'shanghai', T = L.TOWER, SIZE = L.size, H2 = SIZE / 2, p2 = n => String(n).padStart(2, '0'), outer = L.GATES.filter(g => g.line === 0);
if (L.free) Object.assign(VOL, { min: [-420, 0, -420], size: [840, 20, 840], cell: 2.5 });
const P = SH ? S.shanghaiPal(DAY) : TK(DAY), C = SH ? null : fortC(P);
/** One set of names for both cities, so that walls, bridges and ground are written once. */
const K = SH ? { body: P.concrete, dark: P.concreteDark, slot: P.slot, steel: P.steelDark, edge: P.edge, lamp: P.lamp, warn: P.warn, roof: P.roof, road: P.asphalt, walk: P.side, plaza: P.paving, lane: P.lane, water: DAY ? '#20333a' : '#111d28', hazard: P.hazard, win: P.win }
  : { body: P.conc, dark: P.armor, slot: P.dark, steel: P.steel, edge: C.rim, lamp: P.lamp, warn: P.towerRed, roof: P.roofF, road: P.asphalt, walk: P.lot, plaza: P.asphalt, lane: P.lane, water: DAY ? '#1d2c3c' : '#0d1a24', hazard: P.caution, win: P.win };

// who walks on it is dark, and most of a street lies in the shadow of its houses: the road is a step paler than in the kits
{ const c = new THREE.Color(K.road).multiplyScalar(DAY ? SH ? 1.2 : 0.95 : 1.35), same = K.plaza === K.road; K.road = '#' + c.getHexString(); if (same) K.plaza = K.road; }

/* ---------- where things are ---------- */
/** The street raster has 4 m steps; averaged over 2r + 1 metres the edge of the see-through cut runs straight along a street at any angle. */
function soften(a, n, r, gain = 1.35) { const l = new Uint8Array(n), k = 1 / (2 * r + 1); for (const [out, inn] of [[n, 1], [1, n]]) for (let j = 0; j < n; j++) { const at = j * out; for (let i = 0; i < n; i++) l[i] = a[at + i * inn]; let s = 0; for (let i = -r; i <= r; i++) s += l[max(0, i)]; for (let i = 0; i < n; i++) { a[at + i * inn] = min(255, s * k * gain); s += l[min(n - 1, i + r + 1)] - l[max(0, i - r)]; } } }
/** Every 255 spreads r pixels to all sides. */
// crumbs: standing patches smaller than `least` square metres are given to the cut: a shed's core left in the air says nothing.
function crumbs(a, n, least) { const seen = new Uint8Array(n * n), q = new Int32Array(n * n); for (let k = 0; k < n * n; k++) if (!seen[k] && a[k] < 128) { let h = 0, e = 1; q[0] = k; seen[k] = 1; while (h < e) { const c = q[h++], x = c % n; for (const m of [x ? c - 1 : -1, x < n - 1 ? c + 1 : -1, c - n, c + n]) if (m >= 0 && m < n * n && !seen[m] && a[m] < 128) { seen[m] = 1; q[e++] = m; } } if (e < least) for (let i = 0; i < e; i++) a[q[i]] = 255; } }
function grow(a, n, r) { const l = new Uint8Array(n); for (const [out, inn] of [[n, 1], [1, n]]) for (let j = 0; j < n; j++) { const at = j * out; let last = -1e9; for (let i = 0; i < n; i++) { if (a[at + i * inn] === 255) last = i; l[i] = i - last <= r ? 255 : 0; } last = 1e9; for (let i = n - 1; i >= 0; i--) { if (a[at + i * inn] === 255) last = i; if (last - i <= r) l[i] = 255; } for (let i = 0; i < n; i++) a[at + i * inn] = l[i]; } }
const inPoly = (x, z, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], q = p[j]; if ((a[1] > z) !== (q[1] > z) && x < (q[0] - a[0]) * (z - a[1]) / (q[1] - a[1]) + a[0]) c = !c; } return c; };
/** A polygon as rows of spans on a square raster of n cells of size s. put(row, from, to). */
function scan(p, n, s, put) { let z0 = 1e9, z1 = -1e9; for (const q of p) { z0 = min(z0, q[1]); z1 = max(z1, q[1]); } for (let j = max(0, floor((z0 + H2) / s)); j <= min(n - 1, floor((z1 + H2) / s)); j++) { const z = (j + 0.5) * s - H2, xs = []; for (let i = 0, k = p.length - 1; i < p.length; k = i++) { const a = p[i], q = p[k]; if ((a[1] > z) !== (q[1] > z)) xs.push(a[0] + (q[0] - a[0]) * (z - a[1]) / (q[1] - a[1])); } xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) { const a = max(0, round((xs[i] + H2) / s)), b = min(n, round((xs[i + 1] + H2) / s)); if (b > a) put(j, a, b); } } }
const boxOf = (b, grow = 0) => { const [nx, nz] = b.f, w = b.w / 2 + grow, d = b.d / 2 + grow; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, k]) => [b.x + nz * w * i + nx * d * k, b.z - nx * w * i + nz * d * k]); };
export const within = (b, x, z, r = 0) => { const dx = x - b.x, dz = z - b.z; return abs(dx * b.f[1] - dz * b.f[0]) < b.w / 2 + r && abs(dx * b.f[0] + dz * b.f[1]) < b.d / 2 + r; };
const KERB = 0.19; let kerb = null;
/** Pavements are 19 cm up (the big crossing of Tokyo is street). */
export function cityY(x, z) { if (!kerb) { kerb = new Uint8Array(SIZE * SIZE); L.blocks.forEach((p, i) => { if (i || SH) scan(p, SIZE, 1, (j, a, b) => kerb.fill(1, j * SIZE + a, j * SIZE + b)); }); } const i = floor(x + H2), j = floor(z + H2); return i >= 0 && j >= 0 && i < SIZE && j < SIZE && kerb[j * SIZE + i] ? KERB : 0; }
const zoneCirc = (x, z) => { const q = L.zoneAt(x, z); return q === 255 ? C_ON : q; }, wet = (x, z) => L.water.some(w => inPoly(x, z, w.pts));
let outA = null; const OUT_N = 240;
/** Metres beyond the line (day.js: outside()), from the outline of the map. Negative inside. */
function outTexture() {
  const n = OUT_N, s = SIZE / n, a = outA = new Uint8Array(n * n), inn = new Uint8Array(n * n), O = L.outline; scan(O, n, s, (j, x0, x1) => inn.fill(1, j * n + x0, j * n + x1));
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + 0.5) * s - H2, z = (j + 0.5) * s - H2; let m = 1e9; for (let k = 0; k < O.length; k++) { const p = O[k], q = O[(k + 1) % O.length], dx = q[0] - p[0], dz = q[1] - p[1], t = max(0, min(1, ((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz || 1))), ex = p[0] + dx * t - x, ez = p[1] + dz * t - z, d = ex * ex + ez * ez; if (d < m) m = d; } a[j * n + i] = max(0, min(255, 20 + (inn[j * n + i] ? -1 : 1) * Math.sqrt(m))); }
  const t = new THREE.DataTexture(a, n, n, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; G.tOut.value = t;
}
const beyond = (x, z) => { const i = max(0, min(OUT_N - 1, floor((x + H2) / 4))), j = max(0, min(OUT_N - 1, floor((z + H2) / 4))); return outA[j * OUT_N + i] - 20; };

/* ---------- from shapes to meshes ---------- */
const TILE = 160, FORT = { ground: 'wall', metal: 'wall', glass: 'wall', soft: 'wall', cloth: 'wall', tower: 'wall', facade: 'wall', water: 'wall', leaf: 'wall', wall: 'wall', glow: 'wall' }, SHINE = { glow: 1 };
/** parts: [{ b: Builder, to: material of everything in it or null (each class its own), circ: circuit or (x, z) => circuit, at: [x, z] of a tower, wire: a cable over the street }] */
function emit(scene, parts) {
  const bins = new Map(); let tris = 0;
  for (const q of parts) for (const cls in q.b.parts) {
    const { p } = q.b.parts[cls], to = q.to ?? (M[cls] ? cls : 'wall'), one = to !== 'wall' && to !== 'hi';
    for (let t = 0; t < p.length; t += 9) { const ax = p[t + 3] - p[t], ay = p[t + 4] - p[t + 1], az = p[t + 5] - p[t + 2], bx = p[t + 6] - p[t], by = p[t + 7] - p[t + 1], bz = p[t + 8] - p[t + 2]; if (to !== 'leaf' && turned(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx)) continue; const x = (p[t] + p[t + 3] + p[t + 6]) / 3, z = (p[t + 2] + p[t + 5] + p[t + 8]) / 3, k = to + (q.shade === false ? '-' : '') + (one ? '' : '/' + floor((q.at ? q.at[0] : x) / TILE + 0.5) + '/' + floor((q.at ? q.at[1] : z) / TILE + 0.5)); let a = bins.get(k); if (!a) bins.set(k, a = { to, l: [], n: 0, shade: q.shade !== false }); const last = a.l[a.l.length - 1]; if (last?.q === q && last.cls === cls) last.t.push(t); else a.l.push({ q, cls, t: [t] }); a.n++; }
  }
  // houses and walls of one material lie behind one another in one set of arrays, a tile is a stretch of it (world-far.js); everything else is a mesh of its own
  const all = [...bins.values()], sets = ['wall', 'hi'].map(k => all.filter(a => a.to === k)).filter(l => l.length).concat(all.filter(a => a.to !== 'wall' && a.to !== 'hi').map(a => [a]));
  for (const set of sets) {
    const { to } = set[0], V = set.reduce((s, a) => s + a.n * 3, 0), gp = new Float32Array(V * 3), gn = new Int8Array(V * 4), gc = new Uint16Array(V * 4), gz = to === 'ground' || to === 'water' || to === 'leaf' || to === 'soft' || to === 'metal' ? null : new Uint8Array(V), wires = [], pieces = []; let v = 0;
    for (const { l, n, shade } of set) { pieces.push({ from: v, count: n * 3, shade, name: 'city-' + to }); tris += n; for (const { q, cls, t: list } of l) { if (q.wire) wires.push([v, v + list.length * 3]); const { p, n: nn, c } = q.b.parts[cls], shine = to !== 'glow' && SHINE[cls] ? 0 : 65535;
      for (const t of list) { const z = gz ? typeof q.circ === 'function' ? q.circ((p[t] + p[t + 3] + p[t + 6]) / 3, (p[t + 2] + p[t + 5] + p[t + 8]) / 3) : q.circ ?? C_ON : 0;
        for (let k = 0; k < 3; k++, v++) { const s = t + k * 3; for (let e = 0; e < 3; e++) { gp[v * 3 + e] = p[s + e]; gn[v * 4 + e] = round(nn[s + e] * 127); gc[v * 4 + e] = min(1, c[s + e]) * 65535; } gc[v * 4 + 3] = shine; if (gz) gz[v] = z; } } } }
    const A = { position: new THREE.BufferAttribute(gp, 3), normal: new THREE.BufferAttribute(gn, 4, true), color: new THREE.BufferAttribute(gc, 4, true) }; if (gz) A.aZ = new THREE.BufferAttribute(gz, 1); if (to !== 'ground' && to !== 'water' && to !== 'leaf') { const h = numbers(gp); for (const [i, k] of wires) h.fill(WIRE, i, k); A.aH = new THREE.BufferAttribute(h, 1); if (to === 'wall' || to === 'hi') tint(gp, gc, 4, h, 1 / 65535); }
    if (to === 'wall' || to === 'hi') { shared(scene, M[to], A, pieces); continue; }
    const g = new THREE.BufferGeometry(); for (const k in A) g.setAttribute(k, A[k]); const m = new THREE.Mesh(g, M[to]); m.name = 'city-' + to; m.castShadow = set[0].shade && (to === 'tower' || to === 'leaf'); m.receiveShadow = true; if (to === 'ground') watch(m); m.matrixAutoUpdate = false; m.updateMatrix(); scene.add(m); g.computeBoundingSphere(); for (const a of Object.values(g.attributes)) a.onUpload(function () { this.array = null; });
  }
  return tris;
}
const RED = SH ? { ...P, tileGrey: P.tileRed } : null;                    // most lanes have red roofs
const LITP = DAY ? 0.38 : 0.16;                                            // share of floors with a lit window. By night the street belongs to the lamps
const NB = () => new Builder({ cyl: 'cyl6' });

/* ---------- ground ---------- */
/** Water that leaves the map runs on to the edge of the ground. */
const stretch = (p, far) => p.map(v => abs(v) >= 476 ? sign(v) * far : v);
/** The banks outside the wall, for the picture only: nobody but the crowd walks there. The map has them as one straight stroke of 140 m and the edge of the ground carries that on; here mud has silted up along them, always out into the water, never into the land, so nothing that stands on land gets wet (ART-117). */
function shore(q, far) {
  const p = q.pts.map(v => stretch(v, far)), n = p.length, s = area(p) > 0 ? 1 : -1, w = hypot(p[0][0] - p[n - 1][0], p[0][1] - p[n - 1][1]) < 40 ? 6 : 26, out = [], other = L.water.filter(o => o !== q); let run = 0;
  const put = (x, z, nx, nz) => { const o = min(1, max(0, (beyond(x, z) - 14) / 50)); let k = o && abs(x) < far && abs(z) < far && !other.some(e => inPoly(x, z, e.pts)) ? o * w * (0.42 + 0.26 * sin(run * 0.043 + 1) + 0.20 * sin(run * 0.117 + 2.6) + 0.12 * sin(run * 0.31)) : 0; out.push([x + nx * max(0, k), z + nz * max(0, k)]); };
  for (let i = 0; i < n; i++) { const a = p[i], c = p[(i + 1) % n], l = hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = -(c[1] - a[1]) / l * s, nz = (c[0] - a[0]) / l * s, rim = abs(a[0]) >= far && abs(c[0]) >= far || abs(a[1]) >= far && abs(c[1]) >= far, wild = !rim && (beyond(a[0], a[1]) > 14 || beyond(c[0], c[1]) > 14);
    if (!wild) { out.push(a); run += l; continue; } for (let t = 0; t < l;) { const x = a[0] + (c[0] - a[0]) * t / l, z = a[1] + (c[1] - a[1]) * t / l, d = min(l - t, max(9, (max(abs(x), abs(z)) - 480) * 0.12)); put(x, z, nx, nz); t += d; run += d; } }
  return out;
}
/** What is left of a big rectangle without the water, as strips between the heights at which the outline of the water changes direction. */
function dry(b, R0) {
  const water = L.water.map(w => ({ pts: shore(w, R0) })), E = water.flatMap(w => w.pts.map((p, i) => [p, w.pts[(i + 1) % w.pts.length]])), zs = new Set([-R0, R0]); for (const [a] of E) if (abs(a[1]) < R0) zs.add(a[1]);
  for (let i = 0; i < E.length; i++) for (let k = i + 1; k < E.length; k++) { const [a, c] = E[i], [p, q] = E[k]; if (max(a[0], c[0]) < min(p[0], q[0]) || max(p[0], q[0]) < min(a[0], c[0]) || max(a[1], c[1]) < min(p[1], q[1]) || max(p[1], q[1]) < min(a[1], c[1])) continue; const rx = c[0] - a[0], rz = c[1] - a[1], sx = q[0] - p[0], sz = q[1] - p[1], den = rx * sz - rz * sx; if (abs(den) < 1e-6) continue; const t = ((p[0] - a[0]) * sz - (p[1] - a[1]) * sx) / den, u = ((p[0] - a[0]) * rz - (p[1] - a[1]) * rx) / den; if (t > 0 && t < 1 && u > 0 && u < 1) zs.add(a[1] + rz * t); }
  const Z = [...zs].sort((a, c) => a - c).filter((z, i, l) => !i || z - l[i - 1] > 0.02), v = [], far = x => max(-R0, min(R0, x));
  for (let i = 0; i + 1 < Z.length; i++) { const z0 = Z[i], z1 = Z[i + 1], m = (z0 + z1) / 2, on = []; for (const w of water) { const xs = w.pts.map((p, k) => [p, w.pts[(k + 1) % w.pts.length]]).filter(([a, c]) => (a[1] > m) !== (c[1] > m)).map(([a, c]) => { const at = z => a[0] + (c[0] - a[0]) * (z - a[1]) / (c[1] - a[1]); return [at(m), at(z0), at(z1)]; }).sort((a, c) => a[0] - c[0]); for (let k = 0; k + 1 < xs.length; k += 2) on.push([xs[k], xs[k + 1]]); }
    on.sort((a, c) => a[0][0] - c[0][0]); let left = [-R0, -R0, -R0]; const put = (a, c) => { if (c[0] - a[0] < 0.01) return; v.push(far(a[1]), 0, z0, far(a[2]), 0, z1, far(c[2]), 0, z1, far(a[1]), 0, z0, far(c[2]), 0, z1, far(c[1]), 0, z0); };
    for (const [a, c] of on) { if (a[0] > left[0]) put(left, a); if (c[0] > left[0]) left = c; } put(left, [R0, R0, R0]); }
  tris(b, 'ground', K.road, v, [0, -9, 0]);
}
const area = p => p.reduce((s, a, i) => { const c = p[(i + 1) % p.length]; return s + a[0] * c[1] - c[0] * a[1]; }, 0);
function plate(b, cls, col, pts, y, y0, edge) {
  const v = pts.map(p => new THREE.Vector2(p[0], p[1])), out = []; for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(v, [])) for (const q of [i, j, k]) out.push(pts[q][0], y, pts[q][1]); tris(b, cls, col, out, [0, -99, 0]);
  if (y0 === undefined) return; const s = area(pts) > 0 ? 1 : -1, e = []; pts.forEach((a, i) => { const c = pts[(i + 1) % pts.length], nx = (c[1] - a[1]) * s, nz = -(c[0] - a[0]) * s; if (nz < -0.35 * hypot(nx, nz)) return; e.push([a, c]); }); for (const [a, c] of e) S.quad(b, cls, edge, [a[0], y0, a[1]], [c[0], y0, c[1]], [c[0], y, c[1]], [a[0], y, a[1]], [pts.reduce((q, p) => q + p[0], 0) / pts.length, 0, pts.reduce((q, p) => q + p[1], 0) / pts.length]);
}
function ground(b, w) {
  const far = 1500; dry(b, far); tris(b, 'ground', K.slot, [-far, -5, far, far, -5, far, far, -5, -far, -far, -5, far, far, -5, -far, -far, -5, -far]);
  for (const q of L.water) { const pts = shore(q, far); plate(w, 'water', K.water, pts, -3); const m = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]);
    pts.forEach((a, i) => { const c = pts[(i + 1) % pts.length]; if (abs(a[0]) >= far || abs(c[0]) >= far && abs(a[0]) >= far || L.water.some(o => o !== q && inPoly((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, o.pts))) return;      /* a canal has no walls where it has run out into the river */ tris(b, 'ground', K.dark, [a[0], -5, a[1], c[0], -5, c[1], c[0], 0, c[1], a[0], -5, a[1], c[0], 0, c[1], a[0], 0, a[1], c[0], -5, c[1], a[0], -5, a[1], c[0], 0, c[1], c[0], 0, c[1], a[0], -5, a[1], a[0], 0, a[1]]); }); }
  // roads over water: a deck with solid sides wherever a road leaves the land
  const over = []; for (const r of L.roads) { let run = null, px = 0, pz = 0; const end = () => { if (run && hypot(run[1][0] - run[0][0], run[1][1] - run[0][1]) > 1) over.push({ a: run[0], c: run[1], half: r.half }); run = null; }; for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [cx, cz] = r.pts[i + 1], n = max(1, ceil(hypot(cx - ax, cz - az))); for (let k = 0; k <= n; k++) { const x = ax + (cx - ax) * k / n, z = az + (cz - az) * k / n; if (wet(x, z)) { run ??= [[px || x, pz || z], [x, z]]; run[1] = [x, z]; } else if (run) { run[1] = [x, z]; end(); } px = x; pz = z; } } end(); }
  for (const { a, c, half } of over) { const l = hypot(c[0] - a[0], c[1] - a[1]) + 3; b.push((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, atan2(c[0] - a[0], c[1] - a[1])); slab(b, 'ground', K.dark, 0, -1.4, 0, half * 2 + 1.6, 1.38, l, K.road); for (const s of [-1, 1]) slab(b, 'ground', K.body, s * (half + 0.4), -0.6, 0, 0.8, 1.5, l); for (const s of l > 14 ? [-0.22, 0.22] : [0]) slab(b, 'ground', K.slot, 0, -5, s * l, half * 2, 3.7, 2.2); b.pop(); }
  L.blocks.forEach((p, i) => { if (i || SH) plate(b, 'ground', i ? K.walk : K.plaza, p, KERB, 0, K.body); });
  // paint: a broken middle line on the big roads, one solid line along the kerb of the widest
  for (const [i, r] of L.roads.entries()) if (r.half >= 6) { let s = i * 3.1; for (let k = 0; k + 1 < r.pts.length; k++) { const [ax, az] = r.pts[k], [cx, cz] = r.pts[k + 1], l = hypot(cx - ax, cz - az), tx = (cx - ax) / l, tz = (cz - az) / l; let t = (9 - s % 9) % 9; for (; t + 3.2 < l; t += 9) { const x = ax + tx * t, z = az + tz * t; if (beyond(x, z) < 30 && hypot(x - T.x, z - T.z) > 50) strip(b, K.lane, [[x, z], [x + tx * 3.2, z + tz * 3.2]], 0.13, 0.03, false); } s += l; } }
  for (const c of L.landmarks) for (const [a, q] of c.stripes ?? []) zebra(b, { lane: K.lane }, (a[0] + q[0]) / 2, (a[1] + q[1]) / 2, atan2(q[1] - a[1], q[0] - a[0]) - PI / 2, hypot(q[0] - a[0], q[1] - a[1]) / 2, 4, 0.03, 'ground');
}

/* ---------- houses ---------- */
const box = (b, col, x, y, z, w, h, d, top = col) => slab(b, 'wall', col, x, y, z, w, h, d, top);
/** A plain city block: dark foot, light body with ribbons of dark glass, a black crown, the taller ones stepped back towards the camera so that the terrace is seen. Everything within 40 cm of its outline. Returns its flat roofs in world coordinates, for dress.roof(). */
function plain(b, R, w, d, floors, o = {}) {
  const h = floors * 3.2, foot = floors > 4 ? 6.4 : 3.2, set = !o.even && !o.bare && floors > 4 && min(w, d) > 11 && R() < 0.6, h1 = set ? h - (floors > 7 ? 9.6 : 6.4) : h, body = o.body ?? K.body, yaw = S.yawOf(b), along = abs(cos(yaw)) > 0.7, sg = (along ? cos(yaw) : sin(yaw)) >= 0 ? 1 : -1, w2 = set && !along ? w * 0.6 : w - (set ? 2 : 0), d2 = set && along ? d * 0.6 : d - (set ? 2 : 0), ox = set && !along ? -sg * (w - w2 - 1) / 2 : 0, oz = set && along ? -sg * (d - d2 - 1) / 2 : 0, crown = o.even || R() < 0.62 ? K.slot : body, pads = [], place = (x, y, z, pw, pd) => { const [wx, wy, wz] = S.world(b, x, y, z); pads.push({ x: wx, y: wy, z: wz, w: pw, d: pd, a: yaw }); };
  ring(b, 'wall', K.dark, 0, 0, 0, w, d, foot); ring(b, 'wall', body, 0, foot, 0, w - 0.5, d - 0.5, h1); deck(b, 'wall', body, 0, h1, 0, w - 0.5, d - 0.5); if (foot) deck(b, 'wall', K.dark, 0, foot, 0, w, d);
  if (set) { ring(b, 'wall', body, ox, h1, oz, w2, d2, h); deck(b, 'wall', K.roof, 0, h1 + 0.03, 0, w - 1.6, d - 1.6); for (let y = h1 + 1; y < h - 1.6; y += 3.2) for (const e of [0, 1]) { b.push(ox, 0, oz, along ? (sg > 0 ? 0 : PI) : sg * PI / 2); S.pane(b, 'wall', K.slot, 0, y, (along ? d2 : w2) / 2 + 0.05, (along ? w2 : d2) * 0.8, 1.4); if (e && R() < LITP) S.pane(b, 'glow', K.win, 0, y + 0.1, (along ? d2 : w2) / 2 + 0.1, 4, 1.1); b.pop(); } if (along) place(0, h1 + 0.05, sg * (d / 2 - (d - d2) / 2 + 0.2), w - 1.6, d - d2 - 1.8); else place(sg * (w / 2 - (w - w2) / 2 + 0.2), h1 + 0.05, 0, w - w2 - 1.8, d - 1.6); }
  { const cw = set ? w2 + 0.2 : w - 0.3, cd = set ? d2 + 0.2 : d - 0.3; ring(b, 'wall', crown, ox, h - 1.5, oz, cw, cd, h + 0.02); deck(b, 'wall', crown, ox, h + 0.02, oz, cw, cd); deck(b, 'wall', K.roof, ox, h + 0.05, oz, cw - 1.8, cd - 1.8); place(ox, h + 0.07, oz, cw - 1.8, cd - 1.8); }
  if (w > 12 && !o.even && R() < 0.6) { const n = max(3, round((along ? w : d) / 6)), len = along ? w : d, off = (along ? d : w) / 2; b.push(0, 0, 0, along ? (sg > 0 ? 0 : PI) : sg * PI / 2); for (let k = 0; k < n; k++) box(b, K.dark, (k - (n - 1) / 2) * (len - 1.6) / (n - 1), 0, off - 0.1, 1.3, h1 - 1.4, 0.8, body); b.pop(); }
  const step = floors > 6 ? 6.4 : 3.2; for (let y = foot + 1; y < h1 - 1.6; y += step) for (let s = 0; s < 4; s++) { const len = s % 2 ? d : w, off = (s % 2 ? w : d) / 2 - 0.2; b.push(0, 0, 0, s * PI / 2); S.pane(b, 'wall', K.slot, 0, y, off, len * 0.84, 1.5); if (R() < LITP) S.pane(b, 'glow', K.win, R.range(-0.3, 0.3) * len, y + 0.15, off + 0.05, min(5, len * 0.22), 1.2); b.pop(); }
  return pads;
}
/** Shanghai: an armoured tower. Buttressed skirt, piers that run up, set back three times, a crown by its duty. It stays on its own ground. */
function bastion(b, R, W, D, h, duty) {
  const sk = 19, w = W - 5, d = D - 5, H = h - sk, y1 = sk + H * 0.6, y2 = sk + H * 0.82, BODY = K.body, zf = d / 2; box(b, K.dark, 0, 0, 0, W - 1, sk, D - 1);
  for (let s = 0; s < 4; s++) { const len = s % 2 ? D : W, off = (s % 2 ? W : D) / 2, n = max(2, round(len / 9)); b.push(0, 0, 0, s * PI / 2); for (let k = 0; k < n; k++) beam(b, 'wall', BODY, [(k - (n - 1) / 2) * len / n, 0, off - 1], [(k - (n - 1) / 2) * len / n, sk + 8, off - 2.8], 2.4, 2.2, 1.8, 1.8); slabless(b, 'glow', K.edge, 0, sk + 0.1, off - 0.6, len - 1, 0.35, 0.3); b.pop(); }
  const tiers = [[w, d, sk, y1], [w * 0.8, d * 0.8, y1, y2], [w * 0.55, d * 0.6, y2, h]];
  for (const [tw, td, a, c] of tiers) { box(b, BODY, 0, a, 0, tw, c - a, td, K.roof); box(b, K.dark, 0, c - 1.2, 0, tw + 0.8, 1.2, td + 0.8, K.roof); for (const s of [-1, 1]) { slabless(b, 'glow', K.edge, 0, c, s * (td / 2 + 0.4), tw + 0.8, 0.25, 0.25); slabless(b, 'glow', K.edge, s * (tw / 2 + 0.4), c, 0, 0.25, 0.25, td + 0.8); slabless(b, 'glow', K.warn, s * tw / 2, c + 0.3, td / 2, 0.6, 0.6, 0.6); } }
  for (let s = 0; s < 4; s++) { const len = s % 2 ? d : w, off = (s % 2 ? w : d) / 2, n = max(2, round(len / 6)); b.push(0, 0, 0, s * PI / 2); for (let k = 0; k < n; k++) { const x = (k - (n - 1) / 2) * len / n; box(b, K.dark, x, sk, off + 0.4, 1.6, y1 - sk + 3, 1); if (k + 1 < n) S.pane(b, 'wall', K.slot, x + len / n / 2, sk + 9, off + 0.05, len / n * 0.4, y1 - sk - 16); } b.pop(); }
  const lit = (y, tw, td) => { for (const s of [0, 1]) { b.push(0, 0, 0, s * PI); for (let k = 0; k < 3; k++) if (R() < 0.6) S.pane(b, 'glow', K.win, (k - 1) * tw * 0.3, y, td / 2 + 0.06, tw * 0.16, 1.1); b.pop(); } }; for (let y = y1 + 5; y < y2 - 3; y += 6) lit(y, w * 0.8, d * 0.8);
  if (duty === 'battery') { box(b, K.steel, 0, h, 0, min(12, w * 0.5), 4.6, min(9, d * 0.5)); for (const s of [-1.8, 1.8]) beam(b, 'wall', K.steel, [s, h + 2.8, 3], [s, h + 8, 24], 1.5); } else if (duty === 'radar') { box(b, K.steel, 0, h, 0, 3, 5, 3); box(b, BODY, 0, h + 5, 0, max(9, w * 0.4), 6, 1); beam(b, 'wall', K.steel, [w * 0.2, h, 0], [w * 0.2, h + 18, 0], 0.7, 0.7, 0.3, 0.3); }
  else if (duty === 'power') for (const s of [-1, 0, 1]) S.prism(b, 'wall', K.dark, [[-1.6, -1], [1.6, -1], [1.6, 1], [-1.6, 1]].map(([x, z]) => [x + s * 5, z * 1.6]), h, h + 9 + (s ? 0 : 3), ['wall', K.slot]); else { for (const s of [-1, 1]) box(b, K.dark, s * w * 0.2, h, 0, 4, 7, d * 0.5); box(b, K.steel, 0, h + 7, 0, w * 0.5, 1.6, 4); }
}
/** The same city in the lower part of a tower without a name: 10 to 17 floors. */
const mid = (b, R, w, d, floors) => { plain(b, R, w, d, floors, { even: true }); for (const s of [-1, 1]) { slabless(b, 'glow', K.warn, s * (w / 2 - 0.6), floors * 3.2 + 0.4, d / 2 - 0.6, 0.6, 0.6, 0.6); box(b, K.dark, s * (w / 2 - 0.5), 6, 0, 1.4, floors * 3.2 - 6, d * 0.4); } };

/* ---------- lines: walls, gates, bridges ---------- */
/** One 15 m piece of a wall, as the map has it; o: which local side faces the enemy. */
function wallPiece(b, w, i) {
  const { h, kind } = w, l = w.w + 0.3, d = w.d; let s = sign(w.f[0] * (w.x - T.x) + w.f[1] * (w.z - T.z)) || 1; b.push(w.x, 0, w.z, atan2(w.f[0], w.f[1])); if (kind === 'levee') s = w.f[0] > 0 ? 1 : -1;
  if (kind === 'ring' || kind === 'levee') { const y = h - 5; box(b, K.dark, 0, -3, 0, l, y + 3, d); if (kind === 'ring') { ring(b, 'wall', K.slot, 0, y, 0, l, d - 3, y + 1.6); if (i % 2 === 0) box(b, K.dark, 0, y, 0, 3, 1.6, d); box(b, K.body, 0, y + 1.6, 0, l, h - y - 1.6, d + 1); } else box(b, K.body, 0, y, 0, l, h - y, d + 0.6);
    box(b, K.body, 0, h, s * d / 2, l, 1.6, 1.4); deck(b, 'wall', K.slot, 0, h + 0.05, -s * 0.8, l, 2.4); slabless(b, 'glow', K.edge, 0, h - 0.5, -s * (d / 2 + 0.55), l, 0.3, 0.2); if (i % 3 === 0) slabless(b, 'glow', K.lamp, 0, 6.2, -s * (d / 2 + 0.2), 2.4, 0.5, 0.4); }
  else if (kind === 'wall') { box(b, K.dark, 0, -3, 0, l, 10, d); ring(b, 'wall', K.slot, 0, 7, 0, l, d - 4, 9); box(b, K.body, 0, 9, 0, l, 2.4, d + 0.8); ring(b, 'wall', K.slot, 0, 11.4, 0, l, d - 5, h - 3); for (const e of [-1, 1]) box(b, C.pier, 0, 0, e * (d / 2 - 0.6), 2.2, h - 3, 1.8); box(b, K.body, 0, h - 3, 0, l, 2, d); deck(b, 'wall', C.deck, 0, h - 0.95, 0, l, d - 1.8); for (const e of [-1, 1]) box(b, K.body, 0, h - 1, e * (d / 2 - 0.4), l, 1.1, 0.8);
    slabless(b, 'glow', K.edge, 0, h - 2.6, -s * (d / 2 + 0.05), l, 0.3, 0.2); deck(b, 'wall', K.lane, 0, h - 0.9, 0, l * 0.4, 0.25); if (i % 3 === 0 && h > 18) gunTruck(b, C, 0, h - 0.94, s * 2.4, s); }
  else if (kind === 'viaduct') { box(b, C.pier, 0, 0, 0, l, h - 3, d - 1); for (const e of [-1, 1]) for (const q of [-1, 1]) { b.push(0, 0, 0, e > 0 ? 0 : PI); S.pane(b, 'wall', K.slot, q * l / 4, 1.2, d / 2 - 0.44, l * 0.34, h - 6.4); b.pop(); } box(b, K.body, 0, h - 3, 0, l, 2.4, d + 0.8, C.deck); for (const e of [-1, 1]) box(b, K.body, 0, h - 0.6, e * (d / 2), l, 1.2, 0.7); deck(b, 'wall', K.steel, 0, h - 0.5, -1.6, l, 0.3); deck(b, 'wall', K.steel, 0, h - 0.5, 1.6, l, 0.3); if (i % 2) slabless(b, 'glow', K.lamp, 0, 6, -s * (d / 2 - 0.3), 2.2, 0.4, 0.3); }
  else if (kind === 'sluice') { box(b, K.dark, 0, -5, 0, l, h + 3, d); box(b, K.body, 0, h - 2, 0, l, 2, d + 0.8); for (const q of [-1, 1]) deck(b, 'wall', q > 0 ? K.hazard : K.slot, q * l / 4, h + 0.03, 0, l * 0.4, d * 0.4); }
  else if (kind === 'pier') { box(b, K.dark, 0, 0, 0, l, h, d); for (const q of [-1, 1]) deck(b, 'wall', K.hazard, q * (l / 2 - 0.8), h + 0.03, 0, 1, d); }
  else if (kind === 'block') box(b, K.dark, 0, 0, 0, w.w, h, d, K.body); else if (kind === 'bank') { box(b, K.dark, 0, -5, 0, l, 5 + min(h, 1.3), d, K.body); } else box(b, SH ? P.brickGrey : K.dark, 0, 0, 0, w.w, h, d, K.body);
  b.pop();
}
const road = (h, x, y, z, say) => say.push({ t: h, x, y, z, h: 4.4, road: 1 });
/** Gates of the lines, over the way in. Everything overhead is higher than 9 m, so what fights below is cut free by the usual see-through cut. */
function gate(b, g, no, say) {
  const big = g.line === 0, h = g.door.h + (big ? 6 : 1), cl = g.line === 2 ? 7.4 : h - 7, half = g.half + 0.7, pw = max(2.4, (g.door.w - half * 2) / 2 + (big ? 2.4 : 0)), D = big ? 15 : g.line === 2 ? 5 : 11, hd = SH ? ['外闸', '中闸', '塔闸'][g.line] : ['外関', '中関', '塔関'][g.line], name = hd + '-' + p2(g.no);
  b.push(g.x, 0, g.z, atan2(g.d[0], g.d[1])); const X0 = half + pw / 2;
  if (!SH && big) { const r = gateHouse(b, C, half * 2, { h, depth: D, clear: cl, pier: pw }); deck(b, 'wall', K.dark, 0, h + 0.06, 0, half * 2, D + 0.5); b.pop(); say.push({ t: name, x: g.x, y: h + 0.14, z: g.z, h: 5, roof: 1 }); for (const m of r.marks) if (m.kind === 'hazard') say.push({ hz: 1, ...m }); else if (m.n[1] > 0.5) say.push({ t: name, x: m.p[0], y: m.p[1], z: m.p[2], h: m.h, n: m.n }); return; }
  for (const s of [-1, 1]) { box(b, K.dark, s * X0, 0, 0, pw, h + (big ? 4 : 1.5), D + 1.6, K.roof); for (const e of [-1, 1]) { slabless(b, 'glow', K.lamp, s * (half + 0.2), 4.4, e * (D / 2 + 0.7), 0.8, 0.5, 0.5); if (big) slabless(b, 'glow', K.edge, s * X0, h + 4.1, e * (D / 2 + 0.6), pw, 0.4, 0.4); slabless(b, 'glow', K.edge, s * (half + 0.15), 0.2, e * (D / 2 + 0.7), 0.35, cl - 0.4, 0.25); } }
  box(b, K.body, 0, cl, 0, half * 2, h - cl, D - 2, big ? K.slot : K.roof); for (const e of [-1, 1]) { slabless(b, 'glow', K.edge, 0, h + 0.02, e * (D / 2 - 0.9), half * 2, 0.3, 0.3); if (big) { const n = 2 * round(half); for (let k = 0; k < n; k += 2) deck(b, 'wall', K.hazard, -half + (k + 0.5) * half * 2 / n + 0.4, h + 0.05, e * (D / 2 - 2.2), half * 2 / n, 1.2); } }
  b.pop(); say.push({ t: name, x: g.x, y: h + 0.1, z: g.z, h: big ? 5.4 : g.line === 1 ? 4 : 2.6, roof: 1, turn: abs(g.d[0]) > 0.8 });
}
/** Everything that can stand between the camera and the street, for lower.js: houses, walls, the two piers and the lintel of a gate, what hangs between two houses. */
function units() {
  for (const h of L.buildings) unit([{ x: h.x, z: h.z, w: h.w, d: h.d, f: h.f, y0: 0, y1: h.h + 2 }], { house: true }); for (const w of L.walls) unit([{ x: w.x, z: w.z, w: w.w, d: w.d, f: w.f, y0: 0, y1: w.h + 1 }]);
  for (const g of L.GATES) { const big = g.line === 0, h = g.door.h + (big ? 6 : 1), cl = g.line === 2 ? 7.4 : h - 7, half = g.half + 0.7, pw = max(2.4, (g.door.w - half * 2) / 2 + (big ? 2.4 : 0)), D = big ? 15 : g.line === 2 ? 5 : 11, l = hypot(g.d[0], g.d[1]), f = [g.d[0] / l, g.d[1] / l]; together(...[-1, 1].map(s => unit([{ x: g.x + s * (half + pw / 2) * f[1], z: g.z - s * (half + pw / 2) * f[0], w: pw, d: D + 1.6, f, y0: 0, y1: h + 4 }])), unit([{ x: g.x, z: g.z, w: half * 2, d: D, f, y0: cl, y1: h + 1 }])); }
  for (const s of L.spans) if (s.kind === 'gatehouse' || s.kind === 'skybridge') { const [a, c] = s.pts, l = hypot(c[0] - a[0], c[1] - a[1]) || 1; unit([{ x: (a[0] + c[0]) / 2, z: (a[1] + c[1]) / 2, w: s.w, d: l, f: [(c[0] - a[0]) / l, (c[1] - a[1]) / l], y0: s.y, y1: s.y + s.h + 1 }]); }
  for (const m of L.landmarks) if (m.type === 'torii' || m.type === 'archgate') unit([{ x: m.x, z: m.z, w: m.w + 6, d: 3, f: m.d, y0: 3.6, y1: 14 }]); else if (m.type === 'pillars') unit([{ x: m.x, z: m.z, w: m.w, d: m.len, f: [0, 1], y0: m.h - 2, y1: m.h + 1 }]);
  unit([{ x: T.x, z: T.z, w: 26, d: 26, f: [0, 1], y0: 0.9, y1: 110 }], { shy: true });
}
/** Things in the air that join two houses: a slab with one dark line of glass, at the height the map gives. */
function spanOf(b, s) { const [a, c] = s.pts, l = hypot(c[0] - a[0], c[1] - a[1]) + (s.kind === 'skybridge' ? 1 : 0); b.push((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, atan2(c[0] - a[0], c[1] - a[1])); S.ring(b, 'wall', K.body, 0, s.y, 0, s.w, l, s.y + s.h); deck(b, 'wall', s.kind === 'gatehouse' ? K.roof : K.body, 0, s.y + s.h, 0, s.w, l); if (s.kind !== 'gatehouse') deck(b, 'wall', K.slot, 0, s.y + s.h + 0.04, 0, s.w * 0.24, l * 0.94); for (const e of [-1, 1]) { b.push(0, 0, 0, e * PI / 2); S.pane(b, 'wall', K.slot, 0, s.y + s.h * 0.34, s.w / 2 + 0.04, l * 0.86, s.h * 0.28); if (s.kind === 'gatehouse') S.pane(b, 'glow', K.win, l * 0.1 * e, s.y + s.h * 0.38, s.w / 2 + 0.08, l * 0.22, s.h * 0.16); b.pop(); } b.pop(); }

/* ---------- the city ---------- */
export function* citySteps(scene, tools) {
  const { createCars } = tools, R = rng(30303), R2 = rng(4242), R3 = rng(777), parts = [], say = [], late = [], lamps = [], cars = []; let fonts = false; loadMarkFonts().then(() => { fonts = true; }); outTexture(); cityY(0, 0); yield;
  const add = (to, circ, at, shade = true) => { const b = NB(); parts.push({ b, to, circ, at, shade }); return b; }, gr = add(null), city = add('wall', (x, z) => beyond(x, z) < 2 ? zoneCirc(x, z) : C_ON), st = add(null, (x, z) => beyond(x, z) < 6 ? zoneCirc(x, z) : C_OFF);
  ground(gr, gr); yield; yield* bakeAsh(beyond, wet); units(); yield;

  /* houses */
  const step = (h, e) => dress.roof(NB(), R3, { x: h.x, y: 29.64, z: h.z, w: h.w - e - 0.6, d: h.d - e - 0.6, a: h.ry }, K, T, [], code(h), false, true);     // until C-114 a tower stepped down to a deck of its own; the dice are still thrown, so that every other roof stays what it was
  const code = h => (SH ? '坊' : '') + p2(h.zone) + '-' + (h.id % 9 + 1), duty = new Map(L.towers.map(t => [t.house, t])), best = new Map(); let n = 0;
  for (const h of L.buildings) if (h.floors < 10 && !duty.has(h.id) && !/deco|bund|godown|lilong|hospital|station|shrine|oldtown/.test(h.kind) && min(h.w, h.d) > 8 && h.w * h.d > (best.get(h.zone)?.a ?? 90)) best.set(h.zone, { a: h.w * h.d, h });      // one flat roof a neighbourhood stays empty for its number
  // a house carries its number once: on the roof when there is room for it, or else on the wall (ART-052)
  const single = (roof, wall) => late.push(mk => { const was = mk.text; let said = false; mk.text = (...a) => { said = true; return was.apply(mk, a); }; for (const f of roof) f(mk); delete mk.text; if (!said) for (const f of wall) f(mk); });
  for (const h of L.buildings) {
    const up = [], side = []; let pads = null; const top = h.floors > 9 || duty.has(h.id), b = top ? add('hi', zoneCirc(h.x, h.z), [h.x, h.z]) : city, v4 = floor(h.v * 4), t = duty.get(h.id), bare = best.get(h.zone)?.h === h;
    if (!SH && h.kind === 'mansion' && !top) { const back = h.floors > 6 && min(h.w, h.d) > 14 && h.v < 0.4, sc = back ? 0.78 : 1; wallBlock(b, C, boxOf(h), h.h, { skirt: min(9.6, h.h * 0.5), col: [P.conc, P.conc2, P.conc3][n % 3], front: null, setback: back, gear: 0 }); b.push(h.x, 0, h.z, h.ry); for (let s = 0; s < 4; s++) { const len = s % 2 ? h.d : h.w, off = (s % 2 ? h.w : h.d) / 2; b.push(0, 0, 0, s * PI / 2); for (let y = 10.6; y < h.h - 7; y += 6.4) { S.pane(b, 'wall', K.slot, 0, y, off + 0.05, len * 0.8, 1.3); if (R() < LITP) S.pane(b, 'glow', K.win, R.range(-0.28, 0.28) * len, y + 0.1, off + 0.1, 3, 1.1); } if (s !== 2) S.pane(b, 'wall', C.shutter, len * 0.2, 0.1, off + 0.05, min(4, len * 0.3), 3.6); b.pop(); } b.pop(); n++; if (!bare) dress.roof(b, R3, { x: h.x, y: h.h + 0.08, z: h.z, w: h.w * sc - 2, d: h.d * sc - 2, a: h.ry }, K, T, up, code(h), h.floors > 6); dress.front(b, R3, h, K, side, R3() < 0.4 && !bare ? code(h) : null, 0); single(up, side); continue; }
    b.push(h.x, 0, h.z, h.ry);
    if (top) { if (!SH && t) { step(h, 5.4); megaTower(b, C, h.w - 5, h.d - 5, h.h, { kind: n % 6, role: { battery: 'gun', radar: 'radar', shelter: 'pad', power: 'power', ammo: 'antenna' }[t.duty] }); } else if (t || h.floors > 17) { step(h, 5.2); bastion(b, R, h.w, h.d, h.h, t?.duty); } else { step(h, 0.8); mid(b, R, h.w, h.d, h.floors); } }
    else if (SH) { if (h.kind === 'deco') pads = [S.deco(b, P, R, h.w, h.d, h.floors, { v: v4 }).pad]; else if (h.kind === 'bund') S.bund(b, P, R, h.w - 2.4, h.d - 2.4, h.floors, { v: h.top === 'clock' ? 2 : h.top === 'dome' ? 1 : 0 }); else if (h.kind === 'godown') pads = [S.godown(b, P, R, h.w, h.d, h.floors, { v: v4 }).pad]; else if (h.kind === 'lilong') S.lilong(b, h.zone % 3 ? RED : P, R, h.w, h.d, h.floors, { v: v4 }); else if (h.kind === 'hospital') hospital(b, P, R, h.w, h.d, h.floors); else pads = plain(b, R, h.w, h.d, h.floors, { bare }); }
    else if (h.kind === 'pencil') { const out = { pads: [] }; pencil(b, P, R, h.w, h.d, h.floors, bare ? { gear: 'none', out } : { out }); pads = out.pads.map(q => ({ x: q.p[0], y: q.p[1], z: q.p[2], w: q.w, d: q.d, a: q.ry })); } else if (h.kind === 'station') station(b, P, R, h.w - 2, h.d, {}); else if (h.kind === 'shrine') shrine(b, P, R, h.w - 2, h.d - 2); else if (h.kind === 'shotengai') pads = plain(b, R, h.w, h.d, h.floors, { body: P.walls[n % P.walls.length], bare }); else pads = plain(b, R, h.w, h.d, h.floors, { bare });
    b.pop(); n++; if (pads && !bare) pads.forEach((p, i) => { if (p && !p.pitch) dress.roof(b, R3, p, K, T, up, i ? null : code(h), h.floors > 5); }); if (!top && !/lilong|bund|pencil|hospital|shrine|station/.test(h.kind)) dress.front(b, R3, h, K, side, R3() < 0.45 ? code(h) : null, h.kind === 'deco' || h.kind === 'godown' ? 0 : 0.25); single(up, side); if (t && !t.name.endsWith('b')) { const no = t.name.slice(3); say.push({ t: (SH ? '甲-' : '塔-') + no, on: h, w: h.w - 5, d: h.d - 5, y: 24.4, h: min(5.6, min(h.w, h.d) * 0.26), n: 1 }); }
    if (n % 60 === 0) yield;
  }
  for (const [z, { h }] of best) say.push({ t: SH ? '坊-' + p2(z) : p2(z), x: h.x, y: h.h + 0.2, z: h.z, h: min(6, min(h.w, h.d) * 0.34), roof: 1, day: '#39424f' });
  yield;

  dress.cables(add('metal', C_ON), R3, L, K, beyond); parts[parts.length - 1].wire = true; yield;
  /* the lines */
  L.walls.forEach((w, i) => wallPiece(city, w, i)); L.GATES.forEach((g, i) => { const b = add('wall', GATE0 + i, null, false); gate(b, g, i, say); }); for (const s of L.spans) if (s.kind === 'gatehouse' || s.kind === 'skybridge') spanOf(city, s);
  const F = add('wall', C_ON);                                             // on the river and beyond the wall: its lamps follow nobody
  for (const m of L.landmarks) {
    if (m.type === 'battery') { F.push(m.x, 0, m.z, atan2(m.d[0], m.d[1])); box(F, K.body, 0, -4, 1, 14, 21, 9); box(F, K.steel, 0, 17, 1, 8, 3.4, 7); for (const s of [-1.6, 1.6]) beam(F, 'wall', K.steel, [s, 19, 3], [s, 21, 16], 0.9); F.pop(); say.push({ t: '外-' + p2(m.no), x: m.x - 8 * m.d[0], y: 14.3, z: m.z - 8 * m.d[1], h: 3, roof: 1 }); }
    else if (m.type === 'crane') { F.push(m.x, 0, m.z, atan2(m.d[0], m.d[1])); for (const sx of [-9, 9]) for (const sz of [-6.5, 6.5]) beam(F, 'wall', K.steel, [sx, -4, sz], [sx * 0.72, 38, sz * 0.7], 2.4, 2.4, 1.8, 1.8); box(F, K.steel, 0, 37, 0, 17, 3, 12); box(F, K.body, 0, 40, -1, 11, 8, 10); beam(F, 'wall', K.steel, [0, 45, -14], [0, 54, 34], 3, 3, 1.8, 1.8); F.pop(); }
    else if (m.type === 'bridge') { const [dx, dz] = m.d; for (const e of [-1, 1]) for (const s of [-1, 1]) { const x = m.x + dx * e * m.len / 2 - dz * s * (m.half + 1.2), z = m.z + dz * e * m.len / 2 + dx * s * (m.half + 1.2); city.push(x, 0, z, atan2(dx, dz)); box(city, K.dark, 0, -5, 0, 2.2, 8.4, 2.6, K.body); slabless(city, 'glow', K.lamp, 0, 3.4, 0, 0.8, 0.7, 0.8); city.pop(); lamps.push({ p: [x, 3.9, z], circ: zoneCirc(x + dx * e * 6, z + dz * e * 6) }); }
      if (m.kind === 'truss') { city.push(m.x, 0, m.z, atan2(dx, dz)); for (const s of [-1, 1]) { const x = s * (m.half + 0.9), l = m.len / 2; for (let k = 0; k < 4; k++) { const z0 = -l + k * l / 2, z1 = z0 + l / 2, ya = [0.8, 9, 11, 9, 0.8][k], yb = [0.8, 9, 11, 9, 0.8][k + 1]; beam(city, 'wall', K.steel, [x, ya, z0], [x, yb, z1], 0.9); if (k) beam(city, 'wall', K.steel, [x, 0.8, z0], [x, ya, z0], 0.7); beam(city, 'wall', K.steel, [x, k < 2 ? 0.8 : ya, z0], [x, k < 2 ? yb : 0.8, z1], 0.5); } beam(city, 'wall', K.steel, [x, 0.9, -l], [x, 0.9, l], 1); } for (const z of [-6.7, 0, 6.7]) beam(city, 'wall', K.steel, [-m.half - 0.9, z ? 9 : 11, z], [m.half + 0.9, z ? 9 : 11, z], 0.6); city.pop(); } }
    else if (m.type === 'torii') { city.push(m.x, 0, m.z, atan2(m.d[0], m.d[1])); torii(city, P, { w: m.w }); city.pop(); }
    else if (m.type === 'archgate') { city.push(m.x, 0, m.z, atan2(m.d[0], m.d[1])); shotArch(city, P, R, m.w + 1, {}); city.pop(); }
    else if (m.type === 'train') for (let i = 0; i + 1 < m.pts.length; i++) { const [a, c] = [m.pts[i], m.pts[i + 1]], l = hypot(c[0] - a[0], c[1] - a[1]) - 0.7; city.push((a[0] + c[0]) / 2, m.h, (a[1] + c[1]) / 2, atan2(c[0] - a[0], c[1] - a[1])); box(city, C.truck, 0, 0.3, 0, 3.2, 3.4, l, K.body); if (i % 3 === 1) box(city, K.slot, 0, 3.7, 0, 2.4, 1.2, 3); city.pop(); }
    else if (m.type === 'pillars') { const [cx, cz] = m.cols ?? [5, 2]; for (let i = 0; i < cx; i++) for (let k = 0; k < cz; k++) box(city, K.body, m.x + (i - (cx - 1) / 2) * m.w / cx, 0, m.z + (k - (cz - 1) / 2) * m.len / cz * 1.6, 2, m.h - 2, 2); box(city, K.dark, m.x, m.h - 2, m.z, m.w, 2.4, m.len, K.roof); }
  }
  const outside = [];                                                  // the crowd out there walks round them
  // the lost city outside: low dark stumps, none in the field of fire of a gate, none high enough to hide what comes
  { const free = (x, z, r) => !wet(x, z) && !wet(x + r, z) && !wet(x - r, z) && !L.kills.some(k => inPoly(x, z, k.pts) || k.pts.some(p => hypot(p[0] - x, p[1] - z) < r + 6)) && !L.roads.some(q => q.pts.some((a, i) => { const c = q.pts[i + 1]; if (!c) return false; const dx = c[0] - a[0], dz = c[1] - a[1], t = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return hypot(a[0] + dx * t - x, a[1] + dz * t - z) < q.half + r + 2; })) && !outer.some(g => { const u = (x - g.x) * g.d[0] + (z - g.z) * g.d[1], v = abs(-(x - g.x) * g.d[1] + (z - g.z) * g.d[0]); return u > 0 && v < 24 + u * 0.25; }), c = SH ? P.lost ?? P.wreck : P.lost;
    for (let i = 0; i < 900; i++) { const x = R2.range(-470, 470), z = R2.range(-470, 470), o = beyond(x, z), w = R2.range(9, 24), d = R2.range(8, 18); if (o < 34 || o > 190 || !free(x, z, 12)) continue; const h = R2() < 0.12 ? R2.range(9, 16) : R2.range(2, 6); const ry = R2.range(-0.3, 0.3) + atan2(x - T.x, z - T.z), rx = abs(Math.cos(ry)) * w / 2 + abs(Math.sin(ry)) * d / 2, rz = abs(Math.sin(ry)) * w / 2 + abs(Math.cos(ry)) * d / 2; outside.push({ x, z, w, d, f: [Math.sin(ry), Math.cos(ry)], x0: x - rx, x1: x + rx, z0: z - rz, z1: z + rz }); F.push(x, 0, z, ry); box(F, c, 0, 0, 0, w, h, d); if (R2() < 0.4) box(F, c, w * 0.2, h, 0, w * 0.4, R2.range(1.5, 5), d * 0.5); F.pop(); } }
  wrecks(F, S, beyond, (x, z, r) => beyond(x, z) > 7 && !wet(x, z) && ![[r, 0], [-r, 0], [0, r], [0, -r]].some(([a, c]) => wet(x + a, z + c)));

  /* the tower */
  const tb = add('tower', C_TOWER); let beacon; if (SH) { const r = shTower(tb, P, T); beacon = r.beacon ?? [T.x, 76, T.z]; } else { const out = {}; tb.push(T.x, 0, T.z); silentTower(tb, P, { out, footR: 12, leg: 1.8, waist: 6.4, shaft: 1.25, bar: 1.6, deck: P.armor }); tb.pop(); beacon = out.beacon ?? [T.x, 108, T.z]; }
  { const { x, z, r } = L.helipad, y = cityY(x, z); gr.push(x, 0, z); S.prism(gr, 'ground', K.dark, Array.from({ length: 16 }, (_, i) => [cos(i / 8 * PI) * r, sin(i / 8 * PI) * r]), y, y + 0.08, ['ground', K.road]); for (const [dx, w, d] of [[-3, 1, 8], [3, 1, 8], [0, 6, 1]]) deck(gr, 'ground', K.lane, dx, y + 0.12, 0, w, d); gr.pop(); }

  /* the street: lamps, trees, poles and the lines that feed a neighbourhood */
  for (const q of L.props) if (q.type === 'lamp') { st.push(q.x, 0, q.z, q.ry); const c = DAY ? '#4a4f58' : '#1b2027', y = cityY(q.x, q.z); S.ring(st, 'metal', c, 0, 0, 0, 0.36, 0.36, 7.3, 0.2, 0.2); beam(st, 'metal', c, [0, 7.2, 0], [0, 7.5, 1.9], 0.16); slabless(st, 'metal', c, 0, 7.44, 2.3, 0.44, 0.18, 1.1); S.deck(st, 'glow', SH ? P.lamp : '#ffb060', 0, 7.42, 2.3, 0.4, 0.9); S.slabless(st, 'glow', DAY ? '#8d8a80' : '#ffb060', 0, 7.34, 2.3, 0.36, 0.1, 0.9); st.pop(); lamps.push({ p: [q.x + sin(q.ry) * 2.3, 7.3, q.z + cos(q.ry) * 2.3], circ: zoneCirc(q.x, q.z), foot: [q.x, q.z] }); }
    else { const leaf = SH ? P.leaf : P.leaf, s = q.s, y = cityY(q.x, q.z); st.add('soft', 'taper4', '#7d6244', q.x, 0, q.z, 0.6 * s, 4.4 * s, 0.6 * s); for (let i = 0; i < 3; i++) st.add('leaf', 'ball0', R2.pick(leaf), q.x + R2.range(-1.3, 1.3) * s, (4.6 + i * 0.9) * s, q.z + R2.range(-1.3, 1.3) * s, 4.4 * s, 3 * s, 4.4 * s, R2() * 6); }
  const pc = DAY ? '#3a4049' : '#171c22'; for (const [x, z] of L.poles) { S.slab(st, 'metal', pc, x, 0, z, 0.36, 9, 0.36); S.slabless(st, 'metal', pc, x, 8.5, z, 2.2, 0.22, 0.22); }
  for (const { zone, pts } of L.cables) { const w = add(null, zone); parts[parts.length - 1].wire = true; const up = (p, i) => i === 0 ? 3.2 : i === pts.length - 1 ? 21 : 8.8; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], c = pts[i + 1], l = hypot(c[0] - a[0], c[1] - a[1]); if (l < 1) continue; const ya = up(a, i), yc = up(c, i + 1), sg = min(3, l * 0.035), nx = -(c[1] - a[1]) / l * 0.09, nz = (c[0] - a[0]) / l * 0.09, k = max(2, min(5, round(l / 22))), v = [], at = t => [a[0] + (c[0] - a[0]) * t, ya + (yc - ya) * t - sg * 4 * t * (1 - t), a[1] + (c[1] - a[1]) * t]; for (let j = 0; j < k; j++) { const p = at(j / k), q = at((j + 1) / k); v.push(p[0] - nx, p[1], p[2] - nz, q[0] - nx, q[1], q[2] - nz, q[0] + nx, q[1], q[2] + nz, p[0] - nx, p[1], p[2] - nz, q[0] + nx, q[1], q[2] + nz, p[0] + nx, p[1], p[2] + nz); } tris(w, DAY ? 'metal' : 'glow', DAY ? '#1d2026' : '#2a1608', v, [0, -99, 0]); } }
  yield;

  /* cars left along the kerbs */
  const roads = L.roads.filter(r => r.half >= 5.5), near = (x, z, r) => L.GATES.some(g => hypot(g.x - x, g.z - z) < r) || L.spans.some(s => s.kind === 'gatehouse' && hypot((s.pts[0][0] + s.pts[1][0]) / 2 - x, (s.pts[0][1] + s.pts[1][1]) / 2 - z) < 22) || L.depots.some(d => hypot(d.x - x, d.z - z) < d.r + 4);
  for (let i = 0; i < 900 && cars.length < 44; i++) { const r = R.pick(roads), k = floor(R() * (r.pts.length - 1)), a = r.pts[k], c = r.pts[k + 1], l = hypot(c[0] - a[0], c[1] - a[1]), t = R(), s = R.pick([-1, 1]) * (r.half - 1.5), tx = (c[0] - a[0]) / l, tz = (c[1] - a[1]) / l, x = a[0] + tx * t * l - tz * s, z = a[1] + tz * t * l + tx * s; if (beyond(x, z) > -14 || !L.unitFree(x, z, 1.4) || near(x, z, 34) || hypot(x - T.x, z - T.z) < 40 || wet(x, z) || cars.some(q => hypot(q.x - x, q.z - z) < 7)) continue; cars.push({ x, z, ry: atan2(tx, tz) + R.range(-.1, .1) }); }

  /* letters */
  for (let i = 0; i < 400 && !fonts; i++) yield; const mk = new Marks(SH ? P.board && '#e9e2d0' : '#e9e2d0');
  for (const m of say) { const o = { ...(DAY && m.day ? { tint: m.day } : {}), h: m.h, layer: m.road ? 0 : m.roof ? 1 : 2, wear: m.road ? 0.8 : 0.35 };
    if (m.hz) { mk.hazard(m.p, m.w, m.hh, 0.9, { ...onWall(m.n[0], m.n[1]), layer: 2, tint: '#e3b341' }); continue; }
    if (m.on) { const { on: h } = m; let k = 0, b = -2; for (let s = 0; s < 4; s++) { const a = h.ry + s * PI / 2, v = cos(a) - (s % 2 ? 0.05 : 0); if (v > b) { b = v; k = s; } } const a = h.ry + k * PI / 2, off = (k % 2 ? m.w : m.d) / 2 + 1.05, nx = sin(a), nz = cos(a); mk.bar([h.x + nx * off, m.y, h.z + nz * off], m.h * 3.6, m.h * 1.5, { ...onWall(nx, nz), layer: 2, tint: '#0d1014' }); mk.text(m.t, [h.x + nx * (off + 0.12), m.y, h.z + nz * (off + 0.12)], { ...o, ...onWall(nx, nz) }); }
    else if (m.n) mk.text(m.t, [m.x, m.y, m.z], { ...o, ...onWall(m.n[0], m.n[1]) }); else mk.text(m.t, [m.x, m.y, m.z], { ...o, ...flat(0) }); }
  for (const g of L.GATES) if (g.line) { const n = g.line === 1 ? 12 : 9; mk.text((SH ? ['', '中闸', '塔闸'] : ['', '中関', '塔関'])[g.line] + '-' + p2(g.no), [g.x - g.d[0] * n, 0.09, g.z - g.d[1] * n], { h: g.line === 1 ? 2.8 : 2.2, wear: 0.45, ...flat(0) }); }
  for (const g of outer) { const x = g.x - g.d[0] * 21, z = g.z - g.d[1] * 21; mk.text((SH ? '外闸-' : '外関-') + p2(g.no), [x, 0.09, z], { h: 4, wear: 0.5, ...flat(0) }); for (const r of [20, 40, 60]) mk.text(r + 'm'.slice(1), [g.x + g.d[0] * r - g.d[1] * (g.half + 1.6), 0.09, g.z + g.d[1] * r + g.d[0] * (g.half + 1.6)], { h: 2.2, wear: 0.9, ...flat(0) }); const w = g.half * 2; mk.line([g.x + g.d[0] * 20 - g.d[1] * w / 2, 0.08, g.z + g.d[1] * 20 + g.d[0] * w / 2], [g.x + g.d[0] * 20 + g.d[1] * w / 2, 0.08, g.z + g.d[1] * 20 - g.d[0] * w / 2], 0.35, { wear: 0.9 }); }
  for (const f of late) f(mk); yield; dress.streets(mk, L, K, SH, { beyond, yOf: cityY, wet, R: R3 }); yield;
  const marks = mk.build((m, b, o) => surface(m, { ...b, color: b.color + ASH_PAINT + QUIET }, { ...o, xray: false, low: 'ink' }), DAY ? { glow: [0, 0, 0], k: [0.8, 0.5, 0.9] } : { glow: [0.02, 0.05, 0.10], k: [0.7, 0.8, 0.9] }); letters(marks); M.marks = marks.material; scene.add(marks); yield;
  const count = emit(scene, parts) + mk.quads * 2; for (const q of parts) q.b.parts = {}; yield;

  /* light */
  const warm = SH ? '#ffa04c' : '#ff9d45', flood = '#ffc78a', far = SH ? 1 : 2.2, baked = lamps.map(({ p, circ }) => ({ p, circ, c: warm, k: p[1] > 5 ? 300 : 90, r: 34, ...(p[1] > 5 ? { to: [p[0], 0, p[2]], ang: 1.35, pen: 0.733 } : {}) }));
  L.GATES.forEach((g, i) => { const [dx, dz] = g.d, circ = GATE0 + i; if (g.line === 0) { for (const s of [-1, 1]) { const w = g.half + 3.5, x = g.x - dz * s * w + dx * 9, z = g.z + dx * s * w + dz * 9; baked.push({ p: [x, 7, z], circ, c: flood, k: 700, r: 62, to: [x + dx * 20 + dz * s * 6, 0, z + dz * 20 - dx * s * 6], ang: 0.8, pen: 0.65 }, { p: [x, 9, z], circ, c: flood, k: 2400 * far, r: 95, to: [g.x + dx * 46, 0, g.z + dz * 46], ang: 0.42, pen: 0.8 }); }
      baked.push({ p: [g.x + dx * 9, 14, g.z + dz * 9], circ, c: flood, k: 2000 * far, r: 98, to: [g.x + dx * 66, 0, g.z + dz * 66], ang: 0.62, pen: 0.75 }); }
    else for (const s of [-1, 1]) baked.push({ p: [g.x + dx * 6.5 * (g.line === 1 ? 1 : 0.6), 6.5, g.z + dz * 6.5 * (g.line === 1 ? 1 : 0.6)], circ, c: flood, k: 420, r: 44, to: [g.x + dx * 18, 0, g.z + dz * 18], ang: 1, pen: 0.75 });
    baked.push({ p: [g.x - dx * (g.line === 0 ? 9 : 6), 8, g.z - dz * (g.line === 0 ? 9 : 6)], circ, c: flood, k: 150, r: 28, to: [g.x - dx * 12, 0, g.z - dz * 12], ang: 1.25, pen: 0.75 }); });
  for (const d of L.depots) baked.push({ p: [d.x, 7, d.z], circ: zoneCirc(d.x, d.z), c: '#ffc98c', k: 130, r: 17 }); for (const [x, z] of [[0, 14], [0, -14], [14, 0], [-14, 0]]) baked.push({ p: [T.x + x, 14, T.z + z], circ: C_TOWER, c: '#ffc98c', k: 420, r: 45 });
  yield; const power = DAY ? { power: new Float32Array(CIRCUITS).fill(1), set(i, v) { this.power[i] = v; }, flush() {} } : bakeLights(baked, L.zoneAt);
  const cones = lampCones(lamps.filter(l => l.p[1] > 5)); if (!DAY) scene.add(cones); const wetLights = streaks([...lamps.map(({ p, circ }) => ({ p, circ, c: warm, k: 0.4, w: 0.8, l: 3.4 })), { p: beacon, circ: C_TOWER, c: '#ffe2b0', k: 1, w: 3, l: 12 }]); if (!DAY) scene.add(wetLights); yield;

  { // where streets are, 1 m a pixel, for the see-through cut
    const N = SIZE, a = new Uint8Array(N * N); for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) a[z * N + x] = L.grid.walk[L.cellOf(x - H2, z - H2)] || hypot(x - H2 - T.x, z - H2 - T.z) < T.r + 2 ? 255 : 0;
    grow(a, N, 4); for (const q of [...L.buildings, ...L.walls.filter(q => q.h > 4)]) scan(boxOf(q), N, 1, (j, x0, x1) => a.fill(0, j * N + x0, j * N + x1));      // the cut runs along the fronts of the houses, not along the 4 m steps of the street grid, and a flower bed is no reason to leave a scrap of roof standing in it (ART-050)
    crumbs(a, N, 150); soften(a, N, 2, 1); soften(a, N, 1, 1.12); const t = new THREE.DataTexture(a, N, N, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; G.tWalk.value = t; }

  /* things that change. The floodlights of the barricade are ours, so they are warm here: cold white belongs to the machine (STYLE.md) */
  const warmed = new Map(), lampOf = o => { o.traverse(q => { if (q.geometry && q === o.userData.fx) q.geometry = warmed.get(q.geometry) ?? (() => { const g = q.geometry.clone(), c = g.attributes.color, f = g.attributes.aF; for (let i = 0; i < c.count; i++) if (f.getZ(i) > 0.5 && c.getZ(i) > c.getX(i) * 0.6) c.setXYZ(i, c.getX(i) * 1.05, c.getY(i) * 0.70, c.getZ(i) * 0.38); warmed.set(q.geometry, g); return g; })(); }); };
  const hard = o => { o.traverse(q => { q.castShadow = false; }); return o; };      // low things with a painted shadow of their own: another thirty draws whenever the sun's map is drawn
  // two draws for the eight barricades around the tower, two for all the relay boxes: seen together, one by one they were half of all draws at the tower
  const near8 = L.GATES.filter(g => g.line === 2), stand = g => ({ x: g.x + g.d[0] * 0.7, y: 0, z: g.z + g.d[1] * 0.7, ry: atan2(g.d[0], g.d[1]) }), wide = max(...near8.map(g => g.half)) * 2 + 1.5, poses = {}; for (const s of ['ok', 'hurt', 'broken']) { const o = X.barricade(wide); o.userData.setState(s); if (!DAY) lampOf(o.children[0]); poses[s] = o.children[0]; } const inner = createBank(poses, near8.map(stand)); scene.add(...inner.meshes.map(onlyNear));
  const sized = g => g.half * 2 + (g.line === 0 ? 3 : 1.5), farGate = farBank(scene, L.GATES.map(g => ({ kind: sized(g), spot: stand(g) })), ['ok', 'hurt', 'broken'], (w, s) => { const o = X.barricade(+w); o.userData.setState(s); if (!DAY) lampOf(o.children[0]); return o.children[0]; });
  const gates = L.GATES.map((g, no) => { const at = near8.indexOf(g); if (at >= 0) { const o = new THREE.Object3D(), p = stand(g), u = o.userData; o.position.set(p.x, 0, p.z); o.rotation.y = p.ry; u.setState = s => { u.state = s; inner.set(at, s); farGate(no, s); }; u.setState('ok'); scene.add(o); return o; }
    const o = X.barricade(sized(g)), u = o.userData, turn = u.setState; for (const s of ['broken', 'hurt', 'ok']) turn(s); u.setState = s => { turn(s); farGate(no, s); }; if (!DAY) for (const c of o.children) lampOf(c); o.traverse(q => { if (q.isMesh) onlyNear(q); }); o.position.set(g.x + g.d[0] * 0.7, 0, g.z + g.d[1] * 0.7); o.rotation.y = atan2(g.d[0], g.d[1]); scene.add(o); return hard(o); });
  const box3 = (lit, dark) => { const o = X.relay(), P = o.userData.parts; P.lit.scale.setScalar(lit ? 1 : 1e-4); P.dark.scale.setScalar(dark ? 1 : 1e-4); return o; }, poses3 = { lit: box3(1, 0), red: box3(0, 1), out: box3(0, 0) }, part = new Map(), boxes = L.zones.map((q, i) => { const [x, z] = q.relay, far = hypot(x - T.x, z - T.z) > 150, k = far ? (x > T.x ? 1 : 2) + (z > T.z ? 2 : 0) : 0, l = part.get(k) ?? part.set(k, []).get(k); l.push({ i, x, y: cityY(x, z), z, ry: 0 }); return [k, l.length - 1]; }), sets = new Map([...part].map(([k, l]) => [k, createBank(poses3, l)])), farBox = farBank(scene, L.zones.map(q => ({ kind: 'box', spot: { x: q.relay[0], y: cityY(...q.relay), z: q.relay[1], ry: 0 } })), ['lit', 'red', 'out'], (k, s) => poses3[s]), put = (i, s) => { sets.get(boxes[i][0]).set(boxes[i][1], s); farBox(i, s); }; for (const b of sets.values()) scene.add(...b.meshes.map(onlyNear));      // five groups: the middle and four quarters
  const relays = L.zones.map((q, i) => { const o = new THREE.Object3D(), u = o.userData; let lit = true; o.position.set(q.relay[0], cityY(...q.relay), q.relay[1]); u.setLit = v => { if (v !== lit) { lit = v; put(i, v ? 'lit' : 'red'); } }; u.tick = t => { if (!lit) put(i, sin(t * PI * 1.25) > -0.3 ? 'red' : 'out'); }; put(i, 'lit'); scene.add(o); return o; });      // slow red blink, one every 1.6 s
  const mark = X.respawnMark(15.5, 0.2); mark.position.set(T.x, 0, T.z); mark.traverse(q => { q.castShadow = false; }); scene.add(mark);
  return { market: null, power, gates, relays, mark, beacon, cones, wetLights, fleet: createCars(scene, cars, R), tris: count, lamps, outside };
}
