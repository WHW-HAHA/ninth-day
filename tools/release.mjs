// Puts accepted work into the real game: docs/game/. node tools/release.mjs [commit, default HEAD] [--try]
// Always built from a commit, never from the working tree, so half-finished work cannot slip in. A page that does not start, by night or by day, is not released. --try: build and test only.
import { build } from 'esbuild'; import { execFileSync } from 'node:child_process'; import { mkdirSync, rmSync, cpSync, writeFileSync, existsSync } from 'node:fs'; import { launch } from './weapon-lib.mjs';
const ROOT = 'E:/last-street', args = process.argv.slice(2), dry = args.includes('--try'), git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { encoding: 'utf8' }).trim(), rev = git('rev-parse', '--short', args.find(a => !a.startsWith('--')) ?? 'HEAD');
const dir = `${ROOT}/.tmp/release`, out = `${dir}/docs/play`, home = `${ROOT}/docs/game`; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
git('archive', '--format=tar', `--output=${dir}/src.tar`, rev, 'src', 'docs/play/index.html', 'docs/play/assets', 'assets', 'package.json'); execFileSync('tar', ['-xf', 'src.tar'], { cwd: dir });
for (const [a, b] of [['src/game/main.js', 'game.js'], ['src/net/client.js', 'net.js']]) await build({ entryPoints: [`${dir}/${a}`], bundle: true, minify: true, format: 'iife', outfile: `${out}/${b}`, logLevel: 'error' });
const { browser, open } = await launch(); let bad = 0;
try { await Promise.all(['night', 'day'].map(async time => { try {
  const p = await open(`file:///${out}/index.html`, `go=1&kind=anvil&seed=3&time=${time}`, { w: 1280, h: 720 }), r = await p.evaluate(() => { __hold(true); for (let i = 0; i < 45; i++) __step(0.1, 20, false); __step(1 / 30, 2); const s = __sim().state; return { phase: s.phase, wave: s.wave, killed: Math.round(s.stats.killed), kind: s.players[__info().me].kind }; });
  await p.screenshot({ path: `${dir}/${time}.jpg`, type: 'jpeg', quality: 88 }); const good = !p.errors.length && r.killed > 100; if (!good) bad++; console.log(good ? 'ok  ' : 'FAIL', time, JSON.stringify(r), p.errors.slice(0, 2).join(' | ').slice(0, 300));
} catch (e) { bad++; console.log('FAIL', time, String(e).slice(0, 300)); } })); } finally { await browser.close(); }
if (bad) { console.log('not released'); process.exit(1); } if (dry) { console.log(`${rev} would be fine`); process.exit(0); }
if (existsSync(home)) rmSync(home, { recursive: true }); mkdirSync(home, { recursive: true }); for (const f of ['index.html', 'game.js', 'net.js', 'assets']) cpSync(`${out}/${f}`, `${home}/${f}`, { recursive: true });
writeFileSync(`${home}/version.json`, JSON.stringify({ commit: rev, title: git('log', '-1', '--format=%s', rev), released: new Date().toLocaleString('sv') }, null, 1)); console.log(`released ${rev} → docs/game/index.html`);
