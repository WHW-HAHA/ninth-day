// Is the measuring tool right? node tools/heavy.mjs node tools/balance-test.mjs   (under a minute, two threads)
// Plays tiny matches (a few seconds long, made so with --set) for the options and the files, and two whole ones without heavy units, in which ground is lost, for what is reported about the director.
import { spawn } from 'node:child_process'; import { appendFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'; import { join, resolve } from 'node:path'; import { fileURLToPath } from 'node:url'; import assert from 'node:assert/strict';
import { createSim } from '../src/sim/index.js'; import { WAVES, DT, PLAYERS } from '../src/shared/constants.js';
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url))), DIR = join(ROOT, '.tmp', 'balance-test'), t0 = Date.now(), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
rmSync(DIR, { recursive: true, force: true }); mkdirSync(DIR, { recursive: true });
const TINY = 'MATCH.muster=4 MATCH.wave=8 MATCH.lull=3 MATCH.waves=2 MATCH.hush=1 MATCH.bossMax=4 MATCH.burn=2'.split(' ').flatMap(s => ['--set', s]), file = n => join(DIR, n);
/** Runs the tool; until: stops it dead (no goodbye) as soon as that is true. */
function run(args, { env = {}, until, tool = join(ROOT, 'tools', 'balance.mjs') } = {}) {
  return new Promise(done => { const p = spawn(process.execPath, [tool, ...args], { env: { ...process.env, ...env } }); let out = '', err = ''; p.stdout.on('data', d => { out += d; }); p.stderr.on('data', d => { err += d; }); const t = until && setInterval(() => { if (until()) { clearInterval(t); p.kill('SIGKILL'); } }, 20); p.on('close', code => { clearInterval(t); done({ code, out, err, played: +(/(\d+) matches in/.exec(err)?.[1] ?? 0) }); }); });
}
const tiny = (nums, more, o) => run([...nums.split(' '), ...TINY, '--jobs', '2', ...more], o), rows = f => readFileSync(file(f), 'utf8').trim().split('\n').slice(1).map(l => JSON.parse(l)), plain = r => JSON.stringify({ ...r, ms: 0, worst: 0, cpu: 0 }), ok = (name, more = '') => console.log(`ok  ${name}${more && ': ' + more}  [${((Date.now() - t0) / 1000).toFixed(0)} s]`);

// what it does not know it refuses
const bad = [['24', 'shanghai'], ['--bogus'], ['--city', 'paris'], ['--set', 'WAVES.nothing=1'], ['--set', 'WAVES.flow'], ['--seat', '30=idle'], ['--seat', '4=asleep'], ['--jobs', 'x'], ['4', '7'], ['--leave', '9'], ['--vs', '--brief'], ['--append']];
for (let i = 0; i < bad.length; i += 3) for (const [k, r] of (await Promise.all(bad.slice(i, i + 3).map(a => run(a)))).entries()) assert(r.code === 2 && r.err.includes('--append file.jsonl') && !r.out, `${bad[i + k].join(' ')} was not refused: ${r.code} ${r.err.slice(0, 200)}`);
ok('options it does not know', `${bad.length} kinds of mistakes end with code 2 and the usage`);

// skill by seat, in the rules themselves
{
  const play = (botSkill, join) => { const sim = createSim({ seed: 3, botSkill }), s = sim.state; if (join !== undefined) sim.join(join); const from = s.players.map(p => [p.x, p.z]); let h = 0; for (let i = 0; i < 500; i++) { sim.step(); sim.drainEvents(); for (const p of s.players) h = Math.imul(h ^ Math.round(p.x * 1e5) ^ Math.round(p.aim * 1e5) ^ Math.round(p.score * 1e3), 16777619); } return { h, moved: s.players.map((p, i) => Math.hypot(p.x - from[i][0], p.z - from[i][1])), bot: s.players.map(p => p.bot) }; };
  const all = v => new Array(PLAYERS).fill(v), mixed = all(0.5); mixed[4] = 1; const a = play(0.5), b = play(all(0.5)), c = play(1), d = play(all(1)), e = play(mixed), f = play(0.5, 4);
  assert(a.h === b.h && c.h === d.h, 'a list of equal skills must play like one figure'); assert(e.h !== a.h && e.h !== c.h, 'one expert seat must change the match'); assert(!f.bot[4] && f.moved[4] < 0.01 && a.moved[4] > 1, 'nobody drives an idle seat'); ok('createBots takes a list', 'equal lists play bit for bit like one figure; the idle seat never moves');
}

