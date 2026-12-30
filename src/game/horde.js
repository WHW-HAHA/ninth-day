// Turns the horde density field (bodies per 4 m cell) into a street full of walking, clawing, dying zombies.
// The CPU only prepares the field ten times a second and passes on hits; every single body lives on the graphics card (crowd-sim.js).
// Nothing here affects the match: two clients show different individuals but the same crowd.
import * as THREE from 'three';
import { walkerGeometry, walkerMaterial, walkerShadowMaterial, SHADE } from './walker.js';
import { createCrowdSim, TABLE, EVENTS, HOLES, FOLK } from './crowd-sim.js';
import { UNITS, HORDE, BULLET } from '../shared/constants.js';
import { callOf } from '../shared/federations.js';
import { createCarpet, FLOOR, soak } from './swarm.js';
import { seaTable } from './sea-map.js';
import { DAY } from './day.js';
import { GATES, GRID, layout as L0 } from '../shared/layout.js';
import { supportGap } from '../sim/support.js';

/** Bodies shown for every one the rules know. The interface multiplies its numbers by this on every quality level. */
export const CROWD_X = 3;
const N = GRID.n, C = N * N, CELL = 4, ORG = GRID.x0, FULL = 64;             // FULL: bodies per cell that the field texture can express
// max: bodies drawn at most, heaps included. x: bodies drawn per body in the rules. heap: most corpses left lying. den: texels of the crowding map. lod: pixels per metre above which the near and the middle figure are used. tris: a crowd that would need more gets the simpler middle figure. edge: metres beyond the picture up to which cells are filled while it stands still (C-228): the longest shadow of the day is 3.3 m, a cell reaches 2.8 m past its middle. On the side towards which the picture moves it is EDGE again, or people are missing along the rim. whole: triangles the whole picture may have, everything else and all shadows included (C-230); in a packed street as many bodies get legs as there is room for, see LEGS
export const TIERS = {
  high: { max: 36000, x: 3, heap: 2600, den: 640, lod: [27, 5.2], tris: 200e3, edge: 11, whole: 580e3 },
  mid: { max: 20000, x: 2, heap: 1500, den: 640, lod: [34, 5.6], tris: 130e3, edge: 11 },
  pad: { max: 9000, x: 1.5, heap: 700, den: 320, lod: [46, 7], tris: 80e3 },
  low: { max: 9000, x: 1, heap: 600, den: 320, lod: [46, 7], tris: 80e3 },
};
/** Pixels a metre (ART-742). Below the first the figure for a packed street is the column of 14 triangles, above the second the one of 22 with legs; between the two it stays what it was. */
const TINY = [9.5, 10.5];
/** The same with TIERS.whole (C-230), by share instead of all at once: up to `from` pixels a metre (the camera a match starts with has 10.4) nobody in a packed street has legs, from `to` on everybody, as far as the triangles go. The share follows within `time` seconds and lets changes below `idle` pass, so bodies change one here, one there and never the whole street in one frame. keep: the most that everything else took is remembered for this long at least and twice as long at most, because the fixed shadows come round about every two seconds. */
const LEGS = { from: 10.45, to: 11.4, time: 0.6, idle: 0.05, keep: 2.2 };
/** Metres beyond the picture up to which cells are filled, and from how many metres a second on (TIERS.edge). */
const EDGE = 15, RUSHES = 12;
/** A real limit to the triangles of the horde (ART-743), only where the table below has a number: a tablet's whole picture must stay under 250,000 (REVIEW B1, TECH-120). A quality that is not in it allocates nothing, looks at nothing and compiles the same shaders as if this were not here.
    Who is over the limit is painted on the ground (swarm.js) instead, and it is taken from the rows furthest from the middle of the picture: never from the middle two thirds of the screen, never next to a unit, within `gate` metres of a gate, or within `spot` metres of where the player points, where their own shells have just been sent, and of the ground a called strike will hit: whoever can be hit can be seen (GD-256).
    band: metres over which figures and ground are mixed, so that there is no line. slack: only when the count is this far under the limit is anybody given back. back, off: metres a turn (a tenth of a second) by which the circle grows and shrinks, so it neither jumps nor goes to and fro. stay: seconds a spot is kept after the last shot or look at it. high: how high the camera stands at the start on a tablet; from higher up the middle that is never thinned is the same ground, not the same share of the screen.
    tris: by night and by day. 250,000 less the most that everything else took in the fullest pictures of waves 5 to 8 (C-222, tools/horde-limit.mjs): by day 120,000 in Block 8, 152,000 in Shanghai, 147,000 in Tokyo, each in the frame that draws the fixed shadows again, about every two seconds; without that frame 104,000, 103,000 and 121,000, which is what the numbers for the night go by (what was measured at night was less). */
const BUDGET = { block8: [145e3, 130e3], shanghai: [130e3, 95e3], tokyo: [120e3, 95e3] };
export const CAP = { band: 10, slack: 0.1, back: 1, off: 6, gate: 32, spot: 16, stay: 1.5, high: 127, tris: { pad: BUDGET, low: BUDGET } };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), hash = x => { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); };

/* ---------- metres to the nearest wall, once per map ---------- */
let wallOf = null;
function wallTexture(walk, key, blocked, houses, groundY) {
  if (wallOf?.key === key) return wallOf.tex; const S = N * CELL, d = new Float32Array(S * S), out = new Uint8Array(S * S * 2), D = 1, E = Math.SQRT2;
  const solid = new Uint8Array(S * S); for (let z = 0; z < S; z++) for (let x = 0; x < S; x++) solid[z * S + x] = (walk && !walk[(z >> 2) * N + (x >> 2)]) || (blocked && blocked(x + ORG + 0.5, z + ORG + 0.5)) ? 1 : 0;
  for (const b of houses) for (let z = Math.floor(b.z0 - ORG); z < b.z1 - ORG; z++) for (let x = Math.floor(b.x0 - ORG); x < b.x1 - ORG; x++) if (!b.f || Math.abs((x + ORG + 0.5 - b.x) * b.f[1] - (z + ORG + 0.5 - b.z) * b.f[0]) < b.w / 2 && Math.abs((x + ORG + 0.5 - b.x) * b.f[0] + (z + ORG + 0.5 - b.z) * b.f[1]) < b.d / 2) solid[z * S + x] = 1;
  const sweep = want => { for (let i = 0; i < d.length; i++) d[i] = solid[i] === want ? 0 : 99; const at = (z, x) => (z < 0 || x < 0 || z >= S || x >= S ? 99 : d[z * S + x]);
    for (let z = 0; z < S; z++) for (let x = 0; x < S; x++) { const i = z * S + x; if (d[i]) d[i] = Math.min(d[i], at(z, x - 1) + D, at(z - 1, x) + D, at(z - 1, x - 1) + E, at(z - 1, x + 1) + E); }
    for (let z = S - 1; z >= 0; z--) for (let x = S - 1; x >= 0; x--) { const i = z * S + x; if (d[i]) d[i] = Math.min(d[i], at(z, x + 1) + D, at(z + 1, x) + D, at(z + 1, x + 1) + E, at(z + 1, x - 1) + E); } };
  const signed = new Float32Array(S * S); sweep(1); for (let i = 0; i < d.length; i++) signed[i] = d[i] - 0.5; sweep(0); for (let i = 0; i < d.length; i++) if (solid[i]) signed[i] = 0.5 - d[i];
  for (let z = 0; z < S; z++) for (let x = 0; x < S; x++) { const i = z * S + x; out[i * 2] = clamp((signed[i] + 2) / 8, 0, 1) * 255; out[i * 2 + 1] = groundY ? clamp(groundY(x + ORG + 0.5, z + ORG + 0.5) / 8, 0, 1) * 255 : 0; }
  const tex = new THREE.DataTexture(out, S, S, THREE.RGFormat); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true; wallOf = { key, tex, signed, out }; return tex;
}
/** Kept up to date where houses fall (ruin-walls.js). */
export const wallMap = () => wallOf;

