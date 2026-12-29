// 素材工具共用的部分：把 src/art 打包给 node 用，算内容指纹，写素材台要的数据。
import { build } from 'esbuild'; import { createHash } from 'node:crypto'; import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'; import { dirname, resolve } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..'), at = p => resolve(ROOT, p), read = p => readFileSync(at(p), 'utf8');
export const sha = (...xs) => { const h = createHash('sha1'); for (const x of xs) h.update(x); return h.digest('hex').slice(0, 12); };
export const VIEWS = { night: '夜战游戏大小', day: '白昼游戏大小', near: '近景', black: '剪影', map: '全图视角' };
/** 素材实际出现在哪座城（标准图在那座城里拍）：tk 东京、sh 上海，其余第八街区；变异兽和犬群按它出没的城。 */
export const cityOfAsset = id => /\.tk-|tokyo|^foe\.(boar|bear|packtk)$/.test(id) ? 'tokyo' : /\.sh-|shanghai|^foe\.(buffalo|elephant|packsh)$/.test(id) ? 'shanghai' : 'block8';
/** 开一个真实显卡的浏览器（和 tools/play.mjs 同一套），临时文件放 E 盘。 */
export async function browser() { process.env.TEMP = process.env.TMP = at('.tmp'); const { createRequire } = await import('node:module'); const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test'); return chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }); }

/** 登记表、生成函数、烘焙格式，一次打成 node 能用的模块。 */
export async function art() {
  mkdirSync(at('.tmp/bake'), { recursive: true }); const out = at(`.tmp/bake/art-${process.pid}.mjs`);
  await build({ stdin: { contents: "export * from './src/art/catalog.js';export * from './src/art/live.js';export * from './src/art/pack.js';export * from './src/art/tokens.js';export { STYLES } from './src/styles.js';export { DAYPAL } from './src/game/day.js';", resolveDir: ROOT }, bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error', absWorkingDir: ROOT });
  const m = await import(pathToFileURL(out) + '?' + Date.now()); const { rmSync } = await import('node:fs'); rmSync(out, { force: true }); return m;
}
/** 一个素材的输入有没有变：生成函数、参数、颜色表、建模工具、烘焙格式。 */
export function inputHash(a) { const f = ['src/art/kit.js', 'src/art/pack.js', 'src/art/tokens.js', 'src/builder.js', ...(a.file ? [`src/art/make/${a.file}.js`] : ['src/art/make/town.js', 'src/art/make/town-day.js', 'src/city.js'])]; return sha(...f.map(read), a.params ? read(`assets/params/${a.id}.json`) : '', JSON.stringify(a.variants ?? [])); }
export const readJson = (p, d) => { try { return JSON.parse(read(p)); } catch { return d; } };
/** 版本和验收状态：每个素材一行，由工具维护，人只用 art-sheet --accept 改状态。 */
export const readStatus = () => readJson('assets/status.json', {});
export function writeStatus(o) { writeFileSync(at('assets/status.json'), '{\n' + Object.keys(o).sort().map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(o[k])}`).join(',\n') + '\n}\n'); }
export function sheetsOf(id) { const dir = at(`docs/art/sheets/${id}`); if (!existsSync(dir)) return {}; const o = {}; for (const f of readdirSync(dir)) { const m = /^v(\d+)-(night|day|near|black|map|compare)\.jpg$/.exec(f); if (m) (o[m[1]] ??= []).push(m[2]); } return o; }

/** 写 docs/art/data.js：素材台双击就能打开，所以数据也走 <script>。 */
export function writeData(A, stats) {
  const status = readStatus(), called = f => A.CATALOG.find(a => a.file === f)?.name ?? { town: '夜战街区', 'town-day': '白昼小镇' }[f] ?? f, src = Object.fromEntries(readdirSync(at('src/art/make')).map(f => [f, read('src/art/make/' + f)])), used = {};
  for (const [f, s] of Object.entries(src)) for (const [, k] of s.matchAll(/\bC\.(\w+)/g)) (used[k] ??= new Set()).add(called(f.replace('.js', '')));
  for (const k of ['me', 'mate', 'other']) used[k] = new Set(['四种己方单位']); (used.acidCore ??= new Set()).add('喷吐者');
  const assets = A.CATALOG.map(a => { const { make, names, team, ...o } = a, file = a.params ? JSON.parse(read(`assets/params/${a.id}.json`)) : null; if (file) for (const q of Object.values(file.params)) if (q.color) (used[q.color] ??= new Set()).add(a.name); return { ...o, version: status[a.id]?.version ?? 0, status: status[a.id]?.status ?? 'draft', team: !!team, variants: (a.variants ?? []).map(v => ({ v, name: names?.(v) ?? JSON.stringify(v) })), stats: stats[a.id] ?? null, paramFile: file, sheets: sheetsOf(a.id) }; });
  const tokens = Object.entries(A.GROUPS).map(([k, g]) => ({ key: k, name: g.name, of: Object.entries(g.of).map(([n, [hex, use]]) => ({ n, hex, use, in: k === 'ui' ? ['界面'] : [...(used[n] ?? [])] })) }));
  const pals = [['夜战街景调色板（src/styles.js · A）', A.STYLES.A.pal], ['白昼街景调色板（src/game/day.js · DAYPAL）', A.DAYPAL]].map(([name, p]) => ({ name, of: Object.entries(p).filter(([, v]) => typeof v === 'string' ? v[0] === '#' : Array.isArray(v)) }));
  writeFileSync(at('docs/art/data.js'), 'window.ART=' + JSON.stringify({ assets, kinds: A.KINDS, views: VIEWS, tokens, pals, pack: stats.$pack, row: readJson('docs/art/sheets/row.json', []) }) + ';\n');
}
