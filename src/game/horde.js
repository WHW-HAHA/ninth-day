// Turns the horde density field (bodies per 4 m cell) into a street full of walking, clawing, dying zombies.
// The CPU only prepares the field ten times a second and passes on hits; every single body lives on the graphics card (crowd-sim.js).
// Nothing here affects the match: two clients show different individuals but the same crowd.
import * as THREE from 'three';
import { walkerGeometry, walkerMaterial, walkerShadowMaterial } from './walker.js';
import { createCrowdSim, TABLE, EVENTS } from './crowd-sim.js';
import { createCarpet } from './swarm.js';
import { DAY } from './day.js';

/** Bodies shown for every one the rules know. The interface multiplies its numbers by this on every quality level. */
export const CROWD_X = 3;
const N = 160, C = N * N, CELL = 4, ORG = -320, FULL = 64;             // FULL: bodies per cell that the field texture can express
// max: bodies drawn at most, heaps included. x: bodies drawn per body in the rules. heap: most corpses left lying. den: texels of the crowding map. lod: pixels per metre above which the near and the middle figure are used. tris: a crowd that would need more gets the simpler middle figure
export const TIERS = {
  high: { max: 36000, x: 3, heap: 2600, den: 640, lod: [27, 5.2], tris: 200e3 },
  mid: { max: 20000, x: 2, heap: 1500, den: 640, lod: [34, 5.6], tris: 130e3 },
  pad: { max: 9000, x: 1.5, heap: 700, den: 320, lod: [46, 7], tris: 80e3 },
  low: { max: 9000, x: 1, heap: 600, den: 320, lod: [46, 7], tris: 80e3 },
};
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), hash = x => { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); };

/* ---------- metres to the nearest wall, once per map ---------- */
let wallOf = null;
function wallTexture(walk, blocked, houses, groundY) {
  if (wallOf?.walk === walk) return wallOf.tex; const S = 640, d = new Float32Array(S * S), out = new Uint8Array(S * S * 2), D = 1, E = Math.SQRT2;
  const solid = new Uint8Array(S * S); for (let z = 0; z < S; z++) for (let x = 0; x < S; x++) solid[z * S + x] = (walk && !walk[(z >> 2) * N + (x >> 2)]) || (blocked && blocked(x + ORG + 0.5, z + ORG + 0.5)) ? 1 : 0;
  for (const b of houses) for (let z = Math.floor(b.z0 - ORG); z < b.z1 - ORG; z++) for (let x = Math.floor(b.x0 - ORG); x < b.x1 - ORG; x++) solid[z * S + x] = 1;
  const sweep = want => { for (let i = 0; i < d.length; i++) d[i] = solid[i] === want ? 0 : 99; const at = (z, x) => (z < 0 || x < 0 || z >= S || x >= S ? 99 : d[z * S + x]);
    for (let z = 0; z < S; z++) for (let x = 0; x < S; x++) { const i = z * S + x; if (d[i]) d[i] = Math.min(d[i], at(z, x - 1) + D, at(z - 1, x) + D, at(z - 1, x - 1) + E, at(z - 1, x + 1) + E); }
    for (let z = S - 1; z >= 0; z--) for (let x = S - 1; x >= 0; x--) { const i = z * S + x; if (d[i]) d[i] = Math.min(d[i], at(z, x + 1) + D, at(z + 1, x) + D, at(z + 1, x + 1) + E, at(z + 1, x - 1) + E); } };
  const signed = new Float32Array(S * S); sweep(1); for (let i = 0; i < d.length; i++) signed[i] = d[i] - 0.5; sweep(0); for (let i = 0; i < d.length; i++) if (solid[i]) signed[i] = 0.5 - d[i];
  for (let z = 0; z < S; z++) for (let x = 0; x < S; x++) { const i = z * S + x; out[i * 2] = clamp((signed[i] + 2) / 8, 0, 1) * 255; out[i * 2 + 1] = groundY ? clamp(groundY(x + ORG + 0.5, z + ORG + 0.5) * 2, 0, 1) * 255 : 0; }
  const tex = new THREE.DataTexture(out, S, S, THREE.RGFormat); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true; wallOf = { walk, tex, signed }; return tex;
}

