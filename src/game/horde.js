// Turns the horde density field (bodies per 4 m cell) into walking, clawing, dying zombies.
// Nothing here affects the match: two clients show different individuals but the same crowd.
import * as THREE from 'three';
import { walkerGeometry, walkerMaterial, walkerShadowMaterial, blobGeometry, blobMaterial, strideLength } from './walker.js';
import { DAY } from './day.js';

const N = 160, C = N * N, CELL = 4, ORG = -320, SLICES = 6, ROWS = Math.ceil(N / SLICES), TAU = Math.PI * 2, REF = Math.tan(19 * Math.PI / 180);
// max: particles including corpses. figures: zombies one particle stands for. lod: switch distances in metres for a 38 degree camera
export const TIERS = {
  high: { max: 12000, figures: 1, lod: [46, 125] },
  mid: { max: 6000, figures: 1, lod: [28, 80] },
  low: { max: 3000, figures: 2, lod: [0, 60] },
};
const ALIVE = 0, DEAD = 1, SINK = 2, RISE = 3, STEER = 4;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), wrap = a => a - TAU * Math.floor(a / TAU + 0.5);

/**
 * opts: scene, materials { horde, eyes }, palette (STYLES.A.pal), tier
 *   walk        Uint8Array(160*160), 1 = zombies may stand here (layout.grid.walk). Without it a cell with no flow and no bodies is solid.
 *   blocked     (x, z) => bool, finer than cells: house walls, wrecks. Read once at start.
 *   groundY     (x, z) => height, e.g. pavements
 *   speed       { walker, runner } metres per second, must match the simulation
 */
