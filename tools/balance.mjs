// Headless matches against the balance targets of docs/design/GDD.md. Always through the queue: node tools/heavy.mjs node tools/balance.mjs ...
// node tools/balance.mjs [matches=60] [skill=0.5] [difficulty=1] [firstSeed=1] [expertMatches=matches/2]
// the rules (all from outside, nothing in src changes):
//   --city tokyo                another map (block8 if left out); its own numbers are CITY in constants.js, --set CITY.tokyo.flow=0.9
//   --set WAVES.flow=1.1        try another value of a constant without editing it (repeatable)
//   --flat                      the director's factor stays at 1 however much is lost (WAVES.mood); gates that are down still draw less: --set WAVES.spent=1 for that
//   --foot                      nobody ever calls a heavy unit, nor jets or shells: what infantry can do alone (GDD C.25)
//   --quiet                     heavy units as usual, but nobody calls jets or shells (GDD C.30)
//   --seat 4=idle               who sits in one seat, 0 to 29 (repeatable): idle: a person who never touches anything; normal, expert: a computer player of that skill
//   --leave 1                   people follow the sign (GD-064): from every outer gate the next wave does not go for, so many of its seats (1 to 3, in turn) go to the nearest one it does go for, from the lull until that wave is over.
//                               --vs "--leave 1" and then --vs "--leave 2" with the same --append file: quiet gates broken, squads brought down by dogs, wins
//   --arsenal cn                all 30 seats have the equipment of one federation: cn (Asia), us (the Americas), ru (Europe), or mix, by turns, as it is anyway. Without --fed the rules know no difference between them
//   --fed                       the differences between the federations count (FED.live in src/shared/federations.js); --set FACTOR.us.hit=1.3 tries another factor
//   --skills                    the new abilities of the federations count (SKILL.live in src/shared/skill-data.js); --set SKILLS.wick.ru.cd=20 tries another figure
//   --eu-old                    the same, but Europe keeps its old ones: --skills --vs "--eu-old" says what its new ones are good for
//   --hard                      the high difficulty of src/shared/hard.js; --set HARD.flow=1.4 tries another figure. [difficulty] is something else: a factor on bodies, and its root on how many big ones there are and how strong the boss is
// comparing:
//   --vs "--flat"               every seed twice, as given and with these rule options on top: who wins only one way, and the difference
//   --compare a.jsonl b.jsonl   the same from two --append files, for rules that differ in the source; plays nothing
// long runs:
//   --append file.jsonl         every match goes into the file as it ends; the same command again plays only what is missing. Refused once the rules in src have changed
//   --minutes 9                 stop after so long, keep what is finished and exit with code 3: run it again (0: no limit). Without --append the matches go to .tmp/balance/
//   --jobs 4                    so many worker threads at most; they pause by themselves while the machine is over 88 % busy
//   --into file.json            older way: add these matches to the file and report on everything in it, without looking at rules or seeds
// the report:
//   --brief                     a few lines instead of the full report; on a map with several lines of defence two more: when each line first broke, was lost and was won back, and minute by minute how much of it stood open
//   --sens                      ordinary win rate with the horde 10 % thinner, as is, and 10 % thicker
//   --upgrades [anvil rain ..]  every upgrade pick: all units of a kind take option A, then option B
//   --help                      this text
// Exit codes: 0 done, 2 wrong options, 3 not finished, 4 the file was played with other rules.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism, cpus } from 'node:os';
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnFoe } from '../src/sim/foes.js';
import { createSim, loadOf, supportGap } from '../src/sim/index.js';
import { sight } from '../src/sim/weapons.js';
import { layoutOf, mapId, MAP_IDS } from '../src/shared/layout.js';
import * as K from '../src/shared/constants.js';
import * as H from '../src/shared/hard.js';

