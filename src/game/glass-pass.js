// The house that hides the squad, or the street the squad fights in (C-308), turns to pale glass (C-212; rules GD-245 to GD-250, owner's choice: the whole house, with its edges drawn). Only the picture: shots, sight and paths never hear of it.
// Four parts, each of use on its own:
//   obstacles(L)       what can stand in the way, as boxes; hides() asks one of them about one line of sight
//   createHider(list)  who hides whom: at most HIDE.most houses, with the distances and the patience that keep them from flickering
//   createFade()       0 to 1 and back, at two speeds
//   createGlass(...)   draws houses as glass: glass.set(slot, house, k)
// Why it is cheap. Every corner in the batches of the city carries the number of its house (aH), and the vertex shader puts the corners of a house that is glass off the picture (look.js: HOUSE_V): nothing leaves a batch, nothing is asked per pixel.
// The house itself is one draw from arrays of its own: all its materials in one (M.pane), its triangles in order from front to back, the stencil lets each pixel through once, so there is no second pass to find the front layer.
// It is drawn after the city and the horde and before the squads, and leaves no depth behind: a squad behind it is drawn over the glass, clean. The dead and the beasts behind it are seen through it, with its tint; whoever stands before it hides it, like any wall (TECH-124).
// The order of the triangles takes 3 to 15 ms a house, so it is worked out in slices (slices.js), the houses near the squad first. Until it is there the triangles are drawn nearest first, which shows a wrong layer here and there; then the right one is blended in, and a house that only begins to fade waits for it as a wall.
import * as THREE from 'three';
import { layout as LAYOUT } from '../shared/layout.js';
import { G, M, PANE, PANES, C_ON, C_TOWER } from './look.js';
import { facing } from './bank.js';
import { createSlices } from './slices.js';
import { toHouse, FLOOR } from '../ruin/rules.js';

const { abs, min, max, hypot, sqrt, sin, cos, floor, PI } = Math;

