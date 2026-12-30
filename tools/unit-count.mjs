// C-195 数绘制次数、三角形、烘焙字节、下载量，按单位种类拆开。只数数，不量帧时间。
//   node tools/heavy.mjs node .tmp/c195/count.mjs                       数开发版 docs/play（只读），和底数比
//   node tools/heavy.mjs node .tmp/c195/count.mjs 路径/docs/play          数自己副本打出来的页面
//   加 --day 数白昼（影子重画的那一帧比夜里重），底数另存 base-day.json；加 --static 只数模型和下载，不开浏览器，几秒钟
//   加 --base 把这次结果存成底数（.tmp/c195/base.json）；--only pad,block8 只数一部分；--out 文件；--t 秒 --slot 座位 换一刻
// 规则是确定的：同一个种子、同一秒、同一个座位，谁在哪里、开什么车都一样，只有模型不同。特效有随机，会差几百个三角形。
import { createRequire } from 'node:module'; import { existsSync, readFileSync, writeFileSync } from 'node:fs'; import { resolve, dirname, join } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { deflateRawSync, gzipSync, inflateRawSync } from 'node:zlib';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const HERE = dirname(fileURLToPath(import.meta.url)), argv = process.argv.slice(2), opt = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; }, has = n => argv.includes('--' + n);
const PLAY = resolve(argv.find((a, i) => !a.startsWith('--') && !['--only', '--out', '--t', '--slot', '--seed', '--peaks'].includes(argv[i - 1])) ?? join(HERE, '../../docs/play')), ONLY = opt('only', '').split(',').filter(Boolean), BASE = join(HERE, has('day') ? 'base-day.json' : 'base.json'), SEED = +opt('seed', 12), t0 = Date.now();
// 每个场景：地图、画质、第几秒、看谁的座位。秒数是 sweep.mjs、sweep2.mjs 找出来的最挤的一刻
const PEAK = JSON.parse(readFileSync(opt('peaks', join(HERE, 'peaks.json')), 'utf8')), SCENES = [];
for (const [tier, w, h, dpr] of [['pad', 1133, 744, 2], ['high', 1920, 1080, 1]]) for (const p of PEAK) SCENES.push({ tier, w, h, dpr, ...p, ...(opt('t') ? { t: +opt('t') } : {}), ...(opt('slot') ? { slot: +opt('slot') } : {}) });

/* ---------- 模型：三角形和字节，直接从烘焙包里读 ---------- */
function models() {
  const text = readFileSync(join(PLAY, 'assets/models.js'), 'utf8'), raw = inflateRawSync(Buffer.from(/data:"([^"]*)"/.exec(text)[1], 'base64')), n = raw.readUInt32LE(0), dir = JSON.parse(raw.subarray(4, 4 + n).toString()), B = raw.subarray(4 + n), z = b => deflateRawSync(b, { level: 9 }).length, out = {};
  const first = d => Math.min(...Object.values(d).flatMap(o => [o.body, o.fx].filter(Boolean).flatMap(m => Object.values(m.at)))), ids = Object.keys(dir).map(id => [id, first(dir[id])]).sort((a, b) => a[1] - b[1]);
  ids.forEach(([id, from], i) => { const d = dir[id], v = Object.entries(d), lite = v.find(([k]) => k.includes('"lite"'))?.[1], near = v.find(([k]) => !k.includes('"lite"'))[1]; out[id] = { near: near.tris, far: lite?.tris ?? null, fx: near.fxTris ?? 0, verts: near.body.n, bones: near.bones.length, bytes: z(B.subarray(from, ids[i + 1]?.[1] ?? B.length)) + z(Buffer.from(JSON.stringify(d))) }; }); return out;
}
/* ---------- 下载：和 art-check 同一算法（gzip 默认档），头像按 5 张、最大的一套 ---------- */
function download() {
  const gz = f => (existsSync(join(PLAY, f)) ? gzipSync(readFileSync(join(PLAY, f))).length : 0), size = f => (existsSync(join(PLAY, f)) ? readFileSync(join(PLAY, f)).length : 0), page = readFileSync(join(PLAY, 'index.html'), 'utf8'), o = { page: gz('index.html'), game: gz('game.js'), models: gz('assets/models.js'), recordings: gz('assets/recordings.js') };
  const face = (t, e) => Math.max(...['cn', 'us', 'ru'].map(s => ['anvil', 'rain', 'owl', 'mule', 'herd'].reduce((n, k) => n + size(`assets/face-${k}-${s}-${t}.${e}`), 0))); o.facesNight = face('night', page.includes('night.webp') || existsSync(join(PLAY, 'assets/face-anvil-cn-night.webp')) ? 'webp' : 'jpg'); o.facesDay = face('day', 'webp'); o.shanghai = gz('assets/city-shanghai.js'); o.tokyo = gz('assets/city-tokyo.js');
  o.block8Night = o.page + o.game + o.models + o.recordings + o.facesNight; o.block8Day = o.block8Night - o.facesNight + o.facesDay; o.beforePlay = o.block8Night - o.recordings; return o;
}

