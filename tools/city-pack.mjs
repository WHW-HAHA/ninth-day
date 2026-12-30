// The data of the cities outside Block 8, each in a file of its own that only its own page asks for (C-178, docs/design/TECH.md 10.1).
// Only the pages people download are packed like this (game.js, lab.js). Rules, server and tools import src/shared/city/*.js as ever, and those files know nothing about it.
//   const pack = await cityPack(root);  pack.write(folder);  build({ ..., ...pack.split })
// split: a plugin that leaves the data out of the bundle and takes it from window.LSCITY, and a line round the bundle: when the city of this page did not arrive, or comes from another build, the page says so (__noCity in index.html) and nothing of the bundle runs.
// data() makes the plan anew at every call: lab.js and game.js stand on one page and must not share one that somebody may write to.
//   node tools/heavy.mjs node tools/city-pack.mjs [--site docs/play]      the check: the same map, and the same match, from the source files and from the files of the site
import { build } from 'esbuild'; import { createHash } from 'node:crypto'; import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'; import { resolve } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url))), PART = /[\\/]shared[\\/]city[\\/]([\w-]+)\.js$/;
export const cityFile = name => `city-${name}.js`;

/** root: the tree to pack, the project itself or a commit unpacked somewhere. Which cities there are is said in one place, CITIES in its src/shared/layout.js. */
export async function cityPack(root = ROOT) {
  const { CITIES } = await import(pathToFileURL(resolve(root, 'src/shared/layout.js')).href), names = Object.keys(CITIES).filter(n => n !== 'block8'), texts = {}, stamps = {};
  const raw = { name: 'raw', setup(b) { b.onResolve({ filter: /^\.\/free\.js$/ }, () => ({ path: 'free', namespace: 'raw' })); b.onLoad({ filter: /.*/, namespace: 'raw' }, () => ({ contents: 'export const freePlan = D => D;' })); } };      // the numbers as they are written, before the rules make a plan of them
  for (const n of names) {
    const { outputFiles: [{ text }] } = await build({ entryPoints: [resolve(root, `src/shared/city/${n}.js`)], bundle: true, minify: true, format: 'iife', globalName: 'M', write: false, logLevel: 'error', plugins: [raw] });
    stamps[n] = createHash('sha256').update(text).digest('hex').slice(0, 12); texts[n] = `(globalThis.LSCITY??={}).${n}={stamp:"${stamps[n]}",data(){${text.trim()}return M.plan()}};\n`;
  }
  const plugin = { name: 'city', setup(b) { b.onLoad({ filter: PART }, a => { const n = PART.exec(a.path)[1]; return names.includes(n) ? { loader: 'js', contents: `import { freePlan } from './free.js';\nexport const plan = () => { const c = globalThis.LSCITY?.${n}; if (!c) { globalThis.__noCity?.(); throw new Error('no data for ${n} on this page'); } return freePlan(c.data()); };` } : null; }); } };
  const banner = `((w,c,s)=>{if(c&&!w.__cityLost&&w.LSCITY?.[c]?.stamp!==s[c])w.__noCity()})(window,window.__city,${JSON.stringify(stamps)});if(!window.__cityLost){`;
  return { names, texts, stamps, split: { plugins: [plugin], banner: { js: banner }, footer: { js: '}' } },
    /** Writes the files into a folder, and takes away those of cities that are no more. */
    write(dir) { mkdirSync(dir, { recursive: true }); for (const f of readdirSync(dir)) if (/^city-[\w-]+\.js$/.test(f) && !names.some(n => cityFile(n) === f)) rmSync(`${dir}/${f}`); for (const n of names) { const f = `${dir}/${cityFile(n)}`; if (!existsSync(f) || readFileSync(f, 'utf8') !== texts[n]) writeFileSync(f, texts[n]); } } };
}

