// What a collapse looks like (GDD C.27). Listens to the events of a Ruin (rules.js) and never changes it.
//   cut.js    takes what has fallen out of the picture of the city          solid.js  makes the pieces fall, turn over, hit and stop
//   skins.js  what the pieces, the rooms behind the walls and the rubble are made of   shapes.js  how the pieces are cut
//   matter.js what a house of each kind is made of
// Houses may stand askew. Bays, rooms and the places pieces come from are in the directions of their house (toHouse, toMap in rules.js); whatever moves or lies about is on the map.
// Six draw calls at most: moving pieces, resting pieces, rubble, loose stuff on it, rooms, and the dust that fx.js draws anyway. Two more when many rooms are open, and on a tablet (`fine: false`), where small pieces and broken edges of rooms are drawn by themselves and the whole
// costs less than half the triangles (C-111; leanGeometry, plainRooms and brokenEdge in shapes.js). Everything is allocated once in createRuinView().
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { groundY } from '../game/world.js';
import { M, look } from '../game/look.js';
import { DUST } from '../game/fx.js';
import { createSmoulder } from './ash.js';
import { rng } from '../builder.js';
import { planOf, touches, FLOOR, DIR, Ruin, panes, toHouse, toMap } from './rules.js';
import { matterOf } from './matter.js';
import { Solid } from './solid.js';
import { SHAPES, PANELS, ROCKS, NOISE, pieceGeometry, leanGeometry, shadeGeometry, litterGeometry, leanLitter, roomGeometry, plainRooms, innerRooms, brokenEdge } from './shapes.js';
import { createSkins, pieceShadow, HU } from './skins.js';
import { U, patchCity, setBay, setupCut, shadowMaterial, whoAt, WHOLE } from './cut.js';

/** act: pieces moving at once. still: pieces that lie about. room: draw the small parts of rooms. litter: draw the small stones. puff: share of the dust. threads: heaps that smoke at once. */
export const RUIN_TIERS = { high: { act: 400, still: 2400, fine: true, puff: 1, threads: 5 }, mid: { act: 260, still: 1400, fine: true, puff: 0.7, threads: 4 }, pad: { act: 150, still: 600, fine: false, puff: 0.42, threads: 3 }, low: { act: 90, still: 300, fine: false, puff: 0.3, threads: 1 } };
const P = planOf(L), { houses, bays, BAYS } = P, MATTER = houses.map(h => matterOf(h.b)), TURN = houses.map(h => Math.atan2(-h.az, h.ax) / 2), QH = TURN.map(a => [Math.sin(a), Math.cos(a)]);      // QH: the turn of each house, as the y and w of a quaternion
const THICK = [0.62, 0.34, 0.55, 0.6];                                  // metres: outer wall, inner wall, slab, block. Thicker than life: from 60 m up a true 25 cm wall is a sheet of paper
const N = L.grid.n, HF = N * 2, EH = HF - 116, C = N * N, W = 20, { min, max, abs, floor, sqrt, round, hypot } = Math, DAY = look.time === 'day', half = THREE.DataUtils.toHalfFloat, SIDE = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const QUAT = [[0, 0.70711, 0, 0.70711], [0, -0.70711, 0, 0.70711], [0, 0, 0, 1], [0, 1, 0, 0], [-0.70711, 0, 0, 0.70711]], AX = [[0, 0, -1], [0, 0, 1], [1, 0, 0], [-1, 0, 0], [1, 0, 0]], AY = [[0, 1, 0], [0, 1, 0], [0, 1, 0], [0, 1, 0], [0, 0, -1]];   // the five ways a piece can sit in a house, and where its width and height point then
const DR = DAY ? [0.40, 0.395, 0.39] : [0.205, 0.215, 0.225];