/* ---------- 页面里跑的：给每个单位贴上名字，拦下一帧里的每一次绘制 ---------- */
const inPage = () => {
  window.__tally = () => {
    const S = __sight.parts(), R = S.renderer, me = __info().me, units = __units(), __mark = 600, tag = new Map(), root = units.find(u => u.model?.parent)?.model.parent, foot = [], M = o => (o.index?.count ?? o.attributes.position.count) / 3;
    for (const u of units) if (u.model) { const g = u.model.userData.body.geometry, full = u.model.userData.tris; tag.set(u.model, ['车和人', u.kind, u.slot === me ? '自己' : u.team, M(g) < full * 0.97 ? '远档' : '近档']); }
    for (const o of root?.children ?? []) if (!tag.has(o) && o.userData.pose && o.userData.body) tag.set(o, ['特殊感染者', o.userData.furnace ? 'boss' : o.userData.muzzle ? 'spitter' : 'brute', '', '']);
    const NAME = { crowd: ['普通丧尸', '身体'], 'crowd-ground': ['普通丧尸', '地面一层'], gore: ['特效', '血'], beasts: ['街上的兽', '兽'], 'unit-ground': ['车和人', '脚下的光（合成一张）'], fx: ['特效', '粒子、曳光、线'], ash: ['特效', '烟柱和火'], beams: ['灯、天气', '灯塔光柱'], weather: ['灯、天气', '雨'], cables: ['城', '电缆'], depots: ['世界里的标记', '补给点'], overview: ['世界里的标记', '全图标记'], 'sight-cells': ['世界里的标记', '视野'], ghosts: ['世界里的标记', '楼后的影子'] };
    const what = (cam, sc, o, m) => {
      if (!cam.isPerspectiveCamera && Math.abs(cam.right - cam.left) > 4) { for (let q = o; q; q = q.parent) { const t = tag.get(q); if (t) return ['影子', t[1]]; if (q.name === 'crowd') return ['影子', '普通丧尸']; } return ['影子', o.name || m.name || 'mesh']; }      // 影子图是正交相机，范围以米计；计算和后处理的那种只有 -1 到 1
      for (let q = o; q; q = q.parent) { const t = tag.get(q); if (t) return [...t, o.material.isShaderMaterial && o !== q.userData.body ? '脚下的光' : '车身']; if (q.name === 'fx') return ['特效', { 1: '地上的痕迹', 2: '光束', 3: '战机影子', 4: '瞄准线和圈', 5: '烟尾', 6: '粒子（含飞行弹药）', 7: '曳光', 9: '战机' }[q.renderOrder] ?? 'fx']; if (q.name && NAME[q.name]) return NAME[q.name]; if (/^ruin/.test(q.name)) return ['碎块', q.name]; }
      if (!cam.isPerspectiveCamera) return ['后处理和计算', o.type]; const a = o.geometry.attributes;
      if (a.a && a.b && a.a.itemSize === 4 && o.geometry.isInstancedBufferGeometry) return ['世界里的标记', '脚圈']; if (o.isSkinnedMesh && !o.name) { const P = o.parent?.userData.parts; return ['工事和箱子', !P ? '合成的（箱子、路障、残骸）' : P.lit && P.dark ? '配电箱' : o.parent.userData.setState || o.parent.parent?.userData.setState ? '关口路障' : o.parent.userData.tris === __mark ? '重生圈' : '别的 ' + o.parent.userData.tris + ' ' + Object.keys(P).slice(0, 3).join('.'), m.isShaderMaterial ? '光' : '身体']; }
      if (a.ip && a.aZ) return ['灯、天气', '灯锥和水面反光']; if (a.a0 && a.a3) return ['特效', '单位的烟尘火星'];
      if (o.name?.startsWith('tokyo') || o.name?.startsWith('city') || o.isInstancedMesh || o.parent?.name === 'still' || o.parent?.type === 'Scene' && !m.isShaderMaterial) return ['城', o.name || m.name || 'mesh']; return ['其他', o.name || m.name || m.type + (a ? Object.keys(a).join('.') : '')];
    };
    const by = {}, list = [], draw = R.renderBufferDirect, info = R.info.render, seen = new Set();
    R.renderBufferDirect = function (cam, sc, g, m, o, grp) { const c = info.calls, t = info.triangles; draw.call(R, cam, sc, g, m, o, grp); const k = what(cam, sc, o, m), key = k.join('/'), e = by[key] ??= { k, calls: 0, tris: 0, n: 0 }; e.calls += info.calls - c; e.tris += info.triangles - t; if (!seen.has(o)) { seen.add(o); e.n++; } };
    try { __step(0.001); } finally { R.renderBufferDirect = draw; } const h = __crowd().stats; __hold(true);
    const near = {}; for (const u of units) if (u.shown) near[u.kind] = (near[u.kind] ?? 0) + 1;
    // 总数从拦下的绘制里加，不读 renderer.info：白天会动的影子在它清零之前就画了，它数不到
    const all = Object.values(by).reduce((a, e) => [a[0] + e.calls, a[1] + e.tris], [0, 0]), bones = units.reduce((n, u) => n + (u.shown ? u.model.userData.body.skeleton.bones.length : 0), 0);
    return { calls: all[0], tris: all[1], bones, by: Object.values(by).sort((a, b) => b.tris - a.tris), shown: near, crowd: { bodies: h.particles, guides: S.fx.guides.stats(), onScreen: (() => { try { return Math.round(h.inView * (h.share || 1) * __crowd().x); } catch { return null; } })(), corpses: h.corpses, tris: h.tris, lod: h.drawn.findIndex(v => v > 0), each: __crowd().tris }, foes: __info().foes, info: (({ tier, scale, phase, wave, time }) => ({ tier, scale, phase, wave, time }))(__info()), size: [R.domElement.width, R.domElement.height], textures: R.info.memory.textures, geometries: R.info.memory.geometries, programs: R.info.programs.length };
  };
};
async function scene(browser, s) {
  const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: s.dpr, locale: 'zh-CN' }), p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message));
  await p.goto(`${pathToFileURL(join(PLAY, 'index.html'))}?seed=${SEED}&slot=${s.slot}&bots=1&t=${s.t - 6}&tier=${s.tier}&time=${has('day') ? 'day' : 'night'}&city=${s.city}`); await p.waitForFunction(() => window.__ready, null, { timeout: 120000 }); await p.evaluate(inPage);
  // 走到规则里的第 t 秒整，拆开那一帧，所以重做前后数的是同一刻；前三秒、后四秒每半秒再数一次，给最高和中位。影子只在重画的那一帧才有，单独记最重的一次
  const r = await p.evaluate(async T => { __hold(true); const line = [], late = __info().time; let at = null, shade = null; for (let i = 0; i < 15; i++) { const to = T - 3 + i / 2; for (let k = 0; k < 400 && __info().time < to - 1e-6; k++) __step(1 / 30, 1, false); const c = __tally(), q = c.by.filter(e => e.k[0] === '影子'); c.by = c.by.filter(e => e.k[0] !== '影子'); const sc = q.reduce((n, e) => n + e.calls, 0), st = q.reduce((n, e) => n + e.tris, 0); line.push([c.calls, c.tris]); if (st > (shade?.tris ?? 0)) shade = { calls: sc, tris: st, by: q }; if (i === 6) at = { ...c, calls: c.calls - sc, tris: c.tris - st }; await new Promise(r => setTimeout(r)); } const mid = k => line.map(l => l[k]).sort((a, b) => a - b)[line.length >> 1]; return { ...at, late, shade, maxCalls: Math.max(...line.map(l => l[0])), maxTris: Math.max(...line.map(l => l[1])), midCalls: mid(0), midTris: mid(1) }; }, s.t);
  if (has('shot')) { await p.evaluate(() => __step(0.001)); await p.screenshot({ path: join(HERE, `shot-${s.tier}-${s.city}.jpg`), type: 'jpeg', quality: 80 }); } await ctx.close(); return { ...s, ...r, errors };
}
const sum = r => { const g = {}; for (const e of r.by) { const k = e.k[0], q = e.k[0] === '车和人' ? (e.k[1].startsWith('脚下') ? '车和人·脚下的光' : e.k[4] === '脚下的光' ? '车和人·脚下的光' : e.k[1]) : k; const o = g[q] ??= { calls: 0, tris: 0, n: 0 }; o.calls += e.calls; o.tris += e.tris; o.n += e.k[4] === '脚下的光' ? 0 : e.n; } return g; };

