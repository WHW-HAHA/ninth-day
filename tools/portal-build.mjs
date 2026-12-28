// node tools/portal-build.mjs — bundles only the portal: src/portal/main.js → docs/play/portal.js, src/portal/portal.css → docs/play/portal.css. build.mjs runs it too.
// In portal.css a length can be written in sheet pixels: 24u is 24 pixels on the 1600×900 design sheet and scales with the window (1u = 1/16 rem). Colours come from the group "portal" in src/art/tokens.js.
import { build, transform } from 'esbuild'; import { readFileSync, writeFileSync, statSync } from 'node:fs'; import { gzipSync } from 'node:zlib'; import { resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url))), at = f => resolve(ROOT, f), read = f => readFileSync(at(f), 'utf8');
export async function portal() {
  const { GROUPS } = await import('../src/art/tokens.js'), own = Object.entries(GROUPS.portal.of).map(([k, [hex]]) => [k, hex]);
  // the page takes only its own nine colours along: the game's table grows with every city and beast
  const colours = { name: 'colours', setup(b) { b.onLoad({ filter: /art[\\/]tokens\.js$/ }, () => ({ contents: `export const C = ${JSON.stringify(Object.fromEntries(own))};`, loader: 'js' })); } };
  await build({ entryPoints: [at('src/portal/main.js')], bundle: true, minify: true, format: 'iife', charset: 'utf8', target: ['safari16', 'chrome110'], outfile: at('docs/play/portal.js'), logLevel: 'error', plugins: [colours] });
  const vars = own.map(([k, hex]) => `--${k}:${hex}`).join(';');
  const css = read('src/portal/portal.css').replace(/(?<![\w#.])(\d*\.?\d+)u\b/g, (_, n) => `${+(n / 16).toFixed(5)}rem`), small = (await transform(css, { loader: 'css', minify: true, charset: 'utf8', target: ['safari16', 'chrome110'] })).code;
  writeFileSync(at('docs/play/portal.css'), `:root{${vars}}\n${small}${read('src/portal/fonts.css')}`);
}
await portal();
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const kb = n => (n / 1024).toFixed(1) + ' KB'; let raw = 0, zip = 0; for (const f of ['portal.html', 'portal.js', 'portal.css']) { const b = readFileSync(at('docs/play/' + f)), g = gzipSync(b).length; raw += b.length; zip += g; console.log(f.padEnd(12), kb(b.length).padStart(10), 'gzip', kb(g).padStart(9)); } console.log('total'.padEnd(12), kb(raw).padStart(10), 'gzip', kb(zip).padStart(9));
}
