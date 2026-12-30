// The range (C-317): one piece of equipment at a time, by the rules alone, no browser. What it is for: skill-design-v1.md 8. The same street can be seen and filmed: docs/play/lab.html?range=anvil.cn&foe=brute&n=3&film=1
// node tools/heavy.mjs node tools/range-test.mjs            all 18 (six kinds, three federations), about a minute
//   --unit anvil,wick  --fed cn  --test horde|brute|dash    only these (repeat with a comma)
//   --live on|off|both   with the numbers of the three federations, without, or both tables; left out: as src/shared/federations.js says. Only in this process, the source is not touched
//   --skills new|old|both   the abilities of skill-data.js or those of constants.js; left out: as SKILL.live says. --trial off: Europe keeps the old ones. A kind that has no new one yet is marked 旧技能
//   --seeds 5            crowds and scatter to take the middle of; --n 100: bodies in the crowd (rules; the page draws three for each); --foes 1: brutes
//   --json file.json     everything, seed by seed      --jobs 4: threads
//   --expect             who has to come first (federations-v1.md 1): Asia at the crowd, the Americas at the brute, Europe at the dash and at having the ability back. Exit code 1 and the names if not
//   --check              the tool tests itself, a few seconds
// horde: seconds and rounds until 90 of 100 walkers are down (RANGE.left). brute: the same for one brute. Both twice: as played (ability whenever it is ready) and with the guns alone. dash: 300 m of straight street, sprinting as long as breath lasts, stop, ability;
// Who is first goes by the better of the two ways, because nobody has to press the key where it does not help (bomblets at a brute); level there, by the guns alone.
// again: seconds from there until it is ready once more. The clock starts with the crowd in the gate and the unit at its post (RANGE.post in src/lab/range-rules.js), standing still, seeing everybody, hurt by nobody.
import { Worker, isMainThread, parentPort } from 'node:worker_threads'; import { readFileSync, writeFileSync } from 'node:fs'; import assert from 'node:assert/strict';
import { createSim } from '../src/sim/index.js'; import { spawnFoe } from '../src/sim/foes.js'; import { FOES, KINDS, ARSENALS, UNITS, DT } from '../src/shared/constants.js'; import { FED, unitOf } from '../src/shared/federations.js'; import { SKILL, SKILLS } from '../src/shared/skill-data.js';
import { RANGE, crowd, placeFoes, post, load, gunner, meter, dry } from '../src/lab/range-rules.js';

const SOURCE = FED.live, SKILLED = SKILL.live, LIMIT = 180, TESTS = ['horde', 'brute', 'dash'], NAME = { anvil: '坦克 铁砧', rain: '火箭车 连枷', wick: '小队 灯芯', owl: '直升机 游隼', mule: '吉普 驮马', herd: '步战车 牧犬' }, WHO = { cn: '亚洲', us: '美洲', ru: '欧洲' };

