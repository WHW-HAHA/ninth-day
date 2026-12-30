// Puts accepted work into the real game: docs/game/. node tools/release.mjs [commit, default HEAD] [--try] [--lab] [--out .tmp/<folder>]
// --lab: puts the test ground of that commit into docs/test/ instead, so the user never tests somebody's half-finished files.
// --out: puts it into that folder instead (inside .tmp/ only), for trying the release itself without touching docs/test or docs/game.
// Always built from a commit, never from the working tree, so half-finished work cannot slip in. The portal (portal.html) and the works (forge.html) come from the same commit, built by that commit's own tools; a commit without them is released without them, and says so.
// Everything is built and checked in a folder under .tmp/ first, and only then takes the place of the old one: a failure leaves the old one as it was. A page that does not start (the game by night or by day, each city that has a file of its own, the portal, the works) is not released. --try: build and test only.
import { build } from 'esbuild'; import { execFile, execFileSync } from 'node:child_process'; import { mkdirSync, rmSync, cpSync, writeFileSync, existsSync, readFileSync, readdirSync, renameSync } from 'node:fs'; import { dirname, resolve, relative, isAbsolute } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { promisify } from 'node:util'; import { launch } from './weapon-lib.mjs'; import { cityFile, cityPack, pageFits } from './city-pack.mjs';
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url))).replaceAll('\\', '/'), t0 = Date.now(), usage = 'node tools/release.mjs [commit] [--try] [--lab] [--out .tmp/<folder>]';
const stop = (why, code = 1) => { console.log(why); process.exit(code); };
const within = (a, b) => { const r = relative(a, b); return !r.startsWith('..') && !isAbsolute(r); };      // b is a, or inside it
let dry = false, lab = false, want = null, into = null;
for (let i = 2; i < process.argv.length; i++) { const a = process.argv[i];
  if (a === '--try') dry = true; else if (a === '--lab') lab = true;
  else if (a === '--out' && process.argv[i + 1] && !process.argv[i + 1].startsWith('-')) into = resolve(ROOT, process.argv[++i]);
  else if (!a.startsWith('-') && want === null) want = a; else stop(`不认识的参数：${a}\n${usage}`, 2); }
const work = into ? `${into}.work` : `${ROOT}/.tmp/release`, home = into ?? `${ROOT}/docs/${lab ? 'test' : 'game'}`;
if (into && (!within(`${ROOT}/.tmp`, into) || !relative(`${ROOT}/.tmp`, into) || within(`${ROOT}/.tmp/release`, into) || within(into, `${ROOT}/.tmp/release`))) stop(`--out 只能是 .tmp/ 下面的一个文件夹（.tmp/release 是工作目录，不能用）：${into}`, 2);
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(), run = promisify(execFile);
let rev; try { rev = git('rev-parse', '--short', '--verify', `${want ?? 'HEAD'}^{commit}`); } catch { stop(`not released: 没有这个提交 ${want}`); }
const has = f => { try { git('cat-file', '-e', `${rev}:${f}`); return true; } catch { return false; } };
const tree = `${work}/tree`, play = `${tree}/docs/play`, stage = `${work}/stage`;

// ---------------------------------------------------------------- build: the commit unpacked into tree/, the files to publish gathered in stage/
rmSync(work, { recursive: true, force: true }); mkdirSync(tree, { recursive: true });
const PAGES = [{ name: '门户', page: 'portal.html', src: 'src/portal/main.js', tool: 'tools/portal-build.mjs', files: ['portal.html', 'portal.js', 'portal.css'], maybe: ['portal-dossier.js', 'portal-models'] },
  { name: '工厂', page: 'forge.html', src: 'src/forge/main.js', tool: 'tools/forge-build.mjs', files: ['forge.html', 'forge.js', 'forge.css'], maybe: [] }];