// files: broken off, gone on with, refused
{
  await tiny('6 0.5 1 1 0', ['--append', file('whole.jsonl')]); const whole = rows('whole.jsonl'); assert.equal(whole.length, 6);
  const f = file('part.jsonl'), count = () => (existsSync(f) ? readFileSync(f, 'utf8').split('\n').length - 2 : 0), cut = await tiny('6 0.5 1 1 0', ['--append', f], { until: () => count() >= 2 }), had = count(); assert(had >= 2 && had < 6 && cut.code !== 0, `it should have been killed on the way (${had} matches, code ${cut.code})`);
  appendFileSync(f, '{"k":"ordinary","seed":5,"r":{"wo'); const on = await tiny('6 0.5 1 1 0', ['--append', f]), got = rows('part.jsonl'); assert.equal(on.code, 0); assert.equal(on.played, 6 - had); assert.deepEqual(got.map(o => o.seed).sort(), [1, 2, 3, 4, 5, 6]);
  for (const o of whole) assert.equal(plain(got.find(q => q.seed === o.seed).r), plain(o.r)); assert(/== .*: 6 matches/.test(on.out)); const again = await tiny('6 0.5 1 1 0', ['--append', f]); assert(again.played === 0 && again.code === 0 && rows('part.jsonl').length === 6);
  ok('--append', `killed after ${had} of 6 with half a line written; the same command played the other ${6 - had}; same six results as in one go; a third time plays nothing`);
  const late = await tiny('6 0.5 1 1 0', ['--append', file('late.jsonl'), '--minutes', '0.03']), n = rows('late.jsonl').length; assert(late.code === 3 && late.out.includes('NOT FINISHED') && n < 6, `--minutes: code ${late.code}, ${n} matches`); ok('--minutes', `out of time after ${n} of 6: code 3, what was finished is in the file`);
  // rules that change: a copy of the sources, with a remark added and then with a number changed
  const copy = join(DIR, 'copy'); for (const d of ['src/sim', 'src/shared', 'src/ruin', 'tools/balance.mjs']) cpSync(join(ROOT, d), join(copy, d), { recursive: true }); cpSync(join(ROOT, 'src/package.json'), join(copy, 'src/package.json')); const c = join(copy, 'src/shared/constants.js'), text = readFileSync(c, 'utf8'), g = file('rules.jsonl'), tool = join(copy, 'tools', 'balance.mjs');
  assert.equal((await tiny('1 0.5 1 1 0', ['--append', g], { tool })).code, 0); writeFileSync(c, '// a remark\n' + text); assert.equal((await tiny('1 0.5 1 1 0', ['--append', g], { tool })).code, 0); const other = text.replace(/(export const TOWER_HP = )(\d+)/, (_, a, v) => a + (+v + 1)); assert(other !== text); writeFileSync(c, other); const no = await tiny('2 0.5 1 1 0', ['--append', g], { tool }); assert(no.code === 4 && no.err.includes('other rules') && rows('rules.jsonl').length === 1);
  const skill = await tiny('1 0.6 1 1 0', ['--append', g], { tool }); assert.equal(skill.code, 4); ok('changed rules', 'a remark in the source is let through, a changed number is refused with code 4 and nothing is added');
}