/* ---------------- what can stand in the way ---------------- */
/** How big a gate of the lines is (city-world.js builds it): half: of the way through it, clear: the height above that way, pier: how wide a pier is. Null where a gate is a barricade and nothing else (Block 8). */
export const gateSize = g => { if (!g.door) return null; const big = g.line === 0, h = g.door.h + (big ? 6 : 1), half = g.half + 0.7; return { h, clear: g.line === 2 ? 7.4 : h - 7, half, pier: max(2.4, (g.door.w - half * 2) / 2 + (big ? 2.4 : 0)), depth: big ? 15 : g.line === 2 ? 5 : 11 }; };
/** { id, x, z, w, d: half sizes, fx, fz: which way its depth runs, y0, h, n: number among L.buildings or -1, gap: { w, y } a way through it, half as wide as w and y high }. Houses, walls, gates, bridges between houses, and the spire in the middle: everything of the city that is higher than a man and can lie over a street. */
export function obstacles(L) {
  const out = [], put = (x, z, w, d, fx, fz, y0, h, n = -1, kind = '', gap = null) => out.push({ id: out.length + 1, x, z, w: w / 2, d: d / 2, fx, fz, y0, h, n, kind, gap, r: hypot(w, d) / 2 }), any = (b, n) => (b.f ? put(b.x, b.z, b.w, b.d, b.f[0], b.f[1], 0, b.h, n, b.kind) : put((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, b.x1 - b.x0, b.z1 - b.z0, 0, 1, 0, b.h, n, b.kind));
  L.buildings.forEach(any); put(L.TOWER.x, L.TOWER.z, 15, 15, 0, 1, 0, 40, -1, 'tower'); for (const w of L.walls ?? []) any(w, -1);
  for (const s of L.spans ?? []) if (s.kind === 'gatehouse' || s.kind === 'skybridge') { const [a, c] = s.pts, l = hypot(c[0] - a[0], c[1] - a[1]) || 1; put((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, s.w, l + 1, (c[0] - a[0]) / l, (c[1] - a[1]) / l, s.y, s.y + s.h, -1, s.kind); }
  for (const g of L.GATES ?? []) { const q = gateSize(g); if (q) put(g.x, g.z, (q.half + q.pier) * 2, q.depth + 1.6, g.d[0], g.d[1], 0, q.h, -1, 'gate', { w: q.half, y: q.clear }); }
  return out;
}
let t0 = 0, t1 = 1; const slab = (o, d, lo, hi) => { if (abs(d) < 1e-6) return o > lo && o < hi; const a = (lo - o) / d, c = (hi - o) / d; t0 = max(t0, min(a, c)); t1 = min(t1, max(a, c)); return t0 < t1; };
const boxed = (ax, ay, az, bx, by, bz, x0, x1, y0, y1, z0, z1) => { t0 = 0; t1 = 1; return slab(ay, by - ay, y0, y1) && slab(ax, bx - ax, x0, x1) && slab(az, bz - az, z0, z1); };
/** Does it stand between the eye e and a place p ({ x, y, z })? bays(b): null, or what is left of a broken house: { house, bays: [{ x0, x1, z0, z1, h }] }, in the directions of the house. */
export function hides(b, e, px, py, pz, broken = null) {
  if (broken) { const [ax, az] = toHouse(broken.house, e.x, e.z), [bx, bz] = toHouse(broken.house, px, pz); for (const q of broken.bays) if (boxed(ax, e.y, az, bx, py, bz, q.x0, q.x1, 0, q.h, q.z0, q.z1)) return true; return false; }
  const ax = e.x - b.x, az = e.z - b.z, bx = px - b.x, bz = pz - b.z, u = b.fz * ax - b.fx * az, v = b.fx * ax + b.fz * az, p = b.fz * bx - b.fx * bz, q = b.fx * bx + b.fz * bz, { gap } = b, part = (x0, x1, y0) => boxed(u, e.y, v, p, py, q, x0, x1, y0, b.h, -b.d, b.d);
  return gap ? part(-b.w, b.w, gap.y) || part(-b.w, -gap.w, b.y0) || part(gap.w, b.w, b.y0) : part(-b.w, b.w, b.y0);
}
const within = (b, x, z, m = 0) => { const u = x - b.x, v = z - b.z, w = abs(b.fz * u - b.fx * v); return w < b.w + m && abs(b.fx * u + b.fz * v) < b.d + m && !(b.gap && w < b.gap.w - m); };

/* ---------------- who hides whom ---------------- */
/** enter, leave: metres around the middle at which a house begins and stops to matter (GD-245, GD-248); clear: seconds without anything in the way before it comes back; least: seconds it stays at least; still: seconds after the last piece has fallen (GD-250). */
export const HIDE = { enter: { foot: 4, car: 6, air: 4 }, leave: { foot: 6, car: 8, air: 6 }, clear: 0.4, least: 1, still: 0.8, eye: 1, most: PANES }, RING = Array.from({ length: 8 }, (_, i) => [sin(i * PI / 4), cos(i * PI / 4)]);
/**
 * The street around the squad has to be seen as well, not only the squad (C-308): every cell of the map (4 m) on which the horde can walk, that is in the picture and that the squad itself could look at from where it stands. A house that stands between the eye and enough of them turns to glass; one that only hides what lies behind another block does not matter.
 * foot, car, air: metres up the picture, to the sides and down it. far: what the last cell counts, the first one counts 1. enter: how much a house has to hide before it matters, leave: how little before it does not; wait: seconds it has to hide it first; every: seconds between two looks; clear, least: as in HIDE, longer, since nobody is lost behind it.
 */
export const STREET = { foot: { ahead: 34, side: 14, back: 8 }, car: { ahead: 38, side: 17, back: 10 }, air: { ahead: 34, side: 14, back: 8 }, far: 0.35, enter: 2, leave: 0.8, wait: 0.2, every: 0.12, clear: 0.8, least: 1.5, eye: 1.5 };
/**
 * broken(b): see hides(), or null while the house is whole; falling(b): seconds since something fell off it; L: the map, for the cells of the street, or null: only the squad counts.
 * frame(dt, eye, who): who is null (nobody to look for: map, menu, watching the city) or { x, z, y: metres above the ground, floor, gait: 'foot' | 'car' | 'air', roof: a house is under it }. Returns the slots, [{ b, on }], b null when free. A slot is given back with free(i) when its house is solid again.
 */
export function createHider(list, { broken = () => null, falling = () => 1e9, L = null, most = HIDE.most } = {}) {
  const slots = Array.from({ length: most }, () => ({ b: null, on: false, age: 0, clear: 0, mid: false, hit: 0, need: 0, any: false, wide: false, hurry: false })), near = [], pts = new Float32Array(3 * 18); let n = 0, inner = 0;
  const point = (x, y, z) => { pts[n * 3] = x; pts[n * 3 + 1] = y; pts[n * 3 + 2] = z; n++; }, open = (x, z) => !near.some(b => b.y0 < 1 && within(b, x, z)), ring = (who, r) => { for (const [a, c] of RING) { const x = who.x + a * r, z = who.z + c * r; if (open(x, z)) point(x, who.floor + HIDE.eye, z); } };
  const need = new Float32Array(list.length + 1), keep = need.slice(), held = need.slice(), lie = []; let due = 0, fresh = true, idle = true;      // by the number of a house: what it hides of the street, the same with a little around it, and for how long
  const glass = b => slots.some(s => s.b === b && s.on), forget = () => { if (idle) return; need.fill(0); keep.fill(0); held.fill(0); due = 0; idle = fresh = true; };
  const survey = (eye, who) => {
    const g = STREET[who.gait], from = { x: who.x, y: who.floor + STREET.eye, z: who.z }, over = near.filter(b => b.z + b.r > who.z - g.ahead * 1.14), left = over.map(broken), low = over.map((b, i) => i).filter(i => over[i].y0 < 1 && abs(over[i].x - who.x) < over[i].r + g.side * 1.14 && over[i].z - over[i].r < who.z + g.back * 1.14), home = L.cellOf(who.x, who.z), X = L.cellX(home), Z = L.cellZ(home), dy = who.floor - eye.y; need.fill(0); keep.fill(0);
    for (let j = -floor(g.ahead * 1.14 / 4) - 1; j * 4 < g.back * 1.14 + 2; j++) for (let i = -floor(g.side * 1.14 / 4) - 1; i * 4 < g.side * 1.14 + 2; i++) {
      const x = X + i * 4, z = Z + j * 4, u = (x - who.x) / g.side, v = (z - who.z) / (z < who.z ? g.ahead : g.back), q = u * u + v * v, dz = z - eye.z; if (q > 1.3 || !L.grid.walk[L.cellOf(x, z)] || abs(dz * SEE.y - dy * SEE.z) > (dy * SEE.y + dz * SEE.z) * 0.268) continue;      // 0.268: half of the picture (stage.js: TAN)
      if (low.some(k => hides(over[k], from, x, from.y, z, left[k]))) continue; const w = 1 - (1 - STREET.far) * min(1, q);
      lie.length = 0; over.forEach((b, k) => { if (hides(b, eye, x, who.floor + HIDE.eye, z, left[k])) lie.push(b); }); const solid = lie.reduce((s, b) => s + !glass(b), 0); for (const b of lie) { const k = w / (solid + glass(b)); keep[b.id] += k; if (q <= 1) need[b.id] += k; } }      // where two solid ones lie over the same place, one of them as glass is half the way; once it is, the other counts in full
    for (const b of list) held[b.id] = need[b.id] < STREET.enter ? 0 : fresh ? 1e9 : held[b.id] + STREET.every; fresh = idle = false;
  };
  const S = {
    slots, points: () => n, street: !!L, need: b => need[b.id],
    free(i) { slots[i].b = null; }, clear() { for (const s of slots) { s.b = null; s.on = false; } forget(); },
    frame(dt, eye, who) {
      if (!who) { forget(); for (const s of slots) { s.on = false; s.hurry = false; } return slots; }
      // only what can reach into the lines of sight: the eye looks from the south, down at `slope`
      const slope = hypot(eye.x - who.x, eye.z - who.z) / max(1, eye.y), air = who.gait === 'air', roof = air && who.roof, st = S.street && !roof, q = STREET[who.gait], m = st ? q.side * 1.14 : 9, x0 = min(eye.x, who.x) - m, x1 = max(eye.x, who.x) + m, z0 = who.z - (st ? q.ahead * 1.14 : 9), z1 = who.z + 10 + (st ? q.back : 0); near.length = 0; for (const b of list) if (b.x + b.r > x0 && b.x - b.r < x1 && b.z + b.r > z0 && b.z - b.r < z1 + min(b.h, eye.y) * slope) near.push(b);
      n = 0; point(who.x, air ? who.y : who.floor + HIDE.eye, who.z); if (!roof) { if (air) point(who.x, who.floor + HIDE.eye, who.z); ring(who, HIDE.enter[who.gait]); } inner = n; if (!roof) ring(who, HIDE.leave[who.gait]); if (!st) forget(); else if ((due -= dt) <= 0) { due = STREET.every; survey(eye, who); }
      const found = []; for (const b of near) { if (roof && within(b, who.x, who.z)) continue; const mine = slots.find(s => s.b === b), rest = falling(b) < HIDE.still; if (rest) { if (mine) mine.clear = 0; continue; }      // while it comes down it stays as it is
        const left = broken(b); let hit = 0, any = false, mid = false; for (let i = 0; i < (mine ? n : inner); i++) if (hides(b, eye, pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2], left)) { any = true; if (i < inner) hit++; if (!i) mid = true; }
        const stays = keep[b.id] >= STREET.leave; if (mine) Object.assign(mine, { seen: any || stays, any, mid, hit, need: need[b.id] }); if (any || stays) { if (mine) mine.wide = !any; }
        if (hit || (mine ? mine.on ? stays && !any : need[b.id] >= STREET.enter : held[b.id] >= STREET.wait)) found.push({ b, hit, mid, mine, need: need[b.id] * (mine ? 1.5 : 1) }); }
      for (const s of slots) { if (!s.b) continue; s.age += dt; s.clear = s.seen ? 0 : s.clear + dt; if (!s.seen) { s.hit = s.need = 0; s.mid = s.any = false; } s.seen = false; const T = s.wide ? STREET : HIDE; if (s.on && s.clear > T.clear && s.age > T.least) s.on = false; }
      found.sort((p, q) => q.mid - p.mid || q.hit - p.hit || q.need - p.need); let room = most;
      for (const f of found) { if (!room--) break; if (f.mine) { if (!f.mine.on) { f.mine.on = true; f.mine.age = f.mine.clear = 0; } f.mine.hurry = false; continue; }
        const s = slots.find(s => !s.b); if (s) { Object.assign(s, { b: f.b, on: true, age: 0, clear: 0, mid: f.mid, hit: f.hit, need: f.need, any: !!f.hit, wide: !f.hit, hurry: false }); continue; }
        // all taken. One that hides the squad always gets the place of one that only hides the street; one that only touches the edge of the ring makes room for one that hides the middle (GD-246), one that is merely not far enough away yet for any other; of two that hide the street the one that hides a good deal more
        const old = slots.filter(s => !s.on || (f.hit ? !s.mid && (f.mid || !s.hit && (!s.any || s.age > HIDE.least)) : !s.any && s.age > STREET.least && f.need > s.need * 1.5)).sort((p, q) => p.on - q.on || p.hit - q.hit || p.any - q.any || p.need - q.need)[0]; if (old) { old.on = false; old.hurry = true; } }
      return slots;
    },
  };
  return S;
}

/* ---------------- there and back ---------------- */
/** step(dt, on): 0..1, eased. now: at once (GD-247). */
export function createFade({ into = 0.25, back = 0.5, swap = 0.07 } = {}) { let t = 0; return { get k() { return t * t * (3 - 2 * t); }, get rest() { return t === 0; }, step(dt, on, now = false, hurry = false) { t = now ? +on : on ? min(1, t + dt / into) : max(0, t - dt / (hurry ? swap : back)); return this.k; } }; }

/* ---------------- the glass ---------------- */
const KIND = new Map(), front = L => { for (const [k, v] of [['wall', PANE.wall], ['hi', PANE.wall], ['facade', PANE.front], ['tower', PANE.tower], ['metal', PANE.plain], ['soft', PANE.plain], ['cloth', PANE.plain], ['glass', PANE.plain], ['glow', PANE.shine]]) if (M[k]) KIND.set(M[k], L.free && k !== 'tower' ? PANE.wall : v); }, away = facing(44, 66);
const MARGIN = 0.6, REACH = 2.2, OVER = 9, CROWN = 40, BRACE = 6, SEE = new THREE.Vector3(0, -sin(55 * PI / 180), -cos(55 * PI / 180));      // metres: what is so near to a house is part of it; higher up also signs and balconies; what stands beside the roof, and right above it; how far out a part may lean that begins on the house. SEE: the way the camera looks, always
/** A pier that runs from the street past the roof is before it and behind it at once: it is cut in two at the height of the roof, or no order of the triangles would be right. */
const crosses = (b, p, q, r) => b.kind !== 'tower' && max(p, q, r) > b.h + 0.15 && min(p, q, r) < b.h - 2;
/** Goes through the city once, before anything is handed to the graphics card (settle() in main.js) and before the triangles are let go: writes the number of its house to every corner, and keeps the corners of every house, packed: 32 bytes a triangle. */
function gather(scene, L, list) {
  front(L); const CELL = 8, N = 160, grid = new Array(N * N).fill(null), at = v => max(0, min(N - 1, floor(v / CELL) + N / 2)); for (const b of list) { const r = b.r + REACH; for (let j = at(b.z - r); j <= at(b.z + r); j++) for (let i = at(b.x - r); i <= at(b.x + r); i++) (grid[j * N + i] ??= []).push(b); }
  const owner = (x, y, z, nx, nz, low) => { const l = grid[at(z) * N + at(x)]; if (!l) return null; const px = x - nx * 0.3, pz = z - nz * 0.3; let best = null, gap = 1e9; for (const b of l) { if (y < b.y0 - 1) continue; const u = px - b.x, v = pz - b.z, dx = max(0, abs(b.fz * u - b.fx * v) - b.w), dz = max(0, abs(b.fx * u + b.fz * v) - b.d), g = hypot(dx, dz) + (b.y0 ? 0.01 : 0); if (b.kind !== 'tower' && y > b.h + (g < 0.02 ? CROWN : OVER)) continue; if (g < gap && g < (low > 1.2 && y > 2.6 && y < b.h + 1 ? REACH : MARGIN)) { gap = g; best = b; } } return best; };
  const parts = [], count = new Uint32Array(list.length + 2), slot = new THREE.Color(); let torn = 0;
  scene.traverse(o => {
    const letters = o.material === M.marks; if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !(letters || KIND.has(o.material))) return; const g = o.geometry, A = g.attributes, P = A.position; if (!P?.array?.length || g.isInstancedBufferGeometry || !A.color) return;
    if (!A.aH) g.setAttribute('aH', new THREE.BufferAttribute(new Uint16Array(P.count), 1)); const H = A.aH.array, p = P.array, C = A.color, c = C.array, cs = C.itemSize, unit = c instanceof Uint16Array ? 65535 : c instanceof Uint8Array ? 255 : 1, wire = !L.free ? o.material === M.metal : o.material === M.metal || o.material === M.glow; A.aH.onUpload(function () { this.array = null; });
    const ix = g.index?.array, n = ix ? ix.length : P.count, own = new Uint16Array(n / 3), who = new Uint16Array(n / 3), up = new Uint32Array(P.count).map((_, i) => i), root = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
    const cor = (t, e) => (ix ? ix[t + e] : t + e) * 3, joined = t => { let k = 0; for (let e = 0; e < 3; e++) for (let f = 0; f < 3; f++) { const a = cor(t, e), b = cor(t + 3, f); if (abs(p[a] - p[b]) + abs(p[a + 1] - p[b + 1]) + abs(p[a + 2] - p[b + 2]) < 0.002) k++; } return k > 1; }, near = (t, id) => { const b = list[id - 1], a = cor(t, 0), u = p[a] - b.x, v = p[a + 2] - b.z; return p[a + 1] > 0.6 && hypot(max(0, abs(b.fz * u - b.fx * v) - b.w), max(0, abs(b.fx * u + b.fz * v) - b.d)) < BRACE; };
    for (let t = 0; t < n; t += 3) { const a = (ix ? ix[t] : t) * 3, b = (ix ? ix[t + 1] : t + 1) * 3, d = (ix ? ix[t + 2] : t + 2) * 3; if (wire && cs === 4 && c[a / 3 * 4 + 3] < unit / 2) continue;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[d] - p[a], vy = p[d + 1] - p[a + 1], vz = p[d + 2] - p[a + 2], X = uy * vz - uz * vy, Y = uz * vx - ux * vz, Z = ux * vy - uy * vx, l = hypot(X, Y, Z) || 1, y = (p[a + 1] + p[b + 1] + p[d + 1]) / 3; if (y < 0.3) continue;
      const w = o.material === M.tower ? list.find(b => b.kind === 'tower') : owner((p[a] + p[b] + p[d]) / 3, y, (p[a + 2] + p[b + 2] + p[d + 2]) / 3, X / l, Z / l, min(p[a + 1], p[b + 1], p[d + 1])); if (w) who[t / 3] = w.id; up[root(b / 3)] = up[root(d / 3)] = root(a / 3); }
    // the next triangle on the same edge is the same thing: the other half of a face goes with the first, and a part that leaves the outline of its house (a brace, a mast) goes with the rest of it
    if (!letters && o.material !== M.tower) { for (let t = 0; t + 3 < n; t += 3) { const w = who[t / 3], v = who[t / 3 + 1]; if (w === v || !joined(t)) continue; if (t % 6 === 0 && !(w && v)) { const k = w || v; who[t / 3] = who[t / 3 + 1] = near(t, k) && near(t + 3, k) ? k : 0; } else if (!v) { if (near(t + 3, w)) who[t / 3 + 1] = w; } else if (w && t % 6 === 0) who[t / 3 + 1] = w; } for (let t = n - 6; t >= 0; t -= 3) if (!who[t / 3] && who[t / 3 + 1] && joined(t) && near(t, who[t / 3 + 1])) who[t / 3] = who[t / 3 + 1];
      for (let t = 0; t + 3 < n; t += 6) if (who[t / 3] !== who[t / 3 + 1] && joined(t)) who[t / 3] = who[t / 3 + 1] = 0; }
    // triangles that share a corner go together, or the corner that is moved away would pull the other triangle into a spike: the house most of them belong to
    const votes = new Map(); for (let t = 0; t < n; t += 3) if (who[t / 3]) { const k = root(ix ? ix[t] : t), v = votes.get(k); if (!v) votes.set(k, [who[t / 3], 1]); else if (v[0] === who[t / 3]) v[1]++; else if (!--v[1]) { v[0] = who[t / 3]; v[1] = 1; } }
    for (let t = 0; t < n; t += 3) { const a = (ix ? ix[t] : t) * 3, b = (ix ? ix[t + 1] : t + 1) * 3, d = (ix ? ix[t + 2] : t + 2) * 3, w = list[(votes.get(root(a / 3))?.[0] ?? 0) - 1]; if (!w) continue;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[d] - p[a], vy = p[d + 1] - p[a + 1], vz = p[d + 2] - p[a + 2], X = uy * vz - uz * vy, Y = uz * vx - ux * vz, Z = ux * vy - uy * vx, l = hypot(X, Y, Z) || 1, y = (p[a + 1] + p[b + 1] + p[d + 1]) / 3;
      H[a / 3] = H[b / 3] = H[d / 3] = w.id; if (letters || l < 1e-5 || o.material.side !== THREE.DoubleSide && away(X, Y, Z)) continue; own[t / 3] = w.id; count[w.id] += crosses(w, p[a + 1], p[b + 1], p[d + 1]) ? 3 : 1; if (w.kind !== 'tower') w.top = max(w.top ?? 0, y < w.h + 2 ? max(p[a + 1], p[b + 1], p[d + 1]) : 0); }
    for (let t = 0; t < n; t += 3) { const q = H[ix ? ix[t] : t]; if (H[ix ? ix[t + 1] : t + 1] !== q || H[ix ? ix[t + 2] : t + 2] !== q || !letters && t % 6 === 0 && t + 3 < n && H[cor(t + 3, 0) / 3] !== q && joined(t)) torn++; }
    if (!letters) parts.push({ g, p, c, cs, unit, z: A.aZ?.array, nr: A.normal.array, ns: A.normal.itemSize, ix, own, kind: KIND.get(o.material) });
  });
  const from = new Uint32Array(list.length + 2); for (let i = 1; i < from.length; i++) from[i] = from[i - 1] + count[i - 1]; const T = from[from.length - 1], fill = from.slice(), pos = new Int16Array(T * 9), col = new Uint8Array(T * 9), etc = new Int8Array(T * 5);
  const P = [new Float64Array(6), new Float64Array(6), new Float64Array(6)], mix = (a, b, y) => { const t = (y - a[1]) / (b[1] - a[1]); return a.map((v, i) => (i === 1 ? y : v + (b[i] - v) * t)); };      // a corner: place, colour
  for (const q of parts) for (let t = 0; t < q.own.length; t++) { const id = q.own[t]; if (!id) continue; const o = list[id - 1], u = q.nr instanceof Int8Array ? 1 : 127, v0 = q.ix ? q.ix[t * 3] : t * 3;
    for (let e = 0; e < 3; e++) { const v = q.ix ? q.ix[t * 3 + e] : t * 3 + e; for (let j = 0; j < 3; j++) { P[e][j] = q.p[v * 3 + j]; P[e][3 + j] = q.c[v * q.cs + j] / q.unit; } }
    const put = (...tri) => { const k = fill[id]++; tri.forEach((v, e) => { const at = k * 9 + e * 3; pos[at] = Math.round((v[0] - o.x) * 100); pos[at + 1] = Math.round(v[1] * 100); pos[at + 2] = Math.round((v[2] - o.z) * 100); for (let j = 0; j < 3; j++) col[at + j] = Math.round(sqrt(min(1, v[3 + j])) * 255); }); for (let j = 0; j < 3; j++) etc[k * 5 + j] = Math.round(q.nr[v0 * q.ns + j] * u); etc[k * 5 + 3] = (q.z ? q.z[v0] : C_ON) - 128; etc[k * 5 + 4] = q.kind === PANE.wall && q.cs === 4 && q.c[v0 * 4 + 3] < q.unit / 2 ? 16 : q.kind; };
    if (!crosses(o, P[0][1], P[1][1], P[2][1])) { put(...P); continue; }
    const y = o.h, i = [0, 1, 2].find(i => P[i][1] > y !== P[(i + 1) % 3][1] > y && P[i][1] > y !== P[(i + 2) % 3][1] > y), A = P[i], B = P[(i + 1) % 3], C = P[(i + 2) % 3], ab = mix(A, B, y), ac = mix(A, C, y); put(A, ab, ac); put(ab, B, C); put(ab, C, ac); }      // A alone on its side
  return { from, pos, col, etc, tris: T, torn };
}
/** How far away the middle of each triangle is along SEE. */
const depths = (pos, a, b) => { const n = b - a, d = new Float32Array(n); for (let i = 0; i < n * 3; i++) { const o = a * 9 + i * 3; d[i / 3 | 0] += (pos[o + 1] / 100 * SEE.y + pos[o + 2] / 100 * SEE.z) / 3; } return d; };
/** Numbers of the entries of d, the smallest first, equal ones as they came: three passes over the bits, a tenth of a millisecond where sort() takes one or two. */
function ascending(d) {
  const n = d.length, bits = new Uint32Array(n), f = new Float32Array(bits.buffer); for (let i = 0; i < n; i++) f[i] = d[i] + 0; for (let i = 0; i < n; i++) bits[i] = bits[i] >>> 31 ? ~bits[i] : bits[i] | 0x80000000;
  let from = new Uint32Array(n).map((_, i) => i), to = new Uint32Array(n); for (const s of [0, 11, 22]) { const at = new Uint32Array(2049); for (let i = 0; i < n; i++) at[(bits[i] >>> s & 2047) + 1]++; for (let i = 0; i < 2048; i++) at[i + 1] += at[i]; for (let i = 0; i < n; i++) to[at[bits[from[i]] >>> s & 2047]++] = from[i]; [from, to] = [to, from]; } return from;
}
/** Triangles of one house in the order in which they hide each other, seen along SEE: the front one first. Laid out on a raster; where two meet, the nearer has to come first. In small steps, for slices.js. */
function* inOrder(pos, a, b) {
  const n = b - a, d = depths(pos, a, b), CELL = 0.4, next = new Array(n), wait = new Uint32Array(n); let w0 = 0; const much = k => (w0 += k) > 200 && !(w0 = 0); yield;
  for (const lean of [0, -0.22, 0.22]) {                                   // a house left of the middle shows its right side, one on the right its left side: three directions, each with the faces that can be seen from there
    const q = new Float32Array(n * 9), cells = new Map(); let u0 = 1e9, u1 = -1e9, v0 = 1e9;
    for (let i = 0; i < n * 3; i++) { const o = a * 9 + i * 3, y = pos[o + 1] / 100, z = pos[o + 2] / 100, w = y * SEE.y + z * SEE.z, u = pos[o] / 100 - w * lean, v = y * -SEE.z + z * SEE.y; q[i * 3] = u; q[i * 3 + 1] = v; q[i * 3 + 2] = w; u0 = min(u0, u); u1 = max(u1, u); v0 = min(v0, v); if (much(0.2)) yield; }
    const W = Math.ceil((u1 - u0) / CELL) + 2, put = (i, k, j, w) => { const key = j * W + k; let l = cells.get(key); if (!l) cells.set(key, l = []); l.push([i, w]); };
    for (let i = 0; i < n; i++) { if (much(3)) yield; const o = i * 9, ax = q[o], ay = q[o + 1], aw = q[o + 2], bx = q[o + 3], by = q[o + 4], bw = q[o + 5], cx = q[o + 6], cy = q[o + 7], cw = q[o + 8], den = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay); if (den < 1e-4) continue;
      const i0 = floor((min(ax, bx, cx) - u0) / CELL), i1 = floor((max(ax, bx, cx) - u0) / CELL), j0 = floor((min(ay, by, cy) - v0) / CELL), j1 = floor((max(ay, by, cy) - v0) / CELL); let some = false;
      for (let j = j0; j <= j1; j++) { if (much(i1 - i0 + 1)) yield; for (let k = i0; k <= i1; k++) { const x = u0 + (k + 0.5) * CELL, y = v0 + (j + 0.5) * CELL, s = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / den, t = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / den; if (s < 0 || t < 0 || s + t > 1) continue; some = true; put(i, k, j, aw + (bw - aw) * s + (cw - aw) * t); } }
      if (!some) put(i, floor(((ax + bx + cx) / 3 - u0) / CELL), floor(((ay + by + cy) / 3 - v0) / CELL), aw + (bw - aw) * (1 / 3) + (cw - aw) * (1 / 3)); }
    for (const m of cells.values()) if (m.length > 1) { m.sort((p, r) => p[1] - r[1]); for (let i = 1; i < m.length; i++) if (m[i][1] - m[i - 1][1] > 0.02) { (next[m[i - 1][0]] ??= []).push(m[i][0]); wait[m[i][0]]++; } if (much(m.length * 5)) yield; }
  }
  // nearest first among those nothing stands before; a ring (three that overlap each other) is opened at its nearest
  const byDepth = ascending(d), out = new Uint32Array(n), done = new Uint8Array(n), ready = []; const push = i => { let k = ready.length; ready.push(i); while (k) { const p = k - 1 >> 1; if (d[ready[p]] <= d[ready[k]]) break; [ready[p], ready[k]] = [ready[k], ready[p]]; k = p; } }, pop = () => { const r = ready[0], e = ready.pop(); if (ready.length) { ready[0] = e; let k = 0; for (;;) { let c = k * 2 + 1; if (c >= ready.length) break; if (c + 1 < ready.length && d[ready[c + 1]] < d[ready[c]]) c++; if (d[ready[k]] <= d[ready[c]]) break; [ready[c], ready[k]] = [ready[k], ready[c]]; k = c; } } return r; }; yield;
  for (const i of byDepth) if (!wait[i]) push(i); let at = 0, m = 0; while (m < n) { let i; if (ready.length) i = pop(); else { while (done[byDepth[at]]) at++; i = byDepth[at]; } if (done[i]) continue; done[i] = 1; out[m++] = i; for (const t of next[i] ?? []) if (!done[t] && wait[t] && !--wait[t]) push(t); if (much(8 + (next[i]?.length ?? 0))) yield; }
  return out;
}
const MIX = 0.2;      // seconds in which the right order takes the place of the simple one
/** Draws up to PANES houses as glass. set(i, b, k, whole): slot i shows house b, k 0 solid .. 1 glass; whole: draw its edges. off(i). */
export function createGlass(scene, L, list) {
  const data = gather(scene, L, list), order = new Map(), stats = { triangles: data.tris, bytes: data.pos.byteLength + data.col.byteLength + data.etc.byteLength, torn: data.torn };      // bytes: 32 a triangle; the orders add 4
  /** The four edges of the roof and the two upright ones in front (D-069), as seen from the south. */
  const edges = b => { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, k]) => [b.fz * i * b.w + b.fx * k * b.d, -b.fx * i * b.w + b.fz * k * b.d]), y = (b.top ?? b.h) + 0.03, l = c.map((p, i) => [p[0], y, p[1], c[(i + 1) % 4][0], y, c[(i + 1) % 4][1]]); const out = k => c.reduce((m, p, i) => (p[0] * k + p[1] * 0.2 > c[m][0] * k + c[m][1] * 0.2 + 0.01 ? i : m), 0), west = out(-1), east = out(1);      /* a house that stands a few degrees askew shows its southern corners */
    for (const i of [west, east]) l.push([c[i][0], max(PANE.foot, b.y0), c[i][1], c[i][0], y, c[i][1]]); return l; };
  const build = (g, b, slot) => {
    const a = data.from[b.id], z = data.from[b.id + 1], n = z - a, E = b.kind === 'tower' ? [] : edges(b), V = (n + E.length * 2) * 3; let A = g.attributes;
    if (!A.position || A.position.count < V) { g.dispose(); const cap = Math.ceil(V * 1.2 / 3) * 3, put = (k, T, s, norm) => { const q = new THREE.BufferAttribute(new T(cap * s), s, norm); q.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, q); }; put('position', Float32Array, 3, false); put('normal', Int8Array, 4, true); put('color', Uint16Array, 4, true); put('aZ', Uint8Array, 1, false); put('aK', Uint8Array, 4, false); A = g.attributes; }
    const P = A.position.array, Nn = A.normal.array, Co = A.color.array, Zz = A.aZ.array, K = A.aK.array; let v = 0;
    const side = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]; for (const l of E) for (const [end, s] of side) { const from = end ? 3 : 0, len = hypot(l[3] - l[0], l[4] - l[1], l[5] - l[2]) || 1; P[v * 3] = b.x + l[from]; P[v * 3 + 1] = l[from + 1]; P[v * 3 + 2] = b.z + l[from + 2]; for (let j = 0; j < 3; j++) { Nn[v * 4 + j] = (l[3 + j] - l[j]) / len * 127; Co[v * 4 + j] = 9000; } Co[v * 4 + 3] = 65535; Zz[v] = C_ON; K[v * 4] = PANE.line; K[v * 4 + 1] = s; K[v * 4 + 2] = slot; v++; }
    for (let t = a; t < z; t++) { const k = data.etc[t * 5 + 4]; for (let e = 0; e < 3; e++, v++) { const s = t * 9 + e * 3; P[v * 3] = b.x + data.pos[s] / 100; P[v * 3 + 1] = data.pos[s + 1] / 100; P[v * 3 + 2] = b.z + data.pos[s + 2] / 100; for (let j = 0; j < 3; j++) { Nn[v * 4 + j] = data.etc[t * 5 + j]; const q = data.col[s + j]; Co[v * 4 + j] = q * q * 65535 / 65025; } Co[v * 4 + 3] = k === 16 ? 0 : 65535; Zz[v] = data.etc[t * 5 + 3] + 128; K[v * 4] = k === 16 ? PANE.wall : k; K[v * 4 + 2] = slot; } }
    for (const k in A) { A[k].clearUpdateRanges(); A[k].addUpdateRange(0, V * A[k].itemSize); A[k].needsUpdate = true; } g.userData = { lines: E.length * 6, all: V };
  };
  /** The order in which the triangles are drawn, and nothing else: the corners stay where they are. */
  const arrange = (g, b) => {
    if (!g.index || g.index.count < g.userData.all) g.setIndex(new THREE.BufferAttribute(new Uint32Array(g.attributes.position.count), 1).setUsage(THREE.DynamicDrawUsage));
    const a = data.from[b.id], z = data.from[b.id + 1], o = order.get(b) ?? ascending(depths(data.pos, a, z)), { lines, all } = g.userData, I = g.index, x = I.array; let v = 0; for (; v < lines; v++) x[v] = v; for (const t of o) { const c = lines + t * 3; x[v++] = c; x[v++] = c + 1; x[v++] = c + 2; }
    I.clearUpdateRanges(); I.addUpdateRange(0, all); I.needsUpdate = true;
  };
  // two meshes a house, the second only while the right order is blended in: it goes where the first one of the same house has been, once a pixel (two bits of the stencil each)
  const mesh = (g, i, second) => { const m = new THREE.Mesh(g, i || second ? M.pane.clone() : M.pane), t = m.material; if (t !== M.pane) { t.onBeforeCompile = M.pane.onBeforeCompile; t.customProgramCacheKey = M.pane.customProgramCacheKey; } const bit = 1 << i * 2; t.stencilWriteMask = second ? bit * 2 : bit; if (second) { t.stencilRef = bit; t.stencilFuncMask = bit * 3; } m.name = 'glass'; m.frustumCulled = false; m.receiveShadow = true; m.matrixAutoUpdate = false; m.visible = false; m.userData.glass = true; scene.add(m); return m; };
  const pair = Array.from({ length: PANES }, (_, i) => ({ m: mesh(new THREE.BufferGeometry(), i, false), next: mesh(new THREE.BufferGeometry(), i, true), b: null, right: false, t: -1 })), U = G.uPane.value, K = G.uPaneK.value, A = G.uPaneA.value, B = G.uPaneB.value; let eyeX = 0;
  // where two lie behind one another only the front one is seen, so the nearer is drawn first: the one that stands south of the other, or, side by side, the one nearer to the middle of the picture; a bridge lies before what it runs into
  const half = (b, a, c) => abs(a) * b.d + abs(c) * b.w, before = (a, b) => { const az = half(a, a.fz, a.fx), bz = half(b, b.fz, b.fx), ax = half(a, a.fx, a.fz), bx = half(b, b.fx, b.fz); if (a.z - az > b.z + bz - 1) return true; if (b.z - bz > a.z + az - 1) return false; return abs(a.x - b.x) > ax + bx - 1 ? abs(a.x - eyeX) < abs(b.x - eyeX) : a.z > b.z; };
  const settled = p => { p.t = -1; p.m.material.opacity = 1; p.next.visible = false; }, blend = p => { const g = p.next.geometry, f = p.m.geometry; for (const k in f.attributes) if (g.attributes[k] !== f.attributes[k]) g.setAttribute(k, f.attributes[k]); g.userData = f.userData; arrange(g, p.b); p.right = true; p.t = 0; };
  const R = {
    stats, list, get shown() { return pair.map((p, i) => (p.b ? { id: p.b.id, n: p.b.n, k: K.getComponent(i), lines: p.lines } : null)); },
    set(i, b, k, whole = true) {
      const p = pair[i]; if (p.b !== b) { build(p.m.geometry, b, i); arrange(p.m.geometry, b); p.right = order.has(b); p.b = b; settled(p); U.setComponent(i, b.id); A[i].set(b.x, b.z, b.fx, b.fz); B[i].set(b.w, b.d, 1, 0); } K.setComponent(i, k); p.lines = whole; const { lines, all } = p.m.geometry.userData, a = whole ? 0 : lines; p.m.geometry.setDrawRange(a, all - a); p.m.visible = all > a;
      p.m.material.depthWrite = k < 0.35;                                // while it is still more wall than glass, who stands behind it stays hidden
      p.m.renderOrder = 0.1 + 0.1 * pair.reduce((s, q) => s + (q !== p && q.b && before(q.b, b) ? 1 : 0), 0);
      if (p.t >= 0) { const { geometry: g, material: m } = p.next; p.m.material.opacity = 1 + p.t; m.opacity = p.t; m.depthWrite = p.m.material.depthWrite; g.setDrawRange(a, all - a); p.next.renderOrder = p.m.renderOrder + 0.05; p.next.visible = p.t > 0 && all > a; }
    },
    /** Once a frame, before set(). */
    frame(dt, eye = null) { if (eye) eyeX = eye.x; for (const p of pair) if (p.t >= 0 && (p.t += dt / MIX) >= 1) { arrange(p.m.geometry, p.b); settled(p); } },
    off(i) { const p = pair[i]; p.b = null; p.m.visible = false; settled(p); U.setComponent(i, -1); K.setComponent(i, 0); B[i].set(0, 0, 0, 0); },
    /** Size of the picture in pixels, for the width of the lines. */
    size(w, h) { G.uPaneL.value.set(w / 2, h / 2, max(1.5, h / 744 * 1.6) / 2, 0); },
    /** Has its order been worked out? sort(b): the work, for slices.js; sorted(b, order): done; if it is on the screen the two are blended for a moment. */
    knows: b => order.has(b), sort: b => inOrder(data.pos, data.from[b.id], data.from[b.id + 1]), sorted(b, o) { order.set(b, o); stats.bytes += o.byteLength; for (const p of pair) if (p.b === b && !p.right) blend(p); },
  };
  return R;
}
/** City first, then the glass, then the squads: for renderer.setOpaqueSort(). roots: groups whose meshes are the squads and whoever else is to stay clean behind the glass. */
export function glassLast(roots) {
  const rank = new WeakMap(), of = o => { let r = rank.get(o); if (r === undefined) { r = o.userData.glass ? 1 : 0; for (let q = o; q && !r; q = q.parent) if (roots.includes(q)) r = 2; rank.set(o, r); } return r; };
  return (a, b) => a.groupOrder - b.groupOrder || (a.rank ?? of(a.object)) - (b.rank ?? of(b.object)) || a.renderOrder - b.renderOrder || a.material.id - b.material.id || a.materialVariant - b.materialVariant || a.z - b.z || a.id - b.id;
}