/** For release.mjs: does the page of a commit belong to the sources of the same commit (TECH-103)? Built pages are often committed on their own. Returns what is wrong, one line each. */
export async function pageFits(root, html, game) {
  const { MAP_IDS } = await import(pathToFileURL(resolve(root, 'src/shared/layout.js')).href), bad = [], list = /\/\*maps\*\/(.*?)\/\*maps\*\//.exec(html)?.[1].match(/[\w.]+/g), want = MAP_IDS?.filter(m => m !== 'block8');
  if (existsSync(resolve(root, 'src/net/client.js')) && !html.includes('src="net.js"') && !game.includes('last-street-seat')) bad.push('页面不要 net.js，game.js 里却没有联网客户端：index.html 和 src/game/session.js 不是一套');
  if (list && list.join() !== want.join()) bad.push(`页面里的城名单是 ${list.join('、')}，layout.js 里是 ${want.join('、')}：重新 node build.mjs 再提交`);
  return bad;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const at = process.argv.indexOf('--site'), site = resolve(at > 0 ? process.argv[at + 1] : `${ROOT}/docs/play`), pack = await cityPack(), sha = v => createHash('sha256').update(v).digest('hex').slice(0, 12); let bad = 0; const ok = (what, yes, note = '') => { if (!yes) bad++; console.log(yes ? 'ok  ' : 'FAIL', what, note); };
  // every value of a layout as one line each, functions asked at every second metre: two of them are the same when all the lines are
  const lines = L => { const o = [], ask = Object.keys(L).filter(k => typeof L[k] === 'function').sort(); const walk = (v, p, seen) => { if (typeof v === 'function') return; if (v === null || typeof v !== 'object') return void o.push(`${p}=${Object.is(v, -0) ? '-0' : String(v)}`); if (ArrayBuffer.isView(v)) return void o.push(`${p}=${v.constructor.name}:${sha(new Uint8Array(v.buffer, v.byteOffset, v.byteLength))}`); if (seen.includes(v)) return; for (const k of Object.keys(v)) walk(v[k], `${p}.${k}`, [...seen, v]); };
    walk(L, 'L', []); for (const k of ask) { const a = []; try { for (let x = -319; x < 320; x += 2) for (let z = -319; z < 320; z += 2) { const r = L[k](x, z, 1.5); a.push(r !== null && typeof r === 'object' ? JSON.stringify(r) : String(r)); } } catch (e) { a.push('throws ' + e.message); } o.push(`${k}()=${a.length}:${sha(a.join())}`); } return o; };
  const src = "export { createSim } from './src/sim/sim.js'; export { layoutOf } from './src/shared/layout.js'; export { versionOf } from './src/net/protocol.js';", make = async more => (await build({ stdin: { contents: src, resolveDir: ROOT }, bundle: true, format: 'iife', globalName: 'M', write: false, logLevel: 'error', ...more })).outputFiles[0].text;
  const plain = new Function(`${await make({})}return M;`)(), apart = new Function(`${await make({ plugins: pack.split.plugins })}return M;`)();
  for (const n of pack.names) {
    const f = `${site}/assets/${cityFile(n)}`; if (!existsSync(f)) { ok(`${n}: the file is there`, false, f); continue; } const text = readFileSync(f, 'utf8'); ok(`${n}: the file of the site is made from this source`, text === pack.texts[n], pack.stamps[n]);
    for (const js of ['game.js', 'lab.js']) if (existsSync(`${site}/${js}`)) ok(`${n}: ${js} expects this very file`, readFileSync(`${site}/${js}`, 'utf8').slice(0, 1000).includes(pack.stamps[n]));
    (0, eval)(text); const a = lines(plain.layoutOf(n)), b = lines(apart.layoutOf(n)), off = a.findIndex((v, i) => v !== b[i]); ok(`${n}: the same map, value by value`, a.length === b.length && off < 0, off < 0 ? `${a.length} values` : `${a[off]} | ${b[off]}`.slice(0, 300)); ok(`${n}: page and server agree on the version`, String(JSON.stringify(plain.versionOf(n))) === String(JSON.stringify(apart.versionOf(n))), JSON.stringify(plain.versionOf(n)));
    const play = M => { const s = M.createSim({ city: n, seed: 7 }); for (let i = 0; i < 1200; i++) s.step(); const { walkers, runners } = s.debug.field; return { t: s.state.time, killed: s.state.stats.killed, sum: sha(JSON.stringify([s.state.players.map(p => [p.x, p.z, p.hp, p.kills]), s.state.gates, [...walkers], [...runners]])) }; }, x = play(plain), y = play(apart); ok(`${n}: the same match after ${x.t.toFixed(0)} seconds`, x.killed > 0 && JSON.stringify(x) === JSON.stringify(y), JSON.stringify([x, y]));
  }
  console.log(bad ? `${bad} FAILED` : 'all passed'); process.exitCode = bad ? 1 : 0;
}
