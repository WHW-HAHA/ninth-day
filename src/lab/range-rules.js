// The range for one piece of equipment (C-317, specs/human-units/skill-design-v1.md 8): one street, one crowd, one hand on the trigger. Used by tools/range-test.mjs without a page and by range.js on the
// test ground, so that what is filmed is what is measured. Works on a running simulation from outside (sim.debug) and knows no weapon by name beyond how each kind aims: a new ability needs nothing here.
import { UNITS, FOES, BULLET } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';
import { SKILLS } from '../shared/skill-data.js';
import { reaches, sight, spies } from '../sim/weapons.js';
import { STORES } from '../sim/supply.js';
import { wrap } from '../sim/units.js';

/** Block 8. The crowd stands in the open north gate and out along its road; the unit so many metres south of the first of them, by kind (post): further for rockets, which cannot fire at what is near. dash: a straight street, start and goal 300 m apart, the goal just inside a gate. */
export const RANGE = { gate: 1, front: [0, -170], post: { wick: 45, mule: 45, owl: 45, herd: 55, anvil: 60, rain: 120 }, thick: 3, left: 0.1, dash: { x: -62, from: 130, to: -170 } };       // thick: bodies a cell; left: with this share still standing it counts as cleared: a cannon and rockets do not fire at the last few by the rules (main.least), so those would only time the clean-up
/** Same crowd for the same numbers, whoever has to face it. */
export function dice(seed) { let a = (seed * 7919 + 13) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** n walkers (bodies of the rules: the page draws three for each) up the road from the front, row by row, thicker here and thinner there. far: metres the front row is moved up the road. */
export function crowd(S, n, seed = 1, far = 0) {
  const { L, field } = S, [x0, z0] = RANGE.front, R = dice(seed), half = L.GATES[RANGE.gate].half; let left = n;
  for (let z = z0 - far; left > 0 && z > -L.size / 2 + 4; z -= 4) for (let x = x0 - half + 3; x < x0 + half; x += 4) { const c = L.cellOf(x, z); if (left <= 0 || c < 0 || !L.grid.walk[c]) continue; const q = Math.min(left, RANGE.thick * (0.4 + 1.2 * R())); field.walkers[c] += q; left -= q; }
  const put = n - left; S.state.stats.spawned += put; field.version++; return put;
}
/** Side by side across the road, three to a row. */
export function placeFoes(list, far = 0) { const [x, z] = RANGE.front; list.forEach((f, i) => { f.x = x + [0, -5.5, 5.5][i % 3]; f.z = z - far - Math.floor(i / 3) * 7; f.ry = 0; }); }
export function post(S, p, kind, far = RANGE.post[kind]) { const [x, z] = RANGE.front; Object.assign(p, { x, z: z + far, y: UNITS[kind].y, ry: Math.PI, aim: Math.PI, aimR: far }); }
/** A full load, by the numbers of the federation. Says whether the rules had given it that by themselves. */
export function load(p) { const { load } = unitOf(p.kind, p.arsenal), same = STORES.every(k => p[k] === (load[k] ?? 0)); for (const k of STORES) p[k] = load[k] ?? 0; return same; }

/** The hand: a steady one that sees everybody, points at the best there is for this kind of gun and uses the ability as soon as it is ready and something is in its reach. cmd() goes in place of S.bots.cmd for a unit that is `bot`. */
export function gunner(S, p, { skill = true } = {}) {
  const c = { mx: 0, mz: 0, ax: 0, az: -30, ability: false, run: false, ping: 0, pick: 0, day: true }, { L, field: F } = S; let t = null, beat = 0;
  function look() {
    const U = unitOf(p.kind, p.arsenal), M = U.main; let best = null, bv = -1e9; const take = (v, x, z, d) => { if (v > bv) { bv = v; best = { x, z, d }; } };
    for (const f of S.state.foes) if (f.hp > 0) { const d = Math.hypot(f.x - p.x, f.z - p.z); take(1e6 - d + (FOES[f.type].soft ? 0 : 1e3), f.x, f.z, d); } if (best) return { ...best, foe: true };
    const tried = new Set(); let near = null, nd = 1e9;
    for (let k = 0; k < F.C; k++) {
      if (F.walkers[k] + F.runners[k] <= BULLET.blocks) continue; const x = L.cellX(k), z = L.cellZ(k), d = Math.hypot(x - p.x, z - p.z); if (d < nd) { nd = d; near = { x, z, d }; } if (d > M.range || d < (M.min ?? 0)) continue;
      if (p.kind === 'rain') take(F.count(x, z, M.r), x, z, d); else if (p.kind === 'owl') { if (spies(S, p, x, z)) take(F.count(x, z, M.r) - d / 100, x, z, d); }
      else if (p.kind === 'anvil') { const a = Math.atan2(x - p.x, z - p.z), key = Math.round(a / 0.03); if (tried.has(key)) continue; tried.add(key); const o = sight(S, p, a, M.range); if (o.at < 0) continue; const dx = Math.sin(a), dz = Math.cos(a); take(F.mass(p.x + dx * o.at, p.z + dz * o.at, dx, dz, Math.min(M.pierce, o.wall - o.at), M.half), p.x + dx * (o.at + 4), p.z + dz * (o.at + 4), o.at); }
      else if (-d > bv && reaches(S, p, k)) take(-d, x, z, d);
    } return best ?? near;
  }
  return { c, get target() { return t; }, cmd() {
    if (beat++ % 3 === 0 || (t?.foe && !S.state.foes.length)) t = look(); c.ability = false; c.day = true; if (!t) return c; if (t.foe) { const f = S.state.foes.find(f => f.hp > 0 && Math.hypot(f.x - t.x, f.z - t.z) < 3); if (f) { t.x = f.x; t.z = f.z; } }
    c.ax = t.x - p.x; c.az = t.z - p.z; const U = unitOf(p.kind, p.arsenal), A = S.skills?.has(p) ? SKILLS[p.kind][p.arsenal] : U.ability, d = Math.hypot(c.ax, c.az), off = Math.abs(wrap(Math.atan2(c.ax, c.az) - p.aim));
    c.ability = skill && p.cd <= 0 && off < 0.1 && d >= (A.min ?? U.main.min ?? 0) && d <= (A.range ?? U.main.range) * 0.95; return c;
  } };
}
/** What has gone out of the magazines since the last look, and how often the ability was let go (its clock starts then, whatever it does). */
export function meter(p) {
  const was = { cd: p.cd }, out = { shots: 0, belt: 0, skill: 0 }; for (const k of STORES) was[k] = p[k];
  return { out, look() { if (p.ammo < was.ammo) out.shots += was.ammo - p.ammo; if (p.belt < was.belt) out.belt += was.belt - p.belt; if (p.cd > was.cd + 1e-6) out.skill++; for (const k of STORES) was[k] = p[k]; was.cd = p.cd; return out; } };
}
export const dry = (S, p) => p.ammo < 1 && !(p.kind === 'rain' && p.spare > 0) && !p.gat && !S.priv[p.slot].ripple && !S.priv[p.slot].act && !S.priv[p.slot].due && !S.blasts.some(b => b.slot === p.slot && b.w !== 'acid') && (p.kind === 'wick' || (p.charges < 1 && p.belt < 1 && p.spare < 1) || p.kind === 'rain');
