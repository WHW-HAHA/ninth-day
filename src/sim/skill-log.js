// What the abilities were good for (C-318): one entry each time one goes off. Only counted, never asked by the rules: it changes nothing in a match, draws no lots and goes over no wire. Read it as sim.debug.skills.log.
// It was made for the question whether Europe's three are of any use in a match; the figures are the same for all.
import { FOES, GATE, ZONE, DT } from '../shared/constants.js'; import { loadOf } from './supply.js';

/** What counts as use to somebody: less of all of these is an ability wasted. */
const LEAST = { kills: 0.5, foeDmg: 1, repair: 1, lamp: 0.02, heal: 1, slowed: 1, litKills: 0.5, litFoe: 1, feed: 0.02, charges: 1, mend: 1, up: 1, guard: 1, spared: 0.02, extra: 1 };
const SUMS = ['kills', 'foeDmg', 'elites', 'repair', 'lamp', 'lit', 'heal', 'slowed', 'slowTime', 'slowFoes', 'more', 'moreFoe', 'shown', 'litKills', 'litFoe', 'feed', 'charges', 'mend', 'up', 'sooner', 'guard', 'spared', 'armed', 'extra', 'stun'];
export const isIdle = e => !e.old && Object.entries(LEAST).every(([k, v]) => e[k] < v);

export function createSkillLog(S) {
  const { L, state, field } = S, list = [], slow = []; let looked = -1; const dim = (p, x, z) => { let n = 0; field.around(x, z, 28, c => { if (!S.sees(p, c)) n += field.walkers[c] + field.runners[c]; }); return n; };
  const log = {
    /**
     * Entries, oldest first. tick, slot, bot, kind, arsenal, id (as in shared/skill-data.js); old: the ability of constants.js, of which only the use is noted. x, z: where the unit was; tx, tz: where it aimed.
     * need: was there anything about that this ability is for; near: what there was: gates (barricades in repair range below 95 %), gate (the worst of them, 0 to 1), lamps (dark, in reach), hurt (others of ours within 15 m below 90 %), crowd (bodies within 20 m of the aim), fallen (of ours, within 20 m), low (of ours within 15 m, below three quarters of a load or of their strength), dark (bodies within 30 m of the aim that nobody sees), big (elites within 15 m of it), front (is that at a barricade under attack).
     * What it did: kills, foeDmg, elites; repair: strength of barricades beyond what the same hands do without it; lamp: the same in lamps, 1 a whole one; lit: lamps that came on meanwhile; heal: strength given to others; slowed, slowTime, slowFoes: bodies caught, body-seconds they were slow, elites; more, moreFoe: rapid fire, kills and damage beyond what the main gun would have done in the same time.
     * shown: most bodies at once that nobody would have seen without the flare; litKills, litFoe: what anybody killed and hurt there (by the middle of the hit). feed: full loads handed out as the jeep drove, charges, mend: strength given back. up: squads put on their feet, sooner: seconds they would still have lain;
     * guard: damage others did not take. spared: full loads others did not use up; armed, extra: who took hard rounds, damage they did beyond their own; stun: seconds elites stood still.
     */
    list,
    open(p, A) {
      const tx = p.x + Math.sin(p.aim) * p.aimR, tz = p.z + Math.cos(p.aim) * p.aimR, all = state.gates.map((g, i) => ({ g, d: Math.hypot(L.GATES[i].x - p.x, L.GATES[i].z - p.z), t: Math.hypot(L.GATES[i].x - tx, L.GATES[i].z - tz) })), bad = all.filter(o => o.d <= GATE.repairRange && o.g.hp < o.g.maxHp * 0.95);
      const near = { gates: bad.length, gate: bad.reduce((m, o) => Math.min(m, o.g.hp / o.g.maxHp), 1), lamps: state.zones.filter((z, i) => z.dark && Math.hypot(L.zones[i].relay[0] - p.x, L.zones[i].relay[1] - p.z) < ZONE.relightR).length, hurt: state.players.filter(o => o !== p && !o.down && o.y < 5 && o.hp < o.maxHp * 0.9 && Math.hypot(o.x - p.x, o.z - p.z) <= 15).length,
        crowd: field.count(tx, tz, 20), fallen: state.players.filter(o => o.down && Math.hypot(o.x - p.x, o.z - p.z) <= 20).length, low: state.players.filter(o => o !== p && !o.down && o.y < 5 && (loadOf(o) < 0.75 || o.hp < o.maxHp * 0.75) && Math.hypot(o.x - p.x, o.z - p.z) <= 15).length, dark: dim(p, tx, tz), big: state.foes.filter(f => !FOES[f.type].soft && Math.hypot(f.x - tx, f.z - tz) < 15 + FOES[f.type].r).length, front: all.some(o => o.t < 45 && (o.g.hot || o.g.hp < o.g.maxHp * 0.95)) };
      const id = A?.id ?? p.kind, need = !A ? null : id === 'aid' ? near.gates + near.lamps + near.hurt > 0 : id === 'flare' ? near.dark > 5 : id === 'rolling' || id === 'freefire' ? near.low > 0 : id === 'hardrounds' ? near.low + near.big > 0 : id === 'rescue' ? near.fallen + near.hurt > 0 : id === 'barrage' ? near.front && near.crowd > 10 : p.arsenal === 'us' ? near.big > 0 : near.crowd > 10 || near.big > 0;
      const e = { tick: S.tick, slot: p.slot, bot: p.bot, kind: p.kind, arsenal: p.arsenal, id, old: !A, x: p.x, z: p.z, tx, tz, need, near }; for (const k of SUMS) e[k] = 0; list.push(e); return e;
    },
    /** Does it and puts down to e what falls to its player meanwhile. */
    run(e, slot, fn) { const p = state.players[slot]; if (!e || !p) return fn(); const { kills, foeDmg, elites } = p, r = fn(); e.kills += p.kills - kills; e.foeDmg += p.foeDmg - foeDmg; e.elites += p.elites - elites; return r; },
    /** Bodies in these cells are slow for so long because of e. */
    slow(e, cells, n, foes, until) { e.slowed += n; e.slowFoes += foes; slow.push({ e, cells, until }); },
    look() { if (looked === S.tick || !slow.length) return; looked = S.tick; let k = 0; for (const o of slow) { if (o.until < S.tick) continue; let n = 0; for (const c of o.cells) n += field.walkers[c] + field.runners[c]; o.e.slowTime += n * DT; slow[k++] = o; } slow.length = k; },
    /** Three quick shells against the time / period shells the main gun would have had, each of which does more to an elite (big: share). */
    rapid(e, count, time, big, period) { const base = Math.min(1, time / period / count); e.more = e.kills * (1 - base); e.moreFoe = e.foeDmg * Math.max(0, 1 - base / big); },
    /** Everything there was in one table: { 'wick.ru aid': { uses, needed, idle, ...sums } }. Ask it when the match is over, or a dozen seconds after the last use. */
    report() { const out = {}; for (const e of list) { const o = out[`${e.kind}.${e.arsenal} ${e.old ? 'old' : e.id}`] ??= { uses: 0, needed: 0, idle: 0, ...Object.fromEntries(SUMS.map(k => [k, 0])) }; o.uses++; o.needed += e.need ? 1 : 0; o.idle += isIdle(e) ? 1 : 0; for (const k of SUMS) o[k] += e[k]; } return out; },
  };
  return log;
}
