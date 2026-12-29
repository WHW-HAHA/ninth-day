// Headless matches against the balance targets of docs/design/GDD.md.
// node tools/balance.mjs [matches=60] [skill=0.5] [difficulty=1] [firstSeed=1] [expertMatches=matches/2]
//   --into file.json            add these matches to the file and report on everything in it: large samples in runs of under a minute
//   --set WAVES.flow=1.1        try another value of a constant without editing it (repeatable)
//   --city tokyo                another map (block8 if left out); its own numbers are CITY in constants.js, --set CITY.tokyo.flow=0.9
//   --foot                      nobody ever calls a heavy unit, nor jets or shells: what infantry can do alone (GDD C.25)
//   --quiet                     heavy units as usual, but nobody calls jets or shells (GDD C.30)
//   --jobs 6                    so many worker threads at most (4 if left out: somebody may be playing on this machine)
//   --brief                     three lines instead of the full report; on a map with several lines of defence two more: when each line first broke, was lost and was won back, and minute by minute how much of it stood open
//   --sens                      ordinary win rate with the horde 10 % thinner, as is, and 10 % thicker
//   --upgrades [anvil rain ..]  every upgrade pick: all units of a kind take option A, then option B
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { availableParallelism, setPriority } from 'node:os';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createSim, loadOf, supportGap } from '../src/sim/index.js';
import { sight } from '../src/sim/weapons.js';
import { layoutOf } from '../src/shared/layout.js';
import * as K from '../src/shared/constants.js';

const { KINDS, MATCH, UPGRADES } = K, argv = process.argv.slice(2), nums = [], sets = [], flags = new Set(), words = []; let into = null, threads = 4, city = 'block8';
for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a === '--set') sets.push(argv[++i]); else if (a === '--into') into = argv[++i]; else if (a === '--city') city = argv[++i]; else if (a === '--jobs') threads = +argv[++i]; else if (a.startsWith('--')) flags.add(a.slice(2)); else if (KINDS.includes(a)) words.push(a); else nums.push(+a); }
const [n = 60, skill = 0.5, difficulty = 1, seed0 = 1, nx = Math.round(n / 2)] = nums;
const L = layoutOf(city), { GATES } = L, BLOCKS = L.zones.length;
const setConst = (path, v) => { const ks = path.replace(/^CITY\.([a-z]+)\./, 'CITY.$1~1.').split('.').map(k => k.replace('~', '.')), last = ks.pop(); let o = K; for (const k of ks) o = o[k]; if (!o || (o[last] === undefined && ks[0] !== 'CITY')) throw new Error('no constant ' + path); o[last] = v; };
for (const s of sets) { const [p, v] = s.split('='); setConst(p, JSON.parse(v)); }
if (flags.has('foot')) for (const k in K.MERIT.price) K.MERIT.price[k] = 1e6; if (flags.has('foot') || flags.has('quiet')) K.SUPPORT.bots.on = false;
const mean = a => a.reduce((s, v) => s + v, 0) / (a.length || 1), pct = v => (v * 100).toFixed(0) + '%', f1 = v => v.toFixed(1);
const inner = (x, z) => (L.lines ? Math.hypot(x - L.TOWER.x, z - L.TOWER.z) < 130 : Math.abs(x) < 110 && z > -110 && z < 100);       // the middle ring and inwards