/** A match with nobody in it but one unit: no waves, no sea, nothing that ends it. */
function range(kind, arsenal, seed) {
  const sim = createSim({ seed, players: 1, difficulty: 0, sea: false, ruins: false, city: 'block8' }), S = sim.debug, s = sim.state, p = s.players[0]; p.arsenal = arsenal; S.refit(p, kind); const wired = load(p);
  S.hitGate(RANGE.gate, 1e9); S.hitGate = S.hitTower = S.hurt = () => {}; const step = sim.step; return { S, s, p, wired, step() { s.phase = 'wave'; s.wave = 1; s.phaseT = 0; s.phaseLen = 1e3; step(); sim.drainEvents(); } };
}
export function play({ kind, fed, test, bare = false, seed = 1, live, fresh = false, trial = true, n = 100, foes = 1 }) {
  FED.live = live; SKILL.live = fresh; SKILL.trial.ru = trial; const G = range(kind, fed, seed), { S, p } = G, base = { kind, fed, test, bare, seed, live, fresh, wired: G.wired, ability: S.skills.has(p) ? SKILLS[kind][fed].id : 'old' }, use = () => S.skills.log.report();
  if (test === 'dash') {
    const D = RANGE.dash, c = { mx: 0, mz: -1, ax: 0, az: -40, ability: false, run: true, ping: 0, pick: 0, day: true }; Object.assign(p, { x: D.x, z: D.from, ry: Math.PI, aim: Math.PI }); S.bots.cmd = () => c; let there = 0;
    for (let t = 1; t <= LIMIT / DT; t++) { if (!there && p.z <= D.to + 2) { there = t - 1; c.mx = c.mz = 0; c.run = false; c.ability = true; } G.step(); if (there && p.cd > 0) return { ...base, done: true, sec: t * DT, drive: there * DT, again: p.cd, off: Math.abs(p.x - D.x) }; }
    return { ...base, done: false, sec: LIMIT, left: Math.abs(p.z - D.to) / 300, why: there ? 'the ability never went off' : `stuck at ${p.x.toFixed(0)}, ${p.z.toFixed(0)}` };
  }
  post(S, p, kind); const hand = gunner(S, p, { skill: !bare }), M = meter(p); S.bots.cmd = () => hand.cmd(); let all, rest;
  if (test === 'horde') { all = crowd(S, n, seed); rest = () => S.field.total(); } else { const list = Array.from({ length: foes }, () => spawnFoe(S, 'brute', RANGE.gate)); placeFoes(list); all = foes * FOES.brute.hp; rest = () => list.reduce((v, f) => v + Math.max(0, f.hp), 0); }
  for (let t = 1; t <= LIMIT / DT; t++) {
    G.step(); if (p.kind === kind) M.look(); const left = rest() / all; if (left <= (test === 'horde' ? RANGE.left : 0)) return { ...base, done: true, sec: t * DT, left, ...M.out, use: use() };
    if (p.kind !== kind || p.call || dry(S, p)) return { ...base, done: false, sec: t * DT, left, why: 'dry', ...M.out, use: use() };
  } return { ...base, done: false, sec: LIMIT, left: rest() / all, why: 'time', ...M.out, use: use() };
}

if (!isMainThread) { parentPort.on('message', j => parentPort.postMessage(play(j))); parentPort.postMessage(null); }

