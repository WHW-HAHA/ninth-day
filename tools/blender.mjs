// 主页精细模型的 Blender 流水线（宏第 10 条）。模型写在 src/portal/make/<名字>.py，零件库 kit.py，灯光台 stage.py。
//   node tools/blender.mjs anvil --still            黄昏、夜各一张透明的 webp，三种尺寸（2400、1200、600 宽）；--bg 只要带背景的，--both 两种都要；--light dusk|night 只出一种光
//   node tools/blender.mjs anvil --glb              压缩的 glb（meshopt，用 three 的 MeshoptDecoder 读），报三角形、绘制次数、字节，并解码验一遍
//   node tools/blender.mjs anvil --turn             转一圈 24 张（960 宽，透明），留作素材；--light night 换夜里的光
//   node tools/blender.mjs anvil --check            和游戏里的低面数模型比轮廓（模型文件 META.like 写着比哪个），四个角度的重合率和对比图
//   加 --try：快速小样，放 .tmp/blender/try/，不占版本号。加 --view az=40,el=10,lens=85 换镜头。
//   镜头默认 80 毫米（带背景 75）、车头转开 44 度：近景用长焦，主炮和镜头方向至少差 35 度，az 不要小于 40（C-174，ART-280）。
//   精细版的比例（炮管粗细、螺栓、倒角、浮土）在 kit.py 的 FINE，某辆车要改写在模型文件的 META['fine']；不改游戏里的参数。视图变换是 Standard。
// 自己会去 tools/heavy.mjs 排队，外面不用再套一层；套了也行，会认出来。一次 Blender 最多 4.5 分钟；退出码 75 是没排上、没有跑。
// 输出 docs/play/draft/blender/<名字>-v<版本>-*，源码变了或同一种又做一次就加一版，旧的不覆盖；同一份源码的图、glb、转圈共用一个版本号，记在 -v<版本>.json；.blend 源文件存 E:\ninth-day\archive\making\blender\（不进版本库）。
import { spawnSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { ROOT, art, at, sha } from './art-lib.mjs'; import { build } from 'esbuild';
const EXE = process.env.BLENDER ?? 'C:/Program Files/Blender Foundation/Blender 5.3/blender.exe', OUT = at('docs/play/draft/blender'), KEEP = path.join(process.env.MAKING || 'E:/ninth-day/archive/making', 'blender'), TMP = at('.tmp/blender');
const argv = process.argv.slice(2), name = argv.find(a => /^[a-z][a-z0-9_]*$/.test(a) && argv[argv.indexOf(a) - 1]?.match(/^--(light|view|size)$/) == null), has = f => argv.includes('--' + f), val = (f, d) => (argv.includes('--' + f) ? argv[argv.indexOf('--' + f) + 1] : d);
const mode = ['still', 'glb', 'turn', 'check'].find(has), stop = (m, c = 1) => { console.error(m); process.exit(c); };
if (!name || !mode) stop('用法：node tools/blender.mjs <名字> --still | --glb | --turn | --check   （详见文件开头）');
if (['kit', 'stage'].includes(name) || !fs.existsSync(at(`src/portal/make/${name}.py`))) stop(`没有模型文件 src/portal/make/${name}.py`);
const lights = has('light') ? [val('light')] : mode === 'turn' ? ['dusk'] : ['dusk', 'night']; for (const l of lights) if (!['dusk', 'night'].includes(l)) stop(`没有「${l}」这种光，只有 dusk 和 night`);
for (const d of [OUT, KEEP, TMP, path.join(TMP, 'tmp'), path.join(TMP, 'user'), path.join(TMP, 'try')]) fs.mkdirSync(d, { recursive: true });

/** 下一个版本号：输出目录和源文件目录里都没用过的。 */
const next = () => 1 + Math.max(0, ...[OUT, KEEP].flatMap(d => fs.readdirSync(d)).map(f => new RegExp(`^${name}-v(\\d+)\\b`).exec(f)).map(m => (m ? +m[1] : 0)));
/** 传给 Blender 的游戏数据：颜色表、漏板数字、要比的低面数模型。都从游戏源码里读，不另抄一份。 */
async function bridge() {
  const A = await art(), file = path.join(TMP, `digits-${process.pid}.mjs`), src = fs.readFileSync(at(`src/portal/make/${name}.py`), 'utf8'), like = /'like':\s*'([^']+)'/.exec(src)?.[1];
  await build({ stdin: { contents: "export { digits } from './src/art/make/arsenal-kit.js';", resolveDir: ROOT }, bundle: true, format: 'esm', platform: 'node', outfile: file, logLevel: 'error', absWorkingDir: ROOT }); const { digits } = await import(pathToFileURL(file)); fs.rmSync(file);
  const glyphs = [...'0123456789'].map(ch => { let t = []; digits({ emit: (_, T) => { t = T; } }, ch, [0, 0, 0], [1, 0, 0], [0, 1, 0], 1); return t.map(f => f.slice(0, 3).map(p => { const q = p.toArray ? p.toArray() : p; return [+(q[0] + 0.28).toFixed(4), +(q[1] + 0.5).toFixed(4)]; })); });
  const tokens = Object.fromEntries([...new Set([...fs.readFileSync(at('src/portal/make/kit.py'), 'utf8').matchAll(/^\s+'\w+':\s+\('(\w+)'/gm)].map(m => m[1]))].map(k => [k, A.C[k]]));
  let low = null; if (mode === 'check') { if (!like) stop('模型文件的 META 里没写 like，不知道和哪个低面数模型比'); const g = A.generate(like, { team: '#ffffff' }).g; low = { p: [...g.attributes.position.array].map(v => +v.toFixed(4)), i: g.index ? [...g.index.array] : null }; }
  return { tokens, digits: glyphs, low };
}
/** 已经在 heavy 的位子里了吗？它会把自己启动的进程号写在 .tmp/heavy/*.json 里。 */
const seated = () => { try { return fs.readdirSync(at('.tmp/heavy')).filter(f => f.endsWith('.json')).some(f => JSON.parse(fs.readFileSync(at('.tmp/heavy/' + f), 'utf8')).child === process.pid); } catch { return false; } };
const env = { ...process.env, TEMP: path.join(TMP, 'tmp'), TMP: path.join(TMP, 'tmp'), BLENDER_USER_RESOURCES: path.join(TMP, 'user'), OPTIX_CACHE_PATH: path.join(TMP, 'optix'), PYTHONDONTWRITEBYTECODE: '1', HEAVY_LIMIT: '290' }, data = await bridge();
let part = 0; const inside = seated();
function blender(job) {
  const id = `${name}-${process.pid}-${part++}`, file = path.join(TMP, `job-${id}.json`), log = path.join(TMP, `log-${id}.json`); fs.writeFileSync(file, JSON.stringify({ name, mode, bridge: data, tmp: path.join(TMP, 'tmp'), log, ...job }));
  const cmd = [EXE, '-b', '--factory-startup', '-noaudio', '-t', '4', '--python-exit-code', '9', '-P', at('src/portal/make/stage.py'), '--', file], t = Date.now();
  const r = spawnSync(inside ? cmd[0] : process.execPath, inside ? cmd.slice(1) : [at('tools/heavy.mjs'), ...cmd], { env, encoding: 'utf8', timeout: inside ? 280000 : 800000, maxBuffer: 1 << 26 }), text = (r.stdout ?? '') + (r.stderr ?? '');
  fs.writeFileSync(path.join(TMP, `last-${name}.log`), text); fs.rmSync(file, { force: true });
  if (r.status === 75) stop('没排上位子，什么都没跑，过会儿再试', 75);
  if (r.status !== 0 || !fs.existsSync(log)) { console.error(text.split('\n').filter(l => /error|Error|line \d+|没有/.test(l)).slice(-14).join('\n') || text.slice(-1500)); stop(`Blender 没跑完（退出码 ${r.status}），全文在 .tmp/blender/last-${name}.log`, r.status || 1); }
  const o = JSON.parse(fs.readFileSync(log, 'utf8')); fs.rmSync(log); o.run_s = Math.round((Date.now() - t) / 1000); return o;
}
const tryit = has('try'), what = [mode, ...(mode === 'still' ? [has('both') ? 'both' : has('bg') ? 'bg' : 'clear'] : []), ...['light', 'view', 'size'].filter(has).map(f => val(f))].join(' '), src = sha(...[name, 'kit', 'stage'].map(f => fs.readFileSync(at(`src/portal/make/${f}.py`)))), last = next() - 1;
// 源码没变、这一种输出又还没做过：沿用同一个版本号，图、glb、转圈能对上；否则加一
const book = (() => { try { const j = JSON.parse(fs.readFileSync(path.join(OUT, `${name}-v${last}.json`), 'utf8')); return j.source === src && !j.made.some(m => m.what === what || (m.mode === mode && mode !== 'still') || (mode === 'still' && m.mode === 'still')) ? j : null; } catch { return null; } })(), v = book ? last : last + 1, out = tryit ? path.join(TMP, 'try', `${name}-${Date.now().toString(36)}`) : path.join(OUT, `${name}-v${v}`), blend = tryit ? null : path.join(KEEP, `${name}-v${v}${mode === 'glb' ? '-glb' : ''}.blend`), rel = f => path.relative(ROOT, f).replaceAll('\\', '/');
const view = has('view') ? Object.fromEntries(val('view').split(',').map(q => q.split('=')).map(([k, x]) => [k, +x])) : {}, size = has('size') ? val('size').split('x').map(Number) : tryit ? [1200, 675] : [2400, 1350], notes = { what, mode, at: new Date().toISOString() };