const { KINDS, MATCH, UPGRADES } = K, argv = process.argv.slice(2), ROOT = resolve(fileURLToPath(new URL('..', import.meta.url))), VERSION = 3, FEDS = existsSync(resolve(ROOT, 'src/shared/federations.js')) ? await import('../src/shared/federations.js') : null, TURNS = [...K.ARSENALS], NEW = existsSync(resolve(ROOT, 'src/shared/skill-data.js')) ? await import('../src/shared/skill-data.js') : null;       // VERSION: of what play() hands back; files of another one are not added to
const wrong = why => { console.error(`balance: ${why}\n\n${readFileSync(new URL(import.meta.url), 'utf8').split('\nimport ')[0].replace(/^\/\/ ?/gm, '')}`); process.exit(2); };
const SKILLS = { normal: K.BOTS.skillNormal, expert: K.BOTS.skillExpert, idle: K.BOTS.skillNormal }, RULES = ['set', 'flat', 'foot', 'quiet', 'fed', 'hard', 'skills', 'eu-old', 'arsenal', 'seat', 'leave'], VALUED = ['into', 'append', 'city', 'jobs', 'minutes', 'vs'], FLAGS = ['brief', 'sens', 'upgrades', 'help'];
/** Options are read strictly: what is not known is an error and never a number (GD-011). only: nothing but rule options, for --vs. */
function read(list, only = false) {
  const o = { nums: [], words: [], flags: new Set(), sets: [], seats: [], city: 'block8', jobs: 4, minutes: 9 };
  for (let i = 0; i < list.length; i++) {
    const a = list[i], k = a.startsWith('--') ? a.slice(2) : null, value = () => { if (i + 1 >= list.length || (list[i + 1].startsWith('--') && k !== 'vs')) wrong(`${a} needs a value`); return list[++i]; };
    if (only && !RULES.includes(k)) wrong(`--vs takes rule options only (${RULES.map(k => '--' + k).join(' ')}), not "${a}"`);
    if (k === 'set') { const v = value(), m = /^([A-Za-z]\w*(?:\.\w+)+)=(.+)$/.exec(v); try { JSON.parse(m[2]); } catch { wrong(`--set ${v}: write --set NAME.key=number`); } o.sets.push(v); }
    else if (k === 'seat') { const v = value(), m = /^(\d+)=(\w+)$/.exec(v); if (!m || +m[1] >= K.PLAYERS || !Object.hasOwn(SKILLS, m[2])) wrong(`--seat ${v}: a seat from 0 to ${K.PLAYERS - 1} and one of ${Object.keys(SKILLS).join(', ')}, as in --seat 4=idle`); o.seats = [...o.seats.filter(s => s.slot !== +m[1]), { slot: +m[1], who: m[2] }]; }
    else if (k === 'leave') { o.leave = +value(); if (![1, 2, 3].includes(o.leave)) wrong('--leave 1, 2 or 3: how many of the three seats of a gate'); }
    else if (k === 'arsenal') { o.arsenal = value(); if (o.arsenal !== 'mix' && !TURNS.includes(o.arsenal)) wrong(`--arsenal ${o.arsenal}: ${TURNS.join(', ')} or mix`); }
    else if (k === 'compare') { o.compare = [value(), value()]; }
    else if (VALUED.includes(k)) o[k] = value(); else if (RULES.includes(k) || FLAGS.includes(k)) o.flags.add(k); else if (k !== null) wrong(`no such option: ${a}`);
    else if (a !== '' && Number.isFinite(+a)) o.nums.push(+a); else if (KINDS.includes(a)) o.words.push(a); else wrong(`"${a}" is neither a number nor an option${mapId(a) ? `; a map is given as --city ${a}` : ''}`);
  }
  for (const k of ['jobs', 'minutes']) { o[k] = +o[k]; if (!(o[k] >= (k === 'jobs' ? 1 : 0))) wrong(`--${k} wants a number`); } if (o.nums.length > 5) wrong('more than five numbers'); if (o.words.length && !o.flags.has('upgrades')) wrong(`${o.words[0]}: kinds go with --upgrades`);
  const [n = 60, sk = 0.5, dif = 1, seed = 1, nx = 0] = o.nums; if (![n, nx, seed].every(v => Number.isInteger(v) && v >= 0) || sk < 0 || sk > 1 || !(dif > 0)) wrong(`${o.nums.join(' ')}: matches, skill (0 to 1), difficulty (above 0), first seed, expert matches`);
  if ((o.flags.has('skills') || o.flags.has('eu-old')) && !NEW?.SKILL) wrong('--skills, --eu-old: these sources have no new abilities yet (no src/shared/skill-data.js)');
  if (o.flags.has('fed') && !FEDS?.FED) wrong('--fed: these sources know nothing of federations yet (no src/shared/federations.js)');
  if (!mapId(o.city)) wrong(`no such map: ${o.city} (${MAP_IDS.join(', ')})`); if (o.append && o.into) wrong('--append or --into, not both'); if (o.vs !== undefined && (o.into || o.flags.has('sens') || o.flags.has('upgrades'))) wrong('--vs goes with a plain run, not with --into, --sens, --upgrades'); return o;
}
const opt = read(argv), { nums, words, flags, into, append, city } = opt; if (flags.has('help')) { console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\nimport ')[0].replace(/^\/\/ ?/gm, '')); process.exit(0); }
const [n = 60, skill = 0.5, difficulty = 1, seed0 = 1, nx = Math.round(n / 2)] = nums;
const L = layoutOf(city), { GATES } = L, BLOCKS = L.zones.length;
const setConst = (path, v) => { const ks = path.replace(/^CITY\.([a-z]+)\./, 'CITY.$1~1.').split('.').map(k => k.replace('~', '.')), last = ks.pop(); let o = { ...K, HARD: H.HARD, FACTOR: FEDS?.FACTOR, SKILLS: NEW?.SKILLS, HELP: NEW?.HELP, BRACE: NEW?.BRACE }; for (const k of ks) o = o?.[k]; if (!o || typeof o !== 'object' || (o[last] === undefined && ks[0] !== 'CITY')) wrong('no constant ' + path); o[last] = v; };
/** Two sets of rules at most: as given, and with what --vs puts on top. A worker thread plays by one of them all its life, for some things are worked out from the constants once and kept. */
const other = opt.vs === undefined ? null : read(opt.vs.split(/\s+/).filter(Boolean), true); if (other && !other.sets.length && !other.seats.length && !other.flags.size && !other.leave && !other.arsenal) wrong('--vs is empty'); const SIDES = [opt, ...(other ? [{ ...other, leave: other.leave ?? opt.leave, arsenal: other.arsenal ?? opt.arsenal, seats: [...opt.seats.filter(s => !other.seats.some(q => q.slot === s.slot)), ...other.seats] }] : [])];
const nameOf = (o, all = o) => [...['flat', 'foot', 'quiet', 'fed', 'hard', 'skills', 'eu-old'].filter(k => all.flags.has(k) || o.flags.has(k)), ...(all === o ? [] : all.sets), ...o.sets, ...o.seats.map(s => `seat ${s.slot} ${s.who}`), ...(o.leave ? [`leave ${o.leave}`] : []), ...((o.arsenal ?? 'mix') !== 'mix' ? [`all ${o.arsenal}`] : (all.arsenal ?? 'mix') !== 'mix' ? ['mix'] : [])].join(' ') || 'as is', NAMES = SIDES.map(o => nameOf(o, opt));
let PLAIN = null;       // WAVES as in the ordinary table, once the high difficulty is on
function obey(o) {
  for (const s of o.sets) { const k = s.indexOf('='); setConst(s.slice(0, k), JSON.parse(s.slice(k + 1))); } if (o.flags.has('flat')) K.WAVES.mood = [1, 1, 0];
  if (o.flags.has('foot')) for (const k in K.MERIT.price) K.MERIT.price[k] = 1e6; if (o.flags.has('foot') || o.flags.has('quiet')) K.SUPPORT.bots.on = false;
  if (o.arsenal) K.ARSENALS.splice(0, TURNS.length, ...TURNS.map(k => (o.arsenal === 'mix' ? k : o.arsenal))); if (o.flags.has('fed')) FEDS.FED.live = true; FEDS?.rebuild();
  if (o.flags.has('skills') || o.flags.has('eu-old')) { NEW.SKILL.live = true; NEW.SKILL.trial.ru = !o.flags.has('eu-old'); }
  if (o.flags.has('hard') && !PLAIN) { PLAIN = { ...K.WAVES }; const own = K.CITY[mapId(city)]; Object.assign(K.WAVES, H.hardWaves(K.WAVES, L.outer, own?.hot)); if (own?.hot) own.hot = K.WAVES.hot; Object.assign(K.ZONE, H.hardZone(K.ZONE)); }
}
const side = isMainThread ? 0 : workerData.side, seatsNow = SIDES[side].seats, leaving = SIDES[side].leave ?? 0; obey(side ? { ...SIDES[1], sets: [...opt.sets, ...other.sets], flags: new Set([...opt.flags, ...other.flags]) } : opt);       // all figures first, then what is worked out from them
const mean = a => a.reduce((s, v) => s + v, 0) / (a.length || 1), pct = v => (v * 100).toFixed(0) + '%', f1 = v => v.toFixed(1);
const inner = (x, z) => (L.lines ? Math.hypot(x - L.TOWER.x, z - L.TOWER.z) < 130 : Math.abs(x) < 110 && z > -110 && z < 100);       // the middle ring and inwards

/** The other cores are somebody else's: a thread stands still between two steps while the machine is too busy (pool() says so). Returns the milliseconds it stood. */
function rest() { const { go, me } = workerData, t = performance.now(); if (Atomics.load(go, me)) return 0; while (!Atomics.load(go, me)) Atomics.wait(go, me, 0, 1000); return performance.now() - t; }
/**
 * What the director makes of the table of waves, from outside: the factor of director.js weigh() and feed() worked out from the same state, and every body it wants to send, as it asks the sea for it (S.sea.settle).
 * t, mood, low, kill: by the wave that is running (0: before the first, 10: boss): steps, sum of the factor, steps at its floor, sum of what the dark adds to every bullet (HORDE.glare; it works for the players).
 * ask, base, came: bodies sent, what the table alone would have sent, and those who set out in the end (whoever was shot in the sea does not), by the wave they are for (9: the thin stream before the boss): they set out a whole wave ahead.
 */
function director(sim) {
  const S = sim.debug, s = sim.state, W = K.WAVES, col = () => new Array(11).fill(0), D = { t: col(), mood: col(), low: col(), kill: col(), ask: col(), base: col(), came: col() }, settle = S.sea.settle, now = () => (s.phase === 'boss' ? 10 : s.wave); let m = 1, at = 0, to = 0, sweep = 0; const fed = col();       // to: the wave whose bodies are being sent. The director goes through the gates once for the wave that is running, as long as it still sends, and once for the next one
  S.sea.settle = function (i, n) { if (i === 0) { to = s.phase === 'boss' ? 10 : sweep++ === 0 && s.wave > 0 && fed[s.wave] < W.surge / K.DT - 1 ? s.wave : s.wave + 1; fed[to]++; } const w = to, k = m * (s.gates[i].broken ? W.spent : 1); D.ask[w] += n; if (k > 0) D.base[w] += n / k; const r = settle.call(this, i, n); D.came[w] += r; return r; };
  return { D, factor: () => m,
    before() { sweep = 0; let lost = 0; s.gates.forEach((g, i) => { if (g.broken) lost += i < L.outer ? 0.6 / L.outer : K.LINES.weigh / (s.gates.length - L.outer); }); for (const z of s.zones) if (z.dark) lost += 0.8 / s.zones.length; m = Math.max(W.mood[1], W.mood[0] - lost * W.mood[2]); at = now(); D.t[at]++; D.mood[at] += m; if (m <= W.mood[1] + 1e-9 && W.mood[1] < W.mood[0]) D.low[at]++; },
    after() { D.kill[at] += 1 + (K.HORDE.glare ?? 0) * s.zones.reduce((n, z) => n + z.dark, 0) / s.zones.length; } };
}
/** Every kind of call: how many, merit paid, seconds on the field, bodies, damage to elites. Bombs and shells count for themselves, whatever the one who called them sits in. And what becomes of rain's rockets. */
function callsOf(sim) {
  const S = sim.debug, s = sim.state, C = {}, of = k => (C[k] ??= { n: 0, merit: 0, secs: 0, kills: 0, foe: 0 }), out = Object.fromEntries(Object.entries(K.SUPPORT.kinds).map(([k, o]) => [o.w, k])), R = { fired: 0, landed: 0, none: 0, sea: 0, kills: 0, blasts: 0 }, { hitFoe, hitFoes, wipe } = S; let last = null;
  S.hitFoe = (f, dmg, slot, w) => { const p = s.players[slot], was = p?.foeDmg; hitFoe(f, dmg, slot, w); if (p && p.foeDmg > was) of(out[w] ?? p.kind).foe += p.foeDmg - was; };
  S.wipe = (shapes, slot, w) => { const was = s.players[slot]?.foeDmg, n = wipe(shapes, slot, w); if (w === 'rocket') { last = { n, slot, was }; R.landed++; R.kills += n; if (S.sea.map.land[L.cellOf(shapes[0].x, shapes[0].z)]) R.sea++; } return n; };
  S.hitFoes = (...a) => { hitFoes(...a); if (last && a[4] === last.slot) { if (last.n <= 0.05 && s.players[last.slot]?.foeDmg === last.was) R.none++; } last = null; };
  // merit by what somebody is doing: a squad on foot by its errand (bots.job; 'person' for a seat that is no computer player), a driver by his vehicle, and everybody by the part he has in his squad once there are such parts (R6): name it in partOf and the lines appear
  const work = {}, partOf = p => p.role ?? null, spot = [], groups = p => [p.kind !== 'wick' ? p.kind : p.bot ? S.bots.job(p).type : 'person', ...(partOf(p) ? ['part ' + partOf(p)] : []), ...(p.kind === 'wick' && spot[p.slot] ? spot[p.slot] : [])], add = (p, i, n) => { for (const g of groups(p)) (work[g] ??= [0, 0, 0])[i] += n; }, earn = S.earn, full = { fleet: 0 }, no = {}, strikes = [], KS = Object.keys(K.MERIT.price);        // work: seconds, merit earned, merit paid for the work itself (barricades)
  // squads on foot once more by when and where: in a wave (the boss too), in a lull (S.calm: also the hush before the boss) or before the first; and in a wave by the barricade within 60 m, if any: an outer one under attack, a quiet one, or further in
  const when = () => (s.phase === 'muster' ? 'muster' : S.calm ? 'lull' : 'wave'), dead = { all: 0, wave: 0, lull: 0, seaWave: 0, seaLull: 0, before: new Array(11).fill(0) }, place = p => { const w = when(), l = ['when ' + w]; if (w !== 'wave') return l; let g = -1, m = 60; GATES.forEach((o, i) => { const d = Math.hypot(o.x - p.x, o.z - p.z); if (d < m) { m = d; g = i; } }); l.push('at ' + (g < 0 || g >= L.outer ? 'inside' : s.gates[g].hot ? 'hot' : 'quiet')); return l; };        // dead: bodies killed in all, and outside the wall, of those in the sea itself (not on an approach road); by the middle of the hit; before[w]: outside the wall in the pause right before wave w (10: the hush before the boss)
  for (const p of s.players) spot[p.slot] = place(p);
  S.earn = (p, n, w) => { const was = p.merit; earn(p, n, w); if (p.merit !== was) add(p, 1, p.merit - was); };
  const rides = (p, k) => !p.down && p.call !== 'wick' && (k ? p.kind === k || p.call === k : p.kind !== 'wick' || !!p.call);       // as in src/sim/supply.js
  return { C, R, work, full, no, strikes, dead, step() {
    for (const p of s.players) if (!p.down && p.kind === 'wick') spot[p.slot] = place(p);
    for (const p of s.players) if (!p.down) { add(p, 0, K.DT); if (p.kind !== 'wick') of(p.kind).secs += K.DT; }
    for (const k of KS) if (s.players.reduce((n, p) => n + rides(p, k), 0) >= K.CAPS[k]) full[k] = (full[k] ?? 0) + K.DT; if (s.players.reduce((n, p) => n + rides(p), 0) >= K.FLEET) full.fleet += K.DT; },
    event(e) {
      if (e.t === 'refused') no[`${e.kind} ${e.why}`] = (no[`${e.kind} ${e.why}`] ?? 0) + 1; else if (e.t === 'gateRepaired' && e.slot !== undefined) add(s.players[e.slot], 2, K.LINES.reseal); else if (e.t === 'post') add(s.players[e.slot], 2, K.LINES.post.price);
      if (e.t === 'kills') { dead.all += e.n; const c = L.cellOf(e.x, e.z), M = S.sea.map, w = when(), away = c < 0 || !M.home[c]; if (away && w !== 'wave') dead.before[s.phase === 'boss' ? 10 : s.wave + 1] += e.n; if (away && w !== 'muster') { dead[w] += e.n; if (M.land[c]) dead[w === 'lull' ? 'seaLull' : 'seaWave'] += e.n; } }
      if (e.t === 'support') { const o = K.SUPPORT.kinds[e.kind], F = S.field; let g = 0, m = 1e9; GATES.forEach((q, i) => { const d = Math.hypot(q.x - e.x, q.z - e.z); if (d < m) { m = d; g = i; } }); strikes.push({ k: e.kind, w: s.phase === 'boss' ? 10 : s.wave, down: s.gates[g].broken, there: e.kind === 'jets' ? F.mass(e.x, e.z, Math.sin(e.dir), Math.cos(e.dir), o.len, o.half) : F.count(e.x, e.z, o.spread), n: 0 }); }
      else if (e.t === 'kills' && out[e.w]) { const o = strikes.findLast(o => o.k === out[e.w]); if (o) o.n += e.n; }
      if (e.t === 'kind' && e.kind !== 'wick') { const c = of(e.kind); c.n++; c.merit += K.MERIT.price[e.kind]; } else if (e.t === 'support') { const c = of(e.kind); c.n++; c.merit += K.SUPPORT.kinds[e.kind].price; }
      else if (e.t === 'kills') { const p = s.players[e.slot]; if (out[e.w] || p) of(out[e.w] ?? p.kind).kills += e.n; } else if (e.t === 'shot' && e.w === 'rocket') R.fired++; else if (e.t === 'blast' && e.w === 'rocket') R.blasts++;
    } };
}
/** GD-064, from outside. The computer players know nothing of the sign the page gives for the next wave; with --leave those whose turn it is take their post at another gate, by the job they have been given (bots.job): supplies, lamps and calls stay their own business. quiet: outer gates the wave did not go for that broke; dogs: squads a dog brought down; sent: seats sent away; there, away: steps they were within 40 m of where they were sent, and all. */
function signs(sim) {
  const S = sim.debug, s = sim.state, Q = { quiet: 0, dogs: 0, sent: 0, there: 0, away: 0 }, to = new Map(), { hurt } = S, { cmd } = S.bots, D = K.FOES.dog, apart = (a, b) => Math.hypot(GATES[a].x - GATES[b].x, GATES[a].z - GATES[b].z); let hot = null, wave = 0;
  S.hurt = (p, dmg) => { const up = !p.down; hurt(p, dmg); if (up && p.down && D && Math.abs(dmg - D.unit * (K.UNITS[p.kind].hide ?? 1)) < 1e-9 && s.foes.some(f => f.type === 'dog' && f.state === 'pounce' && Math.hypot(f.x - p.x, f.z - p.z) < D.reach + 5)) Q.dogs++; };
  const post = p => { const g = to.get(p.slot), job = g === undefined || p.down ? null : S.bots.job(p); if (job?.type === 'gate') job.i = g; }; if (leaving) S.bots.cmd = p => { post(p); const c = cmd(p); post(p); return c; };
  return { Q, step() {
    if (hot && (s.phase === 'boss' || (s.phase === 'lull' && wave === s.wave))) { hot = null; for (const slot of to.keys()) { const p = s.players[slot], job = S.bots.job(p); if (job.type === 'gate') job.i = p.gate; } to.clear(); }       // first home, then the next lot
    if (s.phase === 'lull' && wave !== s.wave + 1) { const next = S.coming(); if (next) { wave = s.wave + 1; hot = [...next]; if (leaving) for (let g = 0; g < L.outer; g++) { if (hot.includes(g)) continue; const own = s.players.filter(p => p.gate === g && p.bot), goal = [...hot].sort((a, b) => apart(a, g) - apart(b, g))[0]; for (let i = 0; i < Math.min(leaving, own.length); i++) { to.set(own[(wave + i) % own.length].slot, goal); Q.sent++; } } } }
    for (const [slot, g] of to) { const p = s.players[slot]; if (!p.down) { Q.away++; if (Math.hypot(p.x - GATES[g].x, p.z - GATES[g].z) < 40) Q.there++; } } },
    event(e) { if (e.t === 'gateBreak' && hot && e.gate < L.outer && !hot.includes(e.gate)) Q.quiet++; } };
}
/** --hard: the big ones in squads. The director shows which gates a wave goes for (S.coming) in the very step it sends it on its way, so they are sent along from there. */
function squads(sim) {
  const S = sim.debug; let last = null, t = 0, list = [], draw = 1; const rand = () => (draw = draw * 48271 % 2147483647) / 2147483647; if (!PLAIN) return () => {}; draw = sim.state.seed * 7919 + 1;
  return () => { const next = S.coming(), s = sim.state; if (next && next !== last) { last = next; for (const o of list) spawnFoe(S, o.type, o.gate); t = 0; list = H.hardSquads(PLAIN, s.wave + 1, next, rand); } if (!list.length || (s.phase === 'muster' && s.phaseLen - s.phaseT > K.WAVES.first)) return; t += K.DT; while (list.length && list[0].at <= t) { const o = list.shift(); spawnFoe(S, o.type, o.gate); } };
}
/**
 * Where a match is lost (C-320). Who is behind a blow at a barricade or at the lighthouse is told by its size: every elite strikes with a figure of its own (FOES), what is left over is the crowd in the front row.
 * last, most: barricades broken by whose blow was the last, and by who had done the most to it since it was last whole. gate, tower: strength taken in all. life: big ones by kind: how many, seconds they lived, how many outlived the match.
 * fed: by federation: seats, seconds of the match, merit, score, seconds up, out of ammunition, under a tenth of it, calls. dark: seconds blocks were dark, all of them together. good: what each ability was good for, as src/sim/skill-log.js has written it down, by 'kind.federation id'; null: these rules keep no such log. skill: abilities used, by kind and federation, told by the clock that starts again.
 */
function reasons(sim) {
  const S = sim.debug, s = sim.state, F = K.FOES, R = { last: {}, most: {}, gate: {}, tower: {}, life: {}, fed: {}, skill: {}, dark: 0, breaks: [] }, inc = (o, k, n = 1) => { o[k] = (o[k] ?? 0) + n; }, { hitGate, hitTower, earn } = S, live = new Map(), cd = s.players.map(p => p.cd), by = s.gates.map(() => ({}));
  const blow = (key, more = {}) => { const m = new Map(); for (const [k, f] of Object.entries(F)) if (f[key]) m.set(f[key], k); for (const k in more) m.set(more[k], k); return m; }, atGate = blow('gate'), atTower = blow('tower', { limit: K.TOWER_HP * K.MATCH.burn * K.DT }); if (F.charger) atGate.set(F.charger.butt, 'charger');
  const fed = p => R.fed[p.arsenal] ??= { seats: 0, secs: 0, merit: 0, score: 0, up: 0, dry: 0, low: 0, calls: 0 };
  S.hitGate = (i, dmg) => {
    const g = s.gates[i], was = g.hp; if (g.broken || dmg <= 0) return hitGate(i, dmg); if (was >= g.maxHp - 1e-6) by[i] = {}; let who = atGate.get(dmg), walk = 0, run = 0; if (!who) for (const c of L.gateCells[i].front) { walk += S.field.walkers[c]; run += S.field.runners[c]; }
    hitGate(i, dmg); const n = was - g.hp, split = who ? [[who, n]] : [['walker', n * walk / (walk + run || 1)], ['runner', n * run / (walk + run || 1)]]; for (const [k, v] of split) if (v > 0) { inc(by[i], k, v); inc(R.gate, k, v); } who ??= run > walk ? 'runner' : 'walker';
    if (g.broken) { const top = Object.entries(by[i]).sort((a, b) => b[1] - a[1])[0]?.[0] ?? who; inc(R.last, who); inc(R.most, top); R.breaks.push([s.phase === 'boss' ? 10 : s.wave, i, who, top]); by[i] = {}; }
  };
  S.hitTower = dmg => { const was = s.tower.hp, k = atTower.get(dmg) ?? 'crowd'; hitTower(dmg); inc(R.tower, (k === 'boss' || k === 'siege') && S.boss ? S.boss.type : k, was - s.tower.hp); };       // the two of them strike the lighthouse with the same figure, and a map has only one
  S.earn = (p, n, work) => { const was = p.merit; earn(p, n, work); fed(p).merit += p.merit - was; };
  const gone = (o, left) => { const q = R.life[o.type] ??= { n: 0, secs: 0, left: 0 }; q.n++; q.secs += (s.tick - o.at) * K.DT; q.left += left; };
  return { R, step() {
    const here = new Set(); for (const f of s.foes) { here.add(f.id); if (!live.has(f.id)) live.set(f.id, { type: f.type, at: s.tick }); } for (const [id, o] of live) if (!here.has(id)) { gone(o, 0); live.delete(id); }
    for (const z of s.zones) R.dark += z.dark * K.DT; s.players.forEach((p, i) => { const o = fed(p), l = loadOf(p), rocket = p.kind === 'wick' || p.kind === 'rain'; o.secs += K.DT; if (p.cd > cd[i] + 1e-9) inc(R.skill, `${p.kind} ${p.arsenal}`); cd[i] = p.cd; if (p.down) return; o.up += K.DT; if (rocket ? l <= 0 : p.ammo < 1) o.dry += K.DT; if (l < 0.1) o.low += K.DT; });
  }, event(e) { if ((e.t === 'kind' && e.kind !== 'wick') || e.t === 'support') { const p = s.players[e.slot]; if (p) fed(p).calls++; } },
    end() { for (const o of live.values()) gone(o, 1); for (const p of s.players) { fed(p).seats++; fed(p).score += p.score; } R.good = S.skills?.log?.report?.() ?? null; return R; } };
}
function play({ seed, sk = skill, flow, force }) {
  const cpu0 = process.threadCpuUsage(); let stood = 0;
  const undo = []; const put = (o, k, v) => { undo.push([o, k, o[k]]); o[k] = v; };
  if (flow) put(K.WAVES, 'flow', K.WAVES.flow * flow);
  if (force) { const [kind, p, c] = force, o = UPGRADES[kind][p]; put(UPGRADES[kind], p, [o[c], o[c]]); }        // both cards the same = everybody takes it
  const sim = createSim({ seed, city, botSkill: seatsNow.length ? Array.from({ length: K.PLAYERS }, (_, i) => { const o = seatsNow.find(o => o.slot === i); return o ? SKILLS[o.who] : sk; }) : sk, difficulty }), s = sim.state, kills = new Float64Array(GATES.length), t0 = performance.now(), ends = [], lulls = [];
  let peak = 0, steps = 0, early = 0, fell = 0, back = 0, events = 0, worst = 0, bossT = 0, entry = null, bossAt = null, relitLull = 0, darkHalf = null, depotLost = 0, depotBack = 0;
  const kindly = () => Object.fromEntries(KINDS.map(k => [k, 0])), use = { up: kindly(), dry: kindly(), swap: kindly(), run: kindly(), trips: kindly(), far: kindly(), all: kindly(), wait: 0, served: 0, sight: 0, blocked: 0 }, was = s.players.map(p => ({ supply: 0, load: 0, got: false })), crates = new Set(L.depots.filter(d => !d.always).map(d => d.zone));
  const seat = { score: kindly(), foe: kindly(), calls: kindly(), first: [], out: { jets: 0, guns: 0, bodies: 0, own: 0 } }, had = s.players.map(() => ({ score: 0, foe: 0, calls: 0 }));
  for (const o of seatsNow) if (o.who === 'idle') sim.join(o.slot); const dir = director(sim), call = callsOf(sim), sign = signs(sim), why = reasons(sim), team = squads(sim), stand = GATES.map(() => 0), downs = GATES.map(() => 0);       // idle: joins and never sends a command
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
    if (s.tick % 10 === 0) stood += rest(); team(); dir.before(); const t = performance.now(); sim.step(); worst = Math.max(worst, performance.now() - t); steps++; dir.after(); call.step(); sign.step(); why.step(); s.gates.forEach((g, i) => { if (!g.broken) stand[i]++; }); watch(); const ev = sim.drainEvents(); events += ev.length;
    for (const e of ev) {
      call.event(e); sign.event(e); why.event(e); if (e.t === 'gateBreak') downs[e.gate]++;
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
  return { wall, turned: turned.filter(o => o.then !== null), use, heads, depotLost, depotBack, won: s.phase === 'dawn', wave: s.wave, time: s.time, bossT, ...s.stats, early, fell, peak, seat, kills: [...kills], ends, lulls, entry, bossAt, relitLull, darkHalf, darkEnd: dark(), tower: s.tower.hp / s.tower.maxHp, ms: (performance.now() - t0 - stood) / steps, worst, events: events / s.time,
    seed, dir: dir.D, calls: call.C, rockets: call.R, work: call.work, full: call.full, no: call.no, strikes: call.strikes, dead: call.dead, sign: sign.Q, why: why.end(), cpu: Object.values(process.threadCpuUsage(cpu0)).reduce((a, b) => a + b) / 1e6, seats: seatsNow.map(({ slot, who }) => { const p = s.players[slot]; return { slot, who, score: p.score, mid: sc[15], deaths: p.deaths, gate: p.gate, stood: stand[p.gate] / steps, downs: downs[p.gate] }; }) };
}
/** How many standard errors 95 % are, with k degrees of freedom (Student). */
const tail = k => [12.71, 4.3, 3.18, 2.78, 2.57][k - 1] ?? 1.96 + 2.5 / k;
/** 95 % interval of a share of k in n (Wilson). No win rate is printed without it. */
const wilson = (k, n) => { if (!n) return [0, 1]; const z = 1.96, p = k / n, d = 1 + z * z / n, m = (p + z * z / 2 / n) / d, h = z / d * Math.sqrt(p * (1 - p) / n + z * z / 4 / n / n); return [Math.max(0, m - h), Math.min(1, m + h)]; };
const rate = (k, n) => `${n ? pct(k / n) : '-'} (95 %: ${wilson(k, n).map(v => (v * 100).toFixed(0)).join('-')}, ${k} of ${n})`, won = l => rate(l.filter(r => r.won).length, l.length);
/** What else GD-064 and the trial of Europe's abilities (C-320) ask for, as a mean difference between the two ways a seed was played. */
const counts = (a, by) => [[r => r.sign?.quiet, 'outer gates broken that the wave did not go for'], [r => r.sign?.dogs, 'squads brought down by dogs'], [r => r.gatesBroken, 'barricades broken'], [r => r.why && r.why.dark / BLOCKS / r.time * 100, 'share of the time a block is dark, in %'], [r => r.deaths, 'units brought down']].map(([of, name]) => {
  const l = a.filter(r => by.has(r.seed)).map(r => [of(r), of(by.get(r.seed))]).filter(v => v.every(Number.isFinite)), A = mean(l.map(v => v[0])), B = mean(l.map(v => v[1])), n = l.length; if (!n || !(A + B)) return ''; const e = n < 2 ? NaN : tail(n - 1) * Math.sqrt(l.reduce((s, v) => s + (v[1] - v[0] - B + A) ** 2, 0) / (n - 1) / n); return `\n  ${name}: A ${A.toFixed(2)}, B ${B.toFixed(2)} a match${A ? ` (${B >= A ? '+' : ''}${((B / A - 1) * 100).toFixed(0)} %)` : ''}, B - A ${(B - A).toFixed(2)}${n > 1 ? ` (95 %: ${(B - A - e).toFixed(2)} to ${(B - A + e).toFixed(2)})` : ''}`;
}).join('');
/** The same seeds under two sets of rules. The interval of the difference is Agresti and Min's for pairs: half a match more in each of the four boxes. */
function pairs(a, b, names) {
  const by = new Map(b.map(r => [r.seed, r])), both = a.filter(r => by.has(r.seed)).map(r => [r.won, by.get(r.seed).won]), n = both.length, box = (x, y) => both.filter(p => p[0] === x && p[1] === y).length, A = box(true, false), B = box(false, true), m = n + 2, d = (B - A) / m, h = 1.96 * Math.sqrt(Math.max(0, (A + B + 1) / m - d * d) / m), s = v => (v > 0 ? '+' : '') + (v * 100).toFixed(0), [a0, a1] = wilson(both.filter(p => p[0]).length, n), [b0, b1] = wilson(both.filter(p => p[1]).length, n), apart = a1 < b0 || b1 < a0;
  if (!n) return 'no seed was played both ways yet'; return `${n} seeds both ways: both win ${box(true, true)}, only A wins ${A}, only B wins ${B}, both lose ${box(false, false)}\n  A ${names[0]}: ${rate(both.filter(p => p[0]).length, n)}\n  B ${names[1]}: ${rate(both.filter(p => p[1]).length, n)}\n  B - A: ${s((B - A) / n)} points (95 %: ${s(Math.max(-1, d - h))} to ${s(Math.min(1, d + h))})${d - h < 0 && d + h > 0 ? ', zero is inside: no difference shown' : ', zero is outside: there is a difference'}\n  the intervals of A and B ${apart ? 'do not overlap' : 'overlap'} (the line above is the sharper test: it knows that the seeds are the same)${counts(a, by)}`;
}
/** Three lines about the director, then what a match costs and how the marked seats did. */
function extras(runs) {
  const W = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], sum = (k, w) => runs.reduce((n, r) => n + r.dir[k][w], 0), row = (f, l = W) => l.map(w => { const v = f(w); return Number.isFinite(v) ? v.toFixed(2).padStart(6) : '     -'; }).join(''), of = (a, b) => w => sum(a, w) / sum(b, w), all = k => W.reduce((n, w) => n + sum(k, w), 0), fixed = !(K.WAVES.mood[1] < K.WAVES.mood[0]);
  const late = runs.filter(r => r.wave >= 6).map(r => [6, 7, 8].reduce((n, w) => n + r.dir.mood[w], 0) / [6, 7, 8].reduce((n, w) => n + r.dir.t[w], 0)), cost = runs.map(r => r.cpu), out = [];
  out.push(`director's factor, wave 1-8, boss ${row(w => of('mood', 't')(w), [1, 2, 3, 4, 5, 6, 7, 8, 10])}   (while that wave runs; waves 6-8 at 0.8 or more in ${late.length ? `${late.filter(v => v >= 0.8).length} of ${late.length}` : 'none'} matches)`);
  out.push(`  at its floor of ${K.WAVES.mood[1]}             ${fixed ? 'the factor is fixed' : `${pct(all('low') / all('t'))} of the time, by wave ${[1, 2, 3, 4, 5, 6, 7, 8, 10].map(w => (sum('t', w) ? pct(of('low', 't')(w)) : '-')).join(' ')}`}`);
  out.push(`  sent, share of the table      ${row(of('ask', 'base'), [1, 2, 3, 4, 5, 6, 7, 8, 10])}   (factor x ${K.WAVES.spent} at gates that are down, for the horde of that wave; ${pct(all('ask') / all('base'))} in all)\n  bullets kill, dark blocks     ${row(w => of('kill', 't')(w), [1, 2, 3, 4, 5, 6, 7, 8, 10])}   (HORDE.glare, in our favour; with it the match weighs ${pct(all('ask') / all('base') / (all('kill') / all('t')))} of the table)`);
  out.push(`  sent a match, bodies          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(w => (sum('ask', w) / runs.length).toFixed(0).padStart(6)).join('')}   (for wave 1-8, the thin stream after it, the boss: ${(all('ask') / runs.length).toFixed(0)} in all)\n  of whom set out              ${W.map(w => (sum('came', w) / runs.length).toFixed(0).padStart(6)).join('')}   (the rest had been shot in the sea outside the wall)`);
  // GD-054. Every match gives one share a wave; the interval is that of their mean
  const spread = f => [1, 2, 3, 4, 5, 6, 7, 8, 10].map(w => { const l = runs.filter(r => r.dir.ask[w] > 0 && (w === 10 ? r.bossGate >= 0 : r.wave >= w)).map(r => f(r, w)), m = mean(l), k = l.length - 1; if (!l.length) return '-'; if (!k) return pct(m); const e = tail(k) * Math.sqrt(l.reduce((n, v) => n + (v - m) ** 2, 0) / k / (k + 1)); return `${pct(m)} (${(Math.max(0, m - e) * 100).toFixed(0)}-${((m + e) * 100).toFixed(0)})`; }).join('  ');
  out.push(`  gone before it set out        ${spread((r, w) => 1 - r.dir.came[w] / r.dir.ask[w])}   (share of wave 1-8, boss, with 95 % interval: shot in the sea and taken off what was to come)\n  shot outside in the pause     ${spread((r, w) => r.dead.before[w] / r.dir.ask[w])}   (before that wave was called, sea and approach roads, against all that is sent for it)`);
  const Q = k => runs.reduce((n, r) => n + r.sign[k], 0); out.push(`outer gates the wave did not go for broke ${f1(Q('quiet') / runs.length)} times a match (waves 2-8), dogs brought down ${f1(Q('dogs') / runs.length)} squads${Q('sent') ? `; ${f1(Q('sent') / runs.length)} seats a match were sent to a gate under attack and stood within 40 m of it ${pct(Q('there') / Q('away'))} of the time` : ''}`);
  const lost = runs.filter(r => !r.won), boss = lost.filter(r => r.bossGate >= 0); out.push(`lost in wave 1-8, with the boss ${[1, 2, 3, 4, 5, 6, 7, 8].map(w => lost.filter(r => r.bossGate < 0 && r.wave === w).length).join(' ')}, ${boss.length}   (${boss.filter(r => !r.bossInPlaza).length} of those ${boss.length} before it reached the plaza)`);
  out.push(`thread seconds a match          ${f1(mean(cost))} (${f1(Math.min(...cost))}-${f1(Math.max(...cost))})${runs.length <= 12 ? ': ' + cost.map(f1).join(' ') : ''}`);
  for (const o of runs[0]?.seats ?? []) { const l = runs.map(r => r.seats.find(q => q.slot === o.slot)).filter(Boolean), a = k => mean(l.map(q => q[k])); out.push(`seat ${o.slot} (${o.who})`.padEnd(32) + `score ${a('score').toFixed(0)}, ${mean(l.map(q => q.score / q.mid)).toFixed(2)} of the median; deaths ${f1(a('deaths'))}; its own gate stood ${pct(a('stood'))} of the time, broke ${f1(a('downs'))} times`); }
  return out;
}
/** One line for each kind of call: is it worth its price. Bodies as the rules count them (the page shows three for one). */
function callRows(runs) {
  const sum = f => runs.reduce((n, r) => n + f(r), 0), N = runs.length, col = (v, w = 9, d = 0) => (Number.isFinite(v) ? v.toFixed(d) : '-').padStart(w), R = k => sum(r => r.rockets[k]), rains = sum(r => r.calls.rain?.n ?? 0);
  return [`a call          a match  seconds   bodies  per merit  elite damage`, ...['mule', 'herd', 'owl', 'anvil', 'rain', ...Object.keys(K.SUPPORT.kinds)].map(k => { const c = key => sum(r => r.calls[k]?.[key] ?? 0), n = c('n'); return `  ${k.padEnd(12)}${col(n / N, 9, 1)}${k in K.MERIT.price ? col(c('secs') / n) : '        -'}${col(c('kills') / n)}${col(c('kills') / c('merit'), 11, 2)}${col(c('foe') / n, 14)}`; }),
    `  rain's rockets: ${f1(R('fired') / N)} a match, ${f1(R('fired') / rains)} a call; ${pct((R('blasts') - R('landed')) / R('blasts'))} met a house on the way, ${pct(R('none') / R('landed'))} of those that landed hit nobody (${R('none')} of ${R('landed')}), ${f1(R('kills') / R('landed'))} bodies each; ${pct(R('sea') / R('landed'))} came down outside the wall`];
}
/** What merit a second comes to by errand, by vehicle and (once there are any) by part in the squad; how often there was no room for a vehicle; and what a strike does, by when it is called. */
function workRows(runs) {
  const T = {}, F = {}, no = {}, S = {}, N = runs.length, time = runs.reduce((n, r) => n + r.time, 0); for (const r of runs) { for (const k in r.work) r.work[k].forEach((v, i) => { (T[k] ??= [0, 0, 0])[i] += v; }); for (const k in r.full) F[k] = (F[k] ?? 0) + r.full[k]; for (const k in r.no) no[k] = (no[k] ?? 0) + r.no[k]; for (const o of r.strikes) { const q = S[o.k] ??= [0, 1, 2].map(() => ({ n: 0, dead: 0, there: 0, down: 0 })), c = q[o.w === 10 ? 2 : o.w >= 7 ? 1 : 0]; c.n++; c.dead += o.n; c.there += o.there; c.down += o.down; } }
  const cars = Object.keys(K.MERIT.price), parts = Object.keys(T).filter(k => k.startsWith('part ')), foot = Object.keys(T).filter(k => !cars.includes(k) && !k.includes(' ')).sort((a, b) => T[b][0] - T[a][0]), feet = foot.reduce((a, k) => a.map((v, i) => v + T[k][i]), [0, 0, 0]), per = ([s, e, p]) => ((e - p) / s).toFixed(2), list = ks => ks.map(k => `${k.replace('part ', '')} ${per(T[k])} (${pct(T[k][0] / feet[0])})`).join(', ');
  const got = k => (T[k] ? (T[k][1] / T[k][0]).toFixed(2) : '-'), dead = k => runs.reduce((n, r) => n + r.dead[k], 0), of = k => (dead(k) / dead('all') * 100).toFixed(1) + '%';
  return [`merit a second on foot ${per(feet)}: ${list(foot)}   (share of the time on foot; what barricades cost is taken off${T.seal ? `, without that seal ${(T.seal[1] / T.seal[0]).toFixed(2)}` : ''})`, ...(parts.length ? [`  by part in the squad: ${list(parts)}`] : []), `  earned on foot in waves ${got('when wave')}, in lulls ${got('when lull')}, before the first wave ${got('when muster')}; in waves at a gate under attack ${got('at hot')}, at a quiet one ${got('at quiet')}, further in ${got('at inside')}`,
    `killed outside the wall, share of all kills: in waves ${of('wave')} (in the sea ${of('seaWave')}), in lulls ${of('lull')} (in the sea ${of('seaLull')})`, `  while driving: ${cars.filter(k => T[k]).map(k => `${k} ${per(T[k])}`).join(', ')}`,
    `no room left, share of the time: all vehicles (${K.FLEET}) ${pct(F.fleet / time)}, ${cars.map(k => `${k} (${K.CAPS[k]}) ${pct((F[k] ?? 0) / time)}`).join(', ')}; calls refused a match: ${Object.entries(no).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${f1(v / N)}`).join(', ') || 'none'}`,
    ...Object.keys(K.SUPPORT.kinds).filter(k => S[k]).map(k => `  ${k}, bodies a call by wave: ${['up to 6', '7-8', 'boss'].map((w, i) => { const c = S[k][i]; return `${w}: ${c.n ? `${(c.dead / c.n).toFixed(0)} (${c.n} calls, ${(c.there / c.n).toFixed(0)} stood there when it was called, gate down ${pct(c.down / c.n)})` : '-'}`; }).join('; ')}`)];
}
/** Where it is lost, and what the three federations make of it. */
const FOE = { walker: 'walkers', runner: 'runners', brute: 'brutes', charger: 'chargers', spitter: 'spitters', dog: 'dogs', boss: 'boss', siege: 'siege beast', crowd: 'crowd at its foot', limit: 'time limit' };
function whyRows(runs) {
  const N = runs.length, lost = runs.filter(r => !r.won), add = (l, f) => { const o = {}; for (const r of l) for (const [k, v] of Object.entries(f(r))) o[k] = (o[k] ?? 0) + v; return o; }, sum = o => Object.values(o).reduce((a, b) => a + b, 0), shares = o => { const all = sum(o); return Object.entries(o).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${FOE[k] ?? k} ${pct(v / all)}`).join(', ') || 'none'; };
  const two = f => `${shares(add(runs, f))}${lost.length && lost.length < N ? `   lost matches: ${shares(add(lost, f))}` : ''}`, fed = {}, out = []; for (const r of runs) for (const [a, o] of Object.entries(r.why.fed)) { const q = fed[a] ??= {}; for (const k in o) q[k] = (q[k] ?? 0) + o[k]; }
  out.push(`barricades broken, ${f1(sum(add(runs, r => r.why.last)) / N)} a match: last blow   ${two(r => r.why.last)}`, `  who had done most to them     ${two(r => r.why.most)}`, `  strength taken, all of them   ${two(r => r.why.gate)}`, `  the lighthouse was hurt by    ${two(r => r.why.tower)}`);
  const life = {}; for (const r of runs) for (const [k, o] of Object.entries(r.why.life)) { const q = life[k] ??= { n: 0, secs: 0, left: 0 }; for (const v in q) q[v] += o[v]; } out.push(`big ones, seconds they live     ${Object.entries(life).map(([k, o]) => `${FOE[k]} ${(o.secs / o.n).toFixed(0)} (${f1(o.n / N)} a match, ${pct(o.left / o.n)} outlived it)`).join(', ') || 'none'}`);
  const F = Object.entries(fed), all = k => F.reduce((n, [, o]) => n + o[k], 0), rate = F.map(([, o]) => o.merit / o.secs * 60); out.push(`out of ammunition               ${pct(all('dry') / all('up'))} of the time units are up, under a tenth ${pct(all('low') / all('up'))}`);
  out.push(`by federation                   ${F.map(([a, o], i) => `${a}: merit a minute ${f1(rate[i])}, score ${f1(o.score / o.secs * 60)}, empty ${pct(o.dry / o.up)}, under a tenth ${pct(o.low / o.up)}, calls a seat ${(o.calls / o.seats).toFixed(2)}`).join('; ')}${F.length > 1 ? `   merit: most over least +${((Math.max(...rate) / Math.min(...rate) - 1) * 100).toFixed(0)} %` : ''}`);
  const calls = Object.fromEntries([...Object.keys(K.MERIT.price), ...Object.keys(K.SUPPORT.kinds)].map(k => [k, runs.reduce((n, r) => n + (k in K.MERIT.price ? r.seat.calls[k] : r.seat.out[k]), 0)])), cars = sum(Object.fromEntries(Object.keys(K.MERIT.price).map(k => [k, calls[k]]))); out.push(`share of all units called in    ${Object.keys(K.MERIT.price).map(k => `${k} ${pct(calls[k] / (cars || 1))}`).join(', ')}   (${f1(cars / N)} a match; besides ${Object.keys(K.SUPPORT.kinds).map(k => `${k} ${f1(calls[k] / N)}`).join(', ')})`);
  const used = add(runs, r => r.why.skill), sides = [...new Set(Object.keys(used).map(k => k.split(' ')[1]))].sort(); out.push(`abilities used a match          ${KINDS.map(k => { const per = sides.map(a => used[`${k} ${a}`] ?? 0), up = runs.reduce((n, r) => n + r.use.up[k], 0) * K.DT / 60; return `${k} ${f1(sum(per) / N)} (${up ? (sum(per) / up).toFixed(2) : '-'} a minute; ${sides.map((a, i) => `${a} ${f1(per[i] / N)}`).join(' ')}; in ${pct(runs.filter(r => sides.some(a => r.why.skill[`${k} ${a}`])).length / N)} of matches)`; }).join(', ')}`);
  out.push(...goodRows(runs)); return out;
}
/** What each ability is good for: uses a match, how many of them did nobody any good, and what one use brings. Numbers of the log that are 0 in every use are left out. */
const GOOD = { kills: 'bodies', foeDmg: 'elite damage', elites: 'elites killed', repair: 'barricade strength mended', lamp: 'of a lamp', lit: 'lamps lit', heal: 'health given to others', slowed: 'bodies slowed', slowTime: 'body-seconds slow', slowFoes: 'elites slowed', more: 'bodies beyond the main gun', moreFoe: 'elite damage beyond the main gun' };
function goodRows(runs) {
  const l = runs.filter(r => r.why.good), T = {}; for (const r of l) for (const [k, o] of Object.entries(r.why.good)) { const q = T[k] ??= { in: 0 }; q.in++; for (const f in o) q[f] = (q[f] ?? 0) + o[f]; } const head = 'what abilities are good for      '; if (!Object.keys(T).length) return [head + 'no data (nothing in these rules keeps a log: src/sim/skill-log.js)'];
  return [head + 'uses a match, matches with it, wanted, to no use, what one use brings', ...Object.entries(T).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, o]) => { const old = k.endsWith(' old'); return `  ${k.padEnd(22)}${f1(o.uses / l.length).padStart(7)} ${pct(o.in / l.length).padStart(5)} ${(old ? '-' : pct(o.needed / o.uses)).padStart(5)} ${(old ? '-' : pct(o.idle / o.uses)).padStart(5)}  ${old ? 'no data (an old one, only its use is counted)' : Object.keys(o).filter(f => !['in', 'uses', 'needed', 'idle'].includes(f) && o[f] > 0).map(f => { const v = o[f] / o.uses; return `${GOOD[f] ?? f} ${v.toFixed(v < 10 ? 2 : 0)}`; }).join(', ') || 'nothing'}`; })];
}
/** One line per run of the script, for trying many values. */
function brief(runs) {
  const sh = (f, l = runs) => pct(l.filter(f).length / (l.length || 1)), a = (k, l = runs) => mean(l.map(r => r[k])), w = runs.filter(r => r.won), lo = runs.filter(r => !r.won), p = runs.filter(r => r.bossInPlaza), t = (k, i) => [...Array(8).keys()].map(q => f1(mean(runs.map(r => r[k][q]?.[i]).filter(v => v !== undefined)))).join(' ');
  const u = usage(runs);
  console.log(`win ${won(runs)} | break ${sh(r => r.early)} n${f1(a('early'))} rebuilt ${f1(a('gatesRebuilt'))} fell ${sh(r => r.fell)} | lost ${f1(a("zonesLost"))} relit ${f1(a("zonesLit"))} (lull ${f1(a("relitLull"))}) | lit at dawn ${pct(1 - a('darkEnd', w) / BLOCKS)} dark when lost ${pct(a('darkEnd', lo) / BLOCKS)} | plaza ${sh(r => r.bossInPlaza)} survives ${sh(r => r.won, p)} bossHp ${pct(mean(p.map(r => r.entry.hp)))} tower ${pct(mean(p.map(r => r.entry.tower)))} limit ${sh(r => r.bossT >= MATCH.bossMax)} early loss ${sh(r => r.bossGate < 0)}\n   ${seats(runs).join(' | ')}\n   peak ${a('peak').toFixed(0)} | kills ${(a('killed') / 1000).toFixed(1)}k | ${f1(a('time') / 60)} min boss ${a('bossT').toFixed(0)} s\n   dark ${t('ends', 0)} -> ${t('lulls', 0)}   open ${t('ends', 1)} -> ${t('lulls', 1)}
   trips ${u('trips', f1)} | dry ${u('dry')} | beyond 100 m ${u('far')} | depots ${f1(a('depotLost'))}/${f1(a('depotBack'))}`); for (const l of [...lineup(runs), ...whyRows(runs), ...extras(runs)]) console.log('   ' + l);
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
  const sum = f => runs.reduce((n, r) => n + f(r), 0), H = ['mule', 'herd', 'owl', 'anvil', 'rain'], calls = k => sum(r => r.seat.calls[k]) || 1, per = f => H.map(k => (sum(r => f(r, k)) / calls(k)).toFixed(0)).join('/'), all = sum(r => r.killed) || 1, first = runs.flatMap(r => r.seat.first).sort((a, b) => a - b), late = r => r.seat.first.length;
  return [`calls a head ${(sum(r => H.reduce((n, k) => n + r.seat.calls[k], 0)) / 30 / runs.length).toFixed(2)} (mule/herd/owl/anvil/rain a match ${H.map(k => (sum(r => r.seat.calls[k]) / runs.length).toFixed(0)).join('/')}), first at ${(first[Math.floor(first.length * 0.1)] ?? 0).toFixed(0)}/${(first[first.length >> 1] ?? 0).toFixed(0)}/${(first[Math.floor(first.length * 0.9)] ?? 0).toFixed(0)} s (10/50/90 %), ${f1(30 - sum(late) / runs.length)} never`,
    `bodies a call ${per((r, k) => r.use.all[k])}, elite damage a call ${per((r, k) => r.seat.foe[k])}, seconds a call ${per((r, k) => r.use.up[k] / 10)}`, `kills by heavies ${pct(sum(r => H.reduce((n, k) => n + r.use.all[k], 0)) / all)} (${H.map(k => pct(sum(r => r.use.all[k]) / all)).join('/')})`,
    `score a minute wick/mule/herd/owl/anvil/rain ${['wick', ...H].map(k => (sum(r => r.seat.score[k]) / (sum(r => r.use.up[k]) || 1) * 600).toFixed(0)).join('/')}`, `person's score p10/median/p90 ${['p10', 'mid', 'p90'].map(k => (sum(r => r.seat[k]) / runs.length).toFixed(0)).join('/')}, jets/shells a match ${['jets', 'guns'].map(k => f1(sum(r => r.seat.out[k]) / runs.length)).join('/')}, ${pct(sum(r => r.seat.out.bodies) / all)} of the kills, ${f1(sum(r => r.seat.out.own) / runs.length)} of ours under them, deaths ${(sum(r => r.seat.deaths) / runs.length).toFixed(2)}, merit left ${(sum(r => r.seat.unspent) / runs.length).toFixed(0)}`];
}
/** Per kind: trips per unit, or shares of the time on its wheels / of its kills. */
function usage(runs) {
  const sum = (k, key) => runs.reduce((n, r) => n + r.use[key][k], 0), heads = k => runs.reduce((n, r) => n + r.heads[k], 0) || 1;
  return (key, f = pct) => KINDS.map(k => (key === 'trips' ? (k === 'wick' ? f(sum(k, key) / heads(k)) : '-') : f(sum(k, key) / (sum(k, key === 'far' ? 'all' : 'up') || 1)))).join(' ');
}
function report(name, runs) {
  const share = (f, l = runs) => pct(l.filter(f).length / (l.length || 1)), avg = (k, l = runs) => mean(l.map(r => r[k])), boss = runs.filter(r => r.bossGate >= 0), inP = runs.filter(r => r.bossInPlaza), wins = runs.filter(r => r.won), lost = runs.filter(r => !r.won);
  const row = (k, i) => [0, 1, 2, 3, 4, 5, 6, 7].map(w => { const l = runs.map(r => r[k][w]?.[i]).filter(v => v !== undefined); return l.length ? f1(mean(l)).padStart(5) : '    -'; }).join('');
  console.log(`\n== ${name}: ${runs.length} matches`);
  console.log(`win rate                        ${won(runs)}`);
  console.log(`a barricade breaks              ${share(r => r.early > 0)}   (before the boss phase; mean ${f1(avg('early'))} per match then, ${f1(avg('gatesBroken'))} in the whole match, ${f1(avg('gatesRebuilt'))} rebuilt)`);
  console.log(`falls back to the middle ring   ${share(r => r.fell)}`);
  console.log(`zones lost / relit              ${f1(avg('zonesLost'))} / ${f1(avg('zonesLit'))}   (${f1(avg('relitLull'))} of them in lulls)`);
  console.log(`wave                            ${[1, 2, 3, 4, 5, 6, 7, 8].map(w => String(w).padStart(5)).join('')}`);
  console.log(`  dark zones at wave end        ${row('ends', 0)}`);
  console.log(`  dark zones at lull end        ${row('lulls', 0).slice(5)}     (= when the next wave is called)`);
  console.log(`  open gates at wave end        ${row('ends', 1)}`);
  console.log(`  open gates at lull end        ${row('lulls', 1).slice(5)}`);
  console.log(`lit at the end                  won ${pct(1 - avg('darkEnd', wins) / BLOCKS)} (40-70% in ${share(r => r.darkEnd <= BLOCKS * 0.6 && r.darkEnd >= BLOCKS * 0.3, wins)} of wins)   lost: dark ${pct(avg('darkEnd', lost) / BLOCKS)}, already ${pct(avg('darkHalf', lost) / BLOCKS)} when the lighthouse fell under half`);
  console.log(`boss walks into the plaza       ${share(r => r.bossInPlaza)}   (boss phase reached ${share(r => r.bossGate >= 0)}, mean length ${f1(mean(boss.map(r => r.bossT)))} s; killed on the way in ${share(r => r.won && !r.bossInPlaza)})`);
  console.log(`  lighthouse survives that      ${share(r => r.won, inP)}   (on entry: boss hp ${pct(mean(inP.map(r => r.entry.hp)))}, lighthouse ${pct(mean(inP.map(r => r.entry.tower)))}, ${f1(mean(inP.map(r => r.entry.t)))} s in; at boss call lighthouse ${pct(mean(boss.map(r => r.bossAt)))})`);
  console.log(`  decided by the time limit     ${share(r => r.bossT >= MATCH.bossMax)}`);
  for (const l of [...lineup(runs), ...seats(runs), ...whyRows(runs), ...callRows(runs), ...workRows(runs), ...extras(runs)]) console.log(l);
  const u = usage(runs), tot = k => runs.reduce((n, r) => n + r.use[k], 0);
  console.log(`                                ${KINDS.join(' ')}`);
  console.log(`resupplies per unit             ${u('trips', f1)}   (waiting for a bay: ${pct(tot('wait') / (tot('wait') + tot('served')))} of the time at depots)`);
  console.log(`time out of ammunition          ${u('dry')}   sprinting ${u('run')}`);
  console.log(`kills beyond 100 m              ${u('far')}   tank's line of sight blocked ${pct(tot('blocked') / (tot('blocked') + tot('sight')))}`);
  console.log(`forward depots lost / regained  ${f1(avg('depotLost'))} / ${f1(avg('depotBack'))}`);
  console.log(`bodies stopped near each gate   ${GATES.map((g, i) => mean(runs.map(r => r.kills[i])).toFixed(0)).join(' ')}   (quietest gate in any match: ${Math.min(...runs.map(r => Math.min(...r.kills))).toFixed(0)})`);
  console.log(`total kills                     ${avg('killed').toFixed(0)}   (min ${Math.min(...runs.map(r => r.killed)).toFixed(0)}, max ${Math.max(...runs.map(r => r.killed)).toFixed(0)})   peak on the field ${avg('peak').toFixed(0)}`);
  console.log(`length                          ${f1(avg('time') / 60)} min (${f1(Math.min(...runs.map(r => r.time)) / 60)}-${f1(Math.max(...runs.map(r => r.time)) / 60)})   lost in wave: ${lost.map(r => (r.bossGate >= 0 ? 'B' : r.wave)).join('')}`);
  console.log(`step                            ${avg('ms').toFixed(3)} ms mean, ${Math.max(...runs.map(r => r.worst)).toFixed(1)} ms worst   ${avg('events').toFixed(0)} events/s`);
}
/** What the rules are at this moment: everything src/sim and src/shared bring in, without comments and blanks, so that a remark added there does not end a long run. */
async function fingerprint() {
  const { build } = await import('esbuild'), o = await build({ stdin: { contents: "export * from './src/sim/index.js'; export * from './src/shared/constants.js';" + (SIDES.some(o => o.flags.has('hard')) ? " export * from './src/shared/hard.js';" : ''), resolveDir: ROOT }, bundle: true, write: false, format: 'esm', platform: 'neutral', minifyWhitespace: true, legalComments: 'none', logLevel: 'silent' });
  return createHash('sha256').update(o.outputFiles[0].text).digest('hex').slice(0, 16);
}
/** A file of --append: a first line about the rules, then one line a match, written the moment it ends. A last line cut short by a crash is dropped; anything else that cannot be read is an error. */
const HEAD = code => ({ balance: VERSION, rules: code, city: mapId(city), skill, difficulty }), refuse = why => { console.error('balance: ' + why); process.exit(4); };
function load(file) {
  const raw = readFileSync(file, 'utf8'), lines = raw.split('\n'), tail = lines.pop(), rows = []; let head = null;
  lines.forEach((l, i) => { try { const o = JSON.parse(l); if (i) rows.push(o); else head = o; } catch { refuse(`${file}: line ${i + 1} cannot be read`); } }); if (raw && !(head?.balance)) refuse(`${file} is not a file of --append`);
  if (tail) writeFileSync(file, lines.map(l => l + '\n').join('')); const seen = new Set(); return { head, rows: rows.filter(o => { const k = o.k + '|' + o.seed; return !seen.has(k) && seen.add(k); }) };
}
function open(file, code) {
  const want = HEAD(code); if (!existsSync(file) || !readFileSync(file, 'utf8').includes('\n')) { mkdirSync(dirname(resolve(file)), { recursive: true }); writeFileSync(file, JSON.stringify(want) + '\n'); return []; }
  const { head, rows } = load(file); for (const k of Object.keys(want)) if (head[k] !== want[k]) refuse(`${file} was played with ${k === 'balance' ? 'an older version of this tool' : k === 'rules' ? `other rules (${head.rules}, now ${want.rules}): src/sim or src/shared has changed since` : `${k} ${head[k]}, not ${want[k]}`}. Nothing was played; take a new file.`); return rows;
}
// Matches are independent, so they are dealt out to worker threads. Step times are measured with all of them busy: an upper bound.
const LIMIT = [80, 88], ticks = () => cpus().reduce((a, c) => { const s = c.times, all = s.user + s.nice + s.sys + s.idle + s.irq; return [a[0] + all - s.idle, a[1] + all]; }, [0, 0]);       // the owner's limit is 90 % for the whole machine: over the second figure one thread fewer, under the first one more
let was = ticks(); const busy = () => { const v = ticks(), l = 100 * (v[0] - was[0]) / Math.max(1, v[1] - was[1]); was = v; return process.env.BALANCE_LOAD ? +process.env.BALANCE_LOAD : l; };       // BALANCE_LOAD: a pretended load, for balance-test
/** Plays the jobs and hands each result to done(job, result) as it comes. Stops at --minutes: no match is begun that would not end in time, going by the longest so far. Returns whether all were played. */
async function pool(jobs, code, done) {
  if (!jobs.length) return true;                                       // at ordinary priority: below it, Windows keeps us on the four small cores and there we got no time at all for minutes, holding a place in the queue (2026-12-29). Whoever measures a page keeps us out with heavy.mjs --alone
  const left = jobs.slice(), size = Math.min(jobs.length, Math.max(1, Math.min(opt.jobs, availableParallelism() - 2))), go = new Int32Array(new SharedArrayBuffer(4 * size)), crew = new Set(), t0 = Date.now(), end = opt.minutes ? t0 + opt.minutes * 6e4 : Infinity; let longest = 0, played = 0, most = 0;
  await new Promise(r => setTimeout(r, 700)); let allowed = Math.max(1, Math.min(size, Math.floor((LIMIT[1] - busy()) / 100 * cpus().length)));
  const share = () => { let i = 0; for (const w of [...crew].sort((a, b) => a.me - b.me)) { Atomics.store(go, w.me, i++ < allowed ? 1 : 0); Atomics.notify(go, w.me); } most = Math.max(most, Math.min(allowed, crew.size)); };
  const watch = setInterval(() => { const l = busy(); if (l > LIMIT[1]) allowed = Math.max(1, allowed - 1); else if (l < LIMIT[0]) allowed = Math.min(size, allowed + 1); share(); }, 2000);
  await new Promise((over, fail) => {
    const stop = e => { for (const w of [...crew]) { crew.delete(w); w.terminate(); } clearTimeout(bell); if (e) fail(e); else over(); }, bell = setTimeout(stop, Math.min(end - t0, 2 ** 31 - 1), null);
    const leave = w => { crew.delete(w); w.terminate(); if (!crew.size) stop(null); else share(); };
    const deal = w => {
      if (!left.length || Date.now() + longest > end) return leave(w); const i = left.findIndex(j => j.side === w.side); if (i < 0) { hire(w.me, left[0].side); crew.delete(w); w.terminate(); return; }       // nothing left under its rules: another one takes its place
      w.job = left.splice(i, 1)[0]; w.at = Date.now(); w.postMessage(w.job);
    };
    const hire = (me, side) => {
      const w = new Worker(new URL(import.meta.url), { argv, workerData: { side, go, me } }); Object.assign(w, { me, side }); crew.add(w); share();
      w.on('message', async r => {
        if (!crew.has(w)) return; if (r.ready) { try { if (await fingerprint() !== code) return stop(new Error('the rules in src changed while the threads were starting')); } catch (e) { return stop(e); } if (crew.has(w)) deal(w); return; }
        longest = Math.max(longest, Date.now() - w.at); played++; console.error(`[balance] ${w.job.label}, seed ${r.seed}: ${r.won ? 'won' : 'lost'} after ${f1(r.time / 60)} min, ${f1(r.cpu)} thread seconds (${played} of ${jobs.length})`); try { done(w.job, r); } catch (e) { return stop(e); } deal(w);
      }); w.on('error', stop);
    };
    for (let i = 0; i < size; i++) hire(i, jobs[i].side);
  }).finally(() => clearInterval(watch));
  console.error(`[balance] ${played} matches in ${((Date.now() - t0) / 1000).toFixed(0)} s, at most ${most} of ${size} threads at once`); return played === jobs.length;
}
/** groups: { label: jobs }. Plays them and hands back { label: results }: with --append everything the file has under these labels, with --into the earlier results in front. */
async function run(groups) {
  const names = Object.keys(groups), jobs = names.flatMap(label => groups[label].map((j, i) => ({ side: 0, ...j, label, i }))), code = await fingerprint(), rows = append ? open(append, code) : [], line = o => JSON.stringify(o) + '\n';
  const had = new Set(rows.map(o => o.k + '|' + o.seed)), todo = jobs.filter(j => !had.has(j.label + '|' + j.seed)), key = other ? (a, b) => a.i - b.i : () => 0; if (append) console.error(`[balance] ${append}: ${rows.length} matches there, ${todo.length} of ${jobs.length} still to play`);
  const fresh = [], all = await pool(todo.sort(key), code, (j, r) => { const o = { k: j.label, seed: r.seed, i: j.i, r }; fresh.push(o); if (append) appendFileSync(append, line(o)); }); fresh.sort((a, b) => a.i - b.i);
  const old = into && existsSync(into) ? JSON.parse(readFileSync(into, 'utf8')) : {}; for (const k of names) old[k] = [...(old[k] ?? []), ...(append ? [...rows, ...fresh].filter(o => o.k === k).sort((a, b) => a.seed - b.seed) : fresh.filter(o => o.k === k)).map(o => o.r)];
  if (into) writeFileSync(into, JSON.stringify(old));
  if (!all) { process.exitCode = 3; let file = append; if (!file) { file = resolve(ROOT, '.tmp', 'balance', `${mapId(city)}-${Date.now()}.jsonl`); mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, line(HEAD(code)) + fresh.map(line).join('')); } console.log(`NOT FINISHED: ${todo.length - fresh.length} of ${jobs.length} matches are missing; what follows is about the others. Same command again${append ? '' : ` with --append ${file}`} goes on from here.`); }
  return old;
}
const label = (base, i) => (i || (append && NAMES[i] !== 'as is') ? `${base}, ${NAMES[i]}` : base);       // rules given as options have a name of their own in the file, so they never mix
const seeds = (k, extra, off = 0) => Array.from({ length: k }, (_, i) => ({ seed: seed0 + off + i, ...extra })), winsOf = l => won(l);
if (!isMainThread) { parentPort.on('message', j => parentPort.postMessage(play(j))); parentPort.postMessage({ ready: true }); }
else if (opt.compare) {
  const [a, b] = opt.compare.map(f => { if (!existsSync(f)) wrong('no such file: ' + f); return load(f); }); for (const k of ['balance', 'city', 'skill', 'difficulty']) if (a.head[k] !== b.head[k]) refuse(`these two cannot be compared: ${k} ${a.head[k]} and ${b.head[k]}`);
  for (const base of ['ordinary', 'expert']) { const [x, y] = [a, b].map(o => [...new Set(o.rows.map(r => r.k))].filter(k => k.startsWith(base))); if (!x.length || !y.length) continue; const both = x.filter(k => y.includes(k)), pick = both.length ? both.map(k => [k, k]) : x.length === 1 && y.length === 1 ? [[x[0], y[0]]] : []; if (!pick.length) refuse(`which ones? ${x.join(' | ')} against ${y.join(' | ')}`);
    for (const [k, q] of pick) console.log(`\n== ${k}${q === k ? '' : ' against ' + q}, ${a.head.city}, skill ${base === 'expert' ? 1 : a.head.skill}, difficulty ${a.head.difficulty}\n${pairs(a.rows.filter(o => o.k === k).map(o => o.r), b.rows.filter(o => o.k === q).map(o => o.r), opt.compare.map((f, i) => `${f} (rules ${[a, b][i].head.rules})`))}`); }
} else if (flags.has('sens')) {
  const F = [0.9, 1, 1.1], all = await run(Object.fromEntries(F.map(flow => [label('x' + flow, 0), seeds(n, { flow })]))); console.log(`flow   wins   plaza  kills  dark at wave 8 end   (skill ${skill}, same seeds for each)`);
  F.forEach(f => { const l = all[label('x' + f, 0)]; console.log(`x${f.toFixed(1)}   ${winsOf(l)}   ${pct(l.filter(r => r.bossInPlaza).length / l.length)}   ${mean(l.map(r => r.killed)).toFixed(0)}   ${f1(mean(l.map(r => r.ends[7]?.[0] ?? BLOCKS)))}`); });
} else if (flags.has('upgrades')) {
  const ks = words.length ? words : KINDS, rows = ks.flatMap(k => [0, 1].flatMap(p => [0, 1].map(c => [k, p, c]))), all = await run(Object.fromEntries(rows.map(force => [label(force.join(' '), 0), seeds(n, { force })]))); console.log(`kind pick option       wins      score a minute in that kind   (same seeds for each)`);
  rows.forEach(([k, p, c]) => { const l = all[label([k, p, c].join(' '), 0)]; console.log(`${k.padEnd(6)} ${p + 1} ${UPGRADES[k][p][c].id.padEnd(10)} ${winsOf(l)}   ${(l.reduce((n, r) => n + r.seat.score[k], 0) / (l.reduce((n, r) => n + r.use.up[k], 0) || 1) * 600).toFixed(0)}`); });
} else {
  const kinds = [['ordinary', skill, seeds(n, {})], ['expert', 1, seeds(nx, { sk: 1 }, 1000)]], all = await run(Object.fromEntries(SIDES.flatMap((_, i) => kinds.map(([k, , jobs]) => [label(k, i), jobs.map(j => ({ ...j, side: i }))])))), show = flags.has('brief') ? (_, r) => brief(r) : report;
  SIDES.forEach((o, i) => { if (i) obey(o); if (other) console.log(`\n---- ${'AB'[i]}: ${NAMES[i]}`); for (const [k, sk] of kinds) if (all[label(k, i)].length) show(`skill ${sk}, difficulty ${difficulty}${NAMES[i] === 'as is' ? '' : ', ' + NAMES[i]}`, all[label(k, i)]); });       // the report reads a few constants, so it follows the rules of its side
  if (other) for (const [k, sk] of kinds) if (all[label(k, 0)].length) console.log(`\n== pairs, skill ${sk}: ${pairs(all[label(k, 0)], all[label(k, 1)], NAMES)}`);
}