/**
 * opts: renderer, scene, materials { horde }, tier
 *   walk        Uint8Array(160*160), 1 = zombies may stand here (layout.grid.walk)
 *   land        the same for the sea outside the wall (seaMap() in src/sim/sea.js); null where there is none
 *   blocked     (x, z) => bool, finer than cells: wrecks. Read once.  houses: [{ x0, x1, z0, z1 }]
 *   groundY     (x, z) => height, e.g. pavements
 *   gore        blood (gore.js); outlives the crowd, which is built again when the quality changes
 *   speed       { walker, runner } metres per second, must match the simulation
 */
export function createHorde({ renderer, scene, materials, tier = 'high', walk: streets, land = null, home = null, blocked = null, houses = [], groundY = null, speed = { walker: 1.2, runner: 3 }, cap = 10, seed = 1, gore = null }) {
  const limitTris = CAP.tris[tier]?.[L0.id.split('.')[0]]?.[DAY ? 1 : 0] ?? 0, T = TIERS[tier] ?? TIERS.low, MAX = T.max, X = T.x, walk = streets.slice(); let rs = seed >>> 0; const ground = () => { for (let c = 0; c < C; c++) walk[c] = streets[c] || land?.[c] ? 1 : 0; }; ground();       // walk: streets and sea
  const rnd = () => { rs = (rs + 0x6D2B79F5) | 0; let t = Math.imul(rs ^ (rs >>> 15), 1 | rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  /* ---------- textures the graphics card reads ---------- */
  const tex = (a, w, h, format, filter, type = THREE.UnsignedByteType) => { const t = new THREE.DataTexture(a, w, h, format, type); t.minFilter = t.magFilter = filter; t.needsUpdate = true; return t; };
  const a0 = new Uint8Array(C * 4), a1 = new Uint8Array(C * 4), a2 = new Uint8Array(C * 4), table = new Uint16Array(TABLE).fill(65535), HW = 128, heapTex = new Float32Array(HW * Math.ceil(T.heap * 2 / HW) * 4);
  const f0 = tex(a0, N, N, THREE.RGBAFormat, THREE.LinearFilter), f1 = tex(a1, N, N, THREE.RGBAFormat, THREE.LinearFilter), f2 = tex(a2, N, N, THREE.RGBAFormat, THREE.LinearFilter), tTable = tex(table, 64, 64, THREE.RedIntegerFormat, THREE.NearestFilter, THREE.UnsignedShortType), tHeap = tex(heapTex, HW, heapTex.length / HW / 4, THREE.RGBAFormat, THREE.NearestFilter, THREE.FloatType);
  f0.minFilter = THREE.LinearMipmapNearestFilter; f0.generateMipmaps = true;                                                                                     // f0: wanted bodies / 64, share of runners, jam, pace / 3 (level 1 is the 8 m average)
  const wallTex = wallTexture(walk, streets, blocked, houses, groundY), signed = wallOf.signed, U = { f0: { value: f0 }, f1: { value: f1 }, f2: { value: f2 }, tWall: { value: wallTex }, tTable: { value: tTable } };   // f1: way to go. f2: height of the fallen, root of the density in the rules, closed (.5 barricade or vehicle, 1 wall), front row
  const sim = createCrowdSim(renderer, { size: MAX, den: T.den, fields: U, speed }), S = sim.uniforms; gore?.attach(S, tHeap, MAX + heapTex.length / 8, tier);

  /* ---------- drawing ---------- */
  const own = { ...S, f0: U.f0, f2: U.f2, tHeap: { value: tHeap }, uLive: { value: 0 }, uFrom: { value: 0 }, uT: { value: 0 }, uGrow: { value: 1 }, uSky: { value: 0.85 } }, uMap = { value: 0 }, group = new THREE.Group(), mat = walkerMaterial(materials.horde, own), geo = [0, 1, 2, 3, 4].map(walkerGeometry), cost = geo.map(g => g.userData.tris), body = new THREE.Mesh(geo[1], mat);
  body.receiveShadow = true; body.frustumCulled = false; body.name = 'crowd'; group.name = 'crowd'; group.add(body);
  let rest2 = null, uFrom2 = null, others = 0, top = 0, topT = 0, mine = 0, moved = 0, from = 0, legs = -1, seenAt = -1, told = false, blank = 0; if (T.whole) { uFrom2 = { value: 0 }; rest2 = new THREE.Mesh(geo[4], walkerMaterial(materials.horde, { ...own, uFrom: uFrom2 })); rest2.receiveShadow = true; rest2.frustumCulled = false; rest2.visible = false; group.add(rest2); }      // rest2: the bodies without legs while others have them. others: triangles of everything that is not the horde, shadows included, mine: of the horde without its shadow, both in the last picture. moved: of the shadows of what moves, without the horde; stage.render() sets the counter back after they are drawn, so they are counted from `from`, when the shadow of the horde, the last of them, is done. legs: bodies with legs, -1: not packed until now. seenAt: the counter as the last update left it; if it still says that, no picture was drawn since
  let cast = null, thin = null; if (DAY && T.den > 320) { thin = walkerGeometry(SHADE); cast = new THREE.Mesh(geo[2], walkerShadowMaterial(own)); cast.frustumCulled = false; cast.layers.set(4); group.add(cast); if (T.whole) { cast.renderOrder = 1; cast.onAfterRender = () => { moved = renderer.info.render.triangles - from - cast.geometry.instanceCount * cast.geometry.userData.tris; }; } }      // seen only by the moving-shadow camera in day-scene.js
  const sea2 = land && home ? seaTable() : null, seaTex = new Uint8Array(sea2 ? sea2.Q * sea2.Q * 4 : 4), tSea = tex(seaTex, sea2?.Q ?? 1, sea2?.Q ?? 1, THREE.RGBAFormat, THREE.LinearFilter), uSea = { value: new THREE.Vector4(0, 1.15, 0, FLOOR) }, uLow = { value: 0 }; if (sea2) sea2.cover.forEach((v, q) => { seaTex[q * 4 + 1] = v * 255; });
  for (const m of [mat, rest2?.material]) if (m) soak(m, DAY ? { uLow } : { tSea: { value: tSea }, uSea, uLow }); const uLack = { value: 0 }, uHint = { value: 0 }, carpet = createCarpet(materials.horde, { ...S, f1: U.f1, f2: U.f2, uMap, uT: own.uT, uLack, uHint, uSea, uLow, tSea: { value: tSea }, uDens: { value: cap * X / 16 }, uFill: { value: X < 2 ? 2 : X < 3 ? 1.3 : 1 } }, { cast: DAY && !cast, cut: limitTris > 0 }); group.add(carpet.mesh); scene.add(group);

  /* ---------- view ---------- */
  const PL = new Float32Array(24), frustum = new THREE.Frustum(), pm = new THREE.Matrix4(), cam = new THREE.Vector3(), last = new THREE.Vector3(1e9, 0, 0), ray = new THREE.Vector3(), win = [ORG, ORG, N * CELL], box = [0, 0, 0, 0]; let pxm = 10, lod = 1, tiny = false, forced = null, mx = 0, mz = 0; const FAR = 2500;      // mx, mz: the ground in the middle of the picture
  function look(camera, height) {
    camera.updateMatrixWorld(); pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pm); frustum.planes.forEach((p, i) => { PL[i * 4] = p.normal.x; PL[i * 4 + 1] = p.normal.y; PL[i * 4 + 2] = p.normal.z; PL[i * 4 + 3] = p.constant; }); cam.setFromMatrixPosition(camera.matrixWorld); sim.move.uVP.value.copy(pm);
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, mid = 0;                 // the part of the street that can be seen, and how large a metre is in its middle
    for (let k = 0; k < 5; k++) { ray.set(k === 4 ? 0 : k & 1 ? 1 : -1, k === 4 ? 0 : k & 2 ? 1 : -1, 0.5).unproject(camera).sub(cam); const l = ray.length(), t = ray.y < -0.02 * l ? Math.min(FAR / l, -cam.y / ray.y) : FAR / l; if (k === 4) { mid = t * l; mx = cam.x + ray.x * t; mz = cam.z + ray.z * t; continue; } const x = cam.x + ray.x * t, z = cam.z + ray.z * t; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    pxm = height / (2 * Math.tan(camera.fov * Math.PI / 360) * Math.max(mid, 1)); const pad = 20; box[0] = clamp(x0 - pad, ORG, -ORG - 1); box[1] = clamp(z0 - pad, ORG, -ORG - 1); box[2] = clamp(x1 + pad, ORG + 1, -ORG); box[3] = clamp(z1 + pad, ORG + 1, -ORG);
    const side = Math.max(box[2] - box[0], box[3] - box[1]) < 308 ? 320 : N * CELL; win[2] = side; if (side !== 320) win[0] = win[1] = ORG; else for (const k of [0, 1]) win[k] = clamp(Math.round(((box[k] + box[k + 2]) / 2 - 160) / 8) * 8, ORG, -ORG - 320);
  }
  const inside = (x, y, z, r) => { for (let k = 0; k < 24; k += 4) if (PL[k] * x + PL[k + 1] * y + PL[k + 2] * z + PL[k + 3] < -r) return false; return true; };

  // edge: for each side of the picture how far beyond it cells are filled. A side that moves outwards, by panning or by the wheel, gets all of EDGE at once and gives it back within a second
  const edge = new Float32Array(6).fill(T.edge ?? EDGE), out6 = new Float32Array(6), PL0 = new Float32Array(24), near6 = (x, z) => { for (let i = 0, k = 0; i < 6; i++, k += 4) if (PL[k] * x + PL[k + 1] + PL[k + 2] * z + PL[k + 3] < -edge[i]) return false; return true; };
  function widen(dt) { if (!T.edge) return; for (let i = 0, k = 0; i < 6; i++, k += 4) { const v = ((PL[k] - PL0[k]) * mx + PL[k + 1] - PL0[k + 1] + (PL[k + 2] - PL0[k + 2]) * mz + PL[k + 3] - PL0[k + 3]) / Math.max(dt, 1e-3); out6[i] = Math.max(Math.min(v, RUSHES * 1.5), out6[i] - dt * RUSHES, 0); edge[i] = T.edge + (EDGE - T.edge) * Math.min(1, out6[i] / RUSHES); } PL0.set(PL); }

  /* ---------- how far a cell can share its bodies to both sides: the walkable run through it, east-west and north-south ---------- */
  const REACH = 5, runX = new Uint8Array(C * 2), runZ = new Uint8Array(C * 2), grain = new Float32Array(C), even = new Float32Array(C); for (let c = 0; c < C; c++) grain[c] = even[c] = 0.65 + 0.7 * hash(c * 0.37 + 1);
  const runs = () => { runX.fill(0); runZ.fill(0); for (let c = 0; c < C; c++) if (streets[c]) { const walk = streets, x = c % N, z = (c / N) | 0; let k = 0; while (k < REACH && x - k > 0 && walk[c - k - 1]) k++; runX[c * 2] = k; k = 0; while (k < REACH && x + k < N - 1 && walk[c + k + 1]) k++; runX[c * 2 + 1] = k; k = 0; while (k < REACH && z - k > 0 && walk[c - (k + 1) * N]) k++; runZ[c * 2] = k; k = 0; while (k < REACH && z + k < N - 1 && walk[c + (k + 1) * N]) k++; runZ[c * 2 + 1] = k; } }; runs();
  // The rules send everyone down the shortest line. Seen from above that is a thread, so directions are evened out across the street.
  let flowSum = NaN; function layFlow(flow) {
    let q = 0; for (let c = 7; c < C * 2; c += 61) q = (q * 31 + flow[c] + 128) % 1000003; if (q === flowSum) return; flowSum = q; bent.length = 0;
    for (let c = 0; c < C; c++) { if (!walk[c]) continue; const fx = flow[c * 2], fz = flow[c * 2 + 1], along = Math.abs(fx) > Math.abs(fz), run = along ? runZ : runX, st = along ? N : 1; let x = 0, z = 0, n = 0; for (let k = -run[c * 2]; k <= run[c * 2 + 1]; k++) { const t = c + k * st; x += flow[t * 2]; z += flow[t * 2 + 1]; n++; } x = fx + x / n * 2; z = fz + z / n * 2; const l = Math.hypot(x, z) || 1; a1[c * 4] = 127.5 + 127.5 * x / l; a1[c * 4 + 1] = 127.5 + 127.5 * z / l; }
    f1.needsUpdate = true;
  }

  /* ---------- around people on foot and on tracks ----------
     Up close the picture has to be the truth: a body stands where the rules have one, or bullets go through it. So within NEAR metres of a living ground unit nobody is moved across the street, and cells that the rules
     treat as empty (BULLET.blocks) are empty; from there to NEAR + FADE metres the evening out comes back, so there is no edge to be seen. Whoever goes for a unit (field.hunted, drift) walks and looks towards it. */
  const NEAR = 28, FADE = 16, close = new Float32Array(C), closeCells = [], bent = [], folk = []; let team = null, feed = null;
  function layNear(F) {
    for (const c of bent) { a1[c * 4] = bend[c * 2]; a1[c * 4 + 1] = bend[c * 2 + 1]; a1[c * 4 + 3] = 0; } bent.length = 0; for (const c of closeCells) { close[c] = 0; a1[c * 4 + 2] = 0; } closeCells.length = folk.length = 0;
    for (const p of team ?? []) if (!p.down && p.kind !== 'owl' && p.x > box[0] - NEAR && p.x < box[2] + NEAR && p.z > box[1] - NEAR && p.z < box[3] + NEAR) folk.push(p);
    for (const p of folk) disc(p.x, p.z, NEAR + FADE, (c, d) => { const k = clamp((NEAR + FADE - d) / FADE, 0, 1), q = k * k * (3 - 2 * k); if (q <= close[c]) return; if (!close[c]) closeCells.push(c); close[c] = q; a1[c * 4 + 2] = q * 255; });
    if (F.drift) for (const c of F.hunted) { if (a1[c * 4 + 3]) continue; bent.push(c); bend[c * 2] = a1[c * 4]; bend[c * 2 + 1] = a1[c * 4 + 1]; a1[c * 4 + 3] = 255; a1[c * 4] = 127.5 + F.drift[c * 2]; a1[c * 4 + 1] = 127.5 + F.drift[c * 2 + 1]; }
    folk.sort((p, q) => Math.hypot(p.x - (box[0] + box[2]) / 2, p.z - (box[1] + box[3]) / 2) - Math.hypot(q.x - (box[0] + box[2]) / 2, q.z - (box[1] + box[3]) / 2)); f1.needsUpdate = true;
  }
  const bend = new Uint8Array(C * 2), disc = (x, z, r, fn) => { const i0 = Math.max(0, Math.floor((x - r - ORG) / 4)), i1 = Math.min(N - 1, Math.floor((x + r - ORG) / 4)), j0 = Math.max(0, Math.floor((z - r - ORG) / 4)), j1 = Math.min(N - 1, Math.floor((z + r - ORG) / 4)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const c = j * N + i, d = Math.hypot(ORG + i * 4 + 2 - x, ORG + j * 4 + 2 - z); if (d < r && walk[c]) fn(c, d); } };

  /* ---------- the field, ten times a second ---------- */
  /** The sea as the ground shows it, from the table it shares with the small map: ground to be drawn wherever it can lie, in one piece a square. Returns how many pieces. */
  function laySea(F, cl) {
    if (turn & 1 || !sea2.laid) { sea2.lay(F); tSea.needsUpdate = true; } const { Q, level, cover, up } = sea2; let n = 0;
    for (let q = 0; q < Q * Q; q++) { seaTex[q * 4] = Math.sqrt(Math.min(1, level[q] / 16)) * 255; seaTex[q * 4 + 2] = up[q] * 255; if (!(cover[q] > 0.004)) { const e = q % Q; if (!((e && cover[q - 1] > 0.004) || (e < Q - 1 && cover[q + 1] > 0.004) || cover[q - Q] > 0.004 || cover[q + Q] > 0.004)) continue; }
      const i = q % Q * 4, j = ((q / Q) | 0) * 4; if (!inside(ORG + i * 4 + 8, 1, ORG + j * 4 + 8, 12)) continue; for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) stamp[(j + b) * N + i + a] = -turn; cl[n * 4] = i; cl[n * 4 + 1] = j; cl[n * 4 + 3] = 0; cl[n++ * 4 + 2] = 4; }
    return n;
  }
  const sp = new Float32Array(C), sr = new Float32Array(C), jam = new Float32Array(C), front = new Uint8Array(C), want = new Float32Array(C), stamp = new Int32Array(C), base2 = new Uint8Array(C); for (let c = 0; c < C; c++) base2[c] = walk[c] ? 0 : 255;
  /* Before a gate everybody is drawn, further out only as many as there is room for. The change runs out in a fan from the gate and takes its last 20 m to do it: along the road it was a rectangle with ruled edges (ART-168). rim: the bodies thin out with the sea itself towards the river and the end of the land, seen from high up; and no cell draws more than half of what stands there on average, or full lanes between the ruins make ruled bands. */
  const fan = sea2 ? new Float32Array(C) : null, rim = sea2 ? new Float32Array(C) : null, square = sea2 ? new Int32Array(C).fill(-1) : null; if (fan) { const S1 = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, FAN = 92; for (let c = 0; c < C; c++) { const x = ORG + (c % N) * 4 + 2, z = ORG + ((c / N) | 0) * 4 + 2; if (home[c]) { fan[c] = rim[c] = 1; continue; } square[c] = ((c / N) >> 2) * sea2.Q + ((c % N) >> 2); rim[c] = S1(sea2.cover[square[c]] / 0.6 - 0.1);
    for (let i = 0; i < sea2.outer; i++) { const g = GATES[i], dx = x - g.x, dz = z - g.z, f = dx * g.d[0] + dz * g.d[1], r = Math.hypot(dx, dz); if (f < -6 || r > FAN) continue; const s = Math.abs(dz * g.d[0] - dx * g.d[1]) / (g.half + 5 + 0.6 * Math.max(f, 0)); fan[c] = Math.max(fan[c], (1 - S1((r - FAN + 20 + 8 * (hash(c) - 0.5)) / 20)) * (1 - S1((s - 0.7) / 0.6))); } } }
  const SHARE = 0.4, live = [], shown = [], mound = new Float32Array(C), SPREAD = 0.86; let turn = 0, share = 1, total = 0, out = 1, lack = 0, inView = 0, dying = 0;
  /* The limit (CAP). keep: the share of a cell's bodies that stay figures. safe: 1 where everybody stays whatever happens, less over CAP.band metres around it: for good at the gates, for a while at the spots. reach: metres from the middle of the picture up to which everybody stays; from there it falls to nothing over CAP.band metres. Returns how many bodies of the rules went to the ground. */
  const cells = () => (limitTris ? new Float32Array(C) : null), keep = cells()?.fill(1), away = cells(), load = cells(), safe = cells(), gates = cells(), bare = cells(), fresh = cells(), loose = [], spots = [], lit = [], capped = { limit: 0, sure: 0, cut: 0, reach: 1e4, ms: 0 }, RIM = 2.9, RUSH = 40, ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, holdOn = d => 1 - ease((d - RIM) / CAP.band); let reach = 1e4, rush = 0, aged = 9, gone1 = 0, skim = false;      // RIM: from the middle of a cell to its corner
  if (limitTris) for (let c = 0; c < C; c++) { const x = ORG + (c % N) * 4 + 2, z = ORG + ((c / N) | 0) * 4 + 2; for (const g of GATES) safe[c] = gates[c] = Math.max(gates[c], holdOn(Math.hypot(x - g.x, z - g.z) - CAP.gate)); }
  /** Somebody may be hit there in the next `t` seconds. */
  const note = (x, z, t, eye = false) => { const o = spots.find(q => q.eye === eye && Math.hypot(q.x - x, q.z - z) < (eye ? 2 : 1)); if (o) { if (eye) { o.x = x; o.z = z; } o.t = Math.max(o.t, now + t); } else if (spots.push({ x, z, t: now + t, eye }) > 24) spots.splice(Math.max(0, spots.findIndex(q => q.eye)), 1); };      // eye: where the player points; it moves along, and is the first to be forgotten: a shell in the air is not (TECH-144)
  function guard(F) {
    for (const c of lit) safe[c] = gates[c]; lit.length = 0; const ring = (x, z, r, gap) => disc(x, z, r + CAP.spot + CAP.band + RIM, (c, d) => { const k = holdOn((gap ? gap(ORG + (c % N) * 4 + 2, ORG + ((c / N) | 0) * 4 + 2) : d) - CAP.spot); if (k > safe[c]) { safe[c] = k; lit.push(c); } });
    if (F.aim) note(F.aim.x, F.aim.z, CAP.stay, true); for (let k = spots.length - 1; k >= 0; k--) if (!(spots[k].t > now && spots[k].t < now + 20)) spots.splice(k, 1); for (const o of spots) ring(o.x, o.z, 0);
    for (const kind in F.support) { const o = F.support[kind], K = callOf(kind, o.arsenal); if (o.at > 0) { const m = (K.len ?? 0) / 2; ring(o.x + Math.sin(o.dir) * m, o.z + Math.cos(o.dir) * m, m + (K.half ?? K.spread + K.r), (x, z) => supportGap(kind, o, x, z)); } }
  }
  function limit(F, cut) {
    if (skim || !cut && aged < 0.095) return gone1; aged = 0;      // ten times a second and no more, however often a kill has the crowd laid out again: the circle and those who climb back go by these turns (TECH-140, 143)
    const t0 = performance.now(); guard(F); for (const c of loose) keep[c] = 1; loose.length = 0; const e = pm.elements, per = X * share, lim = (Math.floor(limitTris / cost[lod === 1 ? tiny ? 4 : 2 : lod]) - heapN - 96 - Math.max(0, dying) * 1.1) / 1.05; const held = 2 / 3 * Math.min(1, CAP.high / Math.max(cam.y, 1)); let sure = 0, far = 0;      // held: the part of the screen that is never thinned, kept to the same ground when the camera goes further out. Counted in the figure for a packed street: before anybody is taken away the crowd gets the cheaper figure
    for (const c of shown) { const x = ORG + (c % N) * 4 + 2, z = ORG + ((c / N) | 0) * 4 + 2, f = fan ? Math.max(fan[c], close[c]) : 1, n = sp[c] * (f + (1 - f) * out) * per, w = e[3] * x + e[7] + e[11] * z + e[15], px = (e[0] * x + e[4] + e[8] * z + e[12]) / w, py = (e[1] * x + e[5] + e[9] * z + e[13]) / w;
      const k = close[c] > 0 ? 1 : Math.max(safe[c], 1 - ease((Math.max(Math.abs(px), Math.abs(py)) - held) / 0.15)); sure += n * k; if (k < 1) { away[c] = Math.hypot(x - mx, z - mz); far = Math.max(far, away[c]); load[c] = n * (1 - k); keep[c] = k; loose.push(c); } }
    const part = (c, r) => 1 - ease((away[c] - r) / CAP.band), count = r => { let s = sure; for (const c of loose) s += load[c] * part(c, r); return s; }, solve = aim => { let a = 0, b = far; for (let k = 0; k < 10; k++) { const m = (a + b) / 2; if (count(m) > aim) b = m; else a = m; } return a; };
    const have = reach < far ? count(reach) : count(far); if (have > lim) { const r = solve(lim * (1 - CAP.slack / 2)); reach = cut ? r : Math.max(r, Math.min(reach, far) - CAP.off); } else if (reach < 1e4 && have < lim * (1 - CAP.slack)) { const r = solve(lim * (1 - CAP.slack / 2)); reach = cut ? r : Math.min(r, reach + CAP.back); if (reach >= far - 0.5) reach = 1e4; }
    let gone = 0; for (const c of loose) { const p = part(c, reach); keep[c] += (1 - keep[c]) * p; gone += load[c] * (1 - p); }
    // Where the player has only just turned to, people come up at once and not when their turn comes: the cell stands in the table of free places RUSH times as often for three seconds, and the ground lets go of its heads no faster than that.
    rush = 0; for (const c of shown) { if (bare[c] && safe[c] > 0.5 && keep[c] > 0.5) fresh[c] = 30; bare[c] = keep[c] < 0.5 ? 1 : 0; if (fresh[c] > 0) { fresh[c]--; const f = fan ? Math.max(fan[c], close[c]) : 1; rush += sp[c] * keep[c] * (f + (1 - f) * out) * (RUSH - 1); } }
    capped.limit = lim; capped.sure = sure; capped.cut = gone; capped.reach = reach; capped.far = far; capped.ms += performance.now() - t0; return gone1 = per > 0 ? gone / per : 0;
  }
  function encode(F, cut = false) {
    const { walkers: W, runners: R, flow, shut } = F; layFlow(flow); layNear(F); turn++;
    for (const c of live) { sp[c] = sr[c] = want[c] = front[c] = 0; a0[c * 4] = a2[c * 4 + 1] = a2[c * 4 + 3] = 0; } live.length = shown.length = 0; let sea = 0;
    const i0 = Math.max(0, Math.floor((box[0] - ORG) / 4) - REACH), i1 = Math.min(N - 1, Math.floor((box[2] - ORG) / 4) + REACH), j0 = Math.max(0, Math.floor((box[1] - ORG) / 4) - REACH), j1 = Math.min(N - 1, Math.floor((box[3] - ORG) / 4) + REACH);
    const add = (c, n, r) => { if (stamp[c] !== turn) { stamp[c] = turn; live.push(c); } sp[c] += n; sr[c] += r; };
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const c = j * N + i, n = W[c] + R[c]; if (n < 0.03) continue; const r = R[c], along = Math.abs(flow[c * 2]) > Math.abs(flow[c * 2 + 1]), run = along ? runZ : runX, st = along ? N : 1; let a = c, b = c, own = 1 - close[c], sum = grain[c] * own;
      for (let k = run[c * 2]; k > 0 && !shut?.[a - st]; k--) { a -= st; sum += grain[a] * (1 - close[a]); } for (let k = run[c * 2 + 1]; k > 0 && !shut?.[b + st]; k--) { b += st; sum += grain[b] * (1 - close[b]); }
      if (own <= 0) { add(c, n, r); continue; }
      const q = SPREAD * own, s = q / sum; add(c, n * (1 - q), r * (1 - q)); for (let t = a; t <= b; t += st) if (close[t] < 1) { const g = s * grain[t] * (1 - close[t]); add(t, n * g, r * g); }
    }
    for (const c of closeCells) {                                         // what the rules look through is not drawn: it joins the fullest neighbour
      const n = sp[c]; if (close[c] < 0.6 || !(n > 0) || W[c] + R[c] > BULLET.blocks) continue; let to = -1, m = BULLET.blocks; for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const t = c + p + q * N; if (t >= 0 && t < C && W[t] + R[t] > m) { m = W[t] + R[t]; to = t; } }
      if (to >= 0) add(to, n, sr[c]); sp[c] = sr[c] = 0;
    }
    // Jammed if the way ahead is shut, or full and itself jammed; walks back one cell per turn, so a breach releases the crowd in a wave.
    total = 0; for (let k = 0, m = live.length; k < m; k++) {
      const c = live[k], fx = (a1[c * 4] - 127.5) / 127.5, fz = (a1[c * 4 + 1] - 127.5) / 127.5, ax = Math.abs(fx) > 0.38 ? Math.sign(fx) : 0, az = Math.abs(fz) > 0.38 ? Math.sign(fz) : 0, t = c + ax + az * N; let q = 0, e = 0;
      if (t === c || t < 0 || t >= C || !walk[t]) q = 1; else if (shut?.[t]) { q = 1; e = 1; } else { q = clamp((sp[t] - cap * 0.5) / (cap * 0.35), 0, 1) * jam[t]; if (front[t] === 1) e = 0.5; }
      jam[c] += clamp(q - jam[c], -0.5, 0.34); front[c] = e === 1 ? 1 : 0; a2[c * 4 + 3] = e * 255;
      if (e === 1 && sp[c] > 0.5) { const m = sp[c] * 0.3; if (stamp[t] !== turn) { stamp[t] = turn; live.push(t); } sp[t] += m; sr[t] += sr[c] * 0.3; sp[c] -= m; sr[c] *= 0.7; jam[t] = 1; front[t] = 0; a2[t * 4 + 3] = 255; a2[t * 4] = Math.max(a2[t * 4], a2[c * 4]); }   // the front row leans into the barricade
    }
    for (const c of live) { const x = ORG + (c % N) * 4 + 2, z = ORG + ((c / N) | 0) * 4 + 2; if (sp[c] < 0.02 || x < win[0] + 4 || z < win[1] + 4 || x > win[0] + win[2] - 4 || z > win[1] + win[2] - 4 || !near6(x, z)) continue; shown.push(c); const w = fan ? Math.max(fan[c], close[c]) : 1; sea += sp[c] * (1 - w); total += sp[c] * w; }
    // Whoever is in the streets is drawn first; the sea gets what is left, and SHARE of the places at least. Those who find none are in the ground (swarm.js): lack is how many in a hundred.
    const room = MAX * 0.96 - heapN - Math.min(dying, MAX * 0.2); out = sea ? Math.min(1, Math.max(room * SHARE, room - total * X) / (sea * X)) : 1; const all = total + sea; total += sea * out; share = Math.min(1, room / Math.max(1, total * X)); lack = all ? 1 - total * share / all : 0; inView = 0; if (limitTris) total -= limit(F, cut);
    const step = TABLE / Math.max(0.5, total + rush); let acc = rnd(), o = 0; const cl = carpet.cells; let cells = sea2 ? laySea(F, cl) : 0; const room4 = carpet.max, g = shown.length > 4500 ? 4 : shown.length > 2000 ? 2 : 1;        // g: cells along one side of a piece of the ground; larger ones when much of the map is in sight, so the list never runs over
    for (const c of shown) {
      const n = sp[c], f = fan ? Math.max(fan[c], close[c]) : 1, m = n * (f + (1 - f) * out) * (rim && uLow.value > 0 && square[c] >= 0 ? 1 - uLow.value * (1 - close[c]) * (1 - rim[c] * Math.min(1, 0.5 * sea2.level[square[c]] / n)) : 1) * (limitTris ? keep[c] : 1), w = want[c] = Math.min(62, m * X * share), x = c % N, z = (c / N) | 0; inView += n; a0[c * 4] = Math.max(1, Math.round(w / FULL * 255)); a0[c * 4 + 1] = clamp(sr[c] / n, 0, 1) * 255; a0[c * 4 + 2] = jam[c] * 255; a0[c * 4 + 3] = clamp((a1[c * 4 + 3] ? HORDE.hunt.pace : 1) * (F.zoneDark?.[c] ? 1.25 : 1) * (F.pace ? F.pace[c] : 1) / 3, 0, 1) * 255; a2[c * 4 + 1] = Math.sqrt(clamp(n / cap, 0, 1)) * 255;
      for (acc += m * step * (rush && fresh[c] > 0 ? RUSH : 1); acc >= 1 && o < TABLE; acc--) table[o++] = c;
      for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const u = x + p, v = z + q; if (u < 0 || v < 0 || u >= N || v >= N) continue; const a = u - u % g, b = v - v % g, t = b * N + a; if (stamp[t] === -turn || cells >= room4) continue; stamp[t] = -turn; cl[cells * 4] = a; cl[cells * 4 + 1] = b; cl[cells * 4 + 2] = g; cl[cells * 4 + 3] = limitTris ? Math.round(255 * Math.max(1 - Math.min(keep[t], keep[c]), fresh[t] / 30)) : 0; cells++; }
    }
    table.fill(o ? table[0] : 65535, o); for (let c = 0; c < C; c++) a2[c * 4 + 2] = shut?.[c] && walk[c] ? 128 : base2[c]; carpet.set(cells); uLack.value = lack * cap * X / 16; f0.needsUpdate = f2.needsUpdate = tTable.needsUpdate = true;
  }

  /* ---------- hits ---------- */
  const E0 = sim.move.uE0.value, E1 = sim.move.uE1.value, dead = new Float32Array(24); let ev = 0, deadT = 0;
  /** Bodies shown inside a circle, by the field as it was before the hit. */
  function around(x, z, r) { let s = 0; const i0 = Math.max(0, Math.floor((x - r - ORG) / 4)), i1 = Math.min(N - 1, Math.floor((x + r - ORG) / 4)), j0 = Math.max(0, Math.floor((z - r - ORG) / 4)), j1 = Math.min(N - 1, Math.floor((z + r - ORG) / 4)), area = Math.min(1, Math.PI * r * r / 16); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(i * 4 + ORG + 2 - x, j * 4 + ORG + 2 - z); if (d < r + 2) s += want[j * N + i] * Math.min(area, (r + 2 - d) / 4); } return s; }
  /** Returns how many fall, or 0 when nobody sees it. */
  function hit(x, z, r, n, how, power = 0, dx = 0, dz = 0, real = 1) {
    if (ev >= EVENTS || !inside(x, 1, z, r + 14)) return 0; const have = around(x, z, r); if (have < 0.2) return 0; let p = n * X * share / have; if (p > 1) { if (n < 1e5) r *= Math.min(1.6, Math.sqrt(p)); p = 1; }
    E0[ev].set(x, z, r, p); E1[ev].set(power, dx, dz, how); ev++; const m = p * have * real; dying += m; dead[deadT | 0] += m; if (real === 1) bury(x, z, r, m); return m;         // real: below 1 for effects, whose dead are counted by the kills that come with them
  }
  // How people die goes by the weapon, never by the size of the circle: only explosions throw bodies. Anything not listed is a bullet or has no cause: they drop where they stand.
  const DROP = 0, BLAST = 1, LINE = 2, CRUSH = 3, FORCE = { rocket: 1.5, bazooka: 1.1, missile: 1.2, strike: 1.2, canister: 1.2, cannon: 1.1, stomp: 1, howitzer: 1.4, bomblet: 1.1, breaker: 1.9, barrage: 1.1, hornet: 1.1, lance: 1.1 }, shells = [], ways = [];
  /* Whoever is inside when a rocket, a shell or a strike goes off is dead, however many they are; `n` of the event is not asked. The hole stays: evening the crowd out across the street must not pour it full again,
     and nobody rises in it (crowd-sim.js). It closes from its edge as fast as people walk. */
  const ALL = new Set(['rocket', 'bazooka', 'missile', 'strike', 'cannon', 'canister', 'sabot', 'howitzer', 'bomblet', 'breaker', 'barrage', 'hornet', 'lance']), WIDE = UNITS.anvil.main.half + 0.3, THIN = 1.05, holes = [], dents = []; let dented = 0;
  function wipe(e, how) {
    const line = how === LINE, r = e.r ?? 1.5, half = e.w === 'sabot' ? THIN : WIDE; if (ev >= EVENTS || !inside(e.x, 1, e.z, r + 14)) return 0; const push = line || how === DROP ? 1 : 0, dx = (e.dx ?? 0), dz = (e.dz ?? 0);
    const m = line ? along(e.x, e.z, dx, dz, r, half) : around(e.x, e.z, r); E0[ev].set(e.x, e.z, line ? r + 0.2 : r, line ? half : 1); E1[ev].set(line ? 1 : FORCE[e.w], dx * push, dz * push, line ? 5 : BLAST); ev++;
    dying += m; dead[deadT | 0] += m; bury(e.x, e.z, line ? Math.min(r, 3) : r, Math.min(m, T.heap * 0.2)); if (holes.length >= HOLES) holes.shift(); holes.push({ x: e.x, z: e.z, r, w: line ? half : 0, dx, dz, t: now }); dented = -1; return m;
  }
  /** Bodies shown in the strip of a shell. */
  function along(x, z, dx, dz, r, w) { let s = 0; for (let d = -r + 0.5; d < r; d++) for (const q of [-w / 2, w / 2]) { const c = cellAt(x + dx * d - dz * q, z + dz * d + dx * q); if (c >= 0) s += want[c] / 16 * w; } return s; }
  function layHoles() {
    let n = 0; for (let k = holes.length - 1; k >= 0; k--) { const h = holes[k], t = now - h.t, r = h.w ? h.r : h.r - t * 1.6; if (r < h.r * 0.35 || t < 0 || h.w && t > 1.5) { holes.splice(k, 1); dented = -1; continue; } sim.move.uH0.value[n].set(h.x, h.z, r, h.w); sim.move.uH1.value[n++].set(h.dx, h.dz, 0, 0); }
    for (let k = doors.length - 1; k >= 0; k--) { const d = doors[k]; if (now - d.t > 3.5) doors.splice(k, 1); else if (n < HOLES) { sim.move.uH0.value[n].set(d.x + d.dx * 7, d.z + d.dz * 7, 9, d.w); sim.move.uH1.value[n++].set(d.dx, d.dz, 0, 0); } }
    sim.move.uHn.value = n; if (dented === n) return; dented = n; for (const c of dents.splice(0)) grain[c] = even[c];
    for (const h of holes) if (!h.w) for (let q = h.z - h.r; q <= h.z + h.r; q += 4) for (let p = h.x - h.r; p <= h.x + h.r; p += 4) { const c = cellAt(p, q); if (c >= 0 && Math.hypot(ORG + (c % N) * 4 + 2 - h.x, ORG + ((c / N) | 0) * 4 + 2 - h.z) < h.r - 1) { grain[c] = 0.04 * even[c]; dents.push(c); } }
  }
  /* Bullets take the front row (front() in crowd-sim.js). What a shooter's rounds still owe is carried over from frame to frame, so the number is right even where few stand in front at once. */
  const ROUNDS = new Set(['rifle', 'pistol', 'mg', 'gatling']), guns = [], ROW = 2, BACK = 14;
  function shoot(e) { if (!inside(e.x, 1, e.z, 14)) return 0; let g = guns.find(q => q.slot === e.slot && (q.w === e.w || q.owed < 1)); if (!g) guns.push(g = { slot: e.slot, owed: 0 }); const m = e.n * X * share; Object.assign(g, { w: e.w, x: e.x, z: e.z, dx: e.dx, dz: e.dz, t: now, d: e.d ?? 10 }); g.owed += m; g.owed -= clear(e, g.owed); dying += m; dead[deadT | 0] += m; bury(e.x, e.z, Math.max(1.5, e.r ?? 1.5), m); return m; }
  /** Up close, a cell that has just been shot empty in the rules is empty in the picture too: whoever was left in it falls now, and counts. */
  function clear(e, owed) {
    let n = 0; if (feed) disc(e.x, e.z, 5.5, c => { if (ev >= EVENTS - 6 || feed.shut?.[c] || front[c] || close[c] < 0.6 || !(want[c] > 0) || want[c] > owed - n + 1.5 || feed.walkers[c] + feed.runners[c] > BULLET.blocks) return; n += want[c]; want[c] = 0; E0[ev].set(ORG + (c % N) * 4 + 2, ORG + ((c / N) | 0) * 4 + 2, 2, 1); E1[ev].set(0, e.dx, e.dz, 6); ev++; }); return Math.min(n, owed);
  }
  function serve() {
    const from = ev; for (let i = guns.length - 1; i >= 0; i--) if (now - guns[i].t > 2) { stats.late += guns[i].owed; guns.splice(i, 1); }
    guns.sort((p, q) => (p.turn ?? 0) - (q.turn ?? 0)); for (const g of guns) {
      if (ev >= EVENTS || ev - from >= 6) break; if (g.owed < 1 || around(g.x + g.dx * 3, g.z + g.dz * 3, 6) < 0.5) continue;
      let near = false; for (let k = from; k < ev; k++) if (Math.hypot(E0[k].x - g.x, E0[k].y - g.z) < 9) near = true; if (near) continue;        // two shooters at one spot take turns, or both would claim the same body
      const n = Math.min(ROW, Math.floor(g.owed)); g.owed -= n; g.turn = now; E0[ev].set(g.x, g.z, BACK, Math.min(10, Math.max(1, g.d - 2))); E1[ev].set(n, g.dx, g.dz, 4); ev++;
    }
  }
  const strike = e => { const how = e.w === 'crush' ? CRUSH : e.w === 'cannon' && !e.burst || e.w === 'sabot' ? LINE : FORCE[e.w] ? BLAST : DROP, push = how === BLAST && e.w !== 'canister' ? 0 : 1, m = ALL.has(e.w) && (how === BLAST || e.dx !== undefined) ? wipe(e, how) : ROUNDS.has(e.w) && e.dx !== undefined ? shoot(e) : hit(e.x, e.z, Math.max(1.5, e.r ?? 1.5), e.n, how, how === BLAST ? FORCE[e.w] : 0, (e.dx ?? 0) * push, (e.dz ?? 0) * push); gore?.kill(e.x, e.z, Math.max(1.5, e.r ?? 1.5), m || e.n * CROWD_X, how === BLAST, FORCE[e.w] ?? 0, (e.dx ?? 0) * push, (e.dz ?? 0) * push, m > 0); };
  /** Before a tick's events are acted out: notes on each kill where the shot came from, and for the cannon whether it is the burst at the end of the shell's path (it sits exactly on the end of the shot; the event itself does not say). */
  function brief(list, players) {
    team = players;
    for (const p of players ?? []) { const w = ways[p.slot] ??= { x: p.x, z: p.z, dx: 0, dz: 0 }, x = p.x - w.x, z = p.z - w.z, l = Math.hypot(x, z); if (l > 0.4) { w.x = p.x; w.z = p.z; w.dx = x / l; w.dz = z / l; } }      // which way everyone is going: the run over are smeared along it
    for (const e of list) if (e.t === 'climb') climbs.push(e);
    if (limitTris) for (const e of list) if (e.t === 'shot' && e.slot === feed?.me && ALL.has(e.w) && e.tx !== undefined) note(e.tx, e.tz, (e.ft ?? 0) + CAP.stay);      // where my own shells come down
    for (const e of list) if (e.t === 'shot' && e.w === 'cannon' && e.slot !== undefined) { const l = Math.hypot(e.tx - e.x, e.tz - e.z) || 1; shells[e.slot] = { tx: e.tx, tz: e.tz, dx: (e.tx - e.x) / l, dz: (e.tz - e.z) / l }; }
    for (const e of list) if (e.t === 'kills' && e.slot !== undefined) {
      const p = players?.[e.slot], x = p ? e.x - p.x : 0, z = p ? e.z - p.z : 0, l = Math.hypot(x, z); if (l > 0.5) { e.dx = x / l; e.dz = z / l; e.d = l; }
      if (e.w === 'crush' && ways[e.slot]) { e.dx = ways[e.slot].dx; e.dz = ways[e.slot].dz; }
      if (e.w === 'cannon') { const s = shells[e.slot]; if (s) { e.dx = s.dx; e.dz = s.dz; e.burst = Math.hypot(e.x - s.tx, e.z - s.tz) < 0.3; } }
    }
  }
  /** Over a barricade that holds (event `climb`): the rules have already put them down inside; here those nearest to the spot climb up from the front row and over. Nobody rises from the ground behind it meanwhile, or they would be there twice. */
  const climbs = [], doors = [], over = [];
  function climb(e) {
    const c = cellAt(e.x, e.z), g = GATES[e.gate]; if (!g || c < 0 || ev >= EVENTS || !inside(e.x, 1, e.z, 6)) return; const dx = -g.d[0], dz = -g.d[1], x = e.x - dx * 5, z = e.z - dz * 5, m = e.n * X * share * (1 + 0.35 * close[c]); let have = around(x, z, 4.4); if (have < 0.5) return; const all = have; for (const o of over) if (Math.hypot(o.x - x, o.z - z) < 5) have -= o.m * Math.max(0, 1 - (now - o.t) / 3.2);      // those still on their way from the same spot cannot go twice
    E0[ev].set(x, z, 4.4, Math.min(1, m / Math.max(have, all * 0.3))); if (over.push({ x, z, m, t: now }) > 12) over.shift(); E1[ev].set(0, dx, dz, 7); ev++; const old = doors.findIndex(d => d.gate === e.gate); if (old >= 0) doors.splice(old, 1); doors.push({ gate: e.gate, x: g.x, z: g.z, dx, dz, w: g.half + 6, t: now });
  }
  /** For effects that want to show their force. An explosion throws everyone within r, standing or fallen, away from x, z and along dir; towards the rim they only fall over. With a dir and a power of 1 or less it is a shove: knocked down along dir, nobody leaves the ground (the path of a shell). n: how many (in the numbers of the rules; leave it out for all). Shows, never kills: the field stays as it is. */
  function fling(x, z, r, { dir = [0, 0], power = 1, n = 1e6 } = {}) {
    if (power <= 1 && (dir[0] || dir[1])) { const l = Math.hypot(dir[0], dir[1]); hit(x, z, r, n, LINE, 0, dir[0] / l, dir[1] / l, power * 0.6); return; }
    for (let k = H.length - 1; k >= 0; k--) if (Math.hypot(H[k].x - x, H[k].z - z) < r * 0.7) unbury(k); heapDirty = true; hit(x, z, r, n, BLAST, Math.max(0.5, power), dir[0], dir[1], 0.6);
  }

  /* ---------- the fallen that stay: they heap up where the fighting is, above all at the gates; the oldest go first ---------- */
  const H = []; let heapN = 0, heapDirty = false, heapAt = new THREE.Vector3(1e9, 0, 0), now = 0;
  function bury(x, z, r, m) {
    const near = front[cellAt(x, z)] || a2[cellAt(x, z) * 4 + 3] > 60 ? 0.55 : 0.2; for (let k = m * near + rnd(); k >= 1; k--) {
      const a = rnd() * 6.2832, d = Math.sqrt(rnd()) * (r + 1), px = x + Math.sin(a) * d, pz = z + Math.cos(a) * d, c = cellAt(px, pz), f = ((pz - ORG) | 0) * N * CELL + ((px - ORG) | 0); if (c < 0 || !(signed[f] > 0.6)) continue;
      if (H.length >= T.heap * 1.1) unbury(0); const h = mound[c], up = Math.min(1.5, h * rnd() * 1.25); H.push({ x: px, z: pz, y: up + (groundY ? groundY(px, pz) : 0) + 0.02, a: rnd() * 6.2832, s: rnd(), f: rnd() * 6.2832, born: now + 2.5 + rnd() * 3, gone: 1e6, c }); mound[c] = Math.min(1.5, h + 0.045); sink(c); heapDirty = true;
    }
    for (let k = 0; k < H.length - T.heap; k++) if (H[k].gone > 1e5) H[k].gone = now;                                                    // the oldest sink out of the way
    while (H.length && H[0].gone < now - 3) unbury(0);
  }
  function unbury(k) { const o = H[k]; mound[o.c] = Math.max(0, mound[o.c] - 0.045); sink(o.c); H.splice(k, 1); }
  const cellAt = (x, z) => { const i = Math.floor((x - ORG) / 4), j = Math.floor((z - ORG) / 4); return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i; }, sink = c => { a2[c * 4] = mound[c] / 1.6 * 0.8 * 255; };
  function layHeaps() { heapDirty = false; heapAt.copy(cam); heapN = 0; for (const o of H) { if (!inside(o.x, 0.5, o.z, 9)) continue; const q = heapN++ * 8; heapTex[q] = o.x; heapTex[q + 1] = o.y; heapTex[q + 2] = o.z; heapTex[q + 3] = o.a; heapTex[q + 4] = o.s; heapTex[q + 5] = o.f; heapTex[q + 6] = o.born % 3600; heapTex[q + 7] = o.gone < 1e5 ? o.gone % 3600 : 1e6; } tHeap.needsUpdate = true; }

  /* ---------- every frame ---------- */
  /* late: bullet dead that never found anybody to fall */ const stats = { alive: 0, corpses: 0, particles: 0, drawn: [0, 0, 0, 0, 0], tris: 0, inView: 0, share: 1, passes: 2, ms: 0, late: 0 }; let wait = 1, A = 0, B = 0, peak = 0, calm = 0;
  function update(dt, input) {
    if (T.whole) { const q = renderer.info.render, n = Math.max(0, q.triangles - mine + moved); blank = q.triangles || !mine ? 0 : blank + 1; if (blank === 30 && !told && !renderer.getContext().isContextLost()) { told = true; console.error('horde: the counter is always 0 here, so the limit is wrong'); } if (q.triangles && q.triangles !== seenAt && !told && q.triangles < mine) { told = true; console.error('horde: the counter holds less than the horde alone, so the limit is wrong', q.triangles, mine); } if ((topT += dt) > LEGS.keep) { topT = 0; others = top; top = 0; } top = Math.max(top, n); others = Math.max(others, n); }      // before the simulation draws anything: the counter still holds the last picture (0: none was drawn, the graphics context is lost)
    feed = input; const t0 = performance.now(), height = input.height ?? 1080; dt = Math.min(dt, 0.1); now = input.time ?? now + dt; look(input.camera, height); widen(dt); own.uT.value = now % 3600; uMap.value = input.map ?? 0; uHint.value = DAY ? 0 : clamp((9.5 - pxm) / 4.5, 0, 1); { const k = clamp((pxm - 2.7) / 2.8, 0, 1), t = clamp((pxm - 4) / 6, 0, 1); uLow.value = 1 - t * t * (3 - 2 * t); uSea.value.set(k * k * (3 - 2 * k), Math.max(1.15, 3.2 / pxm), clamp((9.5 - pxm) / 4.5, 0, 1), DAY ? 0 : uSea.value.w); }      // two pixels a head: 2.7 pixels a metre
    const cut = cam.distanceTo(last) > 25; last.copy(cam); ev = 0; if (cut) doors.length = 0; if (input.events) for (const e of input.events) if (e.type === 'kills' && e.n > 0) strike(e); for (const f of flung.splice(0)) Array.isArray(f) ? fling(...f) : strike(f); for (const e of climbs.splice(0)) climb(e); const struck = ev; serve(); layHoles();
    if ((deadT += dt * (dying > MAX * 0.15 ? 5 : 3)) >= 24) deadT = 0; { const k = (deadT + 1) % 24 | 0; dying -= dead[k]; dead[k] = 0; }                                                       // a fallen body leaves the list after about eight seconds
    aged += dt; if ((wait += dt) >= 0.095 || cut || struck) { wait = capped.ms = 0; if (cut) { jam.fill(1); skim = true; for (let k = 0; k < 5; k++) encode(input, true); skim = false; } encode(input, cut); }
    // A places are in use. When the crowd thins out, B stays up for a moment until everyone past A has found a lower place.
    A = Math.min(MAX - heapN, Math.ceil(total * X * share * 1.05 + Math.max(0, dying) * 1.1 + 96)); if (A >= B) { B = A; calm = peak = 0; } else { calm += dt; peak = Math.max(peak, A); if (calm > 0.7) { B = Math.max(A, Math.min(B, peak)); calm = peak = 0; } if (B > A * 2) B = A * 2; }
    sim.move.uLife.value = dying > MAX * 0.3 ? 0.25 : dying > MAX * 0.15 ? 0.45 : 1;                      // many dead at once: they sink sooner, and make room for the living
    for (let k = cut ? 5 : 1; k > 0; k--) { sim.move.uHaste.value = input.haste ?? 1; sim.move.uUn.value = Math.min(FOLK, folk.length); for (let i = 0; i < FOLK && i < folk.length; i++) sim.move.uU.value[i].set(folk[i].x, folk[i].z, UNITS[folk[i].kind].r + 0.45, 0);
      sim.step(cut ? 1 / 60 : dt, now % 3600, win, A, B, ev, cut); if (cut) ev = 0; }
    if (heapDirty || heapAt.distanceTo(cam) > 5) layHeaps(); gore?.frame(cut ? 5 / 60 : dt, now, B, heapN, uMap.value > 0.5);
    const L = T.lod, k = lod === 0 ? 0.92 : 1.05, m = lod === 3 ? 1.05 : 0.95, all = B + heapN; if (pxm < TINY[0]) tiny = true; else if (pxm > TINY[1]) tiny = false; const packed = T.whole ? (pxm > LEGS.from ? 2 : 4) : tiny ? 4 : 2, space = T.whole ? T.whole - others : Infinity, was = lod;      // 2: 22 triangles, with legs. 4: the column of 14
    // with the limit on, those it took away still count: or the crowd would get the dearer figure back and lose more
    lod = forced === 'packed' ? packed : forced ?? (pxm > L[0] * k ? 0 : pxm <= L[1] * m ? 3 : (all + capped.cut) * cost[1] > (limitTris ? Math.min(T.tris, limitTris) : T.tris) * (lod === 2 || lod === 4 ? 0.8 : 1) || all * (cost[1] + (cast ? cost[2] : 0)) > space * (lod === 2 || lod === 4 ? 0.8 : 1) ? packed : 1); own.uGrow.value = clamp(3.4 / pxm, 1, 1.5) * (X < 2 ? 1.1 : 1) * (DAY ? 1 : clamp(1.6 - uMap.value * 1.6, 0, 1)); own.uLive.value = B;
    let far = 0; if (T.whole && (lod === 2 || lod === 4)) {              // how many keep their legs, and who does not: the higher numbers, which stand anywhere in the crowd
      const want = all * (forced === null ? clamp((pxm - LEGS.from) / (LEGS.to - LEGS.from), 0, 1) : lod === 2 ? 1 : 0), step = all * dt / LEGS.time; if (cut || legs < 0 || forced !== null || was !== 2 && was !== 4) legs = want; else if (want <= 0 || want >= all || Math.abs(want - legs) > all * LEGS.idle) legs += clamp(want - legs, -step, step);
      const most = Math.max(0, (space - all * (cost[4] + (cast ? thin.userData.tris : 0))) / (cost[2] - cost[4])); if (forced === null && legs > most) legs = most; legs = Math.min(all, Math.max(0, legs)); far = all - Math.floor(legs); lod = far < all ? 2 : 4; if (far === all) far = 0; }
    else legs = -1;
    body.geometry = geo[lod]; geo[lod].instanceCount = all - far; body.visible = all > 0 && (DAY || uMap.value < 0.995); if (rest2) { rest2.visible = far > 0 && body.visible; if (far) { geo[4].instanceCount = far; uFrom2.value = all - far; } }           // at night dark figures would only hide the glow of the district view
    if (cast) { cast.visible = lod !== 3; cast.geometry = lod === 4 || lod === 2 ? thin : geo[2]; cast.geometry.instanceCount = all; }      // in a packed street the shadow is a flat outline of 3 triangles (C-228; from every height since C-230), which turns to the sun as the far figure turns to any camera. One by one, or close by, it stays 22
    stats.particles = all; stats.corpses = heapN; stats.alive = Math.round(total * X * share); stats.drawn.fill(0); stats.drawn[lod] = all - far; if (far) stats.drawn[4] = far; stats.tris = (all - far) * cost[lod] + far * cost[4]; if (T.whole) { mine = body.visible ? stats.tris : 0; moved = 0; from = seenAt = renderer.info.render.triangles; } stats.inView = inView; stats.share = share; stats.ms = performance.now() - t0;
  }
  const flung = [];
  function dispose() { scene.remove(group); for (const g of geo) g.dispose(); thin?.dispose(); mat.dispose(); rest2?.material.dispose(); cast?.material.dispose(); carpet.dispose(); sim.dispose(); for (const t of [f0, f1, f2, tTable, tHeap, tSea]) t.dispose(); }
  /** `walk` has changed under it: a house has come down (ruin.js). */
  const reshape = () => { ground(); runs(); flowSum = NaN; for (let c = 0; c < C; c++) base2[c] = walk[c] ? 0 : 255; };
  return { update, brief, reshape, dispose, group, stats, max: MAX, x: X, tris: cost, fling: (...a) => { flung.push(a); }, debug: { capped, get size() { return { pxm, others, legs }; }, keep, spots, pick: v => { forced = v; } /* a level, 'packed', or null: for pictures */, sim: sim.move, read: () => sim.read(), strike: e => { flung.push(e); }, want, jam, sp, heaps: H, uniforms: own, sea: uSea } };
}