if (mode === 'still') {
  const bg = has('both') ? [false, true] : [has('bg')]; notes.runs = [];
  for (const l of lights) { const o = blender({ lights: [l], bg, view, size, out, blend: l === lights.at(-1) ? blend : null, samples: tryit ? 48 : 256, shrink: tryit ? [1] : [1, 2, 4] }); notes.runs.push(o); for (const s of o.shots) console.log(`${rel(path.dirname(out))}/${s.file}   ${s.kb} KB，渲染 ${s.s} 秒`); }
  console.log(`三角形 ${notes.runs[0].tris}；连启动和排队共 ${notes.runs.map(r => r.run_s).join(' + ')} 秒`);
}
if (mode === 'turn') {
  fs.mkdirSync(out + '-turn', { recursive: true }); notes.runs = [];
  for (let i = 0; i < 24; i += 12) notes.runs.push(blender({ lights, frames: [...Array(12)].map((_, j) => i + j), view, size: has('size') ? size : [960, 540], out, samples: tryit ? 24 : 128 }));
  const all = notes.runs.flatMap(r => r.shots.map(s => s.s)); console.log(`${rel(out)}-turn/00.webp … 23.webp   ${all.length} 张，每张 ${Math.min(...all)}–${Math.max(...all)} 秒`);
}
if (mode === 'check') { const o = blender({ out }); notes.overlap = o.overlap; console.log(`${rel(out)}-outline.webp   轮廓重合率（交集 ÷ 并集）：正面 ${o.overlap.front}，侧面 ${o.overlap.side}，俯视 ${o.overlap.top}，主页镜头 ${o.overlap.hero}`); }
if (mode === 'glb') {
  blender({ out, blend }); const file = out + '.glb', b = fs.readFileSync(file), J = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))), bin = b.subarray(20 + b.readUInt32LE(12) + 8), { MeshoptDecoder: D } = await import('three/examples/jsm/libs/meshopt_decoder.module.js'); await D.ready;
  let tris = 0, draws = 0; for (const n of J.nodes) if (n.mesh != null) for (const p of J.meshes[n.mesh].primitives) { tris += J.accessors[p.indices].count / 3; draws++; }
  let packed = 0; for (const w of J.bufferViews) { const e = w.extensions?.EXT_meshopt_compression; if (!e) continue; const o = new Uint8Array(e.count * e.byteStride); D.decodeGltfBuffer(o, e.count, e.byteStride, bin.subarray(e.byteOffset ?? 0, (e.byteOffset ?? 0) + e.byteLength), e.mode, e.filter); packed++; }      // 解不开会抛错
  Object.assign(notes, { tris, draws, bytes: b.length, materials: J.materials.length, nodes: J.nodes.filter(n => n.mesh != null).map(n => n.name) }); console.log(`${rel(file)}   ${tris} 三角形，${draws} 次绘制，${J.materials.length} 种材质，${(b.length / 1024).toFixed(0)} KB；${packed} 段压缩数据都解开了，扩展 ${J.extensionsUsed?.join('、')}`);
}
if (!tryit) { const j = book ?? { name, version: v, source: src, made: [] }; j.made.push(notes); fs.writeFileSync(out + '.json', JSON.stringify(j, null, 1) + '\n'); if (['still', 'glb'].includes(mode) && fs.existsSync(blend)) console.log(`源文件 ${blend}（${(fs.statSync(blend).size / 1024).toFixed(0)} KB）`); }
