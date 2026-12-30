// node tools/forge-build.mjs — bundles only the works page (工厂): src/forge/main.js → docs/play/forge.js, forge.css + fonts.css → docs/play/forge.css, and writes docs/play/forge.html. Same way as tools/portal-build.mjs: "24u" in the css is 24 pixels on the 1600×900 sheet, colours come from the group "portal" in src/art/tokens.js.
import { build, transform } from 'esbuild'; import { readFileSync, writeFileSync } from 'node:fs'; import { gzipSync } from 'node:zlib'; import { resolve } from 'node:path'; import { fileURLToPath } from 'node:url'; import { GROUPS } from '../src/art/tokens.js';
const at = f => resolve(fileURLToPath(new URL('..', import.meta.url)), f), read = f => readFileSync(at(f), 'utf8'), target = ['safari16', 'chrome110'];
export async function forge() {
  await build({ entryPoints: [at('src/forge/main.js')], bundle: true, minify: true, format: 'iife', charset: 'utf8', target, outfile: at('docs/play/forge.js'), logLevel: 'error' });
  const sheet = read('src/forge/forge.css').replace(/(?<![\w#.])(\d*\.?\d+)u\b/g, (_, n) => `${+(n / 16).toFixed(5)}rem`), css = (await transform(sheet, { loader: 'css', minify: true, charset: 'utf8', target })).code;
  writeFileSync(at('docs/play/forge.css'), `:root{${Object.entries(GROUPS.portal.of).map(([k, [hex]]) => `--${k}:${hex}`).join(';')}}\n${css}${read('src/forge/fonts.css')}`);
  writeFileSync(at('docs/play/forge.html'), `<!doctype html>
<!-- The works (工厂). Source: src/forge/. Bundle: node tools/forge-build.mjs. Opens by double click; loads nothing from the network. ?city=paris and ?lang=en are read. -->
<html lang="zh-CN"><head><meta charset="utf-8"><title>第九日 · 工厂</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#040608"><meta name="color-scheme" content="dark">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23040608'/%3E%3Ccircle cx='16' cy='16' r='7' fill='%23ffb25a'/%3E%3C/svg%3E">
<link rel="stylesheet" href="forge.css"></head>
<body><div id="page"></div><script src="forge.js"></script></body></html>
`);
}
await forge(); let raw = 0, zip = 0; const kb = n => (n / 1024).toFixed(1) + ' KB'; for (const f of ['forge.html', 'forge.js', 'forge.css']) { const b = readFileSync(at('docs/play/' + f)), g = gzipSync(b).length; raw += b.length; zip += g; console.log(f.padEnd(12), kb(b.length).padStart(9), ' gzip', kb(g).padStart(8)); } console.log('total'.padEnd(12), kb(raw).padStart(9), ' gzip', kb(zip).padStart(8));