/* ---------------- all together, for the match ---------------- */
/** ground: src/sim/ruin.js, what still stands. frame() once a frame, after the camera and the squads have moved. */
export function createSeeThrough({ scene, renderer, ground, roots, L = LAYOUT }) {
  const list = obstacles(L), glass = createGlass(scene, L, list), { plan } = ground, fades = Array.from({ length: HIDE.most }, () => createFade()), houseOf = b => (b.n < 0 ? -1 : plan.houseOf[b.n] ?? -1), mass = new Map(), fell = new Map(); let time = 0, on = true, last = null, cost = 0;
  const broken = b => { const h = houseOf(b); if (h < 0 || ground.whole[h]) return null; const H = plan.houses[h], bays = []; for (let i = H.first; i < H.first + H.count; i++) if (ground.left[i]) { const q = plan.bays[i]; bays.push({ x0: q.x0, x1: q.x1, z0: q.z0, z1: q.z1, h: ground.left[i] * FLOOR }); } return { house: H, bays }; };
  const falling = b => { const h = houseOf(b); if (h < 0) return 1e9; const r = ground.ruin, H = plan.houses[h]; let m = 0; if (r) for (let i = H.first; i < H.first + H.count; i++) m += r.left[i]; if (mass.has(b) && mass.get(b) !== m) fell.set(b, time); mass.set(b, m); return time - (fell.get(b) ?? -1e9); };
  const hider = createHider(list, { broken, falling, L }); renderer.setOpaqueSort(glassLast(roots));
  // the houses still without an order: what is glass now goes first, then what is near, the rest of the city a little at a time
  const far = (b, p) => hypot(b.x - p.x, b.z - p.z) - b.r, left = new Set(list), slices = createSlices({ make: b => glass.sort(b), done(b, o) { glass.sorted(b, o); left.delete(b); } });
  const nearest = places => { let best = null, gap = 1e9; for (const b of left) for (const p of places) { const g = far(b, p); if (g < gap) { gap = g; best = b; } } return best && { b: best, gap }; };
  const sortSome = who => { if (!left.size) return; const now = hider.slots.find(s => s.b && left.has(s.b))?.b, n = now ? null : nearest([who ?? last ?? { x: 0, z: 0 }]); slices.frame(now ?? n.b, now || who && n.gap < 45 ? 1.5 : 0.5); };
  return {
    glass, hider, list, slices, get on() { return on; }, set on(v) { on = v; }, get cost() { return cost; }, broken, hides, plan,
    /** who: as in createHider(). jump: a new match, another squad, a cut of the camera: no fading. */
    frame(dt, eye, who, jump = false) {
      const t = performance.now(); time += dt; if (!on) who = null; const { slots } = hider; jump ||= !!who && !!last && hypot(who.x - last.x, who.z - last.z) > 14; if (jump) { hider.clear(); for (const [i, f] of fades.entries()) { f.step(0, false, true); glass.off(i); } } last = who && { x: who.x, z: who.z };
      hider.frame(dt, eye, who); sortSome(who); glass.frame(dt, eye); slots.forEach((s, i) => { if (!s.b) return; const f = fades[i]; if (s.on && f.rest && !jump && !glass.knows(s.b)) return;      /* it stays a wall until its order is there, a few pictures at most: at the beginning of the fade a wrong layer would show */ const k = f.step(dt, s.on, jump, s.hurry); if (!s.on && f.rest) { hider.free(i); glass.off(i); } else glass.set(i, s.b, k, !broken(s.b)); });
      cost += (performance.now() - t - cost) * 0.05;
    },
    /** While the page loads: the houses within reach (metres) of these places, a slice a step. */
    *prepare(places, reach = 45) { for (let n; (n = nearest(places)) && n.gap < reach;) { slices.frame(n.b, 8); yield; } },
    /** For the building of the shaders: one house as glass, drawn once. */
    warm(fn) { const b = list.find(b => b.n >= 0); for (let i = 0; i < 2; i++) glass.set(i, b, 1); try { return fn(); } finally { glass.off(0); glass.off(1); } },
  };
}
