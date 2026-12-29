// 检查：node tools/art-check.mjs。每个素材的三角形和大小、整局总量、颜色引用、参数有没有用到、名字、验收图。有「错」就以非零状态退出；「提醒」不影响。
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'; import { gzipSync } from 'node:zlib';
import { ROOT, at, read, readJson, readStatus, sha, sheetsOf } from './art-lib.mjs'; import { bake } from './bake.mjs';
process.chdir(ROOT); const { A, stats } = await bake({ quiet: true }), bad = [], warn = [], status = readStatus(), pad = (s, n) => { s = String(s); let w = 0; for (const c of s) w += c.charCodeAt(0) > 255 ? 2 : 1; return s + ' '.repeat(Math.max(0, n - w)); };
console.log('\n' + pad('编号', 22) + pad('名字', 26) + pad('三角形', 9) + pad('预算', 8) + pad('大小', 10) + pad('版本', 6) + pad('状态', 9) + '结论');
for (const a of A.CATALOG) {
  const s = stats[a.id], st = status[a.id], no = []; if (a.from === 'note') { console.log(pad(a.id, 22) + pad(a.name, 26) + pad('—', 9) + pad(a.budget.tris, 8) + pad('—', 10) + pad('', 15) + '只登记（' + a.note + '）'); continue; }
  if (s.tris > a.budget.tris) no.push(`三角形超 ${s.tris - a.budget.tris}`); if (a.budget.bytes && s.bytes > a.budget.bytes) no.push(`大小超 ${((s.bytes - a.budget.bytes) / 1024).toFixed(1)} KB`); if (no.length) bad.push(`${a.id} ${no.join('，')}`);
  if (!st) bad.push(`${a.id} 还没有验收图：node tools/art-sheet.mjs ${a.id}`); else { if (st.shape !== s.shape) bad.push(`${a.id} 外观改过但没有出新图：node tools/art-sheet.mjs ${a.id}`); if (!(sheetsOf(a.id)[st.version]?.length >= 3)) bad.push(`${a.id} 第 ${st.version} 版缺验收图`); if (st.status !== 'accepted') warn.push(`${a.id} 第 ${st.version} 版等看图`); }
  console.log(pad(a.id, 22) + pad(a.name, 26) + pad(s.tris, 9) + pad(a.budget.tris, 8) + pad(s.bytes ? (s.bytes / 1024).toFixed(1) + ' KB' : '—', 10) + pad('v' + (st?.version ?? 0), 6) + pad({ accepted: '已验收', review: '等看图', draft: '在做' }[st?.status] ?? '无', 9) + (no.length ? '超预算：' + no.join('，') : '合格'));
}
// 名字和编号
const names = new Map(), ids = new Set(); for (const a of A.CATALOG) { if (ids.has(a.id)) bad.push(`编号重复：${a.id}`); ids.add(a.id); if (names.has(a.name)) bad.push(`名字重复：${a.name}（${names.get(a.name)}、${a.id}）`); names.set(a.name, a.id); for (const w of A.AVOID) if (a.name.includes(w)) bad.push(`${a.id} 的名字「${a.name}」要避开（${w}）`); }
// 颜色：参数文件只能引用颜色表；有参数文件的生成函数里不许写色号
const files = readdirSync(at('assets/params')), sounds = files.filter(f => f.startsWith('sound.')).length;   // 声音的参数由 tools/audio-check.mjs 查
for (const f of files) { if (f.startsWith('sound.')) continue; const o = readJson('assets/params/' + f), a = A.byId(o?.id); if (!a || f !== o.id + '.json') { bad.push(`assets/params/${f} 没有对应的登记`); continue; } const src = read(`src/art/make/${a.file}.js`); for (const [k, p] of Object.entries(o.params)) { if (p.color !== undefined ? !Object.values(A.GROUPS).some(g => p.color in g.of) : !(p.v >= p.min && p.v <= p.max)) bad.push(`${f} 的 ${k} 不对：${p.color ?? p.v}`); if (!new RegExp(`\\bp\\.${k}\\b`).test(src)) bad.push(`${f} 的 ${k} 在生成函数里没有用到`); } }
for (const f of readdirSync(at('src/art/make'))) { const n = (read('src/art/make/' + f).match(/['"`]#[0-9a-fA-F]{3,8}['"`]/g) ?? []).length; if (n) (A.CATALOG.some(a => a.file + '.js' === f) ? bad : warn).push(`src/art/make/${f} 里直接写了 ${n} 处色号`); }
// 素材台的夜战光要和游戏一致
const line = f => /NIGHT = (\{[^}]*\})/.exec(read(f))?.[1]; if (line('src/game/main.js') !== line('src/art/view.js')) bad.push('src/art/view.js 的夜战光和 src/game/main.js 的 NIGHT 不一致');
// 菜单头像（每个军械体系一套，玩家只下载自己那套；这里按最大的一套算）
const units = sha(...A.CATALOG.filter(a => a.kind === 'unit').map(a => stats[a.id].shape)); if (readJson('assets/pictures.json', {}).units !== units) bad.push('单位外观改过，菜单头像还是旧的：node tools/art-sheet.mjs --faces');
// 首次下载：打开夜战或白昼要下的东西
const gz = f => (existsSync(at(f)) ? gzipSync(readFileSync(at(f))).length : 0), raw = f => (existsSync(at(f)) ? statSync(at(f)).size : 0), code = ['index.html', 'game.js', 'net.js'].reduce((n, f) => n + gz('docs/play/' + f), 0), pack = gz('docs/play/assets/models.js') + gz('docs/play/assets/recordings.js');
for (const [t, e] of [['night', 'jpg'], ['day', 'webp']]) { const pics = Math.max(...['cn', 'us', 'ru'].map(s => ['anvil', 'rain', 'wick', 'owl', 'mule', 'herd'].reduce((n, k) => n + raw(`docs/play/assets/face-${k}-${s}-${t}.${e}`), 0))), all = code + pack + pics; console.log(`${t === 'night' ? '\n' : ''}首次下载（${t === 'night' ? '夜战' : '白昼'}，压缩后）：代码 ${(code / 1024).toFixed(0)} + 模型 ${(pack / 1024).toFixed(0)} + 头像 ${(pics / 1024).toFixed(0)} = ${(all / 1024).toFixed(0)} KB，预算 2048 KB`); if (all > 2097152) bad.push('首次下载超过 2 MB'); }
if (stats.$pack.bytes > A.PACK_BUDGET) bad.push(`模型包 ${(stats.$pack.bytes / 1024).toFixed(0)} KB 超过预算`);
for (const w of warn) console.log('提醒：' + w); for (const b of bad) console.log('错：' + b); if (sounds) console.log(`声音参数 ${sounds} 个，不在这里查（见 tools/audio-check.mjs）`); console.log(bad.length ? `\n${bad.length} 个问题` : `\n全部通过（${A.CATALOG.length} 个素材，${warn.length} 条提醒）`); process.exitCode = bad.length ? 1 : 0;
