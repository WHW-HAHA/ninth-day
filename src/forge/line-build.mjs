// Packs the picture of the line for the works page: three.js and line.js in docs/play/assets/works/. parts.js next to them is written by Blender (node tools/works.mjs anvil) and only checked here: a table of bays that differs stops the build, a model that has moved on is a warning. build.mjs runs this; also on its own: node src/forge/line-build.mjs
import { build } from 'esbuild'; import { existsSync, readFileSync } from 'node:fs'; import { gzipSync } from 'node:zlib'; import { fileURLToPath } from 'node:url'; import { carried, late } from '../../tools/works.mjs';
const at = f => fileURLToPath(new URL('../../' + f, import.meta.url)), OUT = 'docs/play/assets/works/', target = ['safari16', 'chrome110'], NAMES = readFileSync(at('src/forge/three.js'), 'utf8').match(/\{ ([^}]+) \} from 'three'/)[1].split(', ');
/** For a bundle that takes three.js from the shared file instead of packing its own. A name that is not in src/forge/three.js is a warning of the build. */
export const oneThree = { name: 'one-three', setup(b) { b.onResolve({ filter: /^three$|fflate\.module\.js$/ }, a => ({ path: a.path, namespace: 'one-three' })); b.onLoad({ filter: /.*/, namespace: 'one-three' }, a => ({ contents: a.path === 'three' ? `const T = globalThis.LS3; export const ${NAMES.map(n => `${n} = /*@__PURE__*/ (() => T.${n})()`).join(', ')};` : 'export const inflateSync = globalThis.LS3.inflateSync;', loader: 'js' })); } };
export async function works() {
  if (!existsSync(at(OUT + 'parts.js'))) throw new Error(OUT + 'parts.js is missing: node tools/works.mjs anvil writes it');
  const table = JSON.parse(readFileSync(at('src/portal/make/works/cars/anvil.json'), 'utf8')); if (JSON.stringify(carried(table.out).stations) !== JSON.stringify(table.stations)) throw new Error('the bays in src/portal/make/works/cars/anvil.json are not those in ' + table.out + ': run node tools/works.mjs anvil');
  for (const l of await late()) console.warn('[works] ' + l);
  const o = { bundle: true, minify: true, format: 'iife', charset: 'utf8', target, logLevel: 'warning' };
  await build({ ...o, entryPoints: [at('src/forge/three.js')], globalName: 'LS3', footer: { js: 'globalThis.LS3=LS3;' }, outfile: at(OUT + 'three.js') });
  await build({ ...o, entryPoints: [at('src/forge/line.js')], plugins: [oneThree], outfile: at(OUT + 'line.js') });
}
await works();
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const f of ['three.js', 'line.js', 'parts.js']) { const b = readFileSync(at(OUT + f)); console.log(f.padEnd(9), (b.length / 1024).toFixed(1), 'KB, gzip', (gzipSync(b).length / 1024).toFixed(1), 'KB'); }