/** Call it when the city stands and before it is drawn for the first time (it reads the wall colours, which the city gives away with the first picture). onMoved(now): the fixed shadows are out of date; now: something is letting go this moment, and would hang in its own old shadow. */
export function createRuinView({ scene, renderer, fx, tier = 'high', onMoved = () => {} }) {
  let T = RUIN_TIERS[tier] ?? RUIN_TIERS.low; const R = rng(8081), { wallColour, roofColour } = (setupCut(P), readColours(scene)); patchCity(DAY);
  const depth = shadowMaterial(), cuttable = new Set(Object.keys(M).filter(k => !WHOLE.has(k) && k !== 'glow').map(k => M[k])); scene.traverse(o => { if (o.isMesh && cuttable.has(o.material) && !o.isInstancedMesh && !o.isSkinnedMesh) o.customDepthMaterial = depth; });
  const skins = createSkins(), add = (g, m, name) => { const o = new THREE.Mesh(g, m); o.name = 'ruin-' + name; o.frustumCulled = false; o.receiveShadow = true; o.matrixAutoUpdate = false; scene.add(o); return o; };
  const inst = (g, cap, names, sizes) => { const n = sizes.reduce((a, b) => a + b), a = new Float32Array(cap * n), b = new THREE.InstancedInterleavedBuffer(a, n); b.setUsage(THREE.DynamicDrawUsage); let o = 0; names.forEach((k, i) => { g.setAttribute(k, new THREE.InterleavedBufferAttribute(b, sizes[i], o)); o += sizes[i]; }); return { a, b, n, g, count: 0 }; };
  const send = (s, from, to) => { if (to <= from) return; let a = from * s.n, z = to * s.n; for (const r of s.b.updateRanges) { a = min(a, r.start); z = max(z, r.start + r.count); } s.b.clearUpdateRanges(); s.b.addUpdateRange(a, z - a); s.b.needsUpdate = true; };
  const FIVE = ['a0', 'a1', 'a2', 'a3', 'a4'], fours = [4, 4, 4, 4, 4], act = inst(pieceGeometry(), 400, FIVE, fours), rest = inst(pieceGeometry(), 2400, FIVE, fours), heap = inst(patch(), 2600, ['c'], [2]), litter = inst(litterGeometry(), 2600, ['c'], [4]), room = inst(roomGeometry(), 900, ['i0', 'i1'], [4, 4]), chip = inst(leanGeometry(true), 600, FIVE, fours), edge = inst(brokenEdge(), 2700, ['i0', 'i1'], [4, 4]), inner = inst(innerRooms(), 900, ['i0', 'i1'], [4, 4]), ALL = [act, rest, heap, litter, room, chip, edge, inner];
  /* the same instances with fewer triangles, for a small screen */ const lean = (s, g) => { for (const k in s.g.attributes) if (s.g.attributes[k].isInterleavedBufferAttribute) g.setAttribute(k, s.g.attributes[k]); s.lean = g; }; lean(act, leanGeometry()); lean(rest, leanGeometry()); lean(litter, leanLitter(litter.g)); lean(room, plainRooms());
  /* and for their moving shadows */ for (const s of [act, rest]) { const l = s.lean; lean(s, shadeGeometry()); s.shade = s.lean; s.lean = l; }
  const mesh = { act: add(act.g, skins.piece, 'pieces'), rest: add(rest.g, skins.piece, 'rest'), heap: add(heap.g, skins.heap, 'heap'), litter: add(litter.g, skins.litter, 'litter'), room: add(room.g, skins.room, 'rooms'), chip: add(chip.g, skins.piece, 'chips'), edge: add(edge.g, skins.room, 'edges'), inner: add(inner.g, skins.room, 'inner') };
  mesh.act.renderOrder = mesh.rest.renderOrder = mesh.chip.renderOrder = -3; mesh.litter.renderOrder = -2; mesh.heap.renderOrder = -1;       // before the street they hide
  const casters = new THREE.Group(), caster = new THREE.Mesh(act.shade, pieceShadow()); caster.frustumCulled = false; caster.layers.set(4); casters.add(caster); const laid = new THREE.Mesh(rest.shade, caster.material); laid.frustumCulled = false; laid.layers.set(4); casters.add(laid);        // for the moving shadows of the day (day-scene.js, castShadows)

  /* ---------------- the height of the rubble as it is drawn: follows the rules within half a second ---------------- */
  const goal = new Float32Array(C), top = new Float32Array(C), deep = new Float32Array(C), base = new Float32Array(C), heapTex = new Uint16Array(C * 2), tHeap = new THREE.DataTexture(heapTex, N, N, THREE.RGFormat, THREE.HalfFloatType); tHeap.magFilter = tHeap.minFilter = THREE.LinearFilter; HU.tHeap.value = tHeap;
  const HIDE = -0.35, busy = new Int32Array(C), isBusy = new Uint8Array(C), cells = new Int32Array(C), inCells = new Uint8Array(C); let nb = 0, nc = 0; for (let c = 0; c < C; c++) base[c] = groundY(L.cellX(c), L.cellZ(c)); HU.tMat.value = matterMap(wallColour);
  const SN = EH * 2, stand = new Float32Array(SN * SN); let ruin = null;                                       // stand: top of what still stands, 1 m squares, -1 none
  const wall = (x, z) => { const i = floor(x + EH), j = floor(z + EH); return i < 0 || j < 0 || i >= SN || j >= SN ? -1 : stand[j * SN + i]; };
  /* the squares of every bay, one after the other: bay b has squares[from[b]] to squares[from[b + 1]] */
  const texBay = new Int16Array(SN * SN).fill(-1), from = new Int32Array(BAYS + 1), squares = (() => { const l = []; for (const b of bays) { from[b.id] = l.length; const h = houses[b.house], m = hypot(b.x1 - b.x0, b.z1 - b.z0) / 2 + 1; for (let j = max(0, floor(b.mz - m + EH)); j < min(SN, b.mz + m + EH); j++) for (let i = max(0, floor(b.mx - m + EH)); i < min(SN, b.mx + m + EH); i++) { const [x, z] = toHouse(h, i - EH + 0.5, j - EH + 0.5); if (x >= b.x0 && x < b.x1 && z >= b.z0 && z < b.z1) { texBay[j * SN + i] = b.id; l.push(j * SN + i); } } } from[BAYS] = l.length; return Int32Array.from(l); })();
  const level = (b, y) => { for (let k = from[b.id]; k < from[b.id + 1]; k++) stand[squares[k]] = y; };
  function ground(x, z) {
    const s = wall(x, z); return s >= 0 ? s : surf(x, z);
  }
  function aim(c) {                                                    // what cell c should look like: its rubble; under a standing wall the highest beside it, so that heaps lean on walls
    let h = ruin.high[c]; if (ruin.solid(c)) { h = 0; for (const d of [1, -1, N, -N]) if (!ruin.solid(c + d)) h = max(h, ruin.high[c + d]); } goal[c] = h ? base[c] + h / 10 : HIDE; if (!isBusy[c]) { isBusy[c] = 1; busy[nb++] = c; } if (h && !inCells[c]) { inCells[c] = 1; cells[nc++] = c; listed = false; }
  }
  const write = c => { heapTex[c * 2] = half(top[c]); heapTex[c * 2 + 1] = half(deep[c]); };
  /* the same surface as in the vertex shader (hv in skins.js), every metre: pieces and feet touch exactly what is drawn */
  const FN = N * 4, kerb = new Float32Array(FN * FN), fine = new Float32Array(FN * FN), step01 = v => (v = v < 0 ? 0 : v > 1 ? 1 : v, v * v * (3 - 2 * v));
  function surf(x, z) { const u = x + HF, v = z + HF, a = floor(u), b = floor(v); if (a < 0 || b < 0 || a >= FN - 1 || b >= FN - 1) return 0; const o = b * FN + a, f = u - a, k = v - b; return (fine[o] * (1 - f) + fine[o + 1] * f) * (1 - k) + (fine[o + FN] * (1 - f) + fine[o + FN + 1] * f) * k; }
  for (let j = 0; j < FN; j++) for (let i = 0; i < FN; i++) kerb[j * FN + i] = groundY(i - HF, j - HF);
  function shapeCell(c) { const ci = c % N, cj = (c - ci) / N, X0 = ci * 4 + 2, Z0 = cj * 4 + 2; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const px = X0 + i, pz = Z0 + j; if (px < 0 || pz < 0 || px >= FN || pz >= FN) continue; const u = (px - 2) / 4, v = (pz - 2) / 4, a = max(0, min(N - 2, floor(u))), b = max(0, min(N - 2, floor(v))), o = b * N + a, f = u - a, k = v - b, w0 = (1 - f) * (1 - k), w1 = f * (1 - k), w2 = (1 - f) * k, w3 = f * k, t = top[o] * w0 + top[o + 1] * w1 + top[o + N] * w2 + top[o + N + 1] * w3, d = deep[o] * w0 + deep[o + 1] * w1 + deep[o + N] * w2 + deep[o + N + 1] * w3, n = NOISE[(pz & 63) * 64 + (px & 63)] / 255, n2 = NOISE[(pz + 17 & 63) * 64 + (px + 17 & 63)] / 255; const o1 = pz * FN + px, y = t - (1 - step01((d - 0.2) / 1.3)) * n * 0.95 + (n2 - 0.5) * 0.5 * step01((d - 0.3) / 0.9); fine[o1] = y > kerb[o1] ? y : kerb[o1]; } }
  function rise(dt) {
    if (!nb) return; const k = 1 - Math.exp(-dt * 5); let m = 0; for (let i = 0; i < nb; i++) { const c = busy[i], d = goal[c] - top[c], q = d * k, lim = dt * 7; top[c] += abs(d) < 0.01 ? d : q > lim ? lim : q < -lim ? -lim : q; deep[c] = max(0, top[c] - (goal[c] === HIDE ? HIDE : base[c])); write(c); if (top[c] !== goal[c]) busy[m++] = c; else isBusy[c] = 0; shapeCell(c); } nb = m; tHeap.needsUpdate = true;
  }

  /* ---------------- pieces ---------------- */
  const X = new Float32Array(400 * 16), bayOf = new Int16Array(400), keep = new Uint8Array(400);           // X: shape, w, h, t, kind, rest x, y, z, orient, r, g, b, own number
  const still = new Float32Array(2400 * W), stillBay = new Int16Array(2400).fill(-1), stillOn = new Uint8Array(2400), stumpLoad = new Uint8Array(BAYS); let nStill = 0, atStill = 0, hitsLeft = 0, waiting = 0;
  const body = new Solid(400, { F: fine, S: stand, half: HF, edge: EH }, impact, settle);
  /** x, y, z: where it was, in the directions of its house. Give it its speed in those directions too and then call loose(). */
  function piece(shape, x, y, z, ori, w, h, t, kind, col, bay, own = R()) {
    if (body.n >= T.act) return -1; const i = body.add(); if (i < 0) return -1; const S = SHAPES[shape], a = i * 3, o = i * 16, b4 = i * 4, q = QUAT[ori], H = houses[bays[bay].house], u = x - H.cx, v = z - H.cz, [hs, hc] = QH[H.id]; body.p[a] = H.cx + u * H.ax - v * H.az; body.p[a + 1] = y; body.p[a + 2] = H.cz + u * H.az + v * H.ax; body.v[a] = body.v[a + 1] = body.v[a + 2] = body.w[a] = body.w[a + 1] = body.w[a + 2] = 0; body.q[b4] = hc * q[0] + hs * q[2]; body.q[b4 + 1] = hc * q[1] + hs * q[3]; body.q[b4 + 2] = hc * q[2] - hs * q[0]; body.q[b4 + 3] = hc * q[3] - hs * q[1];
    const hx = max(0.06, S.hx * w), hy = max(0.06, S.hy * h), hz = max(0.05, t / 2); body.h[a] = hx * 0.86; body.h[a + 1] = hy * 0.86; body.h[a + 2] = hz; body.r[i] = hypot(hx, hy, hz) * 0.86; X[o] = shape; X[o + 1] = w; X[o + 2] = h; X[o + 3] = t; X[o + 4] = kind % 4 + 4 * round(MATTER[H.id].brick * 8); X[o + 5] = x; X[o + 6] = y; X[o + 7] = z; X[o + 8] = ori; X[o + 9] = col[0]; X[o + 10] = col[1]; X[o + 11] = col[2]; X[o + 12] = own; bayOf[i] = bay; keep[i] = 0; return i;
  }
  /** Turns speed, spin and the way out of piece i from the directions of its house to those of the map. */
  function loose(i) { const H = houses[bays[bayOf[i]].house]; if (!H.turned) return; for (const [A, o, d] of [[body.v, i * 3, 2], [body.w, i * 3, 2], [body.out, i * 2, 1]]) { const u = A[o], v = A[o + d]; A[o] = u * H.ax - v * H.az; A[o + d] = u * H.az + v * H.ax; } }
  /** A big piece that hits hard breaks into the pieces it was cut into beforehand. */
  function impact(i, speed) {
    const a = i * 3, o = i * 16, p = body.p, r = body.r[i], x = p[a], y = p[a + 1], z = p[a + 2], S = SHAPES[X[o]], first = !body.hits[i]; body.hits[i] = min(9, body.hits[i] + 1);
    if (first && hitsLeft > 0 && r > 0.35) { hitsLeft--; const n = r > 1.6 ? 2 : 1; for (let k = 0; k < n; k++) { const g = R() * 6.283, s = 1.2 + R() * 2.6; puff(x + Math.cos(g) * r * 0.6, y - r * 0.2 + 0.4, z + Math.sin(g) * r * 0.6, Math.cos(g) * s, 0.5 + R() * 0.9, Math.sin(g) * s, 0.8 + R() * 0.8, r * 0.45 + 0.3, 1.1 + r * 0.95, 1.9); } }
    if (speed < 5 || !S.kids.length || r < 1.5 || body.n + S.kids.length - 1 > T.act || (r < 2.6 && X[o + 12] * 7.3 % 1 < 0.6)) return;      /* most of what is of a size to lie on stays whole: a heap is slabs first, and gravel only between them */ const q = o, w = X[q + 1], h = X[q + 2], b = i * 4, qx = body.q[b], qy = body.q[b + 1], qz = body.q[b + 2], qs = body.q[b + 3], ori = X[q + 8], col = tint, vx = body.v[a], vy = body.v[a + 1], vz = body.v[a + 2], wx = body.w[a], wy = body.w[a + 1], wz = body.w[a + 2], rx = X[q + 5], ry = X[q + 6], rz = X[q + 7], t = X[q + 3], kind = X[q + 4], own = X[q + 12], bay = bayOf[i], ox = body.out[i * 2], oz = body.out[i * 2 + 1]; tint[0] = X[q + 9]; tint[1] = X[q + 10]; tint[2] = X[q + 11]; body.remove(i);
    for (const s of S.kids) { const c = SHAPES[s], u = c.cx * w, v = c.cy * h, tx = 2 * (qy * 0 - qz * v), ty = 2 * (qz * u - qx * 0), tz = 2 * (qx * v - qy * u), dx = u + qs * tx + qy * tz - qz * ty, dy = v + qs * ty + qz * tx - qx * tz, dz = qs * tz + qx * ty - qy * tx, E = AX[ori], F = AY[ori];
      const k = piece(s, rx + E[0] * u + F[0] * v, ry + E[1] * u + F[1] * v, rz + E[2] * u + F[2] * v, ori, w, h, t, kind, col, bay, own % 16 + 16); if (k < 0) return; const e = k * 3, f = k * 4; p[e] = x + dx; p[e + 1] = y + dy; p[e + 2] = z + dz; body.q[f] = qx; body.q[f + 1] = qy; body.q[f + 2] = qz; body.q[f + 3] = qs; body.age[k] = 0.4; body.hits[k] = 1; body.out[k * 2] = ox; body.out[k * 2 + 1] = oz;
      const sp = 0.6 + R() * 1.1; body.v[e] = (vx + wy * dz - wz * dy) * 0.75 + dx * sp; body.v[e + 1] = vy * 0.5 + (wz * dx - wx * dz) * 0.5 + R() * 0.8; body.v[e + 2] = (vz + wx * dy - wy * dx) * 0.75 + dz * sp; body.w[e] = wx * 0.6 + (R() - 0.5) * 2.6; body.w[e + 1] = wy * 0.6 + (R() - 0.5) * 1.6; body.w[e + 2] = wz * 0.6 + (R() - 0.5) * 2.6; }
  }
  const tint = new Float32Array(3);
  /** Writes piece i in the form the shader reads. */
  function record(i, A, o, off = 0, ride = 0) { const a = i * 3, b = i * 4, q = i * 16; A[o] = body.p[a]; A[o + 1] = body.p[a + 1] - off; A[o + 2] = body.p[a + 2]; A[o + 3] = X[q]; A[o + 4] = body.q[b]; A[o + 5] = body.q[b + 1]; A[o + 6] = body.q[b + 2]; A[o + 7] = body.q[b + 3]; for (let k = 0; k < 4; k++) A[o + 8 + k] = X[q + 1 + k]; for (let k = 0; k < 4; k++) A[o + 12 + k] = X[q + 5 + k]; A[o + 15] += ride; for (let k = 0; k < 4; k++) A[o + 16 + k] = X[q + 9 + k]; }
  /** A piece has stopped: from now on it is part of the rubble, and is lifted and lowered with it. */
  function settle(i) {
    const x = body.p[i * 3], z = body.p[i * 3 + 2], b = wall(x, z) >= 0 ? bayAt(x, z) : -1, c = L.cellOf(x, z), onHeap = b < 0 && deep[c] > 0.05; if (!onHeap && b < 0 && ruin.high[c] > 0 && body.age[i] < 5) return;     // the heap under it is still on its way up: ride it first
    put(i, b, onHeap);
  }
  function put(i, b, onHeap) {
    const x = body.p[i * 3], z = body.p[i * 3 + 2]; let k = -1; for (let n = 0; n < T.still; n++) { const q = (atStill + n) % T.still; if (!stillOn[q]) { k = q; break; } } if (k < 0) { k = atStill; for (let n = 0; n < 40; n++) { const q = (atStill + n) % T.still; if (!seen(still[q * W], still[q * W + 2])) { k = q; break; } } } atStill = (k + 1) % T.still; const fresh = !stillOn[k];
    record(i, still, k * W, onHeap ? fine[floor(z + HF + 0.5) * FN + floor(x + HF + 0.5)] : 0, onHeap ? 8 : 0); stillBay[k] = b; stillOn[k] = 1; nStill = max(nStill, k + 1); body.remove(i); if (fresh) { const s = shelf(k * W); s.a.set(still.subarray(k * W, k * W + W), s.count * W); send(s, s.count, s.count + 1); s.count++; } else listed = false;
  }
  /** Where a piece that lies is drawn from: on a small screen whatever is less than a metre wide goes to the chips. o: where it stands in `still`. */
  const shelf = o => { const S = SHAPES[still[o + 3]]; return !T.fine && S.hx * still[o + 8] < 0.5 && S.hy * still[o + 9] < 0.5 && still[o + 11] % 4 < 2.5 && chip.count < 600 ? chip : rest; };
  /** What a bay that came down unseen left behind (a page that joins late, a house beyond the picture): some of its walls and floors, lying on the heap as if they had fallen. n: how many. */
  function strew(b, n) {
    const H = houses[b.house], cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, away = SIDE.map((d, s) => s).filter(s => b.nb[s] < 0 || ruin.left[b.nb[s]] < ruin.left[b.id] + 1);
    for (let k = 0; k < n; k++) {
      let x = b.x0 + R() * (b.x1 - b.x0), z = b.z0 + R() * (b.z1 - b.z0); if (away.length && (ruin.left[b.id] || R() < 0.6)) { const s = away[floor(R() * away.length)], d = 0.4 + R() * R() * 6.5; if (s < 2) x = s ? b.x0 - d : b.x1 + d; else z = s === 3 ? b.z0 - d : b.z1 + d; }
      const [X1, Z1] = toMap(H, x, z), c = L.cellOf(X1, Z1); if (c < 0 || ruin.high[c] < 4 || wall(X1, Z1) >= 0) continue;
      const g = R(), slab = g > 0.5 && g < 0.86, rock = g >= 0.86, big = R() < 0.35 ? 3.4 : 1.8, w = rock ? 0.8 + R() * 0.7 : big * (0.7 + R() * 0.7), h = rock ? 0.7 + R() * 0.6 : big * (0.6 + R() * 0.6), t = rock ? THICK[3] : slab ? THICK[2] : THICK[0];
      const i = piece(rock ? ROCKS[floor(R() * 7)] : PANELS[floor(R() * 7)], x, 1 + R() * b.floors * FLOOR, z, slab ? 4 : floor(R() * 4), w, h, t, rock ? 2 : slab ? 1 : 0, wallColour[b.house], b.id, 16 + R() * 7); if (i < 0) return;
      const yaw = R() * Math.PI, lean = (R() - 0.5) * (R() < 0.12 ? 2.2 : 0.8), a = (-Math.PI / 2 + lean) / 2 + (R() < 0.5 ? Math.PI / 2 : 0), sy = Math.sin(yaw), cy = Math.cos(yaw), sx = Math.sin(a), ca = Math.cos(a), q = i * 4; body.q[q] = cy * sx; body.q[q + 1] = sy * ca; body.q[q + 2] = -sy * sx; body.q[q + 3] = cy * ca;
      body.p[i * 3] = X1; body.p[i * 3 + 2] = Z1; body.p[i * 3 + 1] = fine[floor(Z1 + HF + 0.5) * FN + floor(X1 + HF + 0.5)] + t * 0.3 + abs(Math.sin(lean)) * h * 0.3; put(i, -1, true);
    }
  }
  const later = [];                                                       // bay, how many, seconds until all of it lies there
  const bayAt = (x, z) => { const i = floor(x + EH), j = floor(z + EH); return i < 0 || j < 0 || i >= SN || j >= SN ? -1 : texBay[j * SN + i]; };

  /* ---------------- dust: thick at the start, thin after two seconds, never brighter than the street it hangs in ---------------- */
  const puff = (x, y, z, vx, vy, vz, life, s0, s1, drag = 1.4, delay = 0, k = 1) => { if (!mute) fx.put(DUST, x, y, z, vx, vy, vz, life, s0, s1, DR[0] * k, DR[1] * k, DR[2] * k, 0, drag, delay); };
  /** The same, told in the directions of a house. */
  const puffH = (H, x, y, z, vx, vy, vz, ...more) => { const u = x - H.cx, v = z - H.cz; puff(H.cx + u * H.ax - v * H.az, y, H.cz + u * H.az + v * H.ax, vx * H.ax - vz * H.az, vy, vx * H.az + vz * H.ax, ...more); };
  let thin = 1; const some = n => { const v = n * T.puff * thin; return floor(v) + (R() < v % 1 ? 1 : 0); };

  /* ---------------- events ---------------- */
  const crack = new Float32Array(BAYS), crackTo = new Float32Array(BAYS), harmed = new Uint8Array(houses.length), out = new Uint8Array(houses.length), warned = []; let cracking = false, listed = true, dirtyRooms = false, shadowT = 0, nLand = 0;
  const lev = new Uint8Array(BAYS), has = new Uint8Array(BAYS), sinking = [], tell = i => setBay(bays[i], sinking.length ? sinkAt(i) : has[i], ruin.hole[i], ruin.spot[i], crack[i], harmed[bays[i].house], out[bays[i].house]);          // out: its lights are off for good. has: floors that stand as far as the picture has been told; the rules may be a few frames ahead, and a wall must not vanish before its pieces are there
  /* Bays there are no pieces left for: their walls go down in free fall, floor by floor, in their own dust. */
  const sinkAt = i => { for (const s of sinking) if (s.i === i) return s.h; return has[i]; };
  function sink(dt) { for (let k = 0; k < sinking.length; k++) { const s = sinking[k], b = bays[s.i], to = has[s.i]; s.v += dt * 9.81 * 0.8 / FLOOR; s.h = max(to, s.h - s.v * dt); const l = floor(s.h); if (l !== lev[s.i]) { lev[s.i] = l; dirtyRooms = true; footing(b, l * FLOOR);
      if (seen(b.mx, b.mz)) for (let q = 0; q < 4; q++) if (b.nb[q] < 0 && R() < 0.75 * T.puff) { const [dx, dz] = SIDE[q], u = R(); puffH(houses[b.house], q === 0 ? b.x1 : q === 1 ? b.x0 : b.x0 + u * (b.x1 - b.x0), l * FLOOR + 1, q === 2 ? b.z1 : q === 3 ? b.z0 : b.z0 + u * (b.z1 - b.z0), dx * (1.5 + R() * 2), -s.v * 1.2, dz * (1.5 + R() * 2), 1.1 + R() * 0.9, 1.3, 3.6 + R() * 1.4, 1.3); } }
      tell(s.i); if (s.h <= to) { lev[s.i] = to; dirtyRooms = true; footing(b, to * FLOOR); sinking.splice(k--, 1); shadowT = max(shadowT, 0.02); } } }
  const footing = (b, y) => level(b, y || -1);
  function harm(h) { U.uRuin.value = 1; if (harmed[h]) return; harmed[h] = 1; const H = houses[h]; for (let i = H.first; i < H.first + H.count; i++) { crackTo[i] = max(crackTo[i], 0.12); tell(i); } cracking = true; }
  /** Feed it everything the rules say. */
  function on(e) {
    if (e.t === 'warn') { const b = bays[e.bay]; harm(b.house); crackTo[e.bay] = 1; cracking = true; warned.push(e.bay, 0); }
    else if (e.t === 'hurt') { harm(bays[e.bay].house); crackTo[e.bay] = max(crackTo[e.bay], min(0.75, 0.25 + ruin.wear[e.bay] / 90)); cracking = dirtyRooms = true; tell(e.bay); const b = bays[e.bay], h = ruin.hole[e.bay]; if (h) knock(b, (h & 15) - 1, h >> 4, ruin.spot[e.bay]); }
    else if (e.t === 'fall') fall(e); else if (e.t === 'land') { const c = e.cell; aim(c); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const d = c + j * N + i; if (ruin.high[d] || goal[d] > HIDE) aim(d); } for (const d of [1, -1, N, -N]) if (ruin.solid(c + d)) aim(c + d);
      if (nLand++ < 14 && seen(L.cellX(c), L.cellZ(c))) for (let k = some(0.42); k > 0; k--) { const a = R() * 6.283, s = 1 + R() * 3; puff(L.cellX(c) + (R() - 0.5) * 3, top[c] + 0.8, L.cellZ(c) + (R() - 0.5) * 3, Math.cos(a) * s, 0.5 + R() * 1.2, Math.sin(a) * s, 1 + R() * 0.9, 1.1, 2.9 + R() * 1.3, 1.2, 0, 0.9); } }
  }
  /** One piece knocked out of a wall: a handful of blocks and a cough of dust, straight out of the hole. */
  function knock(b, k, s, spot) { if (!seen(b.mx, b.mz)) return; const H = houses[b.house], wx = b.x1 - b.x0, wz = b.z1 - b.z0, [dx, dz] = SIDE[s], x = s === 0 ? b.x1 : s === 1 ? b.x0 : b.x0 + (spot + 0.5) * wx / panes(wx), z = s === 2 ? b.z1 : s === 3 ? b.z0 : b.z0 + (spot + 0.5) * wz / panes(wz), y = k * FLOOR + 1.6, col = wallColour[b.house], ex = AX[s];
    for (let n = 0, m = T.act > 200 ? 12 : 7; n < m; n++) { const u = (R() - 0.5) * 2, v = (R() - 0.5) * 2.2, w = n < 2 ? 0.95 + R() * 0.5 : 0.3 + R() * 0.45, i = piece(ROCKS[n % 7], x + ex[0] * u + dx * 0.25, y + v, z + ex[2] * u + dz * 0.25, s, w, w * (0.6 + R() * 0.4), n < 2 ? 0.55 : 0.4, n < 2 ? 0 : 2, col, b.id); if (i < 0) break; const a = i * 3, f = 1.5 + R() * 5; body.v[a] = dx * f + ex[0] * u * 1.5; body.v[a + 1] = R() * 2.5; body.v[a + 2] = dz * f + ex[2] * u * 1.5; body.w[a] = (R() - 0.5) * 9; body.w[a + 1] = (R() - 0.5) * 5; body.w[a + 2] = (R() - 0.5) * 9; loose(i); }
    for (let n = some(6); n > 0; n--) { const f = 2 + R() * 5; puffH(H, x + dx * 0.6, y + (R() - 0.5) * 1.6, z + dz * 0.6, dx * f + ex[0] * (R() - 0.5) * 2, 0.3 + R(), dz * f + ex[2] * (R() - 0.5) * 2, 1.2 + R() * 1.1, 0.9, 2.6 + R() * 1.4, 1.9); } }
  const seenBox = { x: 0, z: 0, w: 1e9, h: 1e9 }, seen = (x, z) => abs(x - seenBox.x) < seenBox.w && abs(z - seenBox.z) < seenBox.h;

  function fall(e) {
    const b = bays[e.bay], H = houses[b.house]; harm(b.house); if (!out[b.house]) { out[b.house] = 1; for (let i = H.first; i < H.first + H.count; i++) tell(i); } for (const s of [0, 1, 2, 3]) if (b.nb[s] >= 0) crackTo[b.nb[s]] = max(crackTo[b.nb[s]], 0.42); crackTo[b.id] = crack[b.id] = max(0.45, crackTo[b.id] * 0.5); cracking = true; const was = lev[b.id]; lev[b.id] = has[b.id] = e.to; tell(b.id); dirtyRooms = true; shadowT = 0.01;
    const up = e.to * FLOOR + (ruin.held[b.id] ? 0.25 : 0); level(b, e.to ? up : -1); if (!e.to) { const c = L.cellOf(b.mx, b.mz); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) aim(c + j * N + i); }
    if (!e.to && !mute) { smoulder.light(b.house); if (seen(b.mx, b.mz)) for (let s = 0; s < 4; s++) if (b.nb[s] < 0 && R() < 0.4) { const [dx, dz] = SIDE[s], d = 3 + R() * 5, [X1, Z1] = toMap(H, (b.x0 + b.x1) / 2 + dx * (d + (b.x1 - b.x0) / 2) + dz * (R() - 0.5) * 6, (b.z0 + b.z1) / 2 + dz * (d + (b.z1 - b.z0) / 2) + dx * (R() - 0.5) * 6); fx.marks?.scorch(X1, Z1, 2.6 + R() * 2.4); } }      // burnt ground round the heap
    // what lay on top of it goes down with it
    for (let k = 0; k < nStill; k++) if (stillOn[k] && stillBay[k] === b.id) { stillOn[k] = 0; listed = false; const o = k * W, i = piece(still[o + 3], still[o + 12], still[o + 13], still[o + 14], still[o + 15] % 8, still[o + 8], still[o + 9], still[o + 10], still[o + 11], still.subarray(o + 16, o + 19), b.id, still[o + 19]); if (i >= 0) { body.p.set(still.subarray(o, o + 3), i * 3); body.q.set(still.subarray(o + 4, o + 8), i * 4); body.age[i] = 1; } }
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, inSight = seen(b.mx, b.mz), floors = e.from - e.to, col = wallColour[b.house], [mx, mz] = DIR[e.dir], lx = mx * H.ax + mz * H.az, lz = mz * H.ax - mx * H.az, whole = ruin.gone[b.house] === 1; if (!inSight) { if (!mute) later.push(b.id, round(floors * 6 * T.still / 2400) + 1, 4); return; }
    /* how big the pieces have to be to stay inside the limit: everything else of this house that is about to come down wants its share too */
    let due = 1; for (let i = 0; i < BAYS; i++) if (ruin.doom[i] < ruin.left[i] && harmed[bays[i].house] && seen(bays[i].mx, bays[i].mz)) due++; const free = max(0, T.act - body.n), mine = max(5, free / due * (due > 1 ? 0.92 : 0.6)); let faces = 0; for (let s = 0; s < 4; s++) if (b.nb[s] < 0 || ruin.left[b.nb[s]] < e.from) faces += (s < 2 ? b.z1 - b.z0 : b.x1 - b.x0) / 3;
    const least = Math.ceil(floors / 2) * (faces / 2 + 1); if (mine < least * 0.8) { lev[b.id] = max(e.to, min(was, e.from) - 1); const old = sinking.find(s => s.i === b.id); if (old) old.v = max(old.v, 0.5); else sinking.push({ i: b.id, h: e.from, v: 0.5 }); tell(b.id); }
    const want = floors * (faces + 4), wide = want > mine ? 6 : 3, tall = want / (wide / 3) > mine ? 2 : 1, tile = want > mine * 0.8 ? 6 : 3;
    for (let k = e.to; k < e.from; k += tall) { const hgt = min(tall, e.from - k) * FLOOR, y = k * FLOOR + hgt / 2, late = (k - e.to) * 0.035;
      for (let s = 0; s < 4; s++) { const n = b.nb[s]; if (n >= 0 && ruin.left[n] > k) continue; const outer = n < 0, len = s < 2 ? b.z1 - b.z0 : b.x1 - b.x0, m = max(1, round(len / wide)), pw = len / m, [dx, dz] = SIDE[s], ex = AX[s]; if (!outer && R() < 0.6) continue;
        for (let q = 0; q < m; q++) { const u = (q + 0.5) * pw - len / 2, px = (s === 0 ? b.x1 : s === 1 ? b.x0 : cx + u) - dx * 0.2, pz = (s === 2 ? b.z1 : s === 3 ? b.z0 : cz + u) - dz * 0.2, i = piece(PANELS[floor(R() * 7)], px, y, pz, s, pw, hgt, outer ? THICK[0] : THICK[1], outer ? 0 : 2, col, b.id); if (i < 0) break;
          // the higher it was, the further out it lands; a house that topples goes the way it leans
          const a = i * 3, h = (k - e.to + 1) / 6, f = 0.35 + R() * (0.9 + 1.5 * h), g = whole ? (0.4 + k * 0.32) * (0.7 + R() * 0.5) : 0.35 * h; body.v[a] = dx * f + lx * g + (R() - 0.5) * 0.5; body.v[a + 2] = dz * f + lz * g + (R() - 0.5) * 0.5; body.wait[i] = late + R() * 0.07; const turn = 0.25 + R() * 0.9; body.w[a] = dz * turn + (R() - 0.5) * 0.35; body.w[a + 1] = (R() - 0.5) * 0.35; body.w[a + 2] = -dx * turn + (R() - 0.5) * 0.35; body.out[i * 2] = dx * 0.9; body.out[i * 2 + 1] = dz * 0.9; loose(i); } }
      const nx = max(1, round((b.x1 - b.x0) / tile)), nz = max(1, round((b.z1 - b.z0) / tile)), sw = (b.x1 - b.x0) / nx, sd = (b.z1 - b.z0) / nz;
      for (let p = 0; p < nx; p++) for (let q = 0; q < nz; q++) { const x = b.x0 + (p + 0.5) * sw, z = b.z0 + (q + 0.5) * sd, i = piece(PANELS[floor(R() * 7)], x, k * FLOOR + hgt - 0.2, z, 4, sw, sd, THICK[2], 1, k + tall >= b.floors ? roofColour[b.house] : col, b.id, R() + (k + tall >= b.floors ? 8 : 0)); if (i < 0) break; const a = i * 3, ox = x - cx + lx * 2, oz = z - cz + lz * 2, l = hypot(ox, oz) || 1, f = R() * 1.1 + (whole ? k * 0.22 : 0); body.v[a] = ox / l * f; body.v[a + 2] = oz / l * f; body.wait[i] = late + 0.02 + R() * 0.1; body.w[a] = (R() - 0.5) * 1.3 + oz / l * 0.4; body.w[a + 2] = (R() - 0.5) * 1.3 - ox / l * 0.4; body.out[i * 2] = ox / l; body.out[i * 2 + 1] = oz / l; loose(i); }
      if (T.act - body.n > 30 && tall === 1) for (let n = 0; n < 3; n++) { const s = floor(R() * 4), [dx, dz] = SIDE[s], frame = n === 0, x = cx + dx * 2 + (R() - 0.5) * 3, z = cz + dz * 2 + (R() - 0.5) * 3, i = piece(frame ? PANELS[0] : ROCKS[floor(R() * 7)], x, y + R() - 0.5, z, s, frame ? 1.25 : 0.7 + R() * 0.8, frame ? 1.7 : 0.6 + R() * 0.6, frame ? 0.14 : THICK[3], frame ? 3 : 2, col, b.id); if (i < 0) break; const a = i * 3, f = 1 + R() * 3; body.v[a] = dx * f; body.v[a + 1] = R(); body.v[a + 2] = dz * f; body.wait[i] = late + R() * 0.15; body.w[a] = (R() - 0.5) * 5; body.w[a + 1] = (R() - 0.5) * 4; body.w[a + 2] = (R() - 0.5) * 5; body.out[i * 2] = dx; body.out[i * 2 + 1] = dz; loose(i); } }
    /* dust: squeezed out of every floor as it goes, then rolling along the street */
    thin = due > 3 ? 0.45 : 1; for (let s = 0; s < 4; s++) { const [dx, dz] = SIDE[s]; if (b.nb[s] >= 0 && ruin.left[b.nb[s]] > e.to) continue; const len = s < 2 ? b.z1 - b.z0 : b.x1 - b.x0, ex = AX[s], X0 = s === 0 ? b.x1 : s === 1 ? b.x0 : cx, Z0 = s === 2 ? b.z1 : s === 3 ? b.z0 : cz;
      for (let k = 0, n = some(1.3 * floors); k < n; k++) { const f = 1 + R() * 2.4, u = (R() - 0.5) * len; puffH(H, X0 + ex[0] * u, (e.to + R() * floors) * FLOOR, Z0 + ex[2] * u, dx * f, -2 - R() * 3, dz * f, 1.3 + R() * 1.1, 1.1, 3.2 + R() * 1.6, 1.3, R() * 0.3, 0.9); }
      if (e.to < 2) for (let k = 0, n = some(3 + floors * 0.7); k < n; k++) { const f = 5 + R() * 7, u = (R() - 0.5) * len, t = 0.35 + R() * 0.9; puffH(H, X0 + ex[0] * u + dx, 0.9, Z0 + ex[2] * u + dz, dx * f + ex[0] * u * 0.4, 0.5 + R() * 1.1, dz * f + ex[2] * u * 0.4, 1.9 + R() * 1.7, 1.8, 5 + R() * 2.6, 1.5, t, 1); } }
    for (let k = 0, n = some(2 + floors); k < n; k++) puffH(H, cx + (R() - 0.5) * 6, up + 1 + R() * floors * FLOOR * 0.6, cz + (R() - 0.5) * 6, (R() - 0.5) * 2, 0.6 + R() * 1.4, (R() - 0.5) * 2, 1.3 + R() * 1.2, 2.4, 5.2 + R() * 2.2, 0.8, 0.1 + R() * 0.6, 0.85); thin = 1;
  }

  const smoulder = createSmoulder({ fx, houses, height: (x, z) => deep[max(0, L.cellOf(x, z))], floorAt: surf });
  /* ---------------- which of all that is near the camera: worked out again only when the camera has moved or something has changed ---------------- */
  const list = { x: 1e9, z: 1e9, d: 0 }; let force = true, mute = false, close = false;      // close: the camera is nearer than it stands at the start
  /* remembered: asked for in the frame that has just written a line on the screen, the size of the window makes the browser lay out the whole page there and then, 1 to 3 ms */ let aspect = innerWidth / innerHeight; addEventListener('resize', () => { aspect = innerWidth / innerHeight; });
  function gather(rig) {
    const m = max(12, rig.d * 0.07); if (listed && !dirtyRooms && !force && abs(rig.focus.x - list.x) < m && abs(rig.focus.z - list.z) < m && abs(rig.d - list.d) < rig.d * 0.12) return; const moved = !listed || force || list.x !== rig.focus.x || list.z !== rig.focus.z; list.x = rig.focus.x; list.z = rig.focus.z; list.d = rig.d; force = false; listed = true;
    const w = rig.radius * aspect + m + 6, h = rig.radius * 1.35 + m + 22; seenBox.x = list.x; seenBox.z = list.z - 6; seenBox.w = w; seenBox.h = h; 
    if (moved) { rest.count = chip.count = 0; for (let k = 0; k < nStill; k++) if (stillOn[k] && abs(still[k * W] - list.x) < w && abs(still[k * W + 2] - list.z) < h) { const o = k * W, s = shelf(o), q = s.count++ * W; for (let j = 0; j < W; j++) s.a[q + j] = still[o + j]; } send(rest, 0, rest.count); send(chip, 0, chip.count);
      let n = 0; let k = 0; for (let i = 0; i < nc; i++) { const c = cells[i]; if (goal[c] === HIDE && top[c] <= HIDE) { inCells[c] = 0; continue; } cells[k++] = c; const x = L.cellX(c), z = L.cellZ(c); if (n >= 2600 || abs(x - list.x) > w || abs(z - list.z) > h) continue; heap.a[n * 2] = x; heap.a[n * 2 + 1] = z; litter.a[n * 4] = x; litter.a[n * 4 + 1] = z; litter.a[n * 4 + 2] = frac(c * 0.618034); litter.a[n * 4 + 3] = frac(c * 0.7548777); n++; } nc = k; heap.count = litter.count = n; send(heap, 0, n); send(litter, 0, n); }
    dirtyRooms = false; let n = 0, e = 0, d = 0; for (let g = 0; g < houses.length; g++) { if (!harmed[g]) continue; const H = houses[g]; if (abs(H.cx - list.x) > w + 15 || abs(H.cz - list.z) > h + 15) continue;
      for (let i = H.first; i < H.first + H.count; i++) { const b = bays[i], l = lev[i], F = b.floors, hole = (ruin.hole[i] & 15) - 1; for (let k = 0; k <= l; k++) { let f = 0, wide = 0; for (let s = 0; s < 4; s++) { const q = b.nb[s]; if (q < 0) f |= 16 << s | 256 << s; else if (lev[q] > k) f |= 16 << s; else { f |= 1 << s; wide++; } }
        if (k === l) { if (l === F) { if (!wide) continue; f |= 8192; } else { if (!l) { if (!(f & 3840) && buried(b)) continue; f |= 32768; } f |= 4096; } } else if (!wide && hole !== k) continue; if (n >= 900) break; if (MATTER[g].brick > 0.5) f |= 16384; const o = n++ * 8, a = room.a; a[o] = (b.x0 + b.x1) / 2; a[o + 1] = k * FLOOR + (k ? 0 : 0.2) - (l === F && k === l ? 0.06 : 0); a[o + 2] = (b.z0 + b.z1) / 2; a[o + 3] = frac(i * 0.618034 + k * 0.4142); a[o + 4] = b.x1 - b.x0; a[o + 5] = b.z1 - b.z0; a[o + 6] = f; a[o + 7] = g; if (T.fine && !(f & 8192)) { const q = d++ * 8; for (let j = 0; j < 8; j++) inner.a[q + j] = a[o + j]; } for (let s = 0; s < 4 && e < 2700; s++) { const wall = f >> s & 1 ? 0 : (f & 12288) === 4096 && f >> s + 8 & 1 ? 1 : -1; if (wall < 0) continue; const q = e++ * 8, A = edge.a; for (let j = 0; j < 8; j++) A[q + j] = a[o + j]; A[q + 6] = f + s * 65536 + wall * 262144; } } } }
    room.count = n; send(room, 0, n); edge.count = e; send(edge, 0, e); inner.count = d; send(inner, 0, d);
  }
  const buried = b => { const c = L.cellOf(b.mx, b.mz); return ruin.high[c] > 14; };
  const frac = v => v - floor(v);

  const V = {
    on, casters, mesh, body, ground, plan: P, cut: U, lev,
    /** Where a foot or a track rests on a heap: the smooth middle of it, a little sunk in, so that a tank does not hop from stone to stone. */
    foot(x, z) { const u = max(0, min(N - 1.001, (x + HF - 2) / 4)), v = max(0, min(N - 1.001, (z + HF - 2) / 4)), i = floor(u), j = floor(v), o = j * N + i; if (deep[o] + deep[o + 1] + deep[o + N] + deep[o + N + 1] < 0.02) return -9; const f = u - i, k = v - j; return (top[o] * (1 - f) + top[o + 1] * f) * (1 - k) + (top[o + N] * (1 - f) + top[o + N + 1] * f) * k - 0.12; },
    /** Hands over the match's Ruin; also after a restore() or a new match: draws it as it is, without anything falling. */
    set(r) { ruin = r; smoulder.clear(); if (!mute) houses.forEach(H => { for (let i = H.first; i < H.first + H.count; i++) if (!r.left[i]) { smoulder.light(H.id); break; } }); body.clear(); sinking.length = 0; lev.set(r.left); has.set(r.left); stillOn.fill(0); nStill = atStill = 0; warned.length = later.length = 0; crack.fill(0); crackTo.fill(0); harmed.fill(0); out.fill(0); nb = 0; isBusy.fill(0); nc = 0; inCells.fill(0); top.fill(HIDE); goal.fill(HIDE); deep.fill(0); stand.fill(-1);
      let any = false; for (const b of L.solids) for (let j = max(0, floor(b.z0 + EH)); j < min(SN, b.z1 + EH); j++) for (let i = max(0, floor(b.x0 + EH)); i < min(SN, b.x1 + EH); i++) if (texBay[j * SN + i] < 0 && touches(b, i - EH + 0.5, j - EH + 0.5, 0)) stand[j * SN + i] = b.h;      // what never falls
      for (const b of bays) { const l = r.left[b.id]; level(b, l ? l * FLOOR : -1); if (l < b.floors) out[b.house] = 1; if (l < b.floors || r.hole[b.id] || r.wear[b.id]) { harmed[b.house] = 1; any = true; } }
      for (const b of bays) { const l = r.left[b.id]; crack[b.id] = crackTo[b.id] = !harmed[b.house] ? 0 : l < b.floors ? 0.45 : r.wear[b.id] ? min(0.75, 0.25 + r.wear[b.id] / 90) : 0.12; tell(b.id); } U.uRuin.value = any ? 1 : 0;
      for (let c = N; c < C - N; c++) if (r.high[c] || r.solid(c)) aim(c); for (let i = 0; i < nb; i++) { const c = busy[i]; top[c] = goal[c]; deep[c] = max(0, top[c] - (goal[c] === HIDE ? HIDE : base[c])); isBusy[c] = 0; } nb = 0; fine.set(kerb); const near = new Uint8Array(C); let shaped = 0; for (let c = 0; c < C; c++) { write(c); if (top[c] > HIDE) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) near[c + j * N + i] = 1; } for (let c = 0; c < C; c++) if (near[c]) { shapeCell(c); shaped++; } stats.shaped = shaped; tHeap.needsUpdate = true;
      if (any && !mute) { let sum = 0; for (const b of bays) sum += b.floors - r.left[b.id]; const each = min(9 * T.still / 2400, T.still * 0.85 / sum); for (const b of bays) if (r.left[b.id] < b.floors) strew(b, Math.ceil((b.floors - r.left[b.id]) * each)); }
      listed = false; dirtyRooms = force = true; onMoved(); },
    /** Heights changed without a collapse: feet, tracks, shovels. */
    trodden(c) { aim(c); for (const d of [1, -1, N, -N]) aim(c + d); },
    quality(name) { T = RUIN_TIERS[name] ?? RUIN_TIERS.low; force = true; },
    /** Once a frame, before fx.update(). rig: focus, radius and d of the camera. */
    frame(dt, rig) {
      const t0 = performance.now(); if (!ruin) return; hitsLeft = max(2, round(6 * T.puff)); nLand = 0;
      if (cracking) { cracking = false; for (let i = 0; i < BAYS; i++) if (crack[i] !== crackTo[i]) { const d = crackTo[i] - crack[i]; crack[i] = abs(d) < 0.01 ? crackTo[i] : crack[i] + (d > 0 ? min(d, dt * 2.2) : max(d, -dt)); cracking = true; tell(i); } }
      // the half second before: dust and grit run out of the cracks
      if (dt > 0) for (let k = 0; k < warned.length; k += 2) { const b = bays[warned[k]]; warned[k + 1] += dt; if (warned[k + 1] > 0.62 || ruin.doom[b.id] === 255) { warned.splice(k, 2); k -= 2; continue; } if (!seen(b.mx, b.mz) || R() > dt * 26 * T.puff) continue; let s = floor(R() * 4); for (let q = 0; q < 4 && b.nb[s] >= 0; q++) s = (s + 1) % 4; if (b.nb[s] >= 0) continue; const [dx, dz] = SIDE[s], u = R(), x = s === 0 ? b.x1 : s === 1 ? b.x0 : b.x0 + u * (b.x1 - b.x0), z = s === 2 ? b.z1 : s === 3 ? b.z0 : b.z0 + u * (b.z1 - b.z0), y = (1 + floor(R() * ruin.left[b.id])) * FLOOR;
        if (!mute) { const [X1, Z1] = toMap(houses[b.house], x + dx * 0.25, z + dz * 0.25); fx.put(DUST, X1, y, Z1, 0, -0.6, 0, 0.8 + R() * 0.5, 0.25, 1.3, DR[0], DR[1], DR[2], -5, 0.4); } if (R() < 0.45) { const i = piece(ROCKS[floor(R() * 7)], x + dx * 0.3, y, z + dz * 0.3, s, 0.24 + R() * 0.34, 0.22 + R() * 0.24, 0.26, 2, wallColour[b.house], b.id); if (i >= 0) { body.v[i * 3] = dx * (0.5 + R()); body.v[i * 3 + 2] = dz * (0.5 + R()); body.w[i * 3] = (R() - 0.5) * 6; body.w[i * 3 + 2] = (R() - 0.5) * 6; loose(i); } } }
      for (let k = 0; k < later.length; k += 3) if ((later[k + 2] -= dt) <= 0) { if (nStill < T.still * 0.8) strew(bays[later[k]], later[k + 1]); later.splice(k, 3); k -= 3; }
      const t1 = performance.now(); if (dt > 0) { if (sinking.length) sink(dt); rise(dt); if (body.n) body.step(dt); } const t2 = performance.now(); gather(rig);
      let n = 0; for (let i = 0; i < body.top; i++) if (body.live[i]) record(i, act.a, n++ * W); send(act, 0, n);
      if (dt > 0 && !mute) smoulder.frame(dt, rig, seen, T.threads);
      /* a small screen draws the lean ones; its few open rooms still show their inner walls, as long as they are few. A big one draws many rooms in the same lean pieces with the insides as a third: the same picture, less than half the triangles, two more draws (C-217) */
      const fine = T.fine, plain = room.count > 30 && (!fine || edge.count < 2700), use = (o, g, count) => { if (o.geometry !== g) o.geometry = g; g.instanceCount = count; o.visible = count > 0; }, far = rig.d > 330 || !fine || heap.count > 420, home = rig.base ?? 190; close = rig.d < home * (close ? 0.97 : 0.9); const whole = fine && close;      // from where the camera starts and further out the pieces need no back, and their iron is a pixel wide (C-228); two distances, so that it does not go to and fro
      use(mesh.act, whole ? act.g : act.lean, n); use(mesh.rest, whole ? rest.g : rest.lean, rest.count); use(mesh.chip, chip.g, chip.count); use(mesh.heap, heap.g, heap.count); use(mesh.litter, fine ? litter.g : litter.lean, litter.count); use(mesh.room, plain ? room.lean : room.g, room.count); use(mesh.edge, edge.g, plain ? edge.count : 0); use(mesh.inner, inner.g, plain && fine ? inner.count : 0);
      caster.visible = n > 0; laid.visible = rest.count > 0; act.shade.instanceCount = n; rest.shade.instanceCount = rest.count; litter.g.setDrawRange(0, far ? litter.g.userData.few : litter.g.userData.all); room.lean.setDrawRange(0, fine ? room.lean.userData.all : room.lean.userData.few); inner.g.setDrawRange(0, rig.d > 330 ? inner.g.userData.few : inner.g.userData.all); room.g.setDrawRange(0, rig.d > 330 || !fine && room.count > 15 ? room.g.userData.few : room.g.userData.all);
      if (shadowT > 0) { if (shadowT === 0.01) onMoved(true); if ((shadowT += dt) > 0.6 && !ruin.falls.length) { shadowT = 0; onMoved(); } }
      stats.ms = performance.now() - t0; stats.solve = t2 - t1; stats.moving = body.n; stats.resting = rest.count + chip.count; stats.cells = heap.count; stats.rooms = room.count; stats.threads = smoulder.count; if (body.n > stats.peak) stats.peak = body.n;
    },
    stats: { ms: 0, solve: 0, moving: 0, resting: 0, cells: 0, rooms: 0, threads: 0, peak: 0, warm: 0 },
    /** One house comes down where nobody sees it, until the browser has compiled everything this needs: before that a step leaves 200 KB of garbage and the first real collapse stutters. In small steps, like the rest of the loading: for (const _ of view.rehearse()) let the page breathe. */
    *rehearse() {
      const real = ruin, now = stats.peak, trial = new Ruin(on, P), rig = { focus: { x: 0, z: 0 }, radius: 400, d: 100 }; mute = true; V.set(trial); let big = houses[0]; for (const h of houses) if (h.count > big.count) big = h; for (let i = big.first; i < big.first + big.count; i++) trial.drop(bays[i], 0, 1 + i % 4, i % 16, 0); yield;
      for (let k = 0; k < 180; k++) { const t0 = performance.now(); if (k % 6 === 0) trial.step(); V.frame(1 / 60, rig); stats.warm += performance.now() - t0; if (k % 30 === 29) yield; } mute = false; trial.reset(); V.set(real ?? trial); stats.peak = now;
    },
    /** Draws one of everything below the street, so that no shader is built when the first house comes down. draw(): one whole frame, shadows included. */
    warm(draw) {
      const was = U.uRuin.value; U.uRuin.value = 1; for (const s of ALL) { s.a.fill(0, 0, s.n); s.a[1] = -30; s.g.instanceCount = 1; if (s.lean) s.lean.instanceCount = 1; if (s.shade) s.shade.instanceCount = 1; } heap.a[0] = heap.a[1] = litter.a[0] = litter.a[1] = 0; act.a[7] = rest.a[7] = 1; act.a[8] = act.a[9] = rest.a[8] = rest.a[9] = 1; room.a[4] = room.a[5] = 6; room.a[7] = 0; for (const s of ALL) send(s, 0, 1); for (const k in mesh) mesh[k].visible = true; caster.visible = laid.visible = true; draw(); U.uRuin.value = was; force = true; for (const s of ALL) { s.g.instanceCount = 0; if (s.lean) s.lean.instanceCount = 0; if (s.shade) s.shade.instanceCount = 0; } },
  }, stats = V.stats;
  return V;
}

