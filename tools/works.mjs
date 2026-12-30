// 工厂页产线的零件文件：从车的精细模型重新拆一遍，或者查它是不是跟得上模型（C-303）。
//   node tools/works.mjs anvil            照 src/portal/make/works/cars/anvil.json 重新生成零件文件，再打包产线和工厂页。自己排队（heavy.mjs），外面不用再套；大约一分钟
//   node tools/works.mjs --check          每张顺序表都查：模型脚本、它引用的、零件库、车间、顺序表、颜色和数字，哪一样变了而零件文件没更新就报错（退出码 1）。不开 Blender，一两秒
//   两种都可以给一张别处的顺序表：node tools/works.mjs .tmp/x/anvil.json [--check]。产物写到表里的 out；out 不是正式位置就不打包
// 退出码：1 过期或没做成，4 有零件没人认领，75 没排上队、没有跑（过会儿再试）。
import { spawnSync } from 'node:child_process'; import { createHash } from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { inflateRawSync } from 'node:zlib'; import { build } from 'esbuild';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), at = f => path.resolve(ROOT, f), CARS = 'src/portal/make/works/cars/', LIVE = 'docs/play/assets/works/', TMP = at('.tmp/works'), EXE = process.env.BLENDER ?? 'C:/Program Files/Blender Foundation/Blender 5.3/blender.exe';
const sha = b => createHash('sha256').update(b).digest('hex').slice(0, 12), file = f => sha(Buffer.from(fs.readFileSync(at(f), 'latin1').replaceAll('\r\n', '\n'), 'latin1')), rel = f => path.relative(ROOT, at(f)).replaceAll('\\', '/');
const tables = () => fs.readdirSync(at(CARS)).filter(f => f.endsWith('.json')).map(f => CARS + f), call = t => 'node tools/works.mjs ' + (t.startsWith(CARS) ? path.basename(t, '.json') : t);

