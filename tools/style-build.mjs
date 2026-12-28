// node tools/style-build.mjs [--size] : 打包 docs/play/style-test.js（第八街区新外观的预览页，C-084）。和 build.mjs 分开也能单独跑。--size：这套东西给下载加了多少。
import { build } from 'esbuild'; import { readFileSync } from 'node:fs'; import { gzipSync } from 'node:zlib';
const night = readFileSync('src/game/main.js', 'utf8').match(/const NIGHT = (\{[^}]*\})/)?.[1]; if (!night) throw new Error('src/game/main.js: the line with NIGHT has changed');
const o = { bundle: true, minify: true, format: 'iife', logLevel: 'warning' };
await build({ ...o, entryPoints: ['src/style-test/page.js'], outfile: 'docs/play/style-test.js', define: { NIGHT_SKY: JSON.stringify(new Function('return ' + night)()) } });
if (process.argv.includes('--size')) {
  const own = /style-|block8/, ext = { name: 'own', setup(b) { b.onResolve({ filter: /.*/ }, a => (a.kind !== 'entry-point' && !own.test(a.path) ? { path: a.path, external: true } : undefined)); } };
  const one = async (src, skipFont) => { const r = await build({ ...o, format: 'esm', write: false, stdin: { contents: src, resolveDir: '.' }, plugins: [skipFont ? { name: 'nofont', setup(b) { b.onResolve({ filter: /style-font/ }, a => ({ path: a.path, external: true })); } } : { name: 'x', setup() {} }, ext] }); const c = r.outputFiles[0].contents; return [c.length / 1024, gzipSync(c).length / 1024]; };
  const all = "export * from './src/art/make/block8.js';export * from './src/art/make/style-fort.js';export * from './src/art/make/style-marks.js';export * from './src/art/make/style-cables.js';export * from './src/art/make/style-shrine.js';";
  const [a, az] = await one(all, true), [f, fz] = await one("export * from './src/art/make/style-font.js';", false);
  console.log(`代码（套件 + 第八街区）：${a.toFixed(1)} KB，gzip ${az.toFixed(1)} KB（上限 60）\n标记图集的字体：${f.toFixed(1)} KB，gzip ${fz.toFixed(1)} KB（目标 ≤ 40）`);
}
console.log('built docs/play/style-test.html');
