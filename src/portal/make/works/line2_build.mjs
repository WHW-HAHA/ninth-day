// 打包长产线小样：node src/portal/make/works/line2_build.mjs。零件文件 parts.js 由 line2_parts.py 写，这里不动它。
import { build } from 'esbuild'; import { readFileSync, statSync } from 'node:fs'; import { gzipSync } from 'node:zlib';
const root = new URL('../../../../', import.meta.url), out = new URL('docs/play/draft/works/c290_mock/', root), file = n => decodeURIComponent(new URL(n, out).pathname.slice(1));
await build({ entryPoints: [decodeURIComponent(new URL('line2_page.js', import.meta.url).pathname.slice(1))], bundle: true, minify: true, format: 'iife', target: 'safari15', outfile: file('line.js'), logLevel: 'warning' });
for (const n of ['line.js', 'parts.js']) console.log(n, Math.round(statSync(file(n)).size / 1024), 'KB, gz', Math.round(gzipSync(readFileSync(file(n))).length / 1024), 'KB');