// seats, pairs, intervals, threads
{
  const r = await tiny('3 0.5 1 1 0', ['--seat', '4=normal', '--vs', '--seat 4=idle', '--append', file('seat.jsonl')]), all = rows('seat.jsonl'), of = w => all.filter(o => o.r.seats[0].who === w).sort((a, b) => a.seed - b.seed), whole = rows('whole.jsonl'); assert.equal(r.code, 0); assert(of('normal').length === 3 && of('idle').length === 3);
  for (const o of of('normal')) assert.equal(plain({ ...o.r, seats: [] }), plain(whole.find(q => q.seed === o.seed).r), 'seat 4=normal is what is there anyway'); assert(of('idle').every((o, i) => o.r.killed !== of('normal')[i].r.killed && o.r.work.person?.[0] > 0)); const x = await tiny('1 0.5 1 1 0', ['--seat', '4=expert', '--into', file('x.json')]), e = JSON.parse(readFileSync(file('x.json'))).ordinary[0]; assert(x.code === 0 && e.killed !== whole[0].r.killed && e.killed !== of('idle')[0].r.killed);
  ok('--seat', 'normal changes nothing, idle and expert each change the match');
  const m = /3 seeds both ways: both win (\d), only A wins (\d), only B wins (\d), both lose (\d)/.exec(r.out), won = w => of(w).map(o => o.r.won), A = won('normal'), B = won('idle'); assert(m, r.out.slice(-600)); assert.deepEqual(m.slice(1).map(Number), [[1, 1], [1, 0], [0, 1], [0, 0]].map(([a, b]) => A.filter((v, i) => +v === a && +B[i] === b).length)); assert(/B - A: [+-]?\d+ points \(95 %: -\d+ to \+\d+\)/.test(r.out));
  // a made-up pair of files with a known answer: 10 both, 9 only A, 1 only B, 20 neither
  const head = readFileSync(file('whole.jsonl'), 'utf8').split('\n')[0], make = (n, f) => writeFileSync(file(n), [head, ...Array.from({ length: 40 }, (_, i) => JSON.stringify({ k: 'ordinary', seed: i, r: { seed: i, won: f(i) } }))].join('\n') + '\n'); make('a.jsonl', i => i < 19); make('b.jsonl', i => i < 10 || i === 19);
  const q = await run(['--compare', file('a.jsonl'), file('b.jsonl')]); assert(q.out.includes('both win 10, only A wins 9, only B wins 1, both lose 20') && q.out.includes('48% (95 %: 33-63, 19 of 40)') && q.out.includes('B - A: -20 points (95 %: -33 to -5), zero is outside') && q.out.includes('the intervals of A and B overlap'), q.out + q.err); ok('--vs, --compare, intervals', 'four boxes add up; 19 of 40 is 33-63 (Wilson), 9 against 1 is -20 points, -33 to -5');
  // three short waves on Block 8: with --leave the seats of the quiet gates must really be somewhere else
  const go = await run(['2', '0.5', '1', '1', '0', '--jobs', '2', '--set', 'MATCH.waves=3', '--set', 'MATCH.muster=5', '--set', 'MATCH.wave=30', '--set', 'MATCH.bossMax=3', '--set', 'MATCH.burn=2', '--append', file('leave.jsonl'), '--vs', '--leave 1']), Q = rows('leave.jsonl').map(o => [o.k.includes('leave'), o.r.sign]); assert.equal(go.code, 0); assert(Q.every(([on, q]) => (on ? q.sent === 14 && q.there / q.away > 0.25 : !q.sent)), JSON.stringify(Q)); ok('--leave', `14 seats a match sent off in two lulls (7 quiet gates each), within 40 m of the gate they were sent to ${Q.filter(q => q[0]).map(([, q]) => (q.there / q.away * 100).toFixed(0) + ' %').join(' and ')} of the time`);
  const slow = await tiny('3 0.5 1 1 0', ['--append', file('slow.jsonl')], { env: { BALANCE_LOAD: '95' } }); assert(slow.code === 0 && slow.err.includes('at most 1 of 2 threads')); for (const o of rows('slow.jsonl')) assert.equal(plain(o.r), plain(whole.find(w => w.seed === o.seed).r)); ok('busy machine', 'pretending 95 % load only one of two threads runs, with the same results');
}

