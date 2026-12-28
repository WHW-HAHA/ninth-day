// node tools/ruin-build.mjs [--size] : builds docs/play/ruin-test.js. Separate from build.mjs, so a half finished collapse never stops the game from building. --size: what the feature adds to a download.
import { build } from 'esbuild'; import { readFileSync } from 'node:fs'; import { gzipSync } from 'node:zlib';
const night = readFileSync('src/game/main.js', 'utf8').match(/const NIGHT = (\{[^}]*\})/)?.[1]; if (!night) throw new Error('src/game/main.js: the line with NIGHT has changed');
const o = { bundle: true, minify: true, format: 'iife', logLevel: 'warning' };
await build({ ...o, entryPoints: ['src/ruin/page.js'], outfile: 'docs/play/ruin-test.js', define: { NIGHT_SKY: JSON.stringify(new Function('return ' + night)()) } });
if (process.argv.includes('--size')) { const r = await build({ ...o, format: 'esm', write: false, stdin: { contents: "export * from './src/ruin/view.js';export * from './src/ruin/rules.js';", resolveDir: '.' }, plugins: [{ name: 'own', setup(b) { b.onResolve({ filter: /.*/ }, a => (a.kind !== 'entry-point' && !/ruin/.test(a.path) && !/^\.\/(solid|skins|shapes|cut|rules)/.test(a.path) ? { path: a.path, external: true } : undefined)); } }] }); const b = r.outputFiles[0].contents; console.log(`added: ${(b.length / 1024).toFixed(1)} KB, ${(gzipSync(b).length / 1024).toFixed(1)} KB compressed`); }
console.log('built docs/play/ruin-test.html');