function play({ seed, sk = skill, flow, force }) {
  const undo = []; const put = (o, k, v) => { undo.push([o, k, o[k]]); o[k] = v; };
  if (flow) put(K.WAVES, 'flow', K.WAVES.flow * flow);
  if (force) { const [kind, p, c] = force, o = UPGRADES[kind][p]; put(UPGRADES[kind], p, [o[c], o[c]]); }        // both cards the same = everybody takes it
  const sim = createSim({ seed, city, botSkill: sk, difficulty }), s = sim.state, kills = new Float64Array(GATES.length), t0 = performance.now(), ends = [], lulls = [];
  let peak = 0, steps = 0, early = 0, fell = 0, back = 0, events = 0, worst = 0, bossT = 0, entry = null, bossAt = null, relitLull = 0, darkHalf = null, depotLost = 0, depotBack = 0;
  const kindly = () => Object.fromEntries(KINDS.map(k => [k, 0])), use = { up: kindly(), dry: kindly(), swap: kindly(), run: kindly(), trips: kindly(), far: kindly(), all: kindly(), wait: 0, served: 0, sight: 0, blocked: 0 }, was = s.players.map(p => ({ supply: 0, load: 0, got: false })), crates = new Set(L.depots.filter(d => !d.always).map(d => d.zone));
  const seat = { score: kindly(), foe: kindly(), calls: kindly(), first: [], out: { jets: 0, guns: 0, bodies: 0, own: 0 } }, had = s.players.map(() => ({ score: 0, foe: 0, calls: 0 }));
  /** Every step: who is out of ammunition, who has just been resupplied. Once a second: what stands before the tanks' guns. */
  function watch() {
    for (const p of s.players) {
      const w = was[p.slot], k = p.kind, l = loadOf(p), h = had[p.slot]; seat.score[k] += p.score - h.score; seat.foe[k] += p.foeDmg - h.foe; h.score = p.score; h.foe = p.foeDmg; if (p.supply === 1 && w.supply !== 1) { w.load = l; w.got = true; } if (p.supply === 0 && w.got) { w.got = false; if (l - w.load > 0.1) use.trips[k]++; } w.supply = p.supply; if (p.supply === 2) use.wait++; if (p.supply === 1) use.served++;
      if (p.down) continue; use.up[k]++; if (k === 'wick' || k === 'rain' ? l <= 0 : p.ammo < 1) use.dry[k]++; if (k === 'rain' && p.reload > 0) use.swap[k]++; if (p.run) use.run[k]++;
      if (k === 'anvil' && s.tick % 10 === 0 && p.ammo > 0) { const R = K.UNITS.anvil.main.range, o = sight(sim.debug, p, p.aim, R); if (o.at > 0) use.sight++; else if (o.wall < R) for (let d = o.wall; d <= R; d += 4) { const c = L.cellOf(p.x + Math.sin(p.aim) * d, p.z + Math.cos(p.aim) * d); if (c >= 0 && s.field.walkers[c] + s.field.runners[c] > 0.6) { use.blocked++; break; } } }
    }
  }
  const wall = L.lines?.map((_, k) => ({ first: null, lost: null, losses: 0, back: 0, down: 0, up: 0, bought: 0, open: [] })) ?? null, turned = [], far = (a, b) => Math.hypot(GATES[a].x - GATES[b].x, GATES[a].z - GATES[b].z), packed = i => sim.debug.field.count(GATES[i].x + GATES[i].d[0] * 14, GATES[i].z + GATES[i].d[1] * 14, 22);       // how each line fares; and what a crowd does that gets nowhere
  function lines(e) {
    const o = wall[e.line ?? GATES[e.gate]?.line]; if (!o) return; if (e.t === 'gateBreak') { o.down++; o.first ??= s.time; } else if (e.t === 'gateRepaired') { o.up++; if (e.slot !== undefined) o.bought++; } else if (e.t === 'lineLost') { o.losses++; o.lost ??= s.time; } else if (e.t === 'lineBack') o.back++;
    else if (e.t === 'gateHeld' && e.gate < L.outer) { const k = [...Array(L.outer).keys()].filter(j => j !== e.gate && !s.gates[j].hot).sort((a, b) => far(a, e.gate) - far(b, e.gate))[0]; if (k !== undefined) turned.push({ i: e.gate, k, at: s.tick, was: packed(e.gate), by: packed(k), then: null }); }
  }
  const dark = () => s.zones.reduce((a, z) => a + z.dark, 0), open = () => s.gates.reduce((a, g) => a + g.broken, 0);
  while (s.phase !== 'dawn' && s.phase !== 'lost' && s.tick < 14000) {
    const t = performance.now(); sim.step(); worst = Math.max(worst, performance.now() - t); steps++; watch(); const ev = sim.drainEvents(); events += ev.length;
    for (const e of ev) {
      if (wall) lines(e); if (e.t === 'support') seat.out[e.kind]++; else if (e.t === 'kills' && (e.w === 'bomb' || e.w === 'shell')) seat.out.bodies += e.n; else if (e.t === 'playerDown') { const o = s.support; if (['jets', 'guns'].some(k => o[k].at && s.tick >= o[k].at && supportGap(k, o[k], e.x, e.z) < 2)) seat.out.own++; }
      if (e.t === 'kind' && e.kind !== 'wick') { seat.calls[e.kind]++; if (!had[e.slot].calls++) seat.first.push(s.time); }
      if (e.t === 'gateBreak') { if (s.phase !== 'boss') early++; } else if (e.t === 'zoneLit') { if (s.phase === 'lull') relitLull++; if (crates.has(e.zone)) depotBack++; } else if (e.t === 'zoneDark') { if (crates.has(e.zone)) depotLost++; }
      else if (e.t === 'waveEnd') ends.push([dark(), open()]); else if (e.t === 'waveStart') { if (e.boss) bossAt = s.tower.hp / s.tower.maxHp; else lulls.push([dark(), open()]); }
      else if (e.t === 'kills') { let g = 0, m = 1e9; GATES.forEach((o, i) => { const d = Math.hypot(o.x - e.x, o.z - e.z); if (d < m) { m = d; g = i; } }); if (m < 75) kills[g] += e.n; const p = s.players[e.slot]; if (!p) continue; use.all[p.kind] += e.n; if (Math.hypot(p.x - e.x, p.z - e.z) > 100) use.far[p.kind] += e.n; }
    }
    if (s.stats.bossInPlaza && !entry) { const b = s.foes.find(f => f.type === 'boss' || f.type === 'siege'); entry = { hp: b ? b.hp / b.maxHp : 0, tower: s.tower.hp / s.tower.maxHp, t: s.phaseT }; }
    if (darkHalf === null && s.tower.hp < s.tower.maxHp / 2) darkHalf = dark();
    if (wall) { if (s.tick % 600 === 300) L.lines.forEach((_, k) => { const own = s.gates.filter((g, i) => GATES[i].line === k); wall[k].open.push(own.filter(g => g.broken).length / own.length); }); for (const o of turned) if (o.then === null && s.tick >= o.at + 900) { o.then = packed(o.i); o.by2 = packed(o.k); } }
    if (s.tick % 50 === 0) {
      peak = Math.max(peak, s.stats.alive); let in_ = 0, up = 0; for (const p of s.players) if (!p.down && (p.kind === 'anvil' || p.kind === 'wick') && s.phase === 'wave' && sim.debug.bots.job(p).type !== 'supply') { up++; if (inner(p.x, p.z)) in_++; } if (up && in_ / up > 0.33) back++; else back = 0; if (back >= 4) fell = 1;       // a third of the tanks and squads inside the middle ring for 20 s; those fetching ammunition and the rockets, which stand back there anyway, do not count
    }
    if (s.phase === 'boss') bossT = s.phaseT;
  }
  for (const [o, k, v] of undo.reverse()) o[k] = v;
  const sc = s.players.map(p => p.score).sort((a, b) => a - b), heads = kindly(); heads.wick = 30; seat.p10 = sc[2]; seat.mid = sc[15]; seat.p90 = sc[27]; seat.deaths = mean(s.players.map(p => p.deaths)); seat.unspent = mean(s.players.map(p => p.merit));
  return { wall, turned: turned.filter(o => o.then !== null), use, heads, depotLost, depotBack, won: s.phase === 'dawn', wave: s.wave, time: s.time, bossT, ...s.stats, early, fell, peak, seat, kills: [...kills], ends, lulls, entry, bossAt, relitLull, darkHalf, darkEnd: dark(), tower: s.tower.hp / s.tower.maxHp, ms: (performance.now() - t0) / steps, worst, events: events / s.time };
}
/** One line per run of the script, for trying many values. */
function brief(runs) {
  const sh = (f, l = runs) => pct(l.filter(f).length / (l.length || 1)), a = (k, l = runs) => mean(l.map(r => r[k])), w = runs.filter(r => r.won), lo = runs.filter(r => !r.won), p = runs.filter(r => r.bossInPlaza), t = (k, i) => [...Array(8).keys()].map(q => f1(mean(runs.map(r => r[k][q]?.[i]).filter(v => v !== undefined)))).join(' ');
  const u = usage(runs);
  console.log(`win ${sh(r => r.won)} | break ${sh(r => r.early)} n${f1(a('early'))} rebuilt ${f1(a('gatesRebuilt'))} fell ${sh(r => r.fell)} | lost ${f1(a("zonesLost"))} relit ${f1(a("zonesLit"))} (lull ${f1(a("relitLull"))}) | lit at dawn ${pct(1 - a('darkEnd', w) / BLOCKS)} dark when lost ${pct(a('darkEnd', lo) / BLOCKS)} | plaza ${sh(r => r.bossInPlaza)} survives ${sh(r => r.won, p)} bossHp ${pct(mean(p.map(r => r.entry.hp)))} tower ${pct(mean(p.map(r => r.entry.tower)))} limit ${sh(r => r.bossT >= MATCH.bossMax)} early loss ${sh(r => r.bossGate < 0)}\n   ${seats(runs).join(' | ')}\n   peak ${a('peak').toFixed(0)} | kills ${(a('killed') / 1000).toFixed(1)}k | ${f1(a('time') / 60)} min boss ${a('bossT').toFixed(0)} s\n   dark ${t('ends', 0)} -> ${t('lulls', 0)}   open ${t('ends', 1)} -> ${t('lulls', 1)}
   trips ${u('trips', f1)} | dry ${u('dry')} | beyond 100 m ${u('far')} | depots ${f1(a('depotLost'))}/${f1(a('depotBack'))}`); for (const l of lineup(runs)) console.log('   ' + l);
}
/** Lines of defence: when they give way and when they are won back. */
function lineup(runs) {
  if (!L.lines) return []; const min = v => (v === null ? '-' : f1(v / 60)), mid = a => { const b = a.filter(v => v !== null).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; }, T = runs.flatMap(r => r.turned), last = Math.max(...runs.map(r => r.wall[0].open.length));
  return [L.lines.map((l, k) => { const W = runs.map(r => r.wall[k]), a = key => f1(mean(W.map(w => w[key]))); return `line ${k + 1} (${GATES.filter(g => g.line === k).length}): first break ${min(mid(W.map(w => w.first)))} min, lost ${min(mid(W.map(w => w.lost)))} in ${pct(W.filter(w => w.lost !== null).length / W.length)}, won back ${a('back')} of ${a('losses')} times, barricades down ${a('down')} up ${a('up')}`; }).join('\n   '),
    ...L.lines.map((l, k) => `open ${k + 1} by minute ${Array.from({ length: last }, (_, m) => { const v = runs.map(r => r.wall[k].open[m]).filter(v => v !== undefined); return pct(mean(v)).padStart(4); }).join('')}`),
    `a barricade that held for so long that the horde gave up on it: ${f1(T.length / runs.length)} times a match, the crowd before it ${mean(T.map(o => o.was)).toFixed(0)} then and ${mean(T.map(o => o.then)).toFixed(0)} a minute and a half later, before the quiet gate next to it ${mean(T.map(o => o.by)).toFixed(0)} and ${mean(T.map(o => o.by2)).toFixed(0)}`];
}
/** Heavy units and what they bring; the scores of the 30 people of a match. */
function seats(runs) {
  const sum = f => runs.reduce((n, r) => n + f(r), 0), H = ['owl', 'anvil', 'rain'], calls = k => sum(r => r.seat.calls[k]) || 1, per = f => H.map(k => (sum(r => f(r, k)) / calls(k)).toFixed(0)).join('/'), all = sum(r => r.killed) || 1, first = runs.flatMap(r => r.seat.first).sort((a, b) => a - b), late = r => r.seat.first.length;
  return [`calls a head ${(sum(r => H.reduce((n, k) => n + r.seat.calls[k], 0)) / 30 / runs.length).toFixed(2)} (owl/anvil/rain a match ${H.map(k => (sum(r => r.seat.calls[k]) / runs.length).toFixed(0)).join('/')}), first at ${(first[Math.floor(first.length * 0.1)] ?? 0).toFixed(0)}/${(first[first.length >> 1] ?? 0).toFixed(0)}/${(first[Math.floor(first.length * 0.9)] ?? 0).toFixed(0)} s (10/50/90 %), ${f1(30 - sum(late) / runs.length)} never`,
    `bodies a call ${per((r, k) => r.use.all[k])}, elite damage a call ${per((r, k) => r.seat.foe[k])}, seconds a call ${per((r, k) => r.use.up[k] / 10)}`, `kills by heavies ${pct(sum(r => H.reduce((n, k) => n + r.use.all[k], 0)) / all)} (${H.map(k => pct(sum(r => r.use.all[k]) / all)).join('/')})`,
    `score a minute wick/owl/anvil/rain ${['wick', ...H].map(k => (sum(r => r.seat.score[k]) / (sum(r => r.use.up[k]) || 1) * 600).toFixed(0)).join('/')}`, `person's score p10/median/p90 ${['p10', 'mid', 'p90'].map(k => (sum(r => r.seat[k]) / runs.length).toFixed(0)).join('/')}, jets/shells a match ${['jets', 'guns'].map(k => f1(sum(r => r.seat.out[k]) / runs.length)).join('/')}, ${pct(sum(r => r.seat.out.bodies) / all)} of the kills, ${f1(sum(r => r.seat.out.own) / runs.length)} of ours under them, deaths ${(sum(r => r.seat.deaths) / runs.length).toFixed(2)}, merit left ${(sum(r => r.seat.unspent) / runs.length).toFixed(0)}`];
}
/** Per kind: trips per unit, or shares of the time on its wheels / of its kills. */
function usage(runs) {
  const sum = (k, key) => runs.reduce((n, r) => n + r.use[key][k], 0), heads = k => runs.reduce((n, r) => n + r.heads[k], 0) || 1;
  return (key, f = pct) => KINDS.map(k => (key === 'trips' ? (k === 'wick' ? f(sum(k, key) / heads(k)) : '-') : f(sum(k, key) / (sum(k, key === 'far' ? 'all' : 'up') || 1)))).join(' ');
}
function report(name, runs) {
  const share = (f, l = runs) => pct(l.filter(f).length / (l.length || 1)), avg = (k, l = runs) => mean(l.map(r => r[k])), boss = runs.filter(r => r.bossGate >= 0), inP = runs.filter(r => r.bossInPlaza), won = runs.filter(r => r.won), lost = runs.filter(r => !r.won);
  const row = (k, i) => [0, 1, 2, 3, 4, 5, 6, 7].map(w => { const l = runs.map(r => r[k][w]?.[i]).filter(v => v !== undefined); return l.length ? f1(mean(l)).padStart(5) : '    -'; }).join('');
  console.log(`\n== ${name}: ${runs.length} matches`);
  console.log(`win rate                        ${share(r => r.won)}`);
  console.log(`a barricade breaks              ${share(r => r.early > 0)}   (before the boss phase; mean ${f1(avg('early'))} per match then, ${f1(avg('gatesBroken'))} in the whole match, ${f1(avg('gatesRebuilt'))} rebuilt)`);
  console.log(`falls back to the middle ring   ${share(r => r.fell)}`);
  console.log(`zones lost / relit              ${f1(avg('zonesLost'))} / ${f1(avg('zonesLit'))}   (${f1(avg('relitLull'))} of them in lulls)`);
  console.log(`wave                            ${[1, 2, 3, 4, 5, 6, 7, 8].map(w => String(w).padStart(5)).join('')}`);
  console.log(`  dark zones at wave end        ${row('ends', 0)}`);
  console.log(`  dark zones at lull end        ${row('lulls', 0).slice(5)}     (= when the next wave is called)`);
  console.log(`  open gates at wave end        ${row('ends', 1)}`);
  console.log(`  open gates at lull end        ${row('lulls', 1).slice(5)}`);
  console.log(`lit at the end                  won ${pct(1 - avg('darkEnd', won) / BLOCKS)} (40-70% in ${share(r => r.darkEnd <= BLOCKS * 0.6 && r.darkEnd >= BLOCKS * 0.3, won)} of wins)   lost: dark ${pct(avg('darkEnd', lost) / BLOCKS)}, already ${pct(avg('darkHalf', lost) / BLOCKS)} when the lighthouse fell under half`);
  console.log(`boss walks into the plaza       ${share(r => r.bossInPlaza)}   (boss phase reached ${share(r => r.bossGate >= 0)}, mean length ${f1(mean(boss.map(r => r.bossT)))} s; killed on the way in ${share(r => r.won && !r.bossInPlaza)})`);
  console.log(`  lighthouse survives that      ${share(r => r.won, inP)}   (on entry: boss hp ${pct(mean(inP.map(r => r.entry.hp)))}, lighthouse ${pct(mean(inP.map(r => r.entry.tower)))}, ${f1(mean(inP.map(r => r.entry.t)))} s in; at boss call lighthouse ${pct(mean(boss.map(r => r.bossAt)))})`);
  console.log(`  decided by the time limit     ${share(r => r.bossT >= MATCH.bossMax)}`);
  for (const l of [...lineup(runs), ...seats(runs)]) console.log(l);
  const u = usage(runs), tot = k => runs.reduce((n, r) => n + r.use[k], 0);
  console.log(`                                anvil rain wick owl`);
  console.log(`resupplies per unit             ${u('trips', f1)}   (waiting for a bay: ${pct(tot('wait') / (tot('wait') + tot('served')))} of the time at depots)`);
  console.log(`time out of ammunition          ${u('dry')}   sprinting ${u('run')}`);
  console.log(`kills beyond 100 m              ${u('far')}   tank's line of sight blocked ${pct(tot('blocked') / (tot('blocked') + tot('sight')))}`);
  console.log(`forward depots lost / regained  ${f1(avg('depotLost'))} / ${f1(avg('depotBack'))}`);
  console.log(`bodies stopped near each gate   ${GATES.map((g, i) => mean(runs.map(r => r.kills[i])).toFixed(0)).join(' ')}   (quietest gate in any match: ${Math.min(...runs.map(r => Math.min(...r.kills))).toFixed(0)})`);
  console.log(`total kills                     ${avg('killed').toFixed(0)}   (min ${Math.min(...runs.map(r => r.killed)).toFixed(0)}, max ${Math.max(...runs.map(r => r.killed)).toFixed(0)})   peak on the field ${avg('peak').toFixed(0)}`);
  console.log(`length                          ${f1(avg('time') / 60)} min (${f1(Math.min(...runs.map(r => r.time)) / 60)}-${f1(Math.max(...runs.map(r => r.time)) / 60)})   lost in wave: ${lost.map(r => (r.bossGate >= 0 ? 'B' : r.wave)).join('')}`);
  console.log(`step                            ${avg('ms').toFixed(3)} ms mean, ${Math.max(...runs.map(r => r.worst)).toFixed(1)} ms worst   ${avg('events').toFixed(0)} events/s`);
}
// Matches are independent, so they are dealt out to worker threads. Step times are measured with all of them busy: an upper bound.
async function pool(jobs) {
  setPriority(10);                                                      // never in the way of a page being measured next to it
  const out = []; let at = 0; const size = Math.min(jobs.length, Math.max(1, Math.min(threads, availableParallelism() - 2)));
  await Promise.all(Array.from({ length: size }, () => new Promise((done, fail) => { const w = new Worker(new URL(import.meta.url), { argv }); const next = () => { if (at < jobs.length) { w.job = at; w.postMessage(jobs[at++]); } else { w.terminate(); done(); } }; w.on('message', r => { out[w.job] = r; next(); }); w.on('error', fail); next(); })));
  return out;
}
/** groups: { label: jobs }. Runs them all and hands back { label: results }, with earlier results from --into in front. */
async function run(groups) {
  const names = Object.keys(groups), all = await pool(names.flatMap(k => groups[k])), old = into && existsSync(into) ? JSON.parse(readFileSync(into, 'utf8')) : {}; let at = 0;
  for (const k of names) { old[k] = [...(old[k] ?? []), ...all.slice(at, at += groups[k].length)]; } if (into) writeFileSync(into, JSON.stringify(old)); return old;
}
const seeds = (k, extra, off = 0) => Array.from({ length: k }, (_, i) => ({ seed: seed0 + off + i, ...extra })), wins = l => l.filter(r => r.won).length;
if (!isMainThread) parentPort.on('message', j => parentPort.postMessage(play(j)));
else if (flags.has('sens')) {
  const F = [0.9, 1, 1.1], all = await run(Object.fromEntries(F.map(flow => ['x' + flow, seeds(n, { flow })]))); console.log(`flow   wins   plaza  kills  dark at wave 8 end   (skill ${skill}, same seeds for each)`);
  F.forEach(f => { const l = all['x' + f]; console.log(`x${f.toFixed(1)}   ${wins(l)}/${l.length} ${pct(wins(l) / l.length)}   ${pct(l.filter(r => r.bossInPlaza).length / l.length)}   ${mean(l.map(r => r.killed)).toFixed(0)}   ${f1(mean(l.map(r => r.ends[7]?.[0] ?? BLOCKS)))}`); });
} else if (flags.has('upgrades')) {
  const ks = words.length ? words : KINDS, rows = ks.flatMap(k => [0, 1].flatMap(p => [0, 1].map(c => [k, p, c]))), all = await run(Object.fromEntries(rows.map(force => [force.join(' '), seeds(n, { force })]))); console.log(`kind pick option       wins      score a minute in that kind   (same seeds for each)`);
  rows.forEach(([k, p, c]) => { const l = all[[k, p, c].join(' ')]; console.log(`${k.padEnd(6)} ${p + 1} ${UPGRADES[k][p][c].id.padEnd(10)} ${wins(l)}/${l.length} ${pct(wins(l) / l.length)}   ${(l.reduce((n, r) => n + r.seat.score[k], 0) / (l.reduce((n, r) => n + r.use.up[k], 0) || 1) * 600).toFixed(0)}`); });
} else {
  const all = await run({ ordinary: seeds(n, {}), expert: seeds(nx, { sk: 1 }, 1000) }), show = flags.has('brief') ? (_, r) => brief(r) : report;
  if (all.ordinary.length) show(`skill ${skill}, difficulty ${difficulty}`, all.ordinary); if (all.expert.length) show(`skill 1, difficulty ${difficulty}`, all.expert);
}
