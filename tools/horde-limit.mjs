// What the limit of the horde on a tablet (CAP in src/game/horde.js) does in the fullest moments: whole-frame triangles, draw calls, bodies drawn and taken away, radius kept, with the limit and without. Counts only, no frame times.
//   node tools/heavy.mjs node tools/horde-limit.mjs --peaks file.json [--time night,day] [--off] [--zoom 4 (notches of the wheel, further away)] [--every 4] [--out file.json] [--shot folder/name] [--slow 4]
//   PAGE=path/to/docs/play/index.html   another copy of the page.  --off: the same page with the numbers of the table set to 0.
//   peaks: [{ city, t, slot, wave, seed }], found from the rules by whoever asks.  --slow 4: the processor held back, for the milliseconds of limit()
import { createRequire } from 'node:module'; import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'; import { resolve, dirname } from 'node:path'; import { pathToFileURL } from 'node:url';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const argv = process.argv.slice(2), opt = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; }, has = n => argv.includes('--' + n), PAGE = resolve(process.env.PAGE ?? 'E:/last-street/docs/play/index.html'), OFF = has('off'), ZOOM = +opt('zoom', 0), EVERY = +opt('every', 4), SLOW = +opt('slow', 1), LEAD = +opt('lead', 6), TAIL = +opt('tail', 4), SHOT = opt('shot');
const jobs = []; for (const time of opt('time', 'night').split(',')) for (const p of JSON.parse(readFileSync(opt('peaks'), 'utf8'))) if (!opt('waves') || opt('waves').split(',').includes(String(p.wave))) jobs.push({ ...p, time });
const NUM = String.raw`\[[\de.]+,[\de.]+\]`, TABLE = new RegExp(`block8:${NUM},shanghai:${NUM},tokyo:${NUM}`), js = readFileSync(resolve(dirname(PAGE), "game.js"), "utf8"), table = TABLE.exec(js)?.[0]; if (!table) throw new Error('no table of limits in the page: ' + PAGE);
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test'), browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });

