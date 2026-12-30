// The abilities of the three federations (skills-v1.md, C-318): what they do. Their numbers are in shared/skill-data.js and final: nothing is multiplied on top. Whatever has no `id` there still has the ability of constants.js (weapons.js).
// To add one: numbers and `id` in the table, GO[id] sets it off, RUN[id] if it takes longer than a step, LAND[id] if what comes down does more than burst, WANT[id] for computer players, a name for its events in WEAPONS (net/protocol.js), and a test (tools/skills-test.mjs).
import { FOES, BULLET, GATE, ZONE, UNITS, SCORE, SIGHT, CRATE, MERIT, DT } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js'; import { free as open } from '../shared/strike.js';
import { SKILL, SKILLS, HELP } from '../shared/skill-data.js';
import { MAIN, clear, foeInCone, lock, marks, sees, stop } from './weapons.js';
import { STORES, isFull, loadOf } from './supply.js'; import { chief } from './beasts.js';
import { STANCE, braceTime, lower, raise, rooted, stepBrace, unbrace } from './brace.js';
import { landing, wrap } from './units.js';
import { createSkillLog } from './skill-log.js';

/** Computer players: at most so many bodies within 14 m where one of them braces, and at least so many near the target. big: strength from which an elite is worth it. */
const BOT = { calm: 4, howitzer: 55, cluster: 110, barrage: 40, swarm: 35, big: 300, carpet: 45, airburst: 26, flare: 22, save: 20 };       // save: seconds a rocket truck keeps its rockets for the ability once the clock allows one

/** The ability of this kind of unit in the hands of that federation, or null: then it is the one of constants.js. */
export const skillOf = (kind, arsenal) => { const A = SKILL.live && SKILL.trial[arsenal] !== false && SKILLS[kind]?.[arsenal]; return A && A.id ? A : null; };
/** Where the bomblets of a rocket that bursts over x, z come down: [x, z] each. The page asks the same function with the place out of the event, so none of them goes over the wire. Rockets are aimed at half metres, which is coarser than what the wire rounds to. */
export function bomblets(x, z, A = SKILLS.rain.cn) {
  x = Math.round(x * 2) / 2; z = Math.round(z * 2) / 2; const a = Math.abs(x * 14 + z * 26) % 12 / 12 * Math.PI / 3; return Array.from({ length: A.split }, (_, k) => { const b = a + k / A.split * Math.PI * 2; return [x + Math.sin(b) * A.ring, z + Math.cos(b) * A.ring]; });
}

/** What one of these costs out of the pod: its share of a full one, and what is left over after the last time it can go off is spent with it, so that an odd number leaves nothing behind. 0: it costs a charge. */
export function podCost(p, A) { if (!A?.pod) return 0; const full = unitOf(p.kind, p.arsenal).load.ammo, n = Math.floor(full * A.pod), rest = p.ammo - n; return rest > 0 && rest <= full - Math.floor(full / n) * n ? p.ammo : n; }
/** Is there enough on board for the ability of this table; null: it has none there. For the page as well: the key with nothing behind it. */
export function skillLoaded(p) { const A = skillOf(p.kind, p.arsenal); return !A ? null : p.kind !== 'rain' ? p.charges >= 1 : p.reload <= 0 && p.ammo >= Math.max(1, podCost(p, A)); }
/** Where the rockets of a carpet go off, from a falcon at x, z with its aim at tx, tz, in the words of strikePlan() (shared/strike.js). The page asks the same function with the places out of the event. */
export function carpetPlan(L, x, z, tx, tz, A = SKILLS.owl.cn) {
  const y = UNITS.owl.y, d = Math.hypot(tx - x, tz - z) || 1, dx = (tx - x) / d, dz = (tz - z) / d, m = L.size / 2 - 1, edge = v => Math.max(-m, Math.min(m, v)); return Array.from({ length: A.count }, (_, k) => {
    const s = (k - (A.count - 1) / 2) * A.step, o = k % 2 ? A.side : -A.side, X = edge(tx + dx * s + dz * o), Z = edge(tz + dz * s - dx * o), f = open(L, x, y, z, X, 0.3, Z), hx = x + (X - x) * f, hz = z + (Z - z) * f, hy = y + (0.3 - y) * f;
    return { side: k % 2 ? 1 : -1, at: A.draw + k * A.every, ft: Math.sqrt((hx - x) ** 2 + (hy - y) ** 2 + (hz - z) ** 2) / A.velocity, x: hx, y: hy, z: hz, house: f < 1 && hy > A.r };
  });
}