export function createHorde({ scene, materials, palette, tier = 'high', walk = null, blocked = null, groundY = null, speed = { walker: 1.2, runner: 3 }, cap = 10, seed = 1 }) {
  const T = TIERS[tier] ?? TIERS.high, MAX = T.max, K = T.figures;
  let rs = seed >>> 0; const rnd = () => { rs = (rs + 0x6D2B79F5) | 0; let t = Math.imul(rs ^ (rs >>> 15), 1 | rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  /* ---------- particles, dense arrays 0..n-1 ---------- */
  const f32 = () => new Float32Array(MAX), u8 = () => new Uint8Array(MAX);
  const px = f32(), py = f32(), pz = f32(), gy = f32(), vx = f32(), vz = f32(), vy = f32(), ry = f32(), ty = f32(), ph = f32(), sp = f32(), cl = f32(), ct = f32(), sd = f32(), sc = f32(), am = f32(), tm = f32(), fy = f32(), wx = f32(), wz = f32(), sa = f32();
  const st = u8(), run = u8(), lod = u8(), ALL = [px, py, pz, gy, vx, vz, vy, ry, ty, ph, sp, cl, ct, sd, sc, am, tm, fy, wx, wz, sa, st, run, lod];
  let n = 0, corpses = 0, frame = 0;
  const drop = i => { n--; if (i !== n) for (const a of ALL) a[i] = a[n]; };

  /* ---------- cells ---------- */
  const head = new Int32Array(C).fill(-1), next = new Int32Array(MAX), have = new Int16Array(C), haveRun = new Int16Array(C);
  const act = new Uint8Array(C), seen = new Uint8Array(C), solid = new Uint8Array(C), edge = new Uint8Array(C), jam = new Float32Array(C), err = new Float32Array(C), debt = new Float32Array(C), hot = new Float32Array(C).fill(-9), hotX = f32c(), hotZ = f32c();
  function f32c() { return new Float32Array(C); }
  let fine = null; if (blocked) { fine = new Uint8Array(640 * 640); for (let z = 0; z < 640; z++) for (let x = 0; x < 640; x++) fine[z * 640 + x] = blocked(x + ORG + 0.5, z + ORG + 0.5) ? 1 : 0; }
  const wall = (x, z) => { const i = (x - ORG) * 0.25, j = (z - ORG) * 0.25; if (i < 0 || j < 0 || i >= N || j >= N) return 1; return solid[(j | 0) * N + (i | 0)] || (fine !== null && fine[((z - ORG) | 0) * 640 + ((x - ORG) | 0)]); };

  /* ---------- drawing ---------- */
  const uniforms = { uT: { value: 0 }, uPx: { value: 0.001 } }, group = new THREE.Group(), blobMat = blobMaterial(K > 1), mat = walkerMaterial(materials.horde, uniforms, palette, materials.eyes.color, K > 1);
  const dyn = (arr, size, norm) => { const a = new THREE.InstancedBufferAttribute(arr, size, norm); a.setUsage(THREE.DynamicDrawUsage); return a; };
  let castMat = null;
  const lods = [0, 1, 2].map(level => {
    if (level === 0 && T.lod[0] <= 0) return null;
    const A = new Float32Array(MAX * 4), B = new Uint16Array(MAX * 4), D = new Uint16Array(MAX * 4), attrs = [dyn(A, 4, false), dyn(B, 4, true), dyn(D, 4, true)], g = walkerGeometry(level, K), s = blobGeometry(K);
    g.setAttribute('iA', attrs[0]); g.setAttribute('iB', attrs[1]); g.setAttribute('iC', attrs[2]); s.setAttribute('iA', attrs[0]); s.setAttribute('iC', attrs[2]);
    const body = new THREE.Mesh(g, mat), blob = new THREE.Mesh(s, blobMat); body.receiveShadow = true; body.frustumCulled = blob.frustumCulled = false; blob.layers.set(1); blob.renderOrder = -1; group.add(body, blob);
    if (DAY && K === 1) { const c = new THREE.Mesh(g, castMat ??= walkerShadowMaterial(uniforms, false)); c.frustumCulled = false; c.layers.set(4); body.add(c); }   // seen only by the moving-shadow camera in day-scene.js
    return { A, B, D, attrs, g, s, body, blob, n: 0, tris: g.userData.tris };
  });
  scene.add(group);

  /* ---------- view ---------- */
  const PL = new Float32Array(24), frustum = new THREE.Frustum(), pm = new THREE.Matrix4(), cam = new THREE.Vector3(), last = new THREE.Vector3(1e9, 0, 0); let zoom = 1;
  function look(camera) {
    camera.updateMatrixWorld(); pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pm);
    frustum.planes.forEach((p, i) => { PL[i * 4] = p.normal.x; PL[i * 4 + 1] = p.normal.y; PL[i * 4 + 2] = p.normal.z; PL[i * 4 + 3] = p.constant; });
    cam.setFromMatrixPosition(camera.matrixWorld); zoom = Math.tan(camera.fov * Math.PI / 360) / REF;
  }
  const inside = (x, y, z, r) => { for (let k = 0; k < 24; k += 4) if (PL[k] * x + PL[k + 1] * y + PL[k + 2] * z + PL[k + 3] < -r) return false; return true; };

  /* ---------- budget: when the view holds more bodies than the tier can draw, thin the far ones first ---------- */
  const BINS = 24, hist = new Float64Array(BINS); let near = 900, nearGoal = 900, inView = 0;
  const share = d => { if (d <= near) return 1; const q = near / d; return q * Math.sqrt(q); };
  function solve() {
    const room = (MAX * 0.96 - corpses) * K; let total = 0; for (let b = 0; b < BINS; b++) total += hist[b]; inView = total;
    if (total <= room) nearGoal = 900; else { let lo = 2, hi = 1000; for (let k = 0; k < 14; k++) { const mid = (lo + hi) / 2; let s = 0; for (let b = 0; b < BINS; b++) { const d = binD(b); s += hist[b] * (d <= mid ? 1 : Math.pow(mid / d, 1.5)); } if (s > room) hi = mid; else lo = mid; } nearGoal = lo; }
    hist.fill(0);
  }
  const bin = d => Math.min(BINS - 1, (Math.sqrt(d) * 0.8) | 0), binD = b => ((b + 0.5) / 0.8) ** 2;

  /* ---------- birth ---------- */
  let settled = false;                                                  // false while a camera cut refills the view
  function spawn(c, isRun, how) {
    if (n >= MAX) return false; const x0 = ORG + (c % N) * CELL, z0 = ORG + ((c / N) | 0) * CELL; let bx = 0, bz = 0, best = -1;
    for (let k = 0; k < 6; k++) {                                       // keep the most open of a few random spots
      const x = x0 + 0.25 + rnd() * 3.5, z = z0 + 0.25 + rnd() * 3.5; if (wall(x, z)) continue; let d = 9;
      for (let j = head[c]; j >= 0; j = next[j]) { const a = px[j] - x, b = pz[j] - z, q = a * a + b * b; if (q < d) d = q; } if (d > best) { best = d; bx = x; bz = z; }
    }
    if (best < 0) return false; const i = n++;
    px[i] = bx; pz[i] = bz; gy[i] = groundY ? groundY(bx, bz) : 0; py[i] = how === RISE ? gy[i] - 2 : gy[i]; st[i] = how; if (how === ALIVE && settled && inside(bx, 1, bz, 0.5)) stats.popped++; run[i] = isRun ? 1 : 0; sd[i] = rnd(); sc[i] = 0.96 + rnd() * 0.22; tm[i] = 0; ph[i] = rnd();
    am[i] = isRun ? 0.6 + rnd() * 0.14 : 0.32 + rnd() * 0.18; vx[i] = vz[i] = wx[i] = wz[i] = vy[i] = sp[i] = cl[i] = ct[i] = fy[i] = 0; sa[i] = 0.2; lod[i] = 3;
    flowAt(bx, bz); ry[i] = ty[i] = (FX || FZ ? Math.atan2(FX, FZ) : rnd() * TAU) + (rnd() - 0.5) * 0.7; const v = (isRun ? speed.runner : speed.walker) * (1 - jam[c]); wx[i] = vx[i] = FX * v; wz[i] = vz[i] = FZ * v; sp[i] = v;
    next[i] = head[c]; head[c] = i; have[c]++; haveRun[c] += run[i]; return true;
  }

  /* ---------- the field ---------- */
  const TUNE = { rise: 50, sink: 30, drift: 0.2, max: 1.1 };
  let F = null, FX = 0, FZ = 0, now = 0;
  function flowAt(x, z) {                                               // direction blended between cell centres so columns turn smoothly
    const u = (x - ORG) * 0.25 - 0.5, v = (z - ORG) * 0.25 - 0.5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j; let fx = 0, fz = 0;
    for (let k = 0; k < 4; k++) { const ii = i + (k & 1), jj = j + (k >> 1); if (ii < 0 || jj < 0 || ii >= N || jj >= N) continue; const c = jj * N + ii; if (solid[c]) continue; const w = (k & 1 ? a : 1 - a) * (k >> 1 ? b : 1 - b); fx += F.flow[c * 2] * w; fz += F.flow[c * 2 + 1] * w; }
    const l = Math.sqrt(fx * fx + fz * fz); if (l < 0.02) { FX = FZ = 0; } else { FX = fx / l; FZ = fz / l; }
  }
  // One horizontal band of cells per frame: decide what is active, how jammed it is, and settle the difference between bodies wanted and bodies shown.
  function reconcile(z0, z1, dt, mode) {                                // mode 0 normal, 1 measure only
    const W = F.walkers, R = F.runners, flow = F.flow, shut = F.shut, wk = F.walk ?? walk, visR = 700;
    for (let z = z0; z < z1; z++) for (let x = 0; x < N; x++) {
      const c = z * N + x, count = W[c] + R[c], fx = flow[c * 2], fz = flow[c * 2 + 1], still = fx === 0 && fz === 0;
      solid[c] = (shut && shut[c]) || (wk ? !wk[c] : still && count < 0.05) ? 1 : 0;
      const X = ORG + x * CELL + 2, Z = ORG + z * CELL + 2, dx = X - cam.x, dz = Z - cam.z, d2 = dx * dx + dz * dz + cam.y * cam.y;
      const was = act[c], on = d2 < 45 * 45 || (d2 < visR * visR && inside(X, 1, Z, was ? 22 : 14)); if (!on) { act[c] = 0; err[c] = 0; jam[c] = 0; debt[c] = 0; continue; }
      seen[c] = inside(X, 1, Z, 4.5) ? 1 : 0;
      // jammed if the way ahead is shut, or full and itself jammed; walks back one cell per pass, so a breach releases the crowd in a wave
      let j = 0; edge[c] = 0; if (count > 0.05) { const l = Math.sqrt(fx * fx + fz * fz) || 1, ax = Math.round(fx / l), az = Math.round(fz / l), t = c + ax + az * N; if (still || t < 0 || t >= C || solid[t] || (shut && shut[t])) { j = 1; edge[c] = still ? 0 : 1; } else { const q = clamp((W[t] + R[t] - cap * 0.5) / (cap * 0.35), 0, 1); j = q * jam[t]; } } jam[c] = j;
      const d = Math.sqrt(d2) * zoom; hist[bin(d)] += count; if (mode === 1) continue;
      const s = solid[c] ? 0 : share(d) / K, want = count * s, wr = R[c] * s; let e = have[c] - want; err[c] = e;
      if (!was) {                                                       // just came into range (out of sight, or the camera jumped): fill at once
        let m = Math.floor(want + rnd()) - have[c]; const pr = count > 0 ? R[c] / count : 0; act[c] = 1; while (m-- > 0) if (!spawn(c, rnd() < pr, ALIVE)) { if (n >= MAX) act[c] = 0; break; } continue;
      }
      if (e > 0.5 && !seen[c]) { let m = Math.floor(e); for (let i = head[c]; i >= 0 && m > 0; i = next[i]) if (st[i] === ALIVE) { st[i] = 9; have[c]--; m--; } debt[c] = 0; continue; }
      // Differences between neighbours cancel out, and what is left must persist: small errors act slowly, large ones fast.
      let E = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const t = c + a + b * N; if (t >= 0 && t < C) E += err[t]; }
      let D = debt[c]; if (e * E > 0 && Math.abs(e) > 0.45) D += clamp(E, -12, 12) * dt; else D -= D * Math.min(1, dt * 1.5);
      if (E > 0 && now - hot[c] < 1.5 && e > 0.8) { fell(c, Math.floor(e), hotX[c], hotZ[c], 2, 0.6); D = 0; }   // leftovers of a hit that already happened
      if (D < 0) {
        let src = 0; for (let k = 0; k < 4; k++) { const t = c + (k === 0 ? 1 : k === 1 ? -1 : k === 2 ? N : -N); if (t < 0 || t >= C || solid[t]) continue; const gx = k === 0 ? -1 : k === 1 ? 1 : 0, gz = k === 2 ? -1 : k === 3 ? 1 : 0; if (flow[t * 2] * gx + flow[t * 2 + 1] * gz > 30 || (Math.abs(flow[t * 2]) <= 1 && flow[t * 2] * gx + flow[t * 2 + 1] * gz > 0)) src += have[t] + W[t] + R[t]; }
        const lim = !seen[c] ? 0.4 : src < 0.3 ? 1.2 : TUNE.rise;               // in plain sight, wait for the ones walking up from behind
        if (D < -lim && e < (edge[c] ? -2 : -0.5) && n < MAX) { const q = seen[c] && d < 260 ? RISE : ALIVE; if (q === RISE) stats.rose++; const m = seen[c] ? 1 : Math.ceil(-e); for (let k = 0; k < m; k++) spawn(c, haveRun[c] < wr - 0.3 && (want - wr < have[c] - haveRun[c] || rnd() < wr / want), q); D *= 0.4; }
      } else if (e > 0.5 && D > (seen[c] ? TUNE.sink : 3)) {
        let v = -1, vq = -1; const more = haveRun[c] > wr + 0.5 ? 1 : 0; for (let i = head[c]; i >= 0; i = next[i]) if (st[i] === ALIVE) { const q = rnd() + (run[i] === more ? 1 : 0) + (inside(px[i], 1, pz[i], 1) ? 0 : 4); if (q > vq) { vq = q; v = i; } }
        if (v >= 0) { st[v] = SINK; stats.sank++; tm[v] = 0; have[c]--; haveRun[c] -= run[v]; } D *= 0.4;
      }
      debt[c] = D;
    }
  }

  /* ---------- death ---------- */
  function kill(i, x, z, power, delay) {
    const a = px[i] - x, b = pz[i] - z, d = Math.sqrt(a * a + b * b) + 0.01; st[i] = DEAD; tm[i] = -delay; corpses++;
    if (power > 0.05) { const v = power * (3 + rnd() * 3.5); fy[i] = Math.atan2(a, b); wx[i] = a / d * v; wz[i] = b / d * v; vy[i] = power * (2.2 + rnd() * 4.5); }
    else { fy[i] = ry[i] + (rnd() < 0.7 ? Math.PI : 0) + (rnd() - 0.5) * 1.6; wx[i] = vx[i] * 0.35; wz[i] = vz[i] * 0.35; vy[i] = 0; }
    for (let k = 0; k < 6 && (wall(px[i] + Math.sin(fy[i]) * 1.9, pz[i] + Math.cos(fy[i]) * 1.9) || wall(px[i] + Math.sin(fy[i]), pz[i] + Math.cos(fy[i]))); k++) fy[i] += k ? 1.05 : Math.PI;   // never through a wall or barricade
  }
  function fell(c, m, x, z, r, power) { for (let i = head[c]; i >= 0 && m > 0; i = next[i]) if (st[i] === ALIVE) { kill(i, x, z, power * clamp(1 - Math.hypot(px[i] - x, pz[i] - z) / (r + 1), 0, 1), rnd() * 0.15); have[c]--; haveRun[c] -= run[i]; m--; } }
  let carry = 0; const cand = [];
  function strike(ev) {                                                 // the field has already lost these bodies, so prefer cells that now hold too many
    const { x, z } = ev, r = ev.r ?? 1.5, reach = r + 1.5, i0 = Math.max(0, ((x - reach - ORG) / CELL) | 0), i1 = Math.min(N - 1, ((x + reach - ORG) / CELL) | 0), j0 = Math.max(0, ((z - reach - ORG) / CELL) | 0), j1 = Math.min(N - 1, ((z + reach - ORG) / CELL) | 0); cand.length = 0; let any = 0; const near1 = share(Math.hypot(x - cam.x, cam.y, z - cam.z) * zoom) / K;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const c = j * N + i; if (!act[c]) continue; any = 1; hot[c] = now; hotX[c] = x; hotZ[c] = z; let over = have[c] - (F.walkers[c] + F.runners[c]) * near1; for (let p = head[c]; p >= 0; p = next[p]) if (st[p] === ALIVE || st[p] === RISE) { const d = Math.hypot(px[p] - x, pz[p] - z); if (d < reach) cand.push([d + rnd() * r * 0.45 - clamp(over--, -2, 4) * 1.2, p, c, d]); } }
    if (!any) return; const d = Math.hypot(x - cam.x, cam.y, z - cam.z) * zoom, want = ev.n * share(d) / K + carry, m = Math.floor(want); carry = Math.min(3, want - m); if (m < 1) return;
    cand.sort((a, b) => a[0] - b[0]); const big = r >= 2.5 ? 1 : 0;
    for (let k = 0; k < m && k < cand.length; k++) { const [, p, c, dd] = cand[k]; kill(p, x, z, big * clamp(1.15 - dd / (r + 1), 0.12, 1), dd * 0.012 + (big ? 0 : rnd() * 0.12)); have[c]--; haveRun[c] -= run[p]; }
  }

  /* ---------- steering: a quarter of the crowd per frame, an eighth of the far ones ---------- */
  function steer(i, dt) {
    const x = px[i], z = pz[i], ci = ((x - ORG) * 0.25) | 0, cj = ((z - ORG) * 0.25) | 0, c = cj * N + ci; flowAt(x, z);
    const isRun = run[i], h = sd[i], base = (isRun ? speed.runner : speed.walker) * (0.84 + 0.32 * h) * (F.zoneDark && F.zoneDark[c] ? 1.25 : 1) * (F.pace ? F.pace[c] : 1), J = jam[c];
    const front = (FX !== 0 || FZ !== 0) && (wall(x + FX * 0.75, z + FZ * 0.75) || wall(x + FX * 1.5, z + FZ * 1.5)), v = base * (edge[c] ? 0.45 : Math.max(0.12, 1 - J)), t = now * (0.35 + h * 0.5) + h * 97;
    let ax = FX * v, az = FZ * v; const side = Math.sin(t) * 0.16 * v; ax += -FZ * side; az += FX * side;
    if (front) { ax = FX * 0.4; az = FZ * 0.4; } else if (J > 0.5) { ax += Math.sin(t * 1.7) * 0.07; az += Math.cos(t * 1.3) * 0.07; }
    // drift from over-full cells to under-full ones, so the crowd follows the field without anyone being added or removed
    const soft = e => (e > 0.6 ? e - 0.6 : e < -0.6 ? e + 0.6 : 0), e0 = soft(err[c]), eL = ci > 0 && !solid[c - 1] ? soft(err[c - 1]) : e0, eR = ci < N - 1 && !solid[c + 1] ? soft(err[c + 1]) : e0, eU = cj > 0 && !solid[c - N] ? soft(err[c - N]) : e0, eD = cj < N - 1 && !solid[c + N] ? soft(err[c + N]) : e0, g = TUNE.drift * K * (isRun ? 1.6 : 1);
    ax += clamp((eL - eR) * g, -TUNE.max, TUNE.max) * base / 1.2; az += clamp((eU - eD) * g, -TUNE.max, TUNE.max) * base / 1.2;
    // personal space follows the local density, so 10 in a cell spread over the whole cell instead of packing into its front edge
    const SEP = clamp(3.9 / Math.sqrt(have[c] + 0.5), 0.95, 1.35 * Math.sqrt(K));
    let sx = 0, sz = 0; const u = x - ORG - ci * CELL, w = z - ORG - cj * CELL, i0 = u < SEP && ci > 0 ? -1 : 0, i1 = u > CELL - SEP && ci < N - 1 ? 1 : 0, k0 = w < SEP && cj > 0 ? -1 : 0, k1 = w > CELL - SEP && cj < N - 1 ? 1 : 0;
    for (let b = k0; b <= k1; b++) for (let a = i0; a <= i1; a++) for (let q = head[c + a + b * N]; q >= 0; q = next[q]) { if (q === i || st[q] !== ALIVE) continue; const dx = x - px[q], dz = z - pz[q], d2 = dx * dx + dz * dz; if (d2 > SEP * SEP) continue; const d = Math.sqrt(d2) + 0.02, k = (1 - d / SEP); const p = k * k * 13 / d; sx += dx * p; sz += dz * p; }
    const sl = Math.sqrt(sx * sx + sz * sz), sm = isRun ? 1.8 : 1.1; if (sl > sm) { sx *= sm / sl; sz *= sm / sl; } if (sl > 0.12) { ax += sx; az += sz; }
    const al = Math.sqrt(ax * ax + az * az), top = base * 1.6; if (al > top) { ax *= top / al; az *= top / al; } if (al < 0.1) ax = az = 0;
    const m = Math.min(1, dt * 6); wx[i] += (ax - wx[i]) * m; wz[i] += (az - wz[i]) * m;
    ct[i] = front ? 1 : J > 0.5 ? (h * 7 % 1 < 0.3 ? 0.7 : 0.12) : 0;
    const vv = wx[i] * wx[i] + wz[i] * wz[i]; if (!front && vv > (J < 0.6 ? 0.12 : 0.4)) ty[i] = Math.atan2(wx[i], wz[i]); else if (FX || FZ) ty[i] = Math.atan2(FX, FZ) + Math.sin(t * 0.8) * 0.45 + (h - 0.5) * 0.5;
    if (groundY) gy[i] = groundY(x, z);
  }

  /* ---------- every frame ---------- */
  const stats = { alive: 0, corpses: 0, particles: 0, drawn: [0, 0, 0], tris: 0, inView: 0, near: 0, ms: 0, rose: 0, sank: 0, popped: 0 };
  function update(dt, input) {
    const t0 = performance.now(); F = input; dt = Math.min(dt, 0.1); now = input.time ?? now + dt; frame++; look(input.camera); uniforms.uT.value = now % 3600; uniforms.uPx.value = 2 * Math.tan(input.camera.fov * Math.PI / 360) / (input.height ?? 1080);
    if (input.events) for (const e of input.events) if (e.type === 'kills' && e.n > 0) strike(e);
    settled = cam.distanceTo(last) <= 25; if (!settled) { for (let k = 0; k < 6; k++) { hist.fill(0); reconcile(0, N, 0, 1); } solve(); near = nearGoal; act.fill(0); for (let i = 0; i < n; i++) if (st[i] === ALIVE && !inside(px[i], 1, pz[i], 12)) st[i] = 9; relink(); reconcile(0, N, 0, 0); hist.fill(0); }
    else { const s = frame % SLICES; if (s === 0) { solve(); near += clamp(nearGoal - near, -Math.max(2, near * 0.06), Math.max(2, near * 0.06)); } reconcile(s * ROWS, Math.min(N, (s + 1) * ROWS), dt * SLICES, 0); }
    last.copy(cam);

    head.fill(-1); have.fill(0); haveRun.fill(0); for (const L of lods) if (L) L.n = 0; const [l0, l1] = T.lod, z2 = zoom * zoom, tired = corpses > MAX * 0.12 ? 0.5 : 1; let tris = 0;
    for (let i = 0; i < n; i++) {
      let s = st[i]; if (s === 9) { drop(i--); continue; } let x = px[i], z = pz[i];
      if (s === ALIVE || s === RISE || s === SINK) {
        { const every = lod[i] === 2 ? STEER * 2 : STEER; if ((i + frame) % every === 0 && s !== SINK) steer(i, dt * every); }
        const k = Math.min(1, dt * 9); vx[i] += (wx[i] - vx[i]) * k; vz[i] += (wz[i] - vz[i]) * k; const a = vx[i] * dt, b = vz[i] * dt, rr = 0.34; let nx = x + a, nz = z + b;
        if (wall(x, z)) { let ok = false; for (let q = 1; q < 6 && !ok; q++) for (let e = 0; e < 4; e++) { const gx = e === 0 ? 1 : e === 1 ? -1 : 0, gz = e === 2 ? 1 : e === 3 ? -1 : 0; if (!wall(x + gx * q, z + gz * q)) { nx = x + gx * dt * 3; nz = z + gz * dt * 3; ok = true; break; } } if (!ok && s === ALIVE) { s = st[i] = SINK; tm[i] = 0; } }
        else { if (wall(nx + (a > 0 ? rr : -rr), z)) nx = x; if (wall(nx, nz + (b > 0 ? rr : -rr))) nz = z; }
        const f = ry[i], turn = wrap(ty[i] - f), tr = (run[i] ? 6 : 2.6) * dt; ry[i] = f + clamp(turn * Math.min(1, dt * 5), -tr, tr);
        const fwd = ((nx - x) * Math.sin(ry[i]) + (nz - z) * Math.cos(ry[i])) / (dt || 1); sp[i] += (Math.abs(fwd) - sp[i]) * Math.min(1, dt * 7); cl[i] += (ct[i] - cl[i]) * Math.min(1, dt * 3);
        x = px[i] = nx; z = pz[i] = nz; let y = py[i]; const g = gy[i];
        if (s === SINK) { tm[i] += dt; y -= dt * 1.5; if (tm[i] > 1.6) { drop(i--); continue; } } else if (s === RISE) { y += dt * 1.8; if (y >= g) { y = g; st[i] = ALIVE; } } else y += (g - y) * Math.min(1, dt * 12); py[i] = y;
        const amp = 0.1 + (am[i] - 0.1) * Math.min(1, sp[i] / ((run[i] ? speed.runner : speed.walker) * 0.8)); ph[i] += fwd * dt / (strideLength(amp, run[i]) * sc[i]); ph[i] -= Math.floor(ph[i]); sa[i] = amp;
      } else {
        const t = tm[i] += dt; if (t > 0) {
          let nx = x + wx[i] * dt, nz = z + wz[i] * dt; if (wall(nx, nz)) { nx = x; nz = z; wx[i] = wz[i] = 0; } x = px[i] = nx; z = pz[i] = nz;
          if (vy[i] !== 0 || py[i] > gy[i] + 0.01) { vy[i] -= 13 * dt; py[i] += vy[i] * dt; if (py[i] <= gy[i]) { py[i] = gy[i]; vy[i] = 0; } } else { const q = Math.exp(-dt * 7); wx[i] *= q; wz[i] *= q; }
          const life = (3.4 + sd[i] * 2.8) * tired; if (t > life) { py[i] = gy[i] - (t - life) * 0.32; if (t > life + 1.5) { drop(i--); corpses--; continue; } }
        }
      }
      const ci = ((x - ORG) * 0.25) | 0, cj = ((z - ORG) * 0.25) | 0, c = cj * N + ci; if (s === ALIVE || s === RISE) { if (!act[c]) { drop(i--); continue; } have[c]++; haveRun[c] += run[i]; next[i] = head[c]; head[c] = i; }
      if (!inside(x, py[i] + 1, z, 1.5 + (K > 1 ? 1 : 0))) continue;
      const dx = x - cam.x, dy = py[i] - cam.y, dz = z - cam.z, d = Math.sqrt((dx * dx + dy * dy + dz * dz) * z2); let l = lod[i];
      if (l === 3) l = d < l0 ? 0 : d < l1 ? 1 : 2; else if (l === 0) { if (d > l0 * 1.05) l = 1; } else if (l === 1) { if (d < l0 * 0.95) l = 0; else if (d > l1 * 1.05) l = 2; } else if (d < l1 * 0.95) l = 1; lod[i] = l;
      const L = lods[l], o = L.n++ * 4, A = L.A, B = L.B, D = L.D, dead = s === DEAD; A[o] = x; A[o + 1] = py[i]; A[o + 2] = z; A[o + 3] = ry[i];
      B[o] = ph[i] * 65535; B[o + 1] = sa[i] * 65535; B[o + 2] = cl[i] * 65535; B[o + 3] = run[i] * 65535;
      D[o] = sd[i] * 65535; D[o + 1] = sc[i] * 32767; D[o + 2] = dead && tm[i] > 0 ? Math.min(65535, tm[i] * 8191) : 0; D[o + 3] = dead ? (fy[i] / TAU - Math.floor(fy[i] / TAU)) * 65535 : 0;
    }
    lods.forEach((L, k) => { if (!L) return; L.body.visible = L.blob.visible = L.n > 0; L.g.instanceCount = L.s.instanceCount = L.n; stats.drawn[k] = L.n; tris += L.n * L.tris; if (L.n) for (const a of L.attrs) { a.clearUpdateRanges(); a.addUpdateRange(0, L.n * 4); a.needsUpdate = true; } });
    stats.particles = n; stats.corpses = corpses; stats.alive = n - corpses; stats.tris = tris; stats.inView = inView; stats.near = near; stats.ms = performance.now() - t0;
  }
  function relink() { head.fill(-1); have.fill(0); haveRun.fill(0); for (let i = 0; i < n; i++) { if (st[i] === 9) { drop(i--); continue; } if (st[i] !== ALIVE && st[i] !== RISE) continue; const c = (((pz[i] - ORG) * 0.25) | 0) * N + (((px[i] - ORG) * 0.25) | 0); have[c]++; haveRun[c] += run[i]; next[i] = head[c]; head[c] = i; } }
  function dispose() { scene.remove(group); for (const L of lods) if (L) { L.g.dispose(); L.s.dispose(); } mat.dispose(); blobMat.dispose(); castMat?.dispose(); }
  // for tests: read-only view of the living and the dead
  const debug = { TUNE, get n() { return n; }, px, pz, py, st, run, ph, sd, have, err, jam, solid, act };
  return { update, dispose, group, stats, debug, figures: K, max: MAX, tris: lods.map(L => L?.tris ?? 0) };
}