/**
 * opts: renderer, scene, materials { horde }, tier
 *   walk        Uint8Array(160*160), 1 = zombies may stand here (layout.grid.walk)
 *   blocked     (x, z) => bool, finer than cells: wrecks. Read once.  houses: [{ x0, x1, z0, z1 }]
 *   groundY     (x, z) => height, e.g. pavements
 *   speed       { walker, runner } metres per second, must match the simulation
 */
export function createHorde({ renderer, scene, materials, tier = 'high', walk, blocked = null, houses = [], groundY = null, speed = { walker: 1.2, runner: 3 }, cap = 10, seed = 1 }) {
  const T = TIERS[tier] ?? TIERS.low, MAX = T.max, X = T.x; let rs = seed >>> 0;
  const rnd = () => { rs = (rs + 0x6D2B79F5) | 0; let t = Math.imul(rs ^ (rs >>> 15), 1 | rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  /* ---------- textures the graphics card reads ---------- */
  const tex = (a, w, h, format, filter, type = THREE.UnsignedByteType) => { const t = new THREE.DataTexture(a, w, h, format, type); t.minFilter = t.magFilter = filter; t.needsUpdate = true; return t; };
  const a0 = new Uint8Array(C * 4), a1 = new Uint8Array(C * 4).fill(128), a2 = new Uint8Array(C * 4), table = new Uint16Array(TABLE).fill(65535), HW = 128, heapTex = new Float32Array(HW * Math.ceil(T.heap * 2 / HW) * 4);
  const f0 = tex(a0, N, N, THREE.RGBAFormat, THREE.LinearFilter), f1 = tex(a1, N, N, THREE.RGBAFormat, THREE.LinearFilter), f2 = tex(a2, N, N, THREE.RGBAFormat, THREE.LinearFilter), tTable = tex(table, 64, 64, THREE.RedIntegerFormat, THREE.NearestFilter, THREE.UnsignedShortType), tHeap = tex(heapTex, HW, heapTex.length / HW / 4, THREE.RGBAFormat, THREE.NearestFilter, THREE.FloatType);
  f0.minFilter = THREE.LinearMipmapNearestFilter; f0.generateMipmaps = true;                                                                                     // f0: wanted bodies / 64, share of runners, jam, pace / 3 (level 1 is the 8 m average)
  const wallTex = wallTexture(walk, blocked, houses, groundY), signed = wallOf.signed, U = { f0: { value: f0 }, f1: { value: f1 }, f2: { value: f2 }, tWall: { value: wallTex }, tTable: { value: tTable } };   // f1: way to go. f2: height of the fallen, density in the rules, closed (.5 barricade or vehicle, 1 wall), front row
  const sim = createCrowdSim(renderer, { size: MAX, den: T.den, fields: U, speed }), S = sim.uniforms;

  /* ---------- drawing ---------- */
  const own = { ...S, f0: U.f0, f2: U.f2, tHeap: { value: tHeap }, uLive: { value: 0 }, uT: { value: 0 }, uGrow: { value: 1 }, uSky: { value: 0.85 } }, uMap = { value: 0 }, group = new THREE.Group(), mat = walkerMaterial(materials.horde, own), geo = [0, 1, 2, 3].map(walkerGeometry), cost = geo.map(g => g.userData.tris), body = new THREE.Mesh(geo[1], mat);
  body.receiveShadow = true; body.frustumCulled = false; body.name = 'crowd'; group.name = 'crowd'; group.add(body);
  let cast = null; if (DAY && T.den > 320) { cast = new THREE.Mesh(geo[2], walkerShadowMaterial(own)); cast.frustumCulled = false; cast.layers.set(4); group.add(cast); }      // seen only by the moving-shadow camera in day-scene.js
  const carpet = createCarpet(materials.horde, { ...S, f1: U.f1, f2: U.f2, uMap, uT: own.uT, uFill: { value: X < 2 ? 2 : X < 3 ? 1.3 : 1 } }, { cast: DAY && !cast }); group.add(carpet.mesh); scene.add(group);

  /* ---------- view ---------- */
  const PL = new Float32Array(24), frustum = new THREE.Frustum(), pm = new THREE.Matrix4(), cam = new THREE.Vector3(), last = new THREE.Vector3(1e9, 0, 0), ray = new THREE.Vector3(), win = [-320, -320, 640], box = [0, 0, 0, 0]; let pxm = 10, lod = 1; const FAR = 2500;
  function look(camera, height) {
    camera.updateMatrixWorld(); pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pm); frustum.planes.forEach((p, i) => { PL[i * 4] = p.normal.x; PL[i * 4 + 1] = p.normal.y; PL[i * 4 + 2] = p.normal.z; PL[i * 4 + 3] = p.constant; }); cam.setFromMatrixPosition(camera.matrixWorld); sim.move.uVP.value.copy(pm);
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, mid = 0;                 // the part of the street that can be seen, and how large a metre is in its middle
    for (let k = 0; k < 5; k++) { ray.set(k === 4 ? 0 : k & 1 ? 1 : -1, k === 4 ? 0 : k & 2 ? 1 : -1, 0.5).unproject(camera).sub(cam); const l = ray.length(), t = ray.y < -0.02 * l ? Math.min(FAR / l, -cam.y / ray.y) : FAR / l; if (k === 4) { mid = t * l; continue; } const x = cam.x + ray.x * t, z = cam.z + ray.z * t; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    pxm = height / (2 * Math.tan(camera.fov * Math.PI / 360) * Math.max(mid, 1)); const pad = 20; box[0] = clamp(x0 - pad, -320, 319); box[1] = clamp(z0 - pad, -320, 319); box[2] = clamp(x1 + pad, -319, 320); box[3] = clamp(z1 + pad, -319, 320);
    const side = Math.max(box[2] - box[0], box[3] - box[1]) < 308 ? 320 : 640; win[2] = side; if (side === 640) win[0] = win[1] = -320; else for (const k of [0, 1]) win[k] = clamp(Math.round(((box[k] + box[k + 2]) / 2 - 160) / 8) * 8, -320, 0);
  }
  const inside = (x, y, z, r) => { for (let k = 0; k < 24; k += 4) if (PL[k] * x + PL[k + 1] * y + PL[k + 2] * z + PL[k + 3] < -r) return false; return true; };

  /* ---------- how far a cell can share its bodies to both sides: the walkable run through it, east-west and north-south ---------- */
  const REACH = 5, runX = new Uint8Array(C * 2), runZ = new Uint8Array(C * 2), grain = new Float32Array(C); for (let c = 0; c < C; c++) grain[c] = 0.65 + 0.7 * hash(c * 0.37 + 1);
  for (let c = 0; c < C; c++) if (walk[c]) { const x = c % N, z = (c / N) | 0; let k = 0; while (k < REACH && x - k > 0 && walk[c - k - 1]) k++; runX[c * 2] = k; k = 0; while (k < REACH && x + k < N - 1 && walk[c + k + 1]) k++; runX[c * 2 + 1] = k; k = 0; while (k < REACH && z - k > 0 && walk[c - (k + 1) * N]) k++; runZ[c * 2] = k; k = 0; while (k < REACH && z + k < N - 1 && walk[c + (k + 1) * N]) k++; runZ[c * 2 + 1] = k; }
  // The rules send everyone down the shortest line. Seen from above that is a thread, so directions are evened out across the street.
  let flowSum = NaN; function layFlow(flow) {
    let q = 0; for (let c = 7; c < C * 2; c += 61) q = (q * 31 + flow[c] + 128) % 1000003; if (q === flowSum) return; flowSum = q;
    for (let c = 0; c < C; c++) { if (!walk[c]) continue; const fx = flow[c * 2], fz = flow[c * 2 + 1], along = Math.abs(fx) > Math.abs(fz), run = along ? runZ : runX, st = along ? N : 1; let x = 0, z = 0, n = 0; for (let k = -run[c * 2]; k <= run[c * 2 + 1]; k++) { const t = c + k * st; x += flow[t * 2]; z += flow[t * 2 + 1]; n++; } x = fx + x / n * 2; z = fz + z / n * 2; const l = Math.hypot(x, z) || 1; a1[c * 4] = 127.5 + 127.5 * x / l; a1[c * 4 + 1] = 127.5 + 127.5 * z / l; }
    f1.needsUpdate = true;
  }

  /* ---------- the field, ten times a second ---------- */
  const sp = new Float32Array(C), sr = new Float32Array(C), jam = new Float32Array(C), front = new Uint8Array(C), want = new Float32Array(C), stamp = new Int32Array(C), base2 = new Uint8Array(C); for (let c = 0; c < C; c++) base2[c] = walk[c] ? 0 : 255;
  const live = [], shown = [], mound = new Float32Array(C), SPREAD = 0.86; let turn = 0, share = 1, total = 0, inView = 0, dying = 0;
  function encode(F) {
    const { walkers: W, runners: R, flow, shut } = F; layFlow(flow); turn++;
    for (const c of live) { sp[c] = sr[c] = want[c] = front[c] = 0; a0[c * 4] = a2[c * 4 + 1] = a2[c * 4 + 3] = 0; } live.length = shown.length = 0;
    const i0 = Math.max(0, Math.floor((box[0] - ORG) / 4) - REACH), i1 = Math.min(N - 1, Math.floor((box[2] - ORG) / 4) + REACH), j0 = Math.max(0, Math.floor((box[1] - ORG) / 4) - REACH), j1 = Math.min(N - 1, Math.floor((box[3] - ORG) / 4) + REACH);
    const add = (c, n, r) => { if (stamp[c] !== turn) { stamp[c] = turn; live.push(c); } sp[c] += n; sr[c] += r; };
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const c = j * N + i, n = W[c] + R[c]; if (n < 0.03) continue; const r = R[c], along = Math.abs(flow[c * 2]) > Math.abs(flow[c * 2 + 1]), run = along ? runZ : runX, st = along ? N : 1; let a = c, b = c, sum = grain[c];
      for (let k = run[c * 2]; k > 0 && !shut?.[a - st]; k--) { a -= st; sum += grain[a]; } for (let k = run[c * 2 + 1]; k > 0 && !shut?.[b + st]; k--) { b += st; sum += grain[b]; }
      const s = SPREAD / sum; add(c, n * (1 - SPREAD), r * (1 - SPREAD)); for (let t = a; t <= b; t += st) add(t, n * s * grain[t], r * s * grain[t]);
    }
    // Jammed if the way ahead is shut, or full and itself jammed; walks back one cell per turn, so a breach releases the crowd in a wave.
    total = 0; for (let k = 0, m = live.length; k < m; k++) {
      const c = live[k], fx = (a1[c * 4] - 127.5) / 127.5, fz = (a1[c * 4 + 1] - 127.5) / 127.5, ax = Math.abs(fx) > 0.38 ? Math.sign(fx) : 0, az = Math.abs(fz) > 0.38 ? Math.sign(fz) : 0, t = c + ax + az * N; let q = 0, e = 0;
      if (t === c || t < 0 || t >= C || !walk[t]) q = 1; else if (shut?.[t]) { q = 1; e = 1; } else { q = clamp((sp[t] - cap * 0.5) / (cap * 0.35), 0, 1) * jam[t]; if (front[t] === 1) e = 0.5; }
      jam[c] += clamp(q - jam[c], -0.5, 0.34); front[c] = e === 1 ? 1 : 0; a2[c * 4 + 3] = e * 255;
      if (e === 1 && sp[c] > 0.5) { const m = sp[c] * 0.3; if (stamp[t] !== turn) { stamp[t] = turn; live.push(t); } sp[t] += m; sr[t] += sr[c] * 0.3; sp[c] -= m; sr[c] *= 0.7; jam[t] = 1; front[t] = 0; a2[t * 4 + 3] = 255; a2[t * 4] = Math.max(a2[t * 4], a2[c * 4]); }   // the front row leans into the barricade
    }
    for (const c of live) { const x = ORG + (c % N) * 4 + 2, z = ORG + ((c / N) | 0) * 4 + 2; if (sp[c] < 0.02 || x < win[0] + 4 || z < win[1] + 4 || x > win[0] + win[2] - 4 || z > win[1] + win[2] - 4 || !inside(x, 1, z, 15)) continue; shown.push(c); total += sp[c]; }
    const room = MAX * 0.96 - heapN - Math.min(dying, MAX * 0.2); share = Math.min(1, room / Math.max(1, total * X)); inView = 0;
    const step = TABLE / Math.max(0.5, total); let acc = rnd(), o = 0, cells = 0; const cl = carpet.cells, room4 = carpet.max;
    for (const c of shown) {
      const n = sp[c], w = want[c] = Math.min(62, n * X * share), x = c % N, z = (c / N) | 0; inView += n; a0[c * 4] = Math.round(w / FULL * 255); a0[c * 4 + 1] = clamp(sr[c] / n, 0, 1) * 255; a0[c * 4 + 2] = jam[c] * 255; a0[c * 4 + 3] = clamp((F.zoneDark?.[c] ? 1.25 : 1) * (F.pace ? F.pace[c] : 1) / 3, 0, 1) * 255; a2[c * 4 + 1] = clamp(n / cap, 0, 1) * 255;
      for (acc += n * step; acc >= 1 && o < TABLE; acc--) table[o++] = c;
      for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const t = c + p + q * N; if (stamp[t] === -turn || t < 0 || t >= C || cells >= room4) continue; stamp[t] = -turn; cl[cells * 4] = x + p; cl[cells * 4 + 1] = z + q; cells++; }
    }
    table.fill(o ? table[0] : 65535, o); for (let c = 0; c < C; c++) a2[c * 4 + 2] = shut?.[c] && walk[c] ? 128 : base2[c]; carpet.set(cells); f0.needsUpdate = f2.needsUpdate = tTable.needsUpdate = true;
  }

  /* ---------- hits ---------- */
  const E0 = sim.move.uE0.value, E1 = sim.move.uE1.value, dead = new Float32Array(24); let ev = 0, deadT = 0;
  /** Bodies shown inside a circle, by the field as it was before the hit. */
  function around(x, z, r) { let s = 0; const i0 = Math.max(0, Math.floor((x - r - ORG) / 4)), i1 = Math.min(N - 1, Math.floor((x + r - ORG) / 4)), j0 = Math.max(0, Math.floor((z - r - ORG) / 4)), j1 = Math.min(N - 1, Math.floor((z + r - ORG) / 4)), area = Math.min(1, Math.PI * r * r / 16); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(i * 4 - 318 - x, j * 4 - 318 - z); if (d < r + 2) s += want[j * N + i] * Math.min(area, (r + 2 - d) / 4); } return s; }
  function hit(x, z, r, n, how, power = 0, dx = 0, dz = 0, real = 1) {
    if (ev >= EVENTS || !inside(x, 1, z, r + 14)) return; const have = around(x, z, r); if (have < 0.2) return; let p = n * X * share / have; if (p > 1) { if (n < 1e5) r *= Math.min(1.6, Math.sqrt(p)); p = 1; }
    E0[ev].set(x, z, r, p); E1[ev].set(power, dx, dz, how); ev++; const m = p * have * real; dying += m; dead[deadT | 0] += m; if (real === 1) bury(x, z, r, m);         // real: below 1 for effects, whose dead are counted by the kills that come with them
  }
  // How people die goes by the weapon, never by the size of the circle: only explosions throw bodies. Anything not listed is a bullet or has no cause: they drop where they stand.
  const DROP = 0, BLAST = 1, LINE = 2, CRUSH = 3, FORCE = { rocket: 1.5, strike: 1.2, canister: 1.2, cannon: 1.1, stomp: 1 }, shells = [];
  const strike = e => { const how = e.w === 'crush' ? CRUSH : e.w === 'cannon' && !e.burst ? LINE : FORCE[e.w] ? BLAST : DROP, push = how === BLAST && e.w !== 'canister' ? 0 : 1; hit(e.x, e.z, Math.max(1.5, e.r ?? 1.5), e.n, how, how === BLAST ? FORCE[e.w] : 0, (e.dx ?? 0) * push, (e.dz ?? 0) * push); };
  /** Before a tick's events are acted out: notes on each kill where the shot came from, and for the cannon whether it is the burst at the end of the shell's path (it sits exactly on the end of the shot; the event itself does not say). */
  function brief(list, players) {
    for (const e of list) if (e.t === 'shot' && e.w === 'cannon' && e.slot !== undefined) { const l = Math.hypot(e.tx - e.x, e.tz - e.z) || 1; shells[e.slot] = { tx: e.tx, tz: e.tz, dx: (e.tx - e.x) / l, dz: (e.tz - e.z) / l }; }
    for (const e of list) if (e.t === 'kills' && e.slot !== undefined) {
      const p = players?.[e.slot], x = p ? e.x - p.x : 0, z = p ? e.z - p.z : 0, l = Math.hypot(x, z); if (l > 0.5) { e.dx = x / l; e.dz = z / l; }
      if (e.w === 'cannon') { const s = shells[e.slot]; if (s) { e.dx = s.dx; e.dz = s.dz; e.burst = Math.hypot(e.x - s.tx, e.z - s.tz) < 0.3; } }
    }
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
      const a = rnd() * 6.2832, d = Math.sqrt(rnd()) * (r + 1), px = x + Math.sin(a) * d, pz = z + Math.cos(a) * d, c = cellAt(px, pz), f = ((pz - ORG) | 0) * 640 + ((px - ORG) | 0); if (c < 0 || !(signed[f] > 0.6)) continue;
      if (H.length >= T.heap * 1.1) unbury(0); const h = mound[c], up = Math.min(1.5, h * rnd() * 1.25); H.push({ x: px, z: pz, y: up + (groundY ? groundY(px, pz) : 0) + 0.02, a: rnd() * 6.2832, s: rnd(), f: rnd() * 6.2832, born: now + 2.5 + rnd() * 3, gone: 1e6, c }); mound[c] = Math.min(1.5, h + 0.045); sink(c); heapDirty = true;
    }
    for (let k = 0; k < H.length - T.heap; k++) if (H[k].gone > 1e5) H[k].gone = now;                                                    // the oldest sink out of the way
    while (H.length && H[0].gone < now - 3) unbury(0);
  }
  function unbury(k) { const o = H[k]; mound[o.c] = Math.max(0, mound[o.c] - 0.045); sink(o.c); H.splice(k, 1); }
  const cellAt = (x, z) => { const i = Math.floor((x - ORG) / 4), j = Math.floor((z - ORG) / 4); return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i; }, sink = c => { a2[c * 4] = mound[c] / 1.6 * 0.8 * 255; };
  function layHeaps() { heapDirty = false; heapAt.copy(cam); heapN = 0; for (const o of H) { if (!inside(o.x, 0.5, o.z, 9)) continue; const q = heapN++ * 8; heapTex[q] = o.x; heapTex[q + 1] = o.y; heapTex[q + 2] = o.z; heapTex[q + 3] = o.a; heapTex[q + 4] = o.s; heapTex[q + 5] = o.f; heapTex[q + 6] = o.born % 3600; heapTex[q + 7] = o.gone < 1e5 ? o.gone % 3600 : 1e6; } tHeap.needsUpdate = true; }

  /* ---------- every frame ---------- */
  const stats = { alive: 0, corpses: 0, particles: 0, drawn: [0, 0, 0, 0], tris: 0, inView: 0, share: 1, passes: 2, ms: 0 }; let wait = 1, A = 0, B = 0, peak = 0, calm = 0;
  function update(dt, input) {
    const t0 = performance.now(), height = input.height ?? 1080; dt = Math.min(dt, 0.1); now = input.time ?? now + dt; look(input.camera, height); own.uT.value = now % 3600; uMap.value = input.map ?? 0;
    const cut = cam.distanceTo(last) > 25; last.copy(cam); ev = 0; if (input.events) for (const e of input.events) if (e.type === 'kills' && e.n > 0) strike(e); for (const f of flung.splice(0)) Array.isArray(f) ? fling(...f) : strike(f);
    if ((deadT += dt * 3) >= 24) deadT = 0; { const k = (deadT + 1) % 24 | 0; dying -= dead[k]; dead[k] = 0; }                                                       // a fallen body leaves the list after about eight seconds
    if ((wait += dt) >= 0.095 || cut || ev) { wait = 0; if (cut) { jam.fill(1); for (let k = 0; k < 5; k++) encode(input); } encode(input); }
    // A places are in use. When the crowd thins out, B stays up for a moment until everyone past A has found a lower place.
    A = Math.min(MAX - heapN, Math.ceil(total * X * share * 1.05 + Math.max(0, dying) * 1.1 + 96)); if (A >= B) { B = A; calm = peak = 0; } else { calm += dt; peak = Math.max(peak, A); if (calm > 0.7) { B = Math.max(A, Math.min(B, peak)); calm = peak = 0; } if (B > A * 2) B = A * 2; }
    sim.move.uLife.value = dying > MAX * 0.15 ? 0.45 : 1; for (let k = cut ? 5 : 1; k > 0; k--) { sim.step(cut ? 1 / 60 : dt, now % 3600, win, A, B, ev, cut); if (cut) ev = 0; }
    if (heapDirty || heapAt.distanceTo(cam) > 5) layHeaps();
    const L = T.lod, k = lod === 0 ? 0.92 : 1.05, m = lod === 3 ? 1.05 : 0.95, all = B + heapN; lod = pxm > L[0] * k ? 0 : pxm <= L[1] * m ? 3 : all * cost[1] > T.tris * (lod === 2 ? 0.8 : 1) ? 2 : 1; own.uGrow.value = clamp(3.4 / pxm, 1, 1.5) * (X < 2 ? 1.1 : 1) * (DAY ? 1 : clamp(1.6 - uMap.value * 1.6, 0, 1)); body.geometry = geo[lod]; own.uLive.value = B; geo[lod].instanceCount = all; body.visible = all > 0 && (DAY || uMap.value < 0.995);           // at night dark figures would only hide the glow of the district view
    if (cast) { cast.visible = lod < 3; geo[2].instanceCount = all; }
    stats.particles = all; stats.corpses = heapN; stats.alive = Math.round(total * X * share); stats.drawn.fill(0); stats.drawn[lod] = all; stats.tris = all * cost[lod]; stats.inView = inView; stats.share = share; stats.ms = performance.now() - t0;
  }
  const flung = [];
  function dispose() { scene.remove(group); for (const g of geo) g.dispose(); mat.dispose(); cast?.material.dispose(); carpet.dispose(); sim.dispose(); for (const t of [f0, f1, f2, tTable, tHeap]) t.dispose(); }
  return { update, brief, dispose, group, stats, max: MAX, x: X, tris: cost, fling: (...a) => { flung.push(a); }, debug: { read: () => sim.read(), strike: e => { flung.push(e); }, want, jam, sp, heaps: H, uniforms: own } };
}