// the director, in whole matches of infantry alone: ground is lost, so the factor moves
{
  const r = await run(['1', '0.5', '1', '1', '0', '--foot', '--jobs', '2', '--vs', '--flat --set WAVES.spent=1', '--append', file('foot.jsonl')]), [a, b] = [rows('foot.jsonl').find(o => !o.k.includes('flat')).r, rows('foot.jsonl').find(o => o.k.includes('flat')).r]; assert.equal(r.code, 0); const sum = l => l.reduce((x, y) => x + y, 0);
  // Block 8 has one line and no figures of its own, so what the table alone sends can be worked out by hand; it only comes out right if the factor and the open gates are taken off rightly
  let checked = 0, swell = 0; for (let t = DT; t <= WAVES.surge + 1e-9; t += DT) swell += (WAVES.swell[0] + WAVES.swell[1] * Math.sin(Math.min(1, t / WAVES.surge) * Math.PI)) * DT;
  for (const o of [a, b]) for (let w = 1; w <= Math.min(8, o.wave); w++) { const hot = WAVES.hot[w - 1], want = (hot * WAVES.rate[w - 1] + (10 - hot) * WAVES.trickle[w - 1]) * WAVES.flow * swell; assert(near(o.dir.base[w], want, 0.01), `wave ${w}: ${o.dir.base[w]} instead of ${want}`); checked++; }
  const f = a.dir.mood.map((v, i) => v / a.dir.t[i]).filter(Number.isFinite); assert(Math.min(...f) < WAVES.mood[0] - 0.05 && Math.max(...f) <= WAVES.mood[0] + 1e-9, 'ground should have been lost: ' + f); assert(b.dir.mood.every((v, i) => near(v, b.dir.t[i])) && near(sum(b.dir.ask), sum(b.dir.base)) && sum(a.dir.ask) < sum(a.dir.base) * WAVES.mood[0]);
  assert(a.dir.ask.every((v, i) => a.dir.came[i] <= v + 1e-6)); assert(/director's factor/.test(r.out) && /at its floor/.test(r.out) && /sent, share of the table/.test(r.out) && /lost in wave 1-8/.test(r.out) && r.out.includes('thread seconds a match'));
  ok('director, --flat', `the table of ${checked} waves comes out by hand within 1 %; factor ${Math.min(...f).toFixed(2)} to ${Math.max(...f).toFixed(2)}, with --flat always 1`);
}
// what calls bring: one whole ordinary match, counted twice
{
  const r = await run(['1', '0.5', '1', '1', '0', '--jobs', '1', '--into', file('calls.json')]), o = JSON.parse(readFileSync(file('calls.json'))).ordinary[0], sum = (l, f) => Object.values(l).reduce((n, v) => n + f(v), 0), R = o.rockets; assert.equal(r.code, 0);
  assert(near(sum(o.calls, c => c.kills), sum(o.use.all, v => v)) && near(sum(o.calls, c => c.foe), sum(o.seat.foe, v => v), 1e-4), 'bodies and elite damage by kind must add up to the totals'); for (const k of ['anvil', 'rain', 'owl', 'mule', 'herd']) { assert.equal(o.calls[k]?.n ?? 0, o.seat.calls[k]); assert(near(o.calls[k]?.secs ?? 0, o.use.up[k] * DT)); }
  assert(R.fired >= R.blasts && R.blasts >= R.landed && R.landed > R.none && R.fired <= o.calls.rain.n * 8 && R.landed > 0, JSON.stringify(R)); for (const [k, w] of [['jets', 'jets'], ['guns', 'guns']]) assert(near(sum(o.strikes.filter(s => s.k === k), s => s.n), o.calls[w]?.kills ?? 0));
  const feet = Object.entries(o.work).filter(([k]) => !['anvil', 'rain', 'owl', 'mule', 'herd'].includes(k) && !k.includes(' ')), when = i => ['wave', 'lull', 'muster'].reduce((n, k) => n + o.work['when ' + k][i], 0), at = ['hot', 'quiet', 'inside'].reduce((n, k) => n + (o.work['at ' + k]?.[0] ?? 0), 0), D = o.dead; assert(near(feet.reduce((n, [, v]) => n + v[0], 0), o.use.up.wick * DT) && feet.length > 3); assert(near(when(0), o.use.up.wick * DT) && near(when(1), feet.reduce((n, [, v]) => n + v[1], 0)) && near(at, o.work['when wave'][0]), 'the time in waves and lulls, and at the gates, must add up'); assert(near(D.all, o.killed, 1e-3) /* 4 of 123 255 have no place in the split since the sea came in; which ones is not known */ && D.wave > 0 && D.lull > 0 && D.seaWave <= D.wave && D.seaLull <= D.lull && D.wave + D.lull < D.all && near(D.before.slice(2).reduce((n, v) => n + v, 0), D.lull) && /gone before it set out/.test(r.out) && /earned on foot in waves \d/.test(r.out) && /killed outside the wall/.test(r.out), JSON.stringify(D));
  ok('calls, rockets, merit by errand and place', `${sum(o.calls, c => c.n)} calls add up to the totals; ${feet.map(([k]) => k).join(', ')}`);
}
console.log(`all fine in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