const score = r => (r.done ? r.sec : 1e3 + r.left * 1e3);       // whoever does not finish comes after everybody who does, by what is left
function middle(l) { const o = [...l].sort((a, b) => score(a) - score(b)), r = o[(o.length - 1) >> 1], sum = k => o.map(v => v[k] ?? 0); return { ...r, lo: o[0], hi: o.at(-1), won: o.filter(v => v.done).length, runs: o.length, shotsLo: Math.min(...sum('shots')), shotsHi: Math.max(...sum('shots')) }; }
/** Who has to be first, and is he. T: what() of one table. Even within a step of the rules is no first place; for a fight the guns alone decide then. */
function judge(T, kinds) {
  const bad = [], fine = [], none = []; for (const k of kinds) for (const [test, must, say] of [['horde', 'cn', '清尸群'], ['brute', 'us', '打巨汉'], ['dash', 'ru', '赶到并放技能'], ['again', 'ru', '技能恢复']]) {
    const get = (fed, bare) => T(k, fed, test === 'again' ? 'dash' : test, bare); if (!get('cn', false)) continue; const fight = test === 'horde' || test === 'brute', of = (f, bare) => (!bare && fight && score(get(f, true)) < score(get(f, false)) ? get(f, true) : get(f, bare)), v = (f, bare) => (test === 'again' ? get(f, bare).again : score(of(f, bare)));
    if (test === 'brute' && ARSENALS.every(f => !get(f, false).done && !get(f, true).done)) { none.push(`${NAME[k]} · ${say}：不适用，三家一车弹药打光都打不死`); continue; }
    let bare = false, rank = [...ARSENALS].sort((a, b) => v(a, false) - v(b, false)); const tie = () => v(rank[1], bare) - v(rank[0], bare) < DT + 1e-6; let even = tie(); if (even && test !== 'dash' && test !== 'again') { bare = true; rank = [...ARSENALS].sort((a, b) => v(a, true) - v(b, true)); even = tie(); }
    const show = f => { const r = of(f, bare); return `${WHO[f]} ${test === 'again' ? r.again.toFixed(1) + ' 秒' : r.done ? r.sec.toFixed(1) + ' 秒' : '没打完，剩 ' + Math.round(r.left * 100) + '%'}`; }, line = `${NAME[k]} · ${say}${bare ? '（并列，比主武器）' : ''}：${even ? '并列，' : ''}${rank.map(show).join(' < ')}`;
    if (rank[0] === must && !even) fine.push(line); else bad.push(`${line}；该是${WHO[must]}第一`);
  } return { bad, fine, none };
}
async function main() {
  const av = process.argv.slice(2), die = m => { console.error(`range-test: ${m}\n\n` + readFileSync(new URL(import.meta.url), 'utf8').split('\nimport ')[0].replace(/^\/\/ ?/gm, '')); process.exit(2); }, o = { seeds: 5, n: 100, foes: 1, jobs: 4 }, flags = new Set();
  for (let i = 0; i < av.length; i++) { const k = av[i].replace(/^--/, ''); if (['expect', 'check', 'help'].includes(k)) flags.add(k); else if (['unit', 'fed', 'test', 'live', 'skills', 'trial', 'seeds', 'n', 'foes', 'json', 'jobs'].includes(k) && av[i].startsWith('--')) { if (av[i + 1] === undefined || av[i + 1].startsWith('--')) die(`--${k} needs a value`); o[k] = av[++i]; } else die(`no such option: ${av[i]}`); }
  if (flags.has('help')) die('help'); const list = (v, all, what) => { const l = v ? v.split(',') : all; for (const x of l) if (!all.includes(x)) die(`${what}: ${x} (${all.join(', ')})`); return all.filter(x => l.includes(x)); };
  for (const k of ['seeds', 'n', 'foes', 'jobs']) { o[k] = +o[k]; if (!Number.isInteger(o[k]) || o[k] < 1) die(`--${k} wants a whole number`); } if (flags.has('check')) return check();
  const kinds = list(o.unit, KINDS, '--unit'), feds = list(o.fed, ARSENALS, '--fed'), tests = list(o.test, TESTS, '--test'), lives = { on: [true], off: [false], both: [true, false] }[o.live ?? (SOURCE ? 'on' : 'off')]; if (!lives) die('--live on, off or both'); const news = { new: [true], old: [false], both: [false, true] }[o.skills ?? (SKILLED ? 'new' : 'old')]; if (!news) die('--skills new, old or both'); if (![undefined, 'on', 'off'].includes(o.trial)) die('--trial on or off'); const trial = o.trial !== 'off'; if (flags.has('expect') && feds.length < 3) die('--expect compares the three federations: leave --fed out');
  const jobs = []; for (const live of lives) for (const fresh of news) for (const kind of kinds) for (const fed of feds) for (const test of tests) for (const bare of test === 'dash' ? [false] : [false, true]) for (let seed = 1; seed <= (test === 'dash' ? 1 : o.seeds); seed++) jobs.push({ live, fresh, trial, kind, fed, test, bare, seed, n: o.n, foes: o.foes });
  const t0 = Date.now(), rows = await pool(jobs, o.jobs), what = (live, fresh) => { const m = new Map(); return (kind, fed, test, bare) => { const key = [kind, fed, test, bare].join(); if (!m.has(key)) { const l = rows.filter(r => r.live === live && r.fresh === fresh && r.kind === kind && r.fed === fed && r.test === test && r.bare === bare); m.set(key, l.length ? middle(l) : null); } return m.get(key); }; };
  let failed = 0; const out = { at: new Date().toISOString(), options: o, tables: [], runs: rows };
  for (const live of lives) for (const fresh of news) {
    const T = what(live, fresh), old = (k, f) => (fresh && rows.some(r => r.fresh && r.kind === k && r.fed === f && r.ability === 'old') ? '（旧技能）' : ''); console.log(`\n三家数值${live ? '开' : '关'}，${fresh ? '新' : '旧'}技能；尸群 ${o.n} 只（画面上 ${o.n * 3}），倒下九成算清完；巨汉 ${o.foes} 只，${o.seeds} 个种子取中位数，括号里是最小到最大\n`);
    console.log('| 装备 | 尸群：带技能 | 尸群：只用主武器 | 巨汉：带技能 | 巨汉：只用主武器 | 跑 300 米并放技能 | 技能再次可用 |\n|---|---|---|---|---|---|---|');
    for (const k of kinds) { const never = tests.includes('brute') && feds.every(f => [false, true].every(b => !T(k, f, 'brute', b).done)); for (const f of feds) console.log(`| ${NAME[k]} ${WHO[f]}${old(k, f)} | ${[['horde', false], ['horde', true], ['brute', false], ['brute', true]].map(([t, b]) => cell(T(k, f, t, b), t === 'brute' && never, k)).join(' | ')} | ${T(k, f, 'dash', false) ? dash(T(k, f, 'dash', false)) : '—'} |`); }
    if (live && rows.some(r => r.live && !r.wired)) console.log(`\n注意：规则层发弹药还没按三家的数（supply.js 的 stock），这里由工具补上。涉及 ${[...new Set(rows.filter(r => r.live && !r.wired).map(r => r.kind + '.' + r.fed))].join(' ')}`);
    const J = feds.length === 3 && (live || fresh) ? judge(T, kinds) : null; if (J) { console.log(`\n排名：${J.fine.length} 项对，${J.bad.length} 项不对`); for (const l of J.bad) console.log('  不对  ' + l); for (const l of J.fine) console.log('  对    ' + l); for (const l of J.none) console.log('  跳过  ' + l); if (flags.has('expect')) failed += J.bad.length; }
    else if (flags.has('expect')) console.log('\n三家数值和新技能都关着，三家一样，没有排名可查：加 --live on');
    out.tables.push({ live, fresh, rows: kinds.flatMap(k => feds.map(f => ({ kind: k, fed: f, ...Object.fromEntries(tests.flatMap(t => (t === 'dash' ? [false] : [false, true]).map(b => [t + (b ? 'Bare' : ''), T(k, f, t, b)]))) }))), judged: J });
  }
  if (o.json) writeFileSync(o.json, JSON.stringify(out, null, 1)); console.log(`\n${jobs.length} 次，${((Date.now() - t0) / 1000).toFixed(0)} 秒${o.json ? '，' + o.json : ''}`); process.exitCode = failed ? 1 : 0;
}
const num = v => String(Math.round(v)), span = (a, b, f) => (f(a) === f(b) ? '' : `（${f(a)}–${f(b)}）`);
function cell(r, never, kind) {
  if (!r) return '—'; const f1 = v => v.toFixed(1), used = [`${num(r.shots)}${span(r.shotsLo, r.shotsHi, num)} 发`, ...(r.belt ? [`机枪 ${num(r.belt)}`] : []), ...(r.skill ? [`技能 ${r.skill} 次`] : [])].join(' + ');
  if (never) return `不适用：${kind === 'mule' ? '巨汉只吃机枪三成伤害，' : ''}弹药打光还剩 ${Math.round(r.left * 100)}% 血`; const part = r.won && r.won < r.runs ? `，${r.runs} 次里 ${r.won} 次打完` : '';
  return r.done ? `${f1(r.sec)}${r.hi.done ? span(r.lo.sec, r.hi.sec, f1) : ''} 秒，${used}${part}` : `没打完，${r.why === 'dry' ? '弹药打光' : LIMIT + ' 秒到'}还剩 ${Math.round(r.left * 100)}%，${used}${part}`;
}
const dash = r => (r.done ? `${r.sec.toFixed(1)} 秒 | ${r.again.toFixed(1)} 秒` : `没到：${r.why} | —`);
/** All the jobs over so many threads; results in the order of the jobs. */
async function pool(jobs, most) {
  const res = []; let next = 0; await Promise.all(Array.from({ length: Math.min(most, Math.ceil(jobs.length / 4)) }, () => new Promise((ok, no) => {
    const w = new Worker(new URL(import.meta.url)); let at = -1; w.on('error', no); w.on('message', r => { if (at >= 0) res[at] = r; if (next >= jobs.length) { w.terminate(); ok(); } else w.postMessage(jobs[at = next++]); });
  }))); return res;
}
async function check() {
  const was = FED.live, ok = (n, c) => { assert(c, n); console.log('ok  ' + n); }, one = o => play({ kind: 'anvil', fed: 'cn', test: 'horde', seed: 2, live: false, ...o }), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const a = one(); ok('the same seed twice is the same run', same(a, one())); ok('another crowd is another run', a.sec !== one({ seed: 3 }).sec || a.left !== one({ seed: 3 }).left);
  const plain = f => { const { fed, use, ...r } = one({ fed: f }); return r; }; ok('off: the three federations are one and the same', same(plain('cn'), plain('us')) && same(plain('cn'), plain('ru')));
  const d = ['cn', 'us', 'ru'].map(fed => one({ fed, kind: 'mule', test: 'dash', live: true })), base = one({ kind: 'mule', test: 'dash' }); ok(`on: Europe drives faster than without (${d[2].sec.toFixed(1)} s, ${base.sec.toFixed(1)} s)`, d[2].done && d[2].sec < base.sec && d[0].sec > base.sec); ok('the ability takes what the rules say to come back', d.every((r, i) => Math.abs(r.again - (FED.live = true, unitOf('mule', ARSENALS[i]).ability.cd)) < DT + 1e-6));
  ok('every kind gets through the street', KINDS.every(kind => { const r = one({ kind, test: 'dash' }); return r.done && r.off < 6 && r.drive > 300 / UNITS[kind].speed / UNITS[kind].run - 1; }));
  const n = ['cn', 'us', 'ru'].map(fed => one({ fed, test: 'brute', live: true, fresh: true })); ok(`new abilities: each federation its own (${n.map(r => r.ability)}), one shot of the Americas fells a brute`, new Set(n.map(r => r.ability)).size === 3 && n.every(r => r.ability !== 'old') && n[1].done && n[1].skill === 1 && n[1].use['anvil.us sabot'].elites === 1);
  const b = one({ test: 'brute', bare: true }); ok(`a brute takes the shells its health asks for (${b.shots})`, b.done && b.shots === Math.ceil(FOES.brute.hp / UNITS.anvil.main.foe) && b.skill === 0);
  const T = (k, f, t) => ({ done: true, sec: { horde: { cn: 1, us: 2, ru: 3 }, brute: { cn: 2, us: 1, ru: 3 }, dash: { cn: 2, us: 3, ru: 1 } }[t][f], again: { cn: 2, us: 3, ru: 1 }[f] }), swap = (k, f, t) => T(k, { cn: 'us', us: 'cn', ru: 'ru' }[f], t); ok('--expect: right order passes, a wrong one is named', !judge(T, ['anvil']).bad.length && judge(swap, ['anvil']).bad.length === 2 && judge((k, f, t) => ({ done: true, sec: 1, again: 1 }), ['anvil']).bad.length === 4);
  FED.live = was; console.log('all good');
}
if (isMainThread && process.argv[1]?.replace(/\\/g, '/').endsWith('range-test.mjs')) await main();