/** 颜色和漏板数字：从游戏源码里读，不抄（同 export_fine.py）。 */
async function bridge() {
  const kit = fs.readFileSync(at('src/portal/make/kit.py'), 'utf8'), names = [...new Set([...kit.matchAll(/^\s+'\w+':\s+\('(\w+)'/gm)].map(m => m[1]))];
  const o = await build({ stdin: { contents: "export { digits } from './src/art/make/arsenal-kit.js'; export { C } from './src/art/tokens.js';", resolveDir: ROOT }, bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'error', absWorkingDir: ROOT }), { digits, C } = await import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64'));
  const glyphs = [...'0123456789'].map(ch => { let t = []; digits({ emit: (_, T) => { t = T; } }, ch, [0, 0, 0], [1, 0, 0], [0, 1, 0], 1); return t.map(f => f.slice(0, 3).map(p => { const q = p.toArray ? p.toArray() : p; return [+(q[0] + 0.28).toFixed(4), +(q[1] + 0.5).toFixed(4)]; })); });
  return JSON.stringify({ tokens: Object.fromEntries(names.map(k => [k, C[k]])), digits: glyphs });
}

/** 一张顺序表的零件文件跟不跟得上。返回变了的来源，空的就是跟得上。 */
export async function stale(table, now) {
  const out = JSON.parse(fs.readFileSync(at(table), 'utf8')).out; if (!fs.existsSync(at(out))) return [`还没有 ${out}`];
  const s = fs.readFileSync(at(out), 'latin1'), i = s.lastIndexOf('\n//from '); if (i < 0) return [`${out} 里没有来源记录（旧办法做的）`];
  const made = JSON.parse(s.slice(i + 8)), off = []; if (made.table !== rel(table)) off.push(`${out} 是照 ${made.table} 做的`);
  for (const [f, h] of Object.entries(made.from)) if (!fs.existsSync(at(f))) off.push(f + ' 不见了'); else if (file(f) !== h) off.push(f);
  if (sha(now ?? await bridge()) !== made.bridge) off.push('颜色或漏板数字（src/art/tokens.js、arsenal-kit.js）'); return off;
}
/** 每张表都查，返回要说的话。 */
export async function late(list = tables()) { const now = await bridge(), say = []; for (const t of list) { const off = await stale(t, now); if (off.length) say.push(`产线没跟上模型：${rel(JSON.parse(fs.readFileSync(at(t), 'utf8')).out)} 过期了。变了的：${off.join('、')}。重新生成：${call(rel(t))}`); } return say; }
/** 零件文件里带着的工位表（网页画的就是它）。 */
export function carried(out) { const s = fs.readFileSync(at(out), 'latin1'), a = s.indexOf('"') + 1, raw = inflateRawSync(Buffer.from(s.slice(a, s.indexOf('"', a)), 'base64')); return JSON.parse(raw.subarray(4, 4 + raw.readUInt32LE(0)).toString()).line; }

async function make(table) {
  const car = JSON.parse(fs.readFileSync(at(table), 'utf8')), id = path.basename(table, '.json') + '-' + process.pid, job = path.join(TMP, id + '-bridge.json'), part = path.join(TMP, id + '.js'), log = path.join(TMP, id + '.log'); for (const d of ['tmp', 'user']) fs.mkdirSync(path.join(TMP, d), { recursive: true }); fs.writeFileSync(job, await bridge());
  const env = { ...process.env, TEMP: path.join(TMP, 'tmp'), TMP: path.join(TMP, 'tmp'), BLENDER_USER_RESOURCES: path.join(TMP, 'user'), PYTHONDONTWRITEBYTECODE: '1', PYTHONIOENCODING: 'utf-8', PYTHONUTF8: '1' };
  const r = spawnSync(process.execPath, [at('tools/heavy.mjs'), EXE, '-b', '--factory-startup', '-noaudio', '-t', '4', '--python-exit-code', '9', '-P', at('src/portal/make/works/shop.py'), '--', job, at(table), part], { cwd: ROOT, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1 << 26 }); fs.writeFileSync(log, r.stdout ?? ''); fs.rmSync(job, { force: true });
  console.log((r.stdout ?? '').split(/\r?\n/).filter(l => l && !/^(Blender|Read )/.test(l)).join('\n')); if (r.status || !fs.existsSync(part)) { console.error(r.status === 75 ? '没排上队，没有跑，过会儿再试' : `没做成（退出码 ${r.status}），原来的零件文件没动。记录：${rel(log)}`); return r.status || 1; }
  const was = fs.existsSync(at(car.out)) ? fs.statSync(at(car.out)).size : 0; fs.copyFileSync(part, at(car.out)); fs.rmSync(part); console.log(`${rel(car.out)}：${(was / 1024).toFixed(0)} → ${(fs.statSync(at(car.out)).size / 1024).toFixed(0)} KB（没压缩的文件大小）`);
  if (rel(car.out).startsWith(LIVE)) for (const f of ['src/forge/line-build.mjs', 'tools/forge-build.mjs']) { const b = spawnSync(process.execPath, [at(f)], { cwd: ROOT, stdio: 'inherit' }); if (b.status) return b.status; }
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2), named = argv.filter(a => !a.startsWith('--')).map(a => (a.endsWith('.json') ? rel(a) : CARS + a + '.json')); for (const t of named) if (!fs.existsSync(at(t))) { console.error(`没有这张装配顺序表：${t}。现有：${tables().map(f => path.basename(f, '.json')).join('、')}`); process.exit(1); }
  if (argv.includes('--check')) { const list = named.length ? named : tables(), say = await late(list); for (const l of say) console.error(l); if (!say.length) console.log(`产线跟得上模型：${list.map(f => path.basename(f, '.json')).join('、')}`); process.exit(say.length ? 1 : 0); }
  if (!named.length) { console.error('用法：node tools/works.mjs <车>，或 --check'); process.exit(1); } for (const t of named) { const c = await make(t); if (c) process.exit(c); }
}
