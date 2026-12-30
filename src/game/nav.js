// Drives the player's own unit to a place on the map. Pure client side: it only fills cmd.mx / cmd.mz, so the simulation and the server see an ordinary stick.
import { UNITS } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';
import { layout as MAP } from '../shared/layout.js';
import { nosed } from '../sim/units.js';
import { weigh, rough } from './ruin-nav.js';

const S = 1.5, dn = v => Math.floor(v / S) * S, box = MAP.free ? MAP.bounds : null;
const X0 = box ? dn(box.x0) : -202.5, Z0 = box ? dn(box.z0) : -202.5, W = box ? Math.ceil((box.x1 - X0) / S) + 1 : 271, H = box ? Math.ceil((box.z1 - Z0) / S) + 1 : 233, N = W * H;        // nodes on multiples of 1.5 m: buildings stand on a 3 m lattice, so there is a node down the middle of every alley
const ROOM = 1, SKIN = 0.1, OUT = MAP.free ? MAP.EDGE + 30 : 236;                                        // clearance a route likes to keep, clearance it must have, how far out the gunship may be sent
const nx = c => X0 + (c % W) * S, nz = c => Z0 + Math.floor(c / W) * S;

export function createNav(L) {
  const maps = new Map(), g = new Float32Array(N), from = new Int32Array(N), seen = new Uint32Array(N), shut = new Uint32Array(N); let run = 0;
  const DI = [1, -1, 0, 0, 1, 1, -1, -1], DJ = [0, 0, 1, -1, 1, -1, 1, -1];
  /** cost 0 = blocked, 1 = open, 4 = only just wide enough; part = which connected piece of the map a node belongs to. */
  function bake(r) {
    let m = maps.get(r); if (m) { if (m.old.size) renew(m); return m; } const cost = new Uint8Array(N), part = new Int32Array(N); const at = c => { const x = nx(c), z = nz(c); return weigh(L, r, x, z, !L.unitFree(x, z, r + SKIN) ? 0 : L.unitFree(x, z, r + ROOM) ? 1 : 4); }; for (let c = 0; c < N; c++) cost[c] = at(c);
    m = { r, cost, part, at, old: new Set() }; join(m); maps.set(r, m); return m;
  }
  /** Which piece of the map each node belongs to. */
  function join(m) { const { cost, part } = m, q = []; part.fill(0); let id = 0; for (let s = 0; s < N; s++) { if (!cost[s] || part[s]) continue; part[s] = ++id; q.push(s); while (q.length) { const c = q.pop(); for (let k = 0; k < 8; k++) { const o = step(cost, c, k); if (o >= 0 && !part[o]) { part[o] = id; q.push(o); } } } }
  }
  /** Cells of 4 m where rubble has come down or gone (ruin.js). Only noted: the nodes around them are worked out again when somebody next asks for a way. */
  const refresh = cells => { for (const m of maps.values()) for (const k of cells) m.old.add(k); };
  function renew(m) {
    const near = new Set(); for (const k of m.old) { const x = L.cellX(k), z = L.cellZ(k), i0 = Math.max(0, Math.ceil((x - 7 - X0) / S)), i1 = Math.min(W - 1, Math.floor((x + 7 - X0) / S)), j0 = Math.max(0, Math.ceil((z - 7 - Z0) / S)), j1 = Math.min(H - 1, Math.floor((z + 7 - Z0) / S)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) near.add(j * W + i); }
    m.old.clear(); for (const c of near) m.cost[c] = m.at(c); join(m);
  }
  function step(cost, c, k) {                                       // neighbour k, or -1; a diagonal may not clip a corner
    const i = c % W + DI[k], j = Math.floor(c / W) + DJ[k]; if (i < 0 || j < 0 || i >= W || j >= H) return -1; const o = j * W + i; if (!cost[o]) return -1; return k < 4 || (cost[c + DI[k]] && cost[c + DJ[k] * W]) ? o : -1;
  }
  function nearest(m, x, z, part) { let best = -1, bd = 1e9; for (let c = 0; c < N; c++) { if (!m.cost[c] || (part && m.part[c] !== part)) continue; const dx = nx(c) - x, dz = nz(c) - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = c; } } return best; }
  /** Can a round unit go straight from a to b. */
  function clear(ax, az, bx, bz, r) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.7); for (let k = 1; k <= n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n; if (!L.unitFree(x, z, r) || rough(L, x, z)) return false; } return true; }

  /* binary heap of nodes ordered by f */
  const heap = new Int32Array(N * 4), key = new Float32Array(N * 4); let size = 0;
  const push = (c, f) => { let i = size++; while (i > 0) { const p = (i - 1) >> 1; if (key[p] <= f) break; heap[i] = heap[p]; key[i] = key[p]; i = p; } heap[i] = c; key[i] = f; };
  const pop = () => { const top = heap[0], c = heap[--size], f = key[size]; let i = 0; for (;;) { let k = i * 2 + 1; if (k >= size) break; if (k + 1 < size && key[k + 1] < key[k]) k++; if (key[k] >= f) break; heap[i] = heap[k]; key[i] = key[k]; i = k; } heap[i] = c; key[i] = f; return top; };
  function search(m, a, b) {
    run++; size = 0; const bi = b % W, bj = Math.floor(b / W), h = c => { const p = Math.abs(c % W - bi), q = Math.abs(Math.floor(c / W) - bj); return (Math.max(p, q) + 0.4142 * Math.min(p, q)) * 1.001; };
    g[a] = 0; from[a] = -1; seen[a] = run; push(a, h(a));
    while (size) { const c = pop(); if (c === b) break; if (shut[c] === run) continue; shut[c] = run; for (let k = 0; k < 8; k++) { const o = step(m.cost, c, k); if (o < 0 || shut[o] === run) continue; const v = g[c] + (k < 4 ? 1 : 1.4142) * m.cost[o]; if (seen[o] !== run || v < g[o]) { seen[o] = run; g[o] = v; from[o] = c; if (size < heap.length) push(o, v + h(o)); } } }
    const out = []; if (seen[b] !== run) return out; for (let c = b; c >= 0; c = from[c]) out.push([nx(c), nz(c)]); return out.reverse();
  }
  function pull(p, r) { const o = [p[0]]; let a = 0; while (a < p.length - 1) { let k = a + 1; while (k + 1 < p.length && clear(p[a][0], p[a][1], p[k + 1][0], p[k + 1][1], r)) k++; o.push(p[k]); a = k; } return o; }   // straight wherever there is room

  /** Way-points from where the unit is to the reachable place nearest to the one asked for. */
  function plan(kind, x, z, tx, tz) {
    if (kind === 'owl') { const T = L.TOWER, d = Math.hypot(tx - T.x, tz - T.z), q = d < 13 ? 13 / (d || 1) : 1; if (q > 1) { tx = T.x + (d ? tx - T.x : 1) * q; tz = T.z + (tz - T.z) * q; } return [[x, z], [Math.max(-OUT, Math.min(OUT, tx)), Math.max(-OUT, Math.min(OUT, tz))]]; }       // the lighthouse is as tall as it flies: beside it, not in it
    const r = UNITS[kind].r, m = bake(r), a = nearest(m, x, z), b0 = nearest(m, tx, tz, m.part[a]), exact = L.unitFree(tx, tz, r + SKIN) && clear(nx(b0), nz(b0), tx, tz, r), goal = exact ? [tx, tz] : [nx(b0), nz(b0)];
    if (clear(x, z, goal[0], goal[1], r + ROOM)) return [[x, z], goal];
    const p = search(m, a, b0); p.unshift([x, z]); if (exact) p.push(goal); return pull(pull(p, r + ROOM), r + ROOM);
  }

  /* ---------- following ---------- */
  const nav = {
    pts: null, i: 1, kind: '', serial: 0, left: 0, plan, refresh, warm() { for (const k in UNITS) if (k !== 'owl') bake(UNITS[k].r); }, get goal() { return nav.pts?.at(-1) ?? null; },
    go(kind, x, z, tx, tz) { nav.pts = plan(kind, x, z, tx, tz); nav.want = [tx, tz]; nav.i = 1; nav.base = nav.pts[0]; nav.tight = kind !== 'owl' && !clear(x, z, nav.pts[1][0], nav.pts[1][1], UNITS[kind].r + ROOM * 0.9); nav.kind = kind; nav.best = 1e9; nav.still = 0; nav.tries = 0; nav.serial++; },
    stop() { nav.pts = null; },
    /** Writes the stick for this frame into cmd. False once there is nothing left to do. */
    drive(cmd, kind, x, z, dt, sys) {
      let p = nav.pts; if (!p) return false; if (kind !== nav.kind) { nav.go(kind, x, z, nav.want[0], nav.want[1]); p = nav.pts; }
      const r = kind === 'owl' ? 0 : UNITS[kind].r;
      while (nav.i < p.length - 1) {                                // cut to the next way-point as soon as it is in sight, but enter an alley from the middle of its mouth
        const n = p[nav.i + 1], c = p[nav.i], tight = !clear(c[0], c[1], n[0], n[1], r + ROOM * 0.9); const e = Math.hypot(c[0] - x, c[1] - z); if (e > 0.6 && !(e < (UNITS[kind].hull?.[0] ?? 0) + 1 && nosed(L, kind, x, z, c[0], c[1])) && (tight || !clear(x, z, n[0], n[1], r + 0.25))) break; nav.i++; nav.base = tight ? c : [x, z]; nav.tight = tight;
      }
      const e = p[nav.i], last = nav.i === p.length - 1, d = Math.hypot(e[0] - x, e[1] - z); let left = d; for (let k = nav.i; k < p.length - 1; k++) left += Math.hypot(p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1]); nav.left = left;
      let [tx, tz] = e; { const [bx, bz] = nav.base, l = Math.hypot(tx - bx, tz - bz) || 1, u = ((x - bx) * (tx - bx) + (z - bz) * (tz - bz)) / l + (nav.still > 0.6 ? 1.2 : nav.tight ? 2.2 : 6); if (u < l) { tx = bx + (tx - bx) * u / l; tz = bz + (tz - bz) * u / l; } }   // steer for a point just ahead on the centre line: heading for the far end would rub along the wall
      if (last && (d < 0.6 || (d < 1.2 + (nosed(L, kind, x, z, e[0], e[1]) ? UNITS[kind].hull[0] : 0) && nav.still > 1))) { nav.stop(); return false; }       // a vehicle whose nose is at the wall gets its middle no nearer
      if (left < nav.best - 0.5) { nav.best = left; nav.still = 0; } else if ((nav.still += dt) > 2.8) {            // a carrier needs 2.1 s to turn right round on the spot
        if (++nav.tries > 3) { nav.stop(); return false; } const t = nav.tries, q = nav.want; nav.go(kind, x, z, q[0], q[1]); nav.tries = t; return true;
      }
      const v = last ? Math.min(1, Math.max(0.25, d / (unitOf(kind, sys).speed * 0.35))) : 1; const q = Math.hypot(tx - x, tz - z) || 1; cmd.mx = (tx - x) / q * v; cmd.mz = (tz - z) / q * v; return true;
    },
  };
  return nav;
}