export function createSkills(S) {
  const { L, state, field } = S, far = L.size / 2 - 1, edge = v => Math.max(-far, Math.min(far, v)), priv = p => S.priv[p.slot], log = createSkillLog(S); let cur = null;       // cur: the entry of the log for what goes off just now
  const slowed = new Int32Array(field.slowT.length), healed = new Int32Array(state.players.length);      // until when a cell is slow because of us; the tick somebody last got first aid in: two squads heal no faster than one
  const shot = (p, w, x, z, ft = 0) => S.ev({ t: 'shot', slot: p.slot, w, x: p.x, z: p.z, y: p.y, tx: edge(x), tz: edge(z), ft });
  const send = (p, A, x, z, t, more) => { shot(p, A.w, x, z, t); S.blasts.push({ t, x: edge(x), z: edge(z), r: A.r * S.up(p, 'ar'), foe: A.foe * S.up(p, 'an'), slot: p.slot, w: A.w, skill: A, log: cur, ...more }); };
  const at = (p, r) => [p.x + Math.sin(p.aim) * r, p.z + Math.cos(p.aim) * r], reach = (p, min, max) => Math.max(min, Math.min(max, p.aimR)), wall = (p, a, r) => stop(S, p.x, p.z, a, r, Infinity).wall;
  const act = (p, o) => { priv(p).act = { A: skillOf(p.kind, p.arsenal), log: cur, t: 0, ...o }; if (o.left) { p.stance = STANCE.act; p.stanceT = o.left; } };
  /** Is enough on its way to him already. */
  const doomed = f => { let n = 0; for (const b of S.blasts) if (b.skill && b.prey === f) n += b.foe; return n >= f.hp; };
  const big = f => f.hp > 0 && !FOES[f.type].soft, bodies = c => field.walkers[c] + field.runners[c];

  /** One of them goes off. false: nobody to send it to, and nothing is spent. */
  const GO = {
    howitzer(p, A) { const r = wall(p, p.aim, reach(p, A.min, A.range)), [x, z] = at(p, r); send(p, A, x, z, r / A.velocity); },
    sabot(p, A) {
      const f = foeInCone(S, p, A.range, A.cone, false, false), a = f ? Math.atan2(f.x - p.x, f.z - p.z) : p.aim, dx = Math.sin(a), dz = Math.cos(a), len = wall(p, a, A.range), n = Math.ceil(len / 20), hits = []; shot(p, A.w, p.x + dx * len, p.z + dz * len);
      for (let k = 0; k < n; k++) hits.push({ x: p.x + dx * len * k / n, z: p.z + dz * len * k / n, dx, dz, len: len / n, half: A.half }); S.wipe(hits, p.slot, A.w);
      for (const o of state.foes) { const u = o.x - p.x, v = o.z - p.z, t = u * dx + v * dz, { r } = FOES[o.type]; if (big(o) && t > 0 && t < len + r && Math.abs(u * dz - v * dx) < r + A.half) S.hitFoe(o, A.foe * S.up(p, 'an'), p.slot, A.w); }
      S.ruin.shell(edge(p.x + dx * len), edge(p.z + dz * len), dx, dz, p.slot);
    },
    rapid(p, A) { act(p, { n: A.count, left: A.time }); },
    cluster(p, A) {
      const { main: M } = unitOf(p.kind, p.arsenal), r = reach(p, M.min, M.range), [x, z] = at(p, r), n = A.count; act(p, { n, all: n, x, z, cost: podCost(p, A), paid: 0, every: A.time / n, turn: S.rand() * 6.283 });
      S.ev({ t: 'salvo', slot: p.slot, tx: edge(x), tz: edge(z), r: A.spread + A.ring + A.r, n, ft: M.flight + r / M.velocity });
    },
    breaker(p, A) {
      const [x, z] = at(p, reach(p, A.min, A.range)); let f = null, m = A.seek; for (const o of state.foes) { const d = Math.hypot(o.x - x, o.z - z) - FOES[o.type].r, e = Math.hypot(o.x - p.x, o.z - p.z); if (big(o) && d < m && e >= A.min && e <= A.range + 5 && (p.aimed || S.spots(p, o))) { m = d; f = o; } }
      const X = f ? f.x : x, Z = f ? f.z : z, cost = podCost(p, A); p.ammo -= cost; send(p, A, X, Z, A.flight + Math.hypot(X - p.x, Z - p.z) / A.velocity, { prey: f });
    },
    barrage(p, A) { const { main: M } = unitOf(p.kind, p.arsenal), [x, z] = at(p, reach(p, M.min, M.range)), n = Math.min(A.count, Math.floor(p.ammo)); act(p, { n, all: n, x, z, turn: p.aim }); S.ev({ t: 'salvo', slot: p.slot, tx: edge(x), tz: edge(z), r: A.wide + (n > 1 ? A.apart : 0), n, ft: A.flight + Math.hypot(x - p.x, z - p.z) / A.velocity }); },
    swarm(p, A) {
      const list = [], go = [], from = (x, z, y = 1) => sees(L, p.x, A.y, p.z, x, y, z); field.around(p.x, p.z, A.range - 2, c => { if (bodies(c) <= BULLET.blocks || !S.sees(p, c)) return; const x = L.cellX(c), z = L.cellZ(c); if (from(x, z)) list.push([x, z, field.count(x, z, A.r)]); }); list.sort((a, b) => b[2] - a[2] || a[0] - b[0] || a[1] - b[1]);
      for (const k of [1.7, 1]) for (const o of list) if (go.length < A.count && o[2] > 0.3 && go.every(g => Math.hypot(g[0] - o[0], g[1] - o[1]) > A.r * k)) go.push(o);
      for (const f of state.foes) if (go.length < A.count && big(f) && Math.hypot(f.x - p.x, f.z - p.z) < A.range && S.spots(p, f) && from(f.x, f.z, FOES[f.type].chest)) go.push([f.x, f.z, 0, f]);
      if (!go.length) { if (!p.aimed) return false; const [x, z] = at(p, wall(p, p.aim, reach(p, 6, A.range))); for (let k = 0; k < A.count; k++) go.push([x + Math.sin(k * 0.785) * 5, z + Math.cos(k * 0.785) * 5]); }
      go.forEach(([x, z, , f], k) => send(p, A, x, z, 0.3 + k * A.every + Math.hypot(x - p.x, z - p.z) / A.velocity, { prey: f ?? null }));
    },
    lances(p, A) { act(p, { n: A.count, t: A.draw, left: A.draw + A.every * A.count }); },
    aid(p, A) { act(p, { left: A.time * S.up(p, 'time') }); },
    carpet(p, A) { const [x, z] = at(p, reach(p, A.min, A.range)), tx = edge(x), tz = edge(z); shot(p, A.w, tx, tz, 1); for (const o of carpetPlan(L, p.x, p.z, tx, tz, A)) S.blasts.push({ t: o.at + o.ft, x: o.x, y: o.y, z: o.z, r: A.r * S.up(p, 'ar'), foe: A.foe * S.up(p, 'an'), slot: p.slot, w: A.w, skill: A, log: cur, house: o.house }); },
    hunters(p, A) {
      for (let k = 0; k < A.count; k++) { const f = pick(p, A, f => marks(S, p, f)); cur.need ||= !!f; let x, z, y, house = false; if (f) ({ x, z } = f); else { const [X, Z] = at(p, reach(p, A.min, A.range)), h = UNITS.owl.y, q = open(L, p.x, h, p.z, X, 0.3, Z); x = edge(p.x + (X - p.x) * q); z = edge(p.z + (Z - p.z) * q); if (q < 1) { y = h + (0.3 - h) * q; house = y > A.r; } } send(p, A, x, z, 0.2 + k * A.every + Math.hypot(x - p.x, z - p.z) / A.velocity, { prey: f, y, house }); }
    },
    flare(p, A) { const o = p.bot ? gloom(p, A) : null, [x, z] = (o ?? at(p, reach(p, A.min, A.range))).map(v => Math.round(edge(v) * 2) / 2), f = { slot: p.slot, x, z, r: A.r, until: S.tick + Math.round(A.time / DT) }; if (o) cur.need = true; state.flares.push(f); S.ev({ t: 'flare', ...f }); burning.set(f, cur); },
    freefire(p, A) { const c = S.crates.put(p, A.portions), o = { x: c.x, z: c.z, r: A.r, until: S.tick + Math.round(A.time / DT), slot: p.slot, log: cur }; fires.push(o); S.ev({ t: 'freefire', slot: p.slot, x: o.x, z: o.z, r: o.r, until: o.until }); },
    hardrounds(p, A) { const o = S.crates.put(p, A.portions, true); hard.set(o.id, { A, log: cur, slot: p.slot }); },
    rolling(p, A) { const o = priv(p).act; act(p, { left: A.time + (o?.left ?? 0), store: A.portions * S.up(p, 'store') + (o?.store ?? 0), part: o?.part ?? new Map(), had: o?.had ?? new Map() }); },
    airburst(p, A) { const [x, z] = at(p, reach(p, A.min, A.range)); act(p, { n: A.count, x, z, dx: Math.sin(p.aim), dz: Math.cos(p.aim) }); },
    plunge(p, A) { const f = pick(p, A, () => true); cur.need ||= !!f; const [x, z] = f ? [f.x, f.z] : at(p, reach(p, A.min, A.range)); send(p, A, x, z, A.climb + Math.hypot(x - p.x, z - p.z) / A.velocity, { prey: f }); },
    rescue(p, A) {
      const up = fallen(p, A), until = S.tick + Math.round(A.time / DT), who = []; for (const m of up) {
        cur.sooner += m.respawnT; m.down = false; m.respawnT = 0; if (m.kind !== 'wick') { const was = m.kind; S.refit(m, 'wick'); S.ev({ t: 'kind', slot: m.slot, kind: 'wick', was, by: m.slot }); } else [m.x, m.z] = landing(L, m.x, m.z, UNITS.wick.r);
        m.hp = m.maxHp * A.hp; m.stamina = 1; m.winded = false; priv(m).guard = S.tick + Math.round(MERIT.guard / DT); S.ev({ t: 'playerUp', slot: m.slot, x: m.x, z: m.z, by: p.slot }); cur.up++; S.earn(p, HELP.up, true);
      }
      for (const m of state.players) if (!m.down && Math.hypot(m.x - p.x, m.z - p.z) <= A.r) { priv(m).shield = { until, share: A.share, slot: p.slot, log: cur }; who.push(m.slot); } S.ev({ t: 'rescue', slot: p.slot, x: p.x, z: p.z, r: A.r, until, who });
    },
  };

  /** A step of one that takes longer than that. true: it is over. */
  const RUN = {
    rapid(p, A, o, q) {
      q.t1 = Math.max(q.t1, 2 * DT); if (o.t > 1e-6 || o.n < 1 || q.safe > 1e-6) return false; const { main: M } = unitOf(p.kind, p.arsenal), { ammo, reload } = p, n = ammo + 1; p.ammo = n; p.reload = 0; MAIN.anvil(S, p, q, { ...M, foe: M.foe * A.big }); const fired = p.ammo < n; p.ammo = ammo; p.reload = reload;
      if (!fired) { if (o.left > (o.n - 1) * A.every + DT) return false; const [x, z] = at(p, wall(p, p.aim, reach(p, 12, M.range))); shot(p, 'cannon', x, z); S.ev({ t: 'blast', x: edge(x), z: edge(z), r: M.r, w: 'cannon' }); S.wipe([{ x, z, r: M.r }], p.slot, 'cannon'); S.hitFoes(x, z, M.r * 0.6, M.foe * A.big, p.slot); }       // nobody there and no time left to wait for somebody: where the barrel points
      o.t += A.every; o.n--; return false;
    },
    cluster(p, A, o, q) {
      q.t1 = Math.max(q.t1, 2 * DT); if (o.t > 1e-6) return false; let live = A.split; for (const b of S.blasts) if (b.w === A.w) live += A.split; if (live > A.most) { o.t = 0; return false; }
      const { main: M } = unitOf(p.kind, p.arsenal), k = o.all - o.n, i = o.all % 5 ? k * 5 % o.all : k, a = o.turn + i * 2.4, s = A.spread * Math.sqrt((i + 0.5) / o.all), half = v => Math.round(edge(v) * 2) / 2, x = half(o.x + Math.sin(a) * s + S.rand() * 3 - 1.5), z = half(o.z + Math.cos(a) * s + S.rand() * 3 - 1.5);       // like seeds in a sunflower, so that they cover the ground; in an order that jumps about
      const paid = o.n === 1 ? o.cost : Math.min(o.cost - 1, Math.ceil(o.cost * (k + 1) / o.all)); p.ammo = Math.max(0, p.ammo - paid + o.paid); o.paid = paid; send(p, A, x, z, M.flight + Math.hypot(x - p.x, z - p.z) / M.velocity); o.t += o.every; return --o.n < 1;
    },
    barrage(p, A, o, q) { q.t1 = Math.max(q.t1, 2 * DT); if (o.t > 1e-6 || q.safe > 1e-6) return false; if (p.ammo < 1) return true; const k = o.all - o.n, s = k ? A.apart : 0, a = o.turn + (k - 1) * Math.PI * 2 / 3, x = o.x + Math.sin(a) * s, z = o.z + Math.cos(a) * s; p.ammo--; send(p, A, x, z, A.flight + Math.hypot(x - p.x, z - p.z) / A.velocity); o.t += A.every; return --o.n < 1; },
    lances(p, A, o, q) { if (o.t > 1e-6 || q.safe > 1e-6 || o.n < 1) return false; const g = o.f?.hp > 0 && clear(L, p.x, p.z, o.f.x, o.f.z) && !doomed(o.f) ? { x: o.f.x, z: o.f.z, f: o.f } : lock(S, p, A, f => !doomed(f)); o.f = g.f; send(p, A, g.x, g.z, Math.hypot(g.x - p.x, g.z - p.z) / A.velocity, { prey: g.f }); o.n--; o.t += A.every; return false; },
    aid(p, A) {
      for (const m of state.players) { if (m.down || m.y > 5 || m.hp >= m.maxHp || healed[m.slot] === S.tick || Math.hypot(m.x - p.x, m.z - p.z) > A.r) continue; healed[m.slot] = S.tick; const h = Math.min(m.maxHp - m.hp, m.maxHp * A.heal * DT); m.hp += h; if (m !== p) { cur.heal += h; S.earn(p, h * HELP.heal, true); } } return false;
    },
    airburst(p, A, o, q) {
      q.t1 = Math.max(q.t1, 2 * DT); if (o.t > 1e-6 || q.safe > 1e-6) return false; const k = A.count - o.n, f = ((k >> 1) - (A.count / 2 - 1) / 2) * A.apart, s = (k % 2 ? 0.5 : -0.5) * A.apart, X = o.x + o.dx * f + o.dz * s - p.x, Z = o.z + o.dz * f - o.dx * s - p.z, a = Math.atan2(X, Z), d = Math.max(4, wall(p, a, Math.hypot(X, Z)));
      send(p, A, p.x + Math.sin(a) * d, p.z + Math.cos(a) * d, d / A.velocity); o.t += A.every; return --o.n < 1;
    },
    /** Like a depot on wheels: `store` portions among all of them; whoever stands at a real one is served there. Two jeeps serve nobody faster than one. */
    rolling(p, A, o) {
      for (const m of state.players) {
        if (m === p || m.down || m.y > 5 || m.call === 'wick' || m.supply === 1 || served[m.slot] === S.tick || Math.hypot(m.x - p.x, m.z - p.z) > A.r) continue; const h = Math.min(m.maxHp - m.hp, m.maxHp * A.mend * DT); if (h > 0) { m.hp += h; cur.mend += h; S.earn(p, h * HELP.heal, true); }
        served[m.slot] = S.tick; const foot = m.kind === 'wick', { load } = unitOf(m.kind, m.arsenal); if (o.store <= 0 || (foot ? isFull(m) : m.ammo >= load.ammo || (o.had.get(m.slot) ?? 0) >= CRATE.car - 1e-6)) continue; let part = o.part.get(m.slot); if (!part) o.part.set(m.slot, part = STORES.map(() => 0)); o.store -= DT / A.fill;
        STORES.forEach((k, i) => { const most = load[k] ?? 0; if (!foot && k !== 'ammo' || m[k] >= most) return; part[i] += most / A.fill * DT; const n = Math.min(most - m[k], Math.floor(part[i] + 1e-6)); if (n < 1) return; part[i] -= n; m[k] += n; if (k === 'charges') { cur.charges += n; return; } if (k !== 'ammo') return; cur.feed += n / most; S.earn(p, n / most * HELP.feed, true); if (!foot) o.had.set(m.slot, (o.had.get(m.slot) ?? 0) + n / most); });
      } return false;
    },
  };

  const hit = b => { S.wipe([{ x: b.x, z: b.z, r: b.r }], b.slot, b.w); S.hitFoes(b.x, b.z, b.r * 0.7, b.foe, b.slot, null, b.w); return b.r; };
  /** What comes down does more than burst. Returns the radius to show. */
  const LAND = {
    cluster(b, A) { const list = bomblets(b.x, b.z, A).map(([x, z]) => ({ x, z, r: b.r })), all = A.ring + b.r; S.wipe(list, b.slot, b.w, { x: b.x, z: b.z, r: all }); for (const o of list) S.hitFoes(o.x, o.z, o.r * 0.7, b.foe, b.slot, null, b.w); return all; },
    barrage(b, A) {
      hit(b); const until = S.tick + Math.round(A.slow / DT); const cells = []; let n = 0; field.around(b.x, b.z, A.wide - 2, c => { if (slowed[c] < S.tick) { n += bodies(c); cells.push(c); } slowed[c] = until; field.slowT[c] = Math.max(field.slowT[c], until); }); log.slow(cur, cells, n, state.foes.filter(f => big(f) && Math.hypot(f.x - b.x, f.z - b.z) < A.wide).length, until); const p = state.players[b.slot]; if (p && n > 0.05) S.earn(p, n * HELP.slow, true); return b.r;
    },
    swarm(b, A) { if (!b.prey) { let m = 0, { x, z } = b; field.around(b.x, b.z, A.seek - 2, c => { const n = bodies(c); if (n > m) { m = n; x = L.cellX(c); z = L.cellZ(c); } }); b.x = x; b.z = z; } return hit(b); },
    plunge(b, A) {
      const r = hit(b); for (const f of state.foes) { if (!big(f) || Math.hypot(f.x - b.x, f.z - b.z) >= b.r * 0.7 + FOES[f.type].r || (f.steady ?? 0) > S.tick) continue; const time = A.stun * (chief(f.type) ? A.chief : 1), n = Math.round(time / DT); f.stun = S.tick + n; f.steady = f.stun + Math.round(A.again / DT); cur.stun += time; S.ev({ t: 'stun', id: f.id, x: f.x, z: f.z, until: f.stun }); } return r;
    },
  };

  /* ---- what lasts after the key: lights, open crates, hard rounds, cover ---- */
  const fires = [], burning = new Map(), hard = new Map(), served = new Int32Array(state.players.length), OUTSIDE = ['bomb', 'shell', 'rubble'];       // fires: crates of free fire; burning: flare to its entry of the log; hard: by crate
  const { hitFoe, hurt, ev } = S, flareAt = (x, z) => S.sight.lone.size ? S.sight.lone.get(L.cellOf(x, z)) : undefined;
  S.hitFoe = (f, dmg, slot, w = '') => {
    const q = S.priv[slot], o = q?.arm && q.arm.until > S.tick && big(f) && !OUTSIDE.includes(w) ? q.arm : null, lit = flareAt(f.x, f.z), was = f.hp; hitFoe(f, o ? dmg * o.hit : dmg, slot, w); const d = was - f.hp; if (!(d > 0)) return;
    if (o) o.log.extra += Math.max(0, d - Math.min(was, d / o.hit)); if (lit && !SIGHTED.includes(f.type)) { const e = burning.get(lit); if (e) { e.litFoe += d; if (lit.slot !== slot) S.earn(state.players[lit.slot], d * SCORE.foe * HELP.light, true); } }
  };
  S.hurt = (p, dmg) => {
    const o = priv(p).shield; if (!o || o.until <= S.tick || !(dmg > 0)) return hurt(p, dmg); const was = p.hp; hurt(p, dmg * o.share); const saved = (was - p.hp) * (1 / o.share - 1); if (saved > 0 && p.slot !== o.slot) { o.log.guard += saved; S.earn(state.players[o.slot], saved * HELP.heal, true); }
  };
  S.ev = e => { if (e.t === 'kills') { const f = flareAt(e.x, e.z), o = f && burning.get(f); if (o) { o.litKills += e.n; if (f.slot !== e.slot) S.earn(state.players[f.slot], e.n * HELP.light, true); } } ev(e); };
  /** Elites one of these can be sent after: near the bearing pointed at first, else the nearest some lamp shows (a computer player: the strongest); nobody who has enough on its way to him already. */
  function pick(p, A, can) {
    const list = state.foes.filter(f => big(f) && !doomed(f)).map(f => ({ f, d: Math.hypot(f.x - p.x, f.z - p.z), off: Math.abs(wrap(Math.atan2(f.x - p.x, f.z - p.z) - p.aim)), lit: S.spots(p, f) })).filter(o => o.d >= A.min && o.d <= A.range && can(o.f));
    const o = (p.bot ? list.filter(o => o.lit).sort((a, b) => b.f.hp - a.f.hp || a.f.id - b.f.id) : list.filter(o => o.off <= A.cone && (p.aimed || o.lit)).sort((a, b) => a.off * a.d - b.off * b.d || a.f.id - b.f.id))[0] ?? list.filter(o => o.lit).sort((a, b) => a.d - b.d || a.f.id - b.f.id)[0]; return o?.f ?? null;
  }
  /** Those who lie within reach, who were not coming back this very moment. */
  const fallen = (p, A) => state.players.filter(m => m.down && m.respawnT > 2 * DT && Math.hypot(m.x - p.x, m.z - p.z) <= A.r);
  /** The place within reach where most of them stand that nobody sees, as the small map tells everybody, and somebody of ours can fire into it: [x, z, how many], or null. */
  function gloom(p, A) {
    const C = S.bots.coarse, Q = L.grid.n / 4, half = L.grid.n * 2 - 8; let best = null; for (let k = 0; k < Q * Q; k++) {
      if (C[k] < BOT.flare / 3) continue; const x = k % Q * 16 - half, z = (k / Q | 0) * 16 - half, d = Math.hypot(x - p.x, z - p.z); if (d < A.min || d > A.range || !sees(L, p.x, p.y, p.z, x, 1, z)) continue; let n = 0; field.around(x, z, A.r - 4, c => { if (!S.sees(p, c)) n += bodies(c); }); if (n <= BOT.flare) continue; let guns = 0; for (const m of state.players) if (m !== p && !m.down && Math.hypot(m.x - x, m.z - z) < 65 && (m.y > 5 || clear(L, m.x, m.z, x, z))) guns++; const v = n * guns; if (v > (best?.[3] ?? 0)) best = [x, z, n, v];
    } return best;
  }
  /** Does this one lack what a jeep hands out: 0 to 3. */
  const lack = m => (m.down || m.y > 5 || m.call === 'wick' ? 0 : m.kind === 'wick' ? Math.max(0, 0.75 - loadOf(m)) * 2 + (m.charges < 1 ? 0.5 : 0) + (m.hp < m.maxHp * 0.6 ? 0.4 : 0) : Math.max(0, 0.6 - loadOf(m)) + (m.hp < m.maxHp * 0.6 ? 0.7 : 0));

  const loaded = skillLoaded, SIGHTED = SIGHT.glow;
  function start(p, A) { if (!loaded(p)) return false; const was = log.list.length; cur = log.open(p, A); if (log.run(cur, p.slot, () => GO[A.id](p, A)) === false) { log.list.length = was; return false; } if (p.kind !== 'rain') p.charges--; p.cd = A.cd * S.up(p, 'cd'); return true; }

  /* ---- computer players ---- */
  /** Behind a barricade that stands, or against a chief and well away from him; somebody of ours at least about as far forward; nobody at its heels. */
  function shelter(p, x, z) {
    if (field.count(p.x, p.z, 14) > BOT.calm) return false; const mine = Math.hypot(x - p.x, z - p.z); if (!state.players.some(o => o !== p && !o.down && o.y < 5 && Math.hypot(o.x - p.x, o.z - p.z) < 70 && Math.hypot(o.x - x, o.z - z) < mine + 6)) return false;
    if (S.boss?.hp > 0 && Math.hypot(S.boss.x - x, S.boss.z - z) < 12) return mine > 50; return L.GATES.some((g, i) => { if (state.gates[i].broken) return false; const u = p.x - g.x, v = p.z - g.z, f = u * g.d[0] + v * g.d[1]; return f < -2 && f > -90 && Math.abs(u * g.d[1] - v * g.d[0]) < 30; });
  }
  const near = (x, z, r, hp = BOT.big) => state.foes.some(f => big(f) && f.hp > hp && Math.hypot(f.x - x, f.z - z) < r + FOES[f.type].r);
  /** Is it worth it now. x, z: what it is aiming at, d: metres to there; eager: less than 1, and least when this is all it has left. */
  const WANT = {
    howitzer: (p, A, x, z, d, eager) => d < A.range + 6 && (field.count(x, z, A.r) > BOT.howitzer * eager || near(x, z, 8)),
    sabot: (p, A, x, z, d) => d < A.range && near(x, z, 4) && clear(L, p.x, p.z, x, z),
    rapid: (p, A, x, z, d, eager, b) => b.tn > 10 * eager || near(x, z, 6),
    cluster: (p, A, x, z) => field.count(x, z, 24) > BOT.cluster,
    breaker: (p, A, x, z, d) => d >= A.min && d < A.range && near(x, z, A.seek - 5, 500),
    barrage: (p, A, x, z) => p.ammo >= 2 && L.GATES.some((g, i) => Math.hypot(g.x - x, g.z - z) < 45 && (state.gates[i].hot || state.gates[i].hp < state.gates[i].maxHp * 0.9)) && field.count(x, z, 20) > BOT.barrage,
    swarm: (p, A, x, z, d) => d < A.range && field.count(x, z, 14) > BOT.swarm,
    lances: (p, A, x, z, d) => d >= A.min && d < A.range && near(x, z, 6),
    carpet: (p, A, x, z, d, eager) => { const l = d || 1, dx = (x - p.x) / l * 18, dz = (z - p.z) / l * 18; return d >= A.min && d < A.range && [-1, 0, 1].reduce((n, k) => n + field.count(x + dx * k, z + dz * k, 9), 0) > BOT.carpet * eager; },
    airburst: (p, A, x, z, d, eager) => d >= A.min - 4 && d < A.range + 4 && field.count(x, z, 13) > BOT.airburst * eager,
  };
  /** Those that ask for nobody to shoot at. b: what it has in mind; unload(p): is this a place for a crate (bots.js). */
  const mates = (p, r, ok = () => true) => state.players.reduce((n, m) => n + (m !== p && !m.down && m.y < 5 && Math.hypot(m.x - p.x, m.z - p.z) < r && ok(m) ? 1 : 0), 0), parks = (p, b) => priv(p).speed < 3 && b.task.type !== 'supply' && !state.crates.some(c => c.left > 0.5 && Math.hypot(c.x - p.x, c.z - p.z) < 20);
  const SELF = {
    aid: needed,
    hunters: (p, A) => state.foes.some(f => big(f) && f.hp > BOT.big && !doomed(f) && S.spots(p, f) && Math.hypot(f.x - p.x, f.z - p.z) >= A.min && Math.hypot(f.x - p.x, f.z - p.z) <= A.range && marks(S, p, f)),
    plunge: (p, A) => state.foes.some(f => big(f) && f.hp > 500 && !doomed(f) && S.spots(p, f) && Math.hypot(f.x - p.x, f.z - p.z) >= A.min && Math.hypot(f.x - p.x, f.z - p.z) <= A.range),
    flare: (p, A) => !!gloom(p, A),
    freefire: (p, A, b, unload) => parks(p, b) && (unload(p) || mates(p, A.r - 2) >= 3 && L.GATES.some((g, i) => state.gates[i].hot && Math.hypot(g.x - p.x, g.z - p.z) < 60)),
    hardrounds: (p, A, b, unload) => parks(p, b) && (unload(p) || mates(p, 40) >= 2 && state.foes.some(f => big(f) && f.hp > 500 && Math.hypot(f.x - p.x, f.z - p.z) < 110)),
    rolling: (p, A, b) => { if (b.task.type === 'supply') return false; let n = 0; for (const m of state.players) if (m !== p && Math.hypot(m.x - p.x, m.z - p.z) < 45) n += lack(m); return n > 1; },
    rescue: (p, A) => fallen(p, A).some(m => m.respawnT > 1.5) || mates(p, A.r, m => S.tick - priv(m).hurtT < 15 && m.hp < m.maxHp * 0.7) >= 2,
  };
  /** First aid asks for no target: a barricade in need or a dark lamp within reach, or people of ours who are hurt. */
  function needed(p, A) {
    if (L.GATES.some((g, i) => Math.hypot(g.x - p.x, g.z - p.z) <= GATE.repairRange && state.gates[i].hp < state.gates[i].maxHp * (state.gates[i].hot ? 0.75 : 0.5))) return true; if (state.zones.some((o, i) => o.dark && o.crowd <= ZONE.relightMax && Math.hypot(L.zones[i].relay[0] - p.x, L.zones[i].relay[1] - p.z) < ZONE.relightR)) return true;
    let n = 0; for (const o of state.players) if (!o.down && o.y < 5 && Math.hypot(o.x - p.x, o.z - p.z) <= A.r) n += 1 - o.hp / o.maxHp; return n > 0.6;
  }

  S.skills = {
    has: p => !!skillOf(p.kind, p.arsenal),
    /** The key: braces first where it has to, else at once. Whoever calls has seen to the cooldown. */
    press(p) {
      const A = skillOf(p.kind, p.arsenal), q = priv(p); if (!A || q.act && A.id !== 'rolling' || q.due || !loaded(p)) return false; q.fresh = true; if (braceTime(p) && p.stance !== STANCE.set) { lower(p); q.due = true; return true; } return start(p, A);
    },
    /**
     * Once a step for whoever is on his feet, before the guns. cmd: what he orders. An order to drive that was already given when the key was pressed waits until the ability is through; a new one (from rest, or another way) breaks it off, and what has not been fired is kept.
     */
    step(p, cmd) {
      const A = skillOf(p.kind, p.arsenal), q = priv(p); if (q.act && q.act.A !== A || rooted(p) && !braceTime(p)) this.clear(p); if (!A) return; const go = Math.hypot(cmd.mx, cmd.mz) > 0.05; if (p.cd > 0) q.back = S.tick; const way = Math.atan2(cmd.mx, cmd.mz), now = q.fresh; if (now) { q.fresh = false; q.kept = go ? way : null; } else if (q.kept !== null && (!go || Math.abs(wrap(way - q.kept)) > 0.8)) q.kept = null;
      if (go && rooted(p) && p.stance !== STANCE.up && (q.kept === null || !(q.due || q.act))) { raise(p); q.due = false; q.act = null; }
      if (!now && stepBrace(p, DT) && q.due) { q.due = false; const r = Math.hypot(cmd.ax, cmd.az); if (!p.bot && r > 0.1 && r < 1e4) { p.aim = Math.atan2(cmd.ax, cmd.az); p.aimR = Math.min(r, 360); } start(p, A); }       // where he points now, not where he did when he pressed
      log.look(); const o = q.act; if (!o) return; cur = o.log; const done = log.run(cur, p.slot, () => RUN[A.id](p, A, o, q)); o.t -= DT; if (o.left) p.stanceT = o.left = Math.max(0, o.left - DT); if (done || o.left <= 1e-6) { if (A.id === 'rapid') log.rapid(cur, A.count, A.time, A.big, unitOf(p.kind, p.arsenal).main.period); q.act = null; if (p.stance === STANCE.act) unbrace(p); }
    },
    /** Whatever was under way is off: fallen, out of the vehicle, another vehicle or federation, the end of the match. */
    clear(p) { const q = priv(p); q.act = q.kept = null; q.due = q.fresh = false; q.arm = q.shield = null; q.back = S.tick; unbrace(p); },
    /** Once a step, before anybody moves: what has burnt out, and for the log how many stand in the light of a flare alone. */
    tick() {
      if (state.flares.length) { for (const f of state.flares) if (f.until <= S.tick) burning.delete(f); state.flares = state.flares.filter(f => f.until > S.tick); const n = new Map(); for (const [c, f] of S.sight.lone) n.set(f, (n.get(f) ?? 0) + bodies(c)); for (const [f, v] of n) { const e = burning.get(f); if (e) e.shown = Math.max(e.shown, v); } }
      for (let k = fires.length; k-- > 0;) if (fires[k].until <= S.tick) fires.splice(k, 1);
    },
    /** The crate of free fire this unit stands at, or null: its guns use nothing up. Not the jeep that brought it, nothing that flies. */
    free: p => (fires.length && p.y < 5 && fires.find(o => o.slot !== p.slot && Math.hypot(p.x - o.x, p.z - o.z) <= o.r)) || null,
    spared(o, p, n) { o.log.spared += n / unitOf(p.kind, p.arsenal).load.ammo; },
    /** At a crate of hard rounds: takes some, unless he still has. */
    arm(p, c) { const o = hard.get(c.id), q = priv(p); if (!o || p.kind === 'owl' || p.call === 'wick' || o.slot === p.slot || q.arm?.until > S.tick) return; c.left = Math.max(0, c.left - o.A.bite); q.arm = { until: S.tick + Math.round(o.A.time / DT), hit: o.A.hit, log: o.log }; o.log.armed++; S.ev({ t: 'armed', slot: p.slot, by: o.slot, until: q.arm.until }); },
    /** Where a computer player's jeep goes while it hands things out: to whoever lacks most, not far off; null: where its job wants it. */
    errand(p) { if (priv(p).act?.A.id !== 'rolling') return null; let to = null, v = 0.15; for (const m of state.players) { if (m === p) continue; const d = Math.hypot(m.x - p.x, m.z - p.z), n = d < 60 ? lack(m) - d / 100 : 0; if (n > v) { v = n; to = m; } } return !to ? null : Math.hypot(to.x - p.x, to.z - p.z) < 6 ? [p.x, p.z] : [to.x, to.z]; },
    /** Does a computer player's truck hold its main gun: one rocket less would cost it one go of the ability. Not for ever: BOT.save seconds from when it could have had one. */
    saves(p) { if (!p.bot) return false; const A = skillOf(p.kind, p.arsenal); if (!A?.pod) return false; const n = Math.floor(unitOf(p.kind, p.arsenal).load.ammo * A.pod); return Math.floor(p.ammo / n) > Math.floor((p.ammo - 1) / n) && S.tick - (priv(p).back ?? -1e9) < BOT.save / DT; },
    /** h hands of this unit at a barricade or a lamp: twice as many while its first aid lasts. mended, lamp: what all hands there did together, so that the log knows what the second pair was good for. */
    lend(p, h, at) { const o = priv(p).act, k = o?.A.work; if (!k) return h; o.at = at; o.extra = h * (k - 1); return h * k; },
    mended(at, each) { for (const p of state.players) { const o = priv(p).act; if (o?.extra && o.at === at) { o.log.repair += o.extra * each; o.extra = 0; } } },
    lamp(at, hands, most, each, on) { for (const p of state.players) { const o = priv(p).act; if (o?.extra && o.at === at) { o.log.lamp += (Math.min(most, hands) - Math.min(most, hands - o.extra)) * each; o.extra = 0; if (on) o.log.lit++; } } },
    log, note(p) { log.open(p, null); },
    /** Something in the air has come down (stepBlasts). */
    land(b) { const A = b.skill, e = { t: 'blast', x: b.x, z: b.z, r: b.r, w: b.w }; S.ev(e); if (A.wreck) S.ruin.blast({ x: b.x, y: b.y, z: b.z, slot: b.slot, r: b.r, w: A.wreck, house: b.house }); if (b.house) return; cur = b.log; e.r = log.run(cur, b.slot, () => (LAND[A.id] ?? hit)(b, A)); e.x = b.x; e.z = b.z; },
    /** Would a computer player press it now: true, false, or null when this unit has no ability of this table. b: what it is aiming at (bots.js: tn, tx, tz). */
    want(p, b, skill, unload = () => false) {
      const A = skillOf(p.kind, p.arsenal); if (!A) return null; const q = priv(p); if (p.cd > 0 || q.act || q.due || !loaded(p) || S.rand() > 0.12 + (skill - 0.5) * 0.6) return false; if (SELF[A.id]) return SELF[A.id](p, A, b, unload); if (!(b.tn > 0)) return false;
      const dx = b.tx - p.x, dz = b.tz - p.z, d = Math.hypot(dx, dz); if (Math.abs(wrap(Math.atan2(dx, dz) - p.aim)) > 0.35 || (braceTime(p) && p.stance !== STANCE.set && (q.speed > 0.5 || !shelter(p, b.tx, b.tz)))) return false; return WANT[A.id](p, A, b.tx, b.tz, d, p.ammo < 1 ? 0.35 : 0.9, b);
    },
  };
}