const out = { at: new Date().toISOString(), play: PLAY, models: models(), download: download(), scenes: [] }, want = SCENES.filter(s => ONLY.every(o => o === s.tier || o === s.city || o === s.name));
if (!has('static')) { const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test'), browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }); try { const left = [...want], got = new Map(); await Promise.all([0, 1].map(async () => { for (let s; (s = left.shift()); ) got.set(s, await scene(browser, s)); })); for (const s of want) out.scenes.push(got.get(s)); } finally { await browser.close(); } }
for (const s of out.scenes) s.sum = sum(s);
const base = existsSync(BASE) && !has('base') ? JSON.parse(readFileSync(BASE, 'utf8')) : null, d = (a, b) => (b === undefined || b === null || a === b ? '' : ` (${a > b ? '+' : ''}${Math.round((a - b) * 10) / 10})`), kb = v => Math.round(v / 102.4) / 10, cell = (s, n) => { s = String(s); let w = 0; for (const c of s) w += c.charCodeAt(0) > 255 ? 2 : 1; return s + ' '.repeat(Math.max(1, n - w)); };
console.log(`页面 ${PLAY}\n\n模型（三角形：近 / 远 / 脚下的光；压缩后 KB；括号里是和底数的差）`); for (const [id, m] of Object.entries(out.models)) if (/^(unit|foe)/.test(id)) { const b = base?.models[id]; console.log(cell(id, 18), cell(m.near + d(m.near, b?.near), 14), cell((m.far ?? '—') + d(m.far, b?.far), 14), cell(m.fx + d(m.fx, b?.fx), 12), cell(m.bones + ' 骨', 8), kb(m.bytes) + d(kb(m.bytes), b && kb(b.bytes)) + ' KB'); }
console.log('\n下载（gzip KB）'); for (const [k, v] of Object.entries(out.download)) console.log(cell(k, 14), kb(v) + d(kb(v), base && kb(base.download[k])));
for (const s of out.scenes) { const b = base?.scenes.find(q => q.tier === s.tier && q.city === s.city && q.name === s.name && q.t === s.t && q.slot === s.slot); console.log(`\n${s.tier} ${s.city} ${s.name} 第 ${s.t} 秒 座位 ${s.slot} [规则第 ${s.info.time.toFixed(1)} 秒，第 ${s.info.wave} 波 ${s.info.phase}，${s.size.join('×')}]：绘制 ${s.calls}${d(s.calls, b?.calls)}，三角形 ${s.tris}${d(s.tris, b?.tris)}（八秒里最高 ${s.maxCalls} / ${s.maxTris}，中位 ${s.midCalls} / ${s.midTris}）；重画影子那一帧另加 ${s.shade ? s.shade.calls + ' / ' + s.shade.tris : '0'}；画出 ${Object.entries(s.shown).map(([k, n]) => k + ' ' + n).join('、')}，${s.bones} 根骨头；丧尸 ${s.crowd.bodies} 只（规则算在镜头里的约 ${s.crowd.onScreen}），档 ${s.crowd.lod}（每只 ${s.crowd.each[s.crowd.lod]}）${s.errors.length ? '；脚本错误 ' + s.errors.join('|') : ''}`);
  for (const [k, v] of Object.entries(s.sum).sort((x, y) => y[1].tris - x[1].tris)) { const q = b?.sum[k]; console.log('  ', cell(k, 26), cell(v.calls + d(v.calls, q?.calls) + ' 次', 16), v.tris + d(v.tris, q?.tris)); } }
const over = out.scenes.filter(s => s.tier === 'pad' && (s.maxCalls > 100 || s.maxTris > 250e3)); if (over.length) console.log('\n超过平板档硬线：' + over.map(s => `${s.city} ${s.name} ${s.maxCalls} 次 ${s.maxTris}`).join('；'));
const file = has('base') ? BASE : opt('out', join(HERE, has('day') ? 'last-day.json' : 'last.json')); writeFileSync(file, JSON.stringify(out, null, 1)); console.log(`\n存到 ${file}，用时 ${((Date.now() - t0) / 1000).toFixed(0)} 秒`);
