// node tools/portal-build.mjs — bundles only the portal: src/portal/main.js → docs/play/portal.js, src/portal/portal.css → docs/play/portal.css. build.mjs runs it too.
// Also the two showrooms (军械, 档案收录), which load only when they are opened: src/portal/dossier/ → docs/play/portal-dossier.js, and one file per model, .tmp/bake/<id> → docs/play/portal-models/<id>.js (tools/bake.mjs makes them; it runs first in build.mjs).
// PORTAL_CARS=1 PORTAL_OUT=.tmp/… node tools/portal-build.mjs — a copy somewhere else in which the switch of src/portal/service.js is on; the page people open is not touched. portal-check looks at such a copy.
// In portal.css a length can be written in sheet pixels: 24u is 24 pixels on the 1600×900 design sheet and scales with the window (1u = 1/16 rem). Colours come from the group "portal" in src/art/tokens.js.
import { build, transform } from 'esbuild'; import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'; import { deflateRawSync, gzipSync } from 'node:zlib'; import { resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url))), at = f => resolve(ROOT, f), read = f => readFileSync(at(f), 'utf8');
const OUT = process.env.PORTAL_OUT ?? 'docs/play', CARS = !!process.env.PORTAL_CARS; if (CARS && OUT === 'docs/play') throw new Error('PORTAL_CARS needs a PORTAL_OUT: the page people open follows src/portal/service.js');
const cars = { name: 'cars', setup(b) { if (CARS) b.onLoad({ filter: /portal[\\/]service\.js$/ }, a => { const s = readFileSync(a.path, 'utf8'), to = s.replace('NEW_CARS = false', 'NEW_CARS = true'); if (!to.includes('NEW_CARS = true')) throw new Error('service.js: the switch has moved'); return { contents: to, loader: 'js' }; }); } };
const sheetCss = async file => (await transform(read(file).replace(/(?<![\w#.])(\d*\.?\d+)u\b/g, (_, n) => `${+(n / 16).toFixed(5)}rem`), { loader: 'css', minify: true, charset: 'utf8', target: ['safari16', 'chrome110'] })).code;
export async function portal() {
  if (OUT !== 'docs/play') { mkdirSync(at(OUT), { recursive: true }); copyFileSync(at('docs/play/portal.html'), at(`${OUT}/portal.html`)); }
  const { GROUPS } = await import('../src/art/tokens.js'), own = Object.entries(GROUPS.portal.of).map(([k, [hex]]) => [k, hex]);
  // the page takes only its own nine colours along: the game's table grows with every city and beast
  const colours = { name: 'colours', setup(b) { b.onLoad({ filter: /art[\\/]tokens\.js$/ }, () => ({ contents: `export const C = ${JSON.stringify(Object.fromEntries(own))};`, loader: 'js' })); } };
  await build({ entryPoints: [at('src/portal/main.js')], bundle: true, minify: true, format: 'iife', charset: 'utf8', target: ['safari16', 'chrome110'], outfile: at(`${OUT}/portal.js`), logLevel: 'error', plugins: [colours, cars] });
  const vars = own.map(([k, hex]) => `--${k}:${hex}`).join(';');
  const small = await sheetCss('src/portal/portal.css');
  writeFileSync(at(`${OUT}/portal.css`), `:root{${vars}}\n${small}${read('src/portal/fonts.css')}`);
}
/** The showrooms. The game's model files run unchanged: what they ask of the street around them comes from src/portal/dossier/stand-ins.js instead. */
export async function dossier() {
  const css = await sheetCss('src/portal/dossier/dossier.css') + read('src/portal/dossier/fonts.css'), crowd = read('src/game/horde.js').match(/export const CROWD_X = (\d+)/); if (!crowd) throw new Error('src/game/horde.js: CROWD_X has moved; the numbers in src/portal/dossier/numbers.js need it');
  const swap = { name: 'stand-ins', setup(b) {
    b.onResolve({ filter: /(^|\/)(look|day|crowd-sim|baked)\.js$|shared\/layout\.js$/ }, a => (/src[\\/](game|art)[\\/]/.test(a.importer) ? { path: at('src/portal/dossier/stand-ins.js') } : null));
    b.onResolve({ filter: /^dossier\.css$/ }, () => ({ path: 'css', namespace: 'made' })); b.onLoad({ filter: /.*/, namespace: 'made' }, () => ({ contents: css, loader: 'text' })); } };
  const out = await build({ entryPoints: [at('src/portal/dossier/main.js')], bundle: true, minify: true, format: 'iife', charset: 'utf8', target: ['safari16', 'chrome110'], outfile: at(`${OUT}/portal-dossier.js`), logLevel: 'error', metafile: true, define: { __CROWD_X__: crowd[1], 'window.__THREE__': 'undefined' }, plugins: [swap, cars] });
  // the models: only the full version of each, packed by itself
  const list = [...new Set(Object.values((await models()).MODELS).flatMap(m => m.files))], dir = at(`${OUT}/portal-models`); if (list.some(id => !existsSync(at(`.tmp/bake/${id}.bin`)))) await (await import('./bake.mjs')).bake({ quiet: true });
  mkdirSync(dir, { recursive: true }); for (const f of readdirSync(dir)) if (!list.includes(f.replace(/\.js$/, ''))) rmSync(`${dir}/${f}`);
  for (const id of list) {
    const o = JSON.parse(read(`.tmp/bake/${id}.json`))['{}'], raw = readFileSync(at(`.tmp/bake/${id}.bin`)), from = Math.min(...[o.body, o.fx].filter(Boolean).flatMap(m => Object.values(m.at))); for (const m of [o.body, o.fx]) if (m) for (const k in m.at) m.at[k] -= from;
    const head = Buffer.from(JSON.stringify(o)), n = Buffer.alloc(4); n.writeUInt32LE(head.length); const text = `(globalThis.LSMODEL??={})[${JSON.stringify(id)}]={v:${PACK},data:"${deflateRawSync(Buffer.concat([n, head, raw.subarray(from, from + o.raw)]), { level: 9 }).toString('base64')}"};\n`, file = `${dir}/${id}.js`; if (!existsSync(file) || readFileSync(file, 'utf8') !== text) writeFileSync(file, text);
  }
  return { list, meta: out.metafile };
}
const PACK = +read('src/art/pack.js').match(/export const PACK = (\d+)/)[1];
/** The table of models, read by running the bundle's own list: src/portal/dossier/files.js has no pictures in it. */
const models = async () => { const o = await build({ entryPoints: [at('src/portal/dossier/files.js')], bundle: true, write: false, format: 'esm', logLevel: 'error', plugins: [cars] }); return import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64')); };
await portal(); await dossier();
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const kb = n => (n / 1024).toFixed(1) + ' KB'; let raw = 0, zip = 0; for (const f of ['portal.html', 'portal.js', 'portal.css']) { const b = readFileSync(at(`${OUT}/${f}`)), g = gzipSync(b).length; raw += b.length; zip += g; console.log(f.padEnd(12), kb(b.length).padStart(10), 'gzip', kb(g).padStart(9)); } console.log('total'.padEnd(12), kb(raw).padStart(10), 'gzip', kb(zip).padStart(9));
  const late = f => { const b = readFileSync(at(`${OUT}/${f}`)); return [b.length, gzipSync(b).length]; }, sizes = readdirSync(at(`${OUT}/portal-models`)).map(f => late('portal-models/' + f)), [a, b] = late('portal-dossier.js'); console.log(`only when opened: portal-dossier.js ${kb(a)} gzip ${kb(b)}; ${sizes.length} models, each ${kb(Math.min(...sizes.map(s => s[1])))}–${kb(Math.max(...sizes.map(s => s[1])))} gzip, all ${kb(sizes.reduce((n, s) => n + s[1], 0))}`);
}