const pages = PAGES.filter(p => { if (has(p.src)) return true; console.log(`这个提交没有 ${p.name}（${p.src}），${p.page} 未放入`); return false; });
git('archive', '--format=tar', `--output=${work}/src.tar`, rev, 'src', 'docs/play/index.html', 'docs/play/assets', 'assets', 'package.json', ...(pages.length ? ['tools'] : []), ...(has('docs/play/portal.html') ? ['docs/play/portal.html'] : []));
execFileSync('tar', ['-xf', '../src.tar'], { cwd: tree });
mkdirSync(stage, { recursive: true }); mkdirSync(`${tree}/docs/art`, { recursive: true }); cpSync(`${play}/assets`, `${stage}/assets`, { recursive: true });      // before the portal's bake can rewrite tree's models.js: the game gets the committed one
if (existsSync(`${tree}/src/audio/stamp.js`)) {      // the recordings are a built file under an ignored name: without the matching one the game would play stand-ins for the whole match and say nothing
  const want = /'(\w+)'/.exec(readFileSync(`${tree}/src/audio/stamp.js`, 'utf8'))?.[1], pack = `${stage}/assets/recordings.js`;
  if (!existsSync(pack) || !readFileSync(pack, 'utf8').slice(0, 400).includes(want)) { console.error('docs/play/assets/recordings.js is missing from the commit or does not belong to src/audio/stamp.js: git add -f it. Nothing was released.'); process.exit(1); }
}
const bundle = (a, b, more) => build({ entryPoints: [`${tree}/${a}`], bundle: true, minify: true, format: 'iife', outfile: `${stage}/${b}`, logLevel: 'error', ...more }), why = e => `打包失败\n${String(e.stderr || e.message || e).slice(0, 2000)}`;
let cities = null;      // the files of the cities (C-178): made here from the commit's own numbers together with game.js, never the committed ones. A commit whose page does not ask for them (before C-178) has the cities inside game.js, as it was
try {
  if (/\bDATA = '[^']/.test(readFileSync(`${play}/index.html`, 'utf8'))) { cities = await cityPack(tree); cities.write(`${stage}/assets`); }
  await Promise.all([bundle('src/game/main.js', 'game.js', cities?.split), ...(readFileSync(`${play}/index.html`, 'utf8').includes('src="net.js"') ? [bundle('src/net/client.js', 'net.js')] : []), ...(lab ? [bundle('src/lab/lab.js', 'lab.js', cities?.split)] : [])]);
  cpSync(`${play}/index.html`, `${stage}/index.html`);      // net.js above: only for commits before C-168, whose page asks for it
  if (lab) { const page = readFileSync(`${stage}/index.html`, 'utf8'), tag = '<script src="game.js"></script>'; if (!page.includes(tag)) throw new Error('index.html: no game.js tag'); writeFileSync(`${stage}/lab.html`, page.replace(tag, '<script src="lab.js"></script>' + tag).replace(/<title>[^<]*<\/title>/, '<title>第九日 · 测试空间</title>')); }
} catch (e) { stop(`not released: ${why(e)}`); }
// the portal and the works build in their own processes while the game is being checked
const built = Object.fromEntries(pages.map(p => [p.page, (async () => {
  if (!has(p.tool)) throw new Error(`提交里有 ${p.src} 却没有 ${p.tool}`); await run(process.execPath, [`${tree}/${p.tool}`], { cwd: tree, maxBuffer: 1 << 24 });
  for (const f of p.files) cpSync(`${play}/${f}`, `${stage}/${f}`); for (const f of p.maybe) if (existsSync(`${play}/${f}`)) cpSync(`${play}/${f}`, `${stage}/${f}`, { recursive: true });
})()]));
const allBuilt = Promise.allSettled(Object.values(built));
const listed = ['index.html', ...pages.map(p => p.page), ...(lab ? ['lab.html'] : [])];
writeFileSync(`${stage}/version.json`, JSON.stringify({ commit: rev, title: git('log', '-1', '--format=%s', rev), released: new Date().toLocaleString('sv'), pages: listed }, null, 1));