/** A 4 x 4 m square of ground in 1 m steps. */
function patch() { const p = []; for (let z = -2; z < 2; z++) for (let x = -2; x < 2; x++) { const a = [x, 0, z], b = [x + 1, 0, z], c = [x + 1, 0, z + 1], d = [x, 0, z + 1]; p.push(...((x + z) & 1 ? [...a, ...c, ...b, ...a, ...d, ...c] : [...a, ...d, ...b, ...b, ...d, ...c])); } const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.instanceCount = 0; return g; }

/** Per cell what the house nearest to it is made of: colour of its walls (square root, eight bits are plenty then) and share of brick. Rubble takes its looks from here, on every page alike and without a word on the wire. */
function matterMap(wall) {
  const a = new Uint8Array(C * 4).fill(100), near = new Float32Array(C).fill(1e9); for (const h of houses) { const m = MATTER[h.id], w = wall[h.id], c0 = [min(1, sqrt(w[0])) * 255, min(1, sqrt(w[1])) * 255, min(1, sqrt(w[2])) * 255, m.brick * 255], lo = v => max(0, floor((v - 16 + HF) / 4)), hi = v => min(N - 1, floor((v + 16 + HF) / 4));
    for (let j = lo(h.b.z0); j <= hi(h.b.z1); j++) for (let i = lo(h.b.x0); i <= hi(h.b.x1); i++) { const c = j * N + i, [x, z] = toHouse(h, L.cellX(c), L.cellZ(c)), d = hypot(max(h.x0 - x, 0, x - h.x1), max(h.z0 - z, 0, z - h.z1)); if (d < near[c]) { near[c] = d; a.set(c0, c * 4); } } }
  const t = new THREE.DataTexture(a, N, N); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

/** The colour every house was given when the city was built: of its walls the one that covers most of them, of its roof that of the biggest face. Not a mean, and pale ones count for a little more: strips of windows, pipes, plinths and the armour round the ground floor are darker than the wall and must not tint it. Where nothing can be read, matter.js knows. */
function readColours(scene) {
  const n = houses.length, out = MATTER.map(m => Float32Array.from(m.wall)), roof = out.map(c => c.map(v => v * 0.8)), best = new Float32Array(n), wide = new Float32Array(n), tin = new Float32Array(n * 4), D = L.FLOOR_H, walls = out.map(() => new Map()); const area = houses.map(h => (h.x1 - h.x0) * (h.z1 - h.z0));
  scene.traverse(o => { const G = o.geometry?.attributes; if (!o.isMesh || o.isInstancedMesh || !(o.material === M.metal || o.material === M.wall || o.material === M.facade) || !G.position?.array || !G.color || o.geometry.index) return; const p = G.position.array, c = G.color.array, s = G.color.itemSize, unit = c instanceof Uint16Array ? 1 / 65535 : c instanceof Uint8Array ? 1 / 255 : 1;
    for (let i = 0; i < p.length; i += 9) {
      const y0 = p[i + 1], y1 = p[i + 4], y2 = p[i + 7], low = min(y0, y1, y2), high = max(y0, y1, y2), up = high - low < 1.5, k = i / 3 * s; if (up ? low < 2 : o.material === M.metal) continue; const b = whoAt((p[i] + p[i + 3] + p[i + 6]) / 3, (p[i + 2] + p[i + 5] + p[i + 8]) / 3); if (b < 0) continue;
      if (!up) {
        const ux = p[i + 3] - p[i], uy = y1 - y0, uz = p[i + 5] - p[i + 2], vx = p[i + 6] - p[i], vy = y2 - y0, vz = p[i + 8] - p[i + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, a = sqrt(nx * nx + ny * ny + nz * nz); if (abs(ny) > a * 0.3) continue;       // a pitched roof
        const r = c[k] * unit, g = c[k + 1] * unit, q = c[k + 2] * unit, key = round(r * 1023) << 20 | round(g * 1023) << 10 | round(q * 1023), m = (walls[b].get(key) ?? 0) + a * sqrt(0.21 * r + 0.72 * g + 0.07 * q); walls[b].set(key, m); if (m > best[b]) { best[b] = m; out[b][0] = r; out[b][1] = g; out[b][2] = q; } continue;
      }
      if (abs((y0 + y1 + y2) / 3 - houses[b].b.floors * D) > 1.2) continue; const a = (p[i + 5] - p[i + 2]) * (p[i + 6] - p[i]) - (p[i + 3] - p[i]) * (p[i + 8] - p[i + 2]); if (a < 9) continue;
      if (o.material === M.metal) { tin[b * 4] += a; for (let j = 0; j < 3; j++) tin[b * 4 + 1 + j] += a * c[k + j] * unit; } else if (a > wide[b]) { wide[b] = a; for (let j = 0; j < 3; j++) roof[b][j] = c[k + j] * unit; } } });
  for (let b = 0; b < n; b++) if (tin[b * 4] > area[b]) for (let j = 0; j < 3; j++) roof[b][j] = tin[b * 4 + 1 + j] / tin[b * 4];      // sheet iron over most of it
  return { wallColour: out, roofColour: roof };
}