const inPage = async ({ T, TAIL, EVERY }) => {
  const R = __sight.parts().renderer, h0 = __crowd(), was = h0.update; let feed = null; h0.update = (dt, f) => { feed = f; was(dt, f); }; let calls = 0, tris = 0, shade = 0; const draw = R.renderBufferDirect, info = R.info.render;
  R.renderBufferDirect = function (cam, ...a) { const c = info.calls, t = info.triangles; draw.call(R, cam, ...a); calls += info.calls - c; tris += info.triangles - t; if (!cam.isPerspectiveCamera && Math.abs(cam.right - cam.left) > 4) shade += info.triangles - t; };
  const H = () => __crowd(), line = [], ms = []; let k = 0, last = null, vanished = 0, seen = 0; const V = new Map();
  while (__info().time < T + TAIL && k < 900) {
    calls = tris = shade = 0; const on = k % EVERY === 0; __step(1 / 30, 1, on); const h = H(), c = h.debug.capped; ms.push(c.ms ?? 0);
    if (on) line.push({ t: +__info().time.toFixed(2), calls, tris, shade, bodies: h.stats.particles, heaps: h.stats.corpses, horde: h.stats.tris, lod: h.stats.drawn.findIndex(v => v > 0), cut: Math.round(c.cut), reach: Math.round(c.reach), sure: Math.round(c.sure), limit: Math.round(c.limit) });
    // whoever is in sight, alive, and gone a frame later without having fallen: a pop
    if (k > 60) { const now = new Map(), P = h.debug.sim.uVP.value.elements; for (const b of h.debug.read()) { if (b.mode > 3) { now.set(b.seed + '|' + b.run, [...(now.get(b.seed + '|' + b.run) ?? []), b]); continue; } const w = P[3] * b.x + P[11] * b.z + P[15] + P[7], X = (P[0] * b.x + P[8] * b.z + P[12] + P[4]) / w, Y = (P[1] * b.x + P[9] * b.z + P[13] + P[5]) / w; b.on = w > 0 && Math.max(Math.abs(X), Math.abs(Y)) < 0.97; now.set(b.seed + '|' + b.run, [...(now.get(b.seed + '|' + b.run) ?? []), b]); }
      if (last) for (const [id, l] of last) for (const b of l) if (b.on && b.mode < 3) { seen++; const q = now.get(id); if (!q?.some(o => Math.hypot(o.x - b.x, o.z - b.z) < 1.5)) vanished++; } last = now; }
    k++; if (k % 20 === 0) await new Promise(r => setTimeout(r));
  }
  R.renderBufferDirect = draw; __hold(true); ms.sort((a, b) => a - b); const i = __info();
  // the frame of a cut: the camera is somewhere else at once, and the crowd is laid out six times
  const cuts = [], from = feed.camera, there = from.clone(); for (let n = 0; n < 8; n++) { there.position.x = from.position.x + (n & 1 ? 0 : 45); was(1 / 30, { ...feed, camera: there, events: [] }); cuts.push(h0.debug.capped.ms); } cuts.sort((a, b) => a - b); const height = from.position.y;
  return { tier: i.tier, wave: i.wave, phase: i.phase, now: +i.time.toFixed(1), line, ms: { median: ms[ms.length >> 1], p95: ms[Math.floor(ms.length * 0.95)], max: ms.at(-1) }, pops: vanished, watched: seen, cut: { median: cuts[4], max: cuts[7] }, height };
};
const out = []; async function run(j) {
  const ctx = await browser.newContext({ viewport: { width: 1133, height: 744 }, deviceScaleFactor: 2, locale: 'zh-CN' }), p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text().slice(0, 300)));
  if (OFF) await p.route('**/game.js*', r => r.fulfill({ contentType: 'text/javascript', body: js.replace(table, 'block8:[0,0],shanghai:[0,0],tokyo:[0,0]') }));
  await p.goto(`${pathToFileURL(PAGE)}?seed=${j.seed ?? 12}&slot=${j.slot}&bots=1&t=${j.t - LEAD}&tier=pad&time=${j.time}&city=${j.city}&teach=0`); await p.waitForFunction(() => window.__ready, null, { timeout: 200000 }); await p.evaluate(() => __hold(true)); if (ZOOM) { await p.mouse.move(560, 300); for (let k = 0; k < ZOOM; k++) await p.mouse.wheel(0, 100); } if (SLOW > 1) await (await ctx.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: SLOW });
  const r = await p.evaluate(inPage, { T: j.t, TAIL, EVERY }), top = k => r.line.reduce((a, b) => (b[k] > a[k] ? b : a));
  if (SHOT) { await p.evaluate(() => __step(0.001)); mkdirSync(dirname(SHOT), { recursive: true }); await p.screenshot({ path: `${SHOT}_${j.city}_w${j.wave}_${j.time}_${OFF ? 'off' : 'on'}.png` }); }
  await ctx.close(); const a = top('tris'), q = { ...j, rest: Math.max(...r.line.map(l => l.tris - l.horde)), hordeMost: Math.max(...r.line.map(l => l.horde)), off: OFF, tris: a.tris, calls: top('calls').calls, bodies: top('bodies').bodies, away: top('cut').cut, reach: Math.min(...r.line.map(l => l.reach)), over: r.line.filter(l => l.tris > 250e3).length, frames: r.line.length, at: a, ...r, errors }; out.push(q);
  console.log(`${j.city} wave ${j.wave} ${j.time} ${OFF ? 'off' : 'on '} t ${j.t} slot ${j.slot}: ${q.tris} triangles (${q.calls} calls), over 250k in ${q.over} of ${q.frames}; bodies ${q.bodies} lod ${a.lod}, rest ${q.rest}, horde ${q.hordeMost}, camera ${r.height.toFixed(0)} m, taken away ${q.away}, radius ${q.reach}; limit ${q.ms.median.toFixed(2)}/${q.ms.p95.toFixed(2)}/${q.ms.max.toFixed(2)} cut ${r.cut.max.toFixed(2)} ms; pops ${r.pops} of ${r.watched}${errors.length ? ' ERRORS ' + errors.join('|') : ''}`);
}
try { const left = [...jobs]; await Promise.all([0, 1].map(async () => { for (let j; (j = left.shift()); ) await run(j).catch(e => console.log('FAILED', JSON.stringify(j), e.message.slice(0, 300))); })); } finally { await browser.close(); }
console.log(PAGE, table); if (opt('out')) writeFileSync(opt('out'), JSON.stringify(out));