// ---------------------------------------------------------------- check: what is in stage/ is what gets published
let bad = 0;
const fail = (what, why) => { bad++; console.log('FAIL', what, why); };
const url = f => pathToFileURL(`${stage}/${f}`).href, limit = (p, s) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error(`${s} 秒还没起来`)), s * 1000); })]).finally(() => clearTimeout(t)); };
const { browser, open } = await launch();
const match = (time, city = '') => async () => {
  const p = await limit(open(url('index.html'), `go=1&kind=anvil&seed=3&time=${time}${city && '&city=' + city}`, { w: 1280, h: 720 }), 90);
  try {
    const r = await p.evaluate(() => { __hold(true); for (let i = 0; i < 45; i++) __step(0.1, 20, false); __step(1 / 30, 2); const s = __sim().state; return { city: __sim().city, phase: s.phase, wave: s.wave, killed: Math.round(s.stats.killed), kind: s.players[__info().me].kind }; });
    await p.screenshot({ path: `${work}/${city || time}.jpg`, type: 'jpeg', quality: 88 }); const good = !p.errors.length && r.killed > 100 && (!city || r.city?.split('.')[0] === city); if (!good) bad++; console.log(good ? 'ok  ' : 'FAIL', city || time, JSON.stringify(r), p.errors.slice(0, 2).join(' | ').slice(0, 300));
  } finally { await p.context().close(); }
};
const site = ({ page: file, name }) => async () => {
  await allBuilt; try { await built[file]; } catch (e) { fail(name, why(e)); return; }      // all of them: the pages link to each other
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, locale: 'zh-CN' }), page = await ctx.newPage(), errors = [];
  let crashed; const crash = new Promise((_, no) => { crashed = no; }); crash.catch(() => {});
  page.on('pageerror', e => { errors.push(e.message); crashed(new Error(e.message)); }); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); }); page.on('requestfailed', r => errors.push(`打不开 ${r.url()}`));
  const ready = () => Promise.race([page.waitForFunction(() => window.__ready, null, { timeout: 60000 }), crash]);
  try {
    await page.goto(url(file)); await ready();
    await page.evaluate(() => { localStorage.setItem('ls.intro', '1'); localStorage.setItem('ls.name', 'try'); localStorage.setItem('ls.arsenal', 'cn'); }); await page.reload(); await ready();      // past the opening, to the page itself
    const links = await page.$$eval('a[href]', a => a.map(x => x.href)), missing = links.filter(h => h.startsWith('file:') && !existsSync(fileURLToPath(h.split(/[?#]/)[0])));
    if (missing.length) errors.push(`链接指向不存在的文件：${missing[0]}`);
    await page.screenshot({ path: `${work}/${file.replace('.html', '')}.jpg`, type: 'jpeg', quality: 88 });
    // the showrooms load only when they are opened
    let room = ''; if (file === 'portal.html' && existsSync(`${stage}/portal-dossier.js`)) { await page.addScriptTag({ url: url('portal-dossier.js') }); for (const f of readdirSync(`${stage}/portal-models`)) await page.addScriptTag({ url: url(`portal-models/${f}`) });
      const button = page.locator('.tools button').nth(1); if (await button.count()) { await button.click(); await page.waitForTimeout(800); room = '，军械页也开过'; } }
    if (errors.length) fail(name, errors.slice(0, 3).join(' | ').slice(0, 400)); else console.log('ok  ', file, `${links.length} 个链接${room}`);
  } finally { await ctx.close(); }
};
const jobs = [['night', match('night')], ['day', match('day')], ...(cities?.names ?? []).map((c, i) => [c, match(i % 2 ? 'day' : 'night', c)]), ...pages.map(p => [p.page, site(p)])];
try {      // two pages at a time, no more
  await Promise.all([0, 1].map(async () => { for (let j; (j = jobs.shift());) try { await j[1](); } catch (e) { fail(j[0], String(e.message ?? e).slice(0, 300)); } }));
} finally { await browser.close(); }

// every page or script the built pages point at has to be there (the links are put together at run time, so read them out of the files)
for (const f of pages.flatMap(p => [...p.files, ...p.maybe]).filter(f => /\.(html|js)$/.test(f) && existsSync(`${stage}/${f}`))) {
  const text = readFileSync(`${stage}/${f}`, 'utf8'), refs = new Set([...text.matchAll(/["'`]((?:\.\/)?(?:[\w-]+\/)?[\w-]+\.html)(?=[?#"'`])/g), ...(f.endsWith('.html') ? text.matchAll(/(?:src|href)="([\w./-]+\.(?:js|css))"/g) : text.matchAll(/["'`](portal-[\w-]+\.js)["'`]/g))].map(m => m[1]));
  for (const r of refs) if (!existsSync(`${stage}/${r}`)) fail(f, `指向 ${r}，目标目录里没有`);
}
for (const why of await pageFits(tree, readFileSync(`${stage}/index.html`, 'utf8'), readFileSync(`${stage}/game.js`, 'utf8'))) fail('index.html', why);      // the pages are only opened from file://, where nobody misses the server
for (const c of cities?.names ?? []) { const f = `${stage}/assets/${cityFile(c)}`; if (!existsSync(f) || !readFileSync(f, 'utf8').includes(cities.stamps[c]) || !readFileSync(`${stage}/game.js`, 'utf8').slice(0, 2000).includes(cities.stamps[c])) fail(cityFile(c), '城市文件不在，或者和 game.js 不是同一次打包'); }
// ---------------------------------------------------------------- publish: the whole folder at once
const files = readdirSync(stage, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).length, took = () => `${((Date.now() - t0) / 1000).toFixed(1)} 秒`;
if (bad) stop(`not released（${home} 没有动）`); if (dry) stop(`${rev} would be fine（${listed.join('、')}，${files} 个文件，${took()}）`, 0);
const move = (a, b) => { for (let i = 0; ; i++) try { return renameSync(a, b); } catch (e) { if (i >= 10) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 300); } };      // a virus scanner may hold a fresh file for a moment
const old = `${work}/old`; mkdirSync(dirname(home), { recursive: true });
try {
  if (existsSync(home)) move(home, old);
  try { move(stage, home); } catch (e) { if (existsSync(old)) move(old, home); throw e; }
} catch (e) { stop(`not released: 换不进 ${home}（有程序占着它？），原样保留\n${e.message}`); }
rmSync(old, { recursive: true, force: true });
console.log(`released ${rev} → ${into ? home : lab ? 'docs/test/lab.html' : 'docs/game/index.html'}（${listed.join('、')}，${files} 个文件，${took()}）`);
