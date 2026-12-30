// Decides what comes, when and where. Knows the whole state; never touches units.
import { MATCH, WAVES, SEA, CITY, LINES, DT, HORDE } from '../shared/constants.js';
import { spawnFoe } from './foes.js';
import { createSea, seaLevel } from './sea.js';

const AHEAD = 15;                                                     // seconds before the end of a wave from which on it shows where the next one goes

export function createDirector(S) {
  const { L, state, rand, field } = S, G = L.outer, hotCount = new Array(G).fill(0), lastHot = new Array(G).fill(-9), pending = new Float32Array(G), here = CITY[L.id] ?? {}, ALL = WAVES.flow * (here.flow ?? 1), WAVE = here.wave ?? MATCH.wave, LULL = S.teach?.lull ?? here.lull ?? MATCH.lull;
  let plan = null, next = null, lost = 0, soon = null, boss = 0;       // soon: the gates of the wave after next, picked early. Nobody gathers there yet: outside the wall it is only ever thick where the next wave goes (GD-059)

  function pickHot(n, wave) {                                          // the least attacked gates first, so nobody sits a match out
    const list = [...Array(G).keys()].map(i => ({ i, v: hotCount[i] * 3 + (lastHot[i] === wave - 1 ? 2.5 : 0) + rand() * 2 + (state.gates[i].broken ? 4 : 0) })).sort((a, b) => a.v - b.v).slice(0, n).map(o => o.i);
    for (const i of list) { hotCount[i]++; lastHot[i] = wave; } return list;
  }
  function planWave(w) {
    if (S.teach) return S.teach.plan(w);
    const k = Math.min(w, MATCH.waves) - 1, hot = soon?.wave === w ? soon.hot : pickHot((here.hot ?? WAVES.hot)[k], w), foes = []; soon = null;
    for (const [type, list] of [['brute', WAVES.brutes], ['spitter', WAVES.spitters]]) { const n = Math.round(list[k] * Math.sqrt(state.difficulty)); for (let q = 0; q < n; q++) foes.push({ type, gate: hot[(q + (type === 'brute' ? 0 : 1)) % hot.length], at: 4 + (WAVES.surge - 8) * (q + rand()) / n }); }
    const later = here.beasts ? beasts(k, hot) : null;
    foes.sort((a, b) => a.at - b.at);
    const by = here.by?.[k] ?? 1; return { wave: w, hot, rate: WAVES.rate[k] * by, trickle: WAVES.trickle[k] * by, runners: WAVES.runners[k], foes, later, t: 0, len: WAVES.surge };
  }
  /** Packs go where the line is already open, else where nobody expects them; herds go for what is under attack. They are quicker on their feet than the horde and set out later (at: seconds after it), so that they come with their own wave. */
  function beasts(k, hot) {
    const B = here.beasts, foes = [], open = state.gates.slice(0, G).map((g, i) => (g.broken ? i : -1)).filter(i => i >= 0), quiet = [...Array(G).keys()].filter(i => !hot.includes(i)), any = l => l[Math.floor(rand() * l.length)];
    for (let q = 0; q < B.packs[k]; q++) foes.push({ type: 'dog', n: Math.round(B.dogs * (0.85 + 0.3 * rand()) * Math.sqrt(state.difficulty)), gate: any(open.length && rand() < 0.75 ? open : quiet.length ? quiet : hot), at: WAVES.lead - 24 + 44 * (q + rand()) / B.packs[k] });
    for (let q = 0; q < B.herds[k]; q++) foes.push({ type: 'charger', n: Math.round(B.chargers * Math.sqrt(state.difficulty)), gate: hot[q % hot.length], at: WAVES.lead - 40 + 14 * rand() }); return foes.sort((a, b) => a.at - b.at);
  }
  function add(cells, n, runner) {                                     // drop n bodies on a few random cells; returns what found no room
    const F = runner ? field.runners : field.walkers;
    for (let k = 0; k < 6 && n > 0; k++) { const c = cells[Math.floor(rand() * cells.length)], q = Math.min(n, HORDE.cap - field.walkers[c] - field.runners[c]); if (q > 0) { F[c] += q; n -= q; state.stats.spawned += q; } } return n;
  }
  S.shed = (x, z, n) => { const cells = []; field.around(x, z, 7, c => { if (L.grid.walk[c]) cells.push(c); }); if (cells.length) add(cells, n, true); };

  /** How much of the district is lost, 0 to 1.4. */
  function weigh() {
    lost = 0; state.gates.forEach((g, i) => { if (g.broken) lost += i < G ? 0.6 / G : LINES.weigh / (state.gates.length - G); }); for (const z of state.zones) if (z.dark) lost += 0.8 / state.zones.length;
  }
  /** What comes at gate i, before anything scales it. On a map with lines a gate that will not give way sends part of its horde to the one next door that is not under attack. */
  const beside = Array.from({ length: G }, (_, i) => [...Array(G).keys()].filter(k => k !== i).sort((a, b) => Math.hypot(L.GATES[a].x - L.GATES[i].x, L.GATES[a].z - L.GATES[i].z) - Math.hypot(L.GATES[b].x - L.GATES[i].x, L.GATES[b].z - L.GATES[i].z)));
  function share(p, i) {
    let r = p.hot.includes(i) ? p.rate : p.trickle; if (!L.lines) return r; if (p.hot.includes(i) && state.gates[i].firm) r *= 1 - LINES.hold.turn;
    for (const k of p.hot) if (state.gates[k].firm && beside[k].find(o => !p.hot.includes(o)) === i) r += p.rate * LINES.hold.turn; return r;
  }
  const body = (p, x) => { const [a, b] = WAVES.swell, T = p.len, t = Math.max(0, Math.min(T, x)); return a * (T - t) + b * T / Math.PI * (Math.cos(t / T * Math.PI) + 1); };       // seconds' worth of the full rate that a plan still has before it at the time x
  /** What the sea holds ready for gate i: the rest of what is on its way. */
  function load(i) {
    const of = p => share(p, i) * ALL * (here.gates?.[i] ?? 1) * state.difficulty * (state.gates[i].broken ? WAVES.spent : 1); let n = 0; for (const p of [plan, next]) if (p && p.t < p.len) n += of(p) * body(p, p.t);
    return n * Math.max(WAVES.mood[1], WAVES.mood[0] - lost * WAVES.mood[2]);
  }
  /** Thickest when a wave is called, thinnest when it is over; it fills up again through the lull. */
  const tide = () => { const k = Math.min(1, state.phaseT / state.phaseLen); return state.phase === 'wave' ? 1 - k : state.phase === 'lull' ? k : 1; };
  const sea = createSea(S, { load, level: () => seaLevel({ flow: ALL * (here.by?.[Math.max(0, Math.min(state.wave, MATCH.waves) - 1)] ?? 1), wave: state.wave, difficulty: state.difficulty, boss, tide: tide() }) });
  /** Before the wave after next is planned: which gates. Always at the same moment, because it draws lots. And how far along the gathering for the boss is. */
  function gather(left) {
    if (!sea.on || S.teach) return; if (state.phase === 'boss' || (state.wave >= MATCH.waves && left < SEA.soon)) boss = Math.min(1, boss + DT / SEA.soon); const w = state.wave + 2, until = state.phase === 'wave' ? left + LULL : left; if (state.phase === 'boss' || !next || w > MATCH.waves || until > SEA.soon) return;
    if (!soon) { const k = w - 1, by = here.by?.[k] ?? 1; soon = { wave: w, hot: pickHot((here.hot ?? WAVES.hot)[k], w), rate: WAVES.rate[k] * by, trickle: WAVES.trickle[k] * by, len: WAVES.surge }; }
  }
  function feed(p) {
    if (!p) return; p.t += DT; while (p.later?.length && p.later[0].at <= p.t) { const f = p.later.shift(); S.beasts[f.type === 'dog' ? 'pack' : 'herd'](f.gate, f.n); }
    if (p.t > p.len) return;
    // Leans on a team that is comfortable and eases off one that is losing ground, so most matches stay in doubt.
    const mood = Math.max(WAVES.mood[1], WAVES.mood[0] - lost * WAVES.mood[2]);
    const swell = WAVES.swell[0] + WAVES.swell[1] * Math.sin(Math.min(1, p.t / p.len) * Math.PI);          // each wave builds up and ebbs
    for (let i = 0; i < G; i++) {
      const r = share(p, i) * ALL * (here.gates?.[i] ?? 1) * state.difficulty * swell * mood * (state.gates[i].broken ? WAVES.spent : 1); pending[i] = Math.min(WAVES.pendingMax, pending[i] + sea.settle(i, r * DT));
      const burst = Math.sin(p.t * 0.42 + i) > 0.2 ? 1.65 : 0.12, run = pending[i] * Math.min(1, p.runners * burst);                // runners come in packs, not as an even mix
      if (state.stats.alive - sea.total >= WAVES.most) continue; const had = pending[i];
      pending[i] = add(L.gateCells[i].spawn, run, true) + add(L.gateCells[i].spawn, pending[i] - run, false); sea.left(i, had - pending[i]);
    }
    while (p.foes?.length && p.foes[0].at <= p.t) { const f = p.foes.shift(); spawnFoe(S, f.type, f.gate); }
  }
  function enter(phase, len) { state.phase = phase; state.phaseT = 0; state.phaseLen = len; }
  function startWave() { plan = next; next = null; state.wave++; enter('wave', S.teach?.len(state.wave) ?? WAVE); state.gates.forEach((g, i) => { g.hot = plan.hot.includes(i); }); S.ev({ t: 'waveStart', wave: state.wave, hot: [...plan.hot] }); for (const i of plan.hot) S.say('hot', { gate: i }); }

  /** The side in the worst shape: dark zones behind it, dead or damaged barricades, crowds already inside. */
  function weakest() {
    let best = -1, at = 0; for (let i = 0; i < G; i++) {
      const g = L.GATES[i]; let v = rand() * 0.3; state.gates.forEach((h, k) => { const s = L.GATES[k].side === g.side ? 1 : 0; if (s) v += (h.broken ? 1 : 1 - h.hp / h.maxHp) * (k === i ? 1.5 : 0.5); });
      L.zones.forEach((o, k) => { const d = Math.hypot((o.rect[0] + o.rect[2]) / 2 - g.x, (o.rect[1] + o.rect[3]) / 2 - g.z); if (state.zones[k].dark && d < 110) v += 0.6 * (1 - d / 110); });
      if (v > best) { best = v; at = i; }
    } return at;
  }
  function startBoss() {
    const i = weakest(), side = L.GATES[i].side, B = WAVES.boss; enter('boss', MATCH.bossMax); const type = here.beasts?.siege ? 'siege' : 'boss'; S.boss = spawnFoe(S, type, i, Math.sqrt(state.difficulty) * (here.boss ?? 1)); state.stats.bossGate = i;
    plan = null; next = null; S.ev({ t: 'waveStart', wave: state.wave + 1, hot: [i], boss: true }); S.say(type, { gate: i, side }); bossPlan(i, B);
  }
  function bossPlan(i, B) {
    const others = [...Array(G).keys()].filter(k => k !== i).sort((a, b) => hotCount[a] - hotCount[b] || a - b), hot = [i, ...others.slice(0, B.hot - 1)]; for (const k of hot) hotCount[k]++;
    state.gates.forEach((g, k) => { g.hot = hot.includes(k); });       // hot means the same in every phase: the director is sending people there now (GD-079). The side the boss comes from: L.GATES[stats.bossGate].side
    plan = { wave: 9, hot, rate: B.rate, trickle: B.trickle, runners: B.runners, foes: [], t: 0, len: B.every };
  }

  /** gates[].next, for the way they lean outside and for pages: the gates of S.ahead(). Written in every step, whatever the phase. */
  function show() { const a = ahead(); state.gates.forEach((g, i) => { g.next = !!a?.gates.includes(i); }); }
  function ahead() { const { phase, phaseT, phaseLen } = state, k = phase === 'lull' || phase === 'muster' ? 1 : phase === 'wave' ? Math.min(1, 1 - (phaseLen - phaseT) / AHEAD) : 0; return k > 0 && next?.hot.length ? { gates: next.hot, k } : null; }

  function turn() {
    state.phaseT += DT; weigh(); const left = state.phaseLen - state.phaseT, last = state.wave >= (S.teach?.waves ?? MATCH.waves);
    if (state.phase === 'boss') { gather(left); if (plan && plan.t > plan.len) { bossPlan(state.stats.bossGate, WAVES.boss); } feed(plan); return; }
    // set out early enough to be at the gates when the wave is called
    const until = state.phase === 'wave' && !last ? left + LULL : left; if (!next && !last && until <= WAVES.lead) next = planWave(state.wave + 1);
    if (state.phase === 'wave' && last && until <= WAVES.lead && !next && !S.teach) next = { wave: 9, hot: [], rate: 0, trickle: 3, runners: 0, foes: [], t: 0, len: WAVES.lead };                       // a thin stream until the boss
    gather(left); feed(plan); if (state.phase !== 'muster' || left <= WAVES.first) feed(next);
    if (left > 0) return;
    if (state.phase === 'muster') startWave();
    else if (state.phase === 'wave') { S.ev({ t: 'waveEnd', wave: state.wave }); if (last) { if (S.teach) S.teach.won = true; else startBoss(); return; } enter('lull', LULL); state.gates.forEach(g => { g.hot = false; }); if (MATCH.offerAfter.includes(state.wave)) S.offer(MATCH.offerAfter.indexOf(state.wave)); }
    else startWave();
  }

  return {
    hotCount,
    /** The gates the next wave goes for, once that is settled; null before. */
    coming: () => (next?.hot.length ? next.hot : null),
    /** The same as soon as it may show, that is from the last AHEAD seconds of a wave on: { gates, k }, k: 0 to 1 how far, 1 from the first step of the pause; else null. The crowd outside gathers by it (sea.js), and a page that wants to point at those gates lights up by it (GD-060), so that both speak of the same gates from the same moment. */
    ahead,
    step() { turn(); show(); },
  };
}
