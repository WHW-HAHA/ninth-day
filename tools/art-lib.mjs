// 素材工具共用的部分：把 src/art 打包给 node 用，算内容指纹，写素材台要的数据。
import { build } from 'esbuild'; import { createHash } from 'node:crypto'; import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'; import { dirname, resolve } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..'), at = p => resolve(ROOT, p), read = p => readFileSync(at(p), 'utf8');
export const sha = (...xs) => { const h = createHash('sha1'); for (const x of xs) h.update(x); return h.digest('hex').slice(0, 12); };
export const VIEWS = { night: '夜战游戏大小', day: '白昼游戏大小', near: '近景', black: '剪影', map: '全图视角' };

/** 登记表、生成函数、烘焙格式，一次打成 node 能用的模块。 */
export async function art() {
  mkdirSync(at('.tmp/bake'), { recursive: true }); const out = at(`.tmp/bake/art-${process.pid}.mjs`);
  await build({ stdin: { contents: "export * from './src/art/catalog.js';export * from './src/art/live.js';export * from './src/art/pack.js';export * from './src/art/tokens.js';export { STYLES } from './src/styles.js';export { DAYPAL } from './src/game/day.js';", resolveDir: ROOT }, bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error', absWorkingDir: ROOT });
  const m = await import(pathToFileURL(out) + '?' + Date.now()); const { rmSync } = await import('node:fs'); rmSync(out, { force: true }); return m;
}
/** 一个素材的输入有没有变：生成函数、参数、颜色表、建模工具、烘焙格式。 */
export function inputHash(a) { const f = ['src/art/kit.js', 'src/art/pack.js', 'src/art/tokens.js', 'src/builder.js', ...(a.file ? [`src/art/make/${a.file}.js`] : ['src/art/make/town.js', 'src/art/make/town-day.js', 'src/city.js'])]; return sha(...f.map(read), a.params ? read(`assets/params/${a.id}.json`) : '', JSON.stringify(a.variants ?? [])); }
export const readJson = (p, d) => { try { return JSON.parse(read(p)); } catch { return d; } };
export function sheetsOf(id) { const dir = at(`docs/art/sheets/${id}`); if (!existsSync(dir)) return {}; const o = {}; for (const f of readdirSync(dir)) { const m = /^v(\d+)-(night|day|near|black|map)\.jpg$/.exec(f); if (m) (o[m[1]] ??= []).push(m[2]); } return o; }

/** 写 docs/art/data.js：素材台双击就能打开，所以数据也走 <script>。 */
export function writeData(A, stats) {
  const src = Object.fromEntries(readdirSync(at('src/art/make')).map(f => [f, read('src/art/make/' + f)])), used = {};
  for (const [f, s] of Object.entries(src)) for (const [, k] of s.matchAll(/\bC\.(\w+)/g)) (used[k] ??= new Set()).add(f.replace('.js', ''));
  const assets = A.CATALOG.map(a => { const { make, names, team, ...o } = a, file = a.params ? JSON.parse(read(`assets/params/${a.id}.json`)) : null; if (file) for (const q of Object.values(file.params)) if (q.color) (used[q.color] ??= new Set()).add(a.name); return { ...o, team: !!team, variants: (a.variants ?? []).map(v => ({ v, name: names?.(v) ?? JSON.stringify(v) })), stats: stats[a.id] ?? null, paramFile: file, sheets: sheetsOf(a.id) }; });
  const tokens = Object.entries(A.GROUPS).map(([k, g]) => ({ key: k, name: g.name, of: Object.entries(g.of).map(([n, [hex, use]]) => ({ n, hex, use, in: [...(used[n] ?? [])] })) }));
  const pals = [['夜战街景调色板（src/styles.js · A）', A.STYLES.A.pal], ['白昼街景调色板（src/game/day.js · DAYPAL）', A.DAYPAL]].map(([name, p]) => ({ name, of: Object.entries(p).filter(([, v]) => typeof v === 'string' ? v[0] === '#' : Array.isArray(v)) }));
  writeFileSync(at('docs/art/data.js'), 'window.ART=' + JSON.stringify({ assets, kinds: A.KINDS, views: VIEWS, tokens, pals, pack: stats.$pack }) + ';\n');
}
