// 标准验收图：node tools/art-sheet.mjs [编号…] [--force] [--bump] | --accept 编号… | --faces | --cards | --row
// 不带编号：只给外观变了的、还没有图的出图。外观一变，版本号自动加一、状态变成「等看图」，旧图不动，另出一张新旧对比图。
// --std 批次 [编号…]：给评审的标准图 docs/art/sheets/<编号>/<批次>-{near,black,day,night,map}.jpg（每项在它出现的城里，同一批已有的不覆盖；--force 只在改了拍图工具后重拍自己这一批）。
//   不烘焙、不改版本和验收状态；map 只给建筑和地标。
// --force 同一版本重拍；--bump 模型没变但看起来变了（改了材质、动作）时强行加一版；--accept 验收通过；--faces 重做菜单头像；--cards 重做选单位大图；--row 剪影排队图
import { existsSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url';
import { ROOT, VIEWS, art, at, browser, cityOfAsset, readJson, readStatus, sha, sheetsOf, writeData, writeStatus } from './art-lib.mjs'; import { bake } from './bake.mjs'; import { build } from 'esbuild';
process.chdir(ROOT); const args = process.argv.slice(2), ids = args.filter(a => !a.startsWith('--')), on = k => args.includes('--' + k), save = (p, url) => { mkdirSync(at(p).replace(/[\\/][^\\/]*$/, ''), { recursive: true }); writeFileSync(at(p), Buffer.from(url.split(',')[1], 'base64')); };
if (args.includes('--std')) { await std(); process.exit(process.exitCode ?? 0); }

/** 标准图一批。一个浏览器，每座城的昼、夜各开一页连续拍。 */
async function std() {
  const tag = args[args.indexOf('--std') + 1], want = ids.filter(i => i !== tag), A = await art(); if (!/^[a-z]\d+[a-z]?$/.test(tag ?? '')) throw new Error('--std 后面写批次名，例如 c135');
  for (const i of want) if (!A.byId(i)) throw new Error('登记表里没有 ' + i);
  const list = A.CATALOG.filter(a => !want.length || want.includes(a.id)), dir = '.tmp/stdshot'; mkdirSync(at(dir), { recursive: true });
  await build({ entryPoints: ['src/art/view.js'], bundle: true, minify: true, format: 'iife', outfile: dir + '/view.js', logLevel: 'error' });
  writeFileSync(at(dir + '/view.html'), readFileSync(at('docs/art/view.html'), 'utf8').replace('../play/assets/', '../../docs/play/assets/'));
  const shots = [];                                                                                     // { a, city, time, name, o }
  for (const a of list) { const city = cityOfAsset(a.id), big = a.kind === 'building' || a.kind === 'landmark', base = { id: a.id, v: a.id === 'prop.barricade' ? a.variants.find(v => v.st === 0) : a.variants?.[0] ?? null, team: 'me', yaw: a.turn !== undefined ? a.turn * 57 : 35, pitch: 27, size: 'fit', zoom: 1 };
    for (const [time, name, o] of [['night', 'night', { light: 'night' }], ['night', 'near', { light: 'studio' }], ['night', 'black', { light: 'black' }], ['day', 'day', { light: 'day' }], ...(big ? [['day', 'map', { light: 'day', size: 'local' }]] : [])]) shots.push({ a, city, time, name, o: { ...base, ...o } }); }
  const out = 'docs/play/draft/' + tag + '/shots.json', log = readJson(out, {}), b = await browser();
  for (const city of ['block8', 'shanghai', 'tokyo']) for (const time of ['night', 'day']) {
    const todo = shots.filter(q => q.city === city && q.time === time && (on('force') || !existsSync(at(`docs/art/sheets/${q.a.id}/${tag}-${q.name}.jpg`)))); if (!todo.length) continue;
    const c = await b.newContext({ viewport: { width: 960, height: 540 } }), p = await c.newPage(); let broke; const crashed = new Promise((_, no) => { broke = no; }); crashed.catch(() => {}); p.on('pageerror', e => { console.error('网页报错', city, time, e.message); process.exitCode = 1; broke(e); });
    p.on('console', m => { if (m.type() === 'error') console.error('网页', m.text().slice(0, 300)); });
    await p.goto(`${pathToFileURL(at(dir + '/view.html'))}?time=${time}&city=${city}`); try { await Promise.race([p.waitForFunction(() => window.__ready, null, { timeout: 180000 }), crashed]); await p.evaluate(() => { window.__still = 1; }); } catch (e) { console.error('这一页打不开，跳过', city, time, todo.length, '张'); process.exitCode = 1; await c.close(); continue; }
    for (const q of todo) { try { const r = await p.evaluate(o => { const i = window.__show(o); return { url: window.__png('image/jpeg', 0.88), where: i.where, tris: i.tris }; }, q.o); save(`docs/art/sheets/${q.a.id}/${tag}-${q.name}.jpg`, r.url); (log[q.a.id] ??= { city })[q.name] = r.where.air ? '棚拍' : r.where.there ? `城里现成的 (${r.where.x}, ${r.where.z})` : `另摆一个 (${r.where.x}, ${r.where.z})`; }
      catch (e) { console.error('没拍成', q.a.id, q.name, e.message.split('\n')[0]); process.exitCode = 1; } }
    console.log(city, time, todo.length, '张'); await c.close(); mkdirSync(at('docs/play/draft/' + tag), { recursive: true }); writeFileSync(at(out), JSON.stringify(log, null, 1) + '\n');
  }
  await b.close();
}
const { A, stats } = await bake({ quiet: true }), status = readStatus(); for (const i of ids) if (!A.byId(i)) { console.error(`登记表里没有 ${i}`); process.exit(1); }
if (on('accept')) { for (const i of ids) { status[i].status = 'accepted'; console.log(i, `v${status[i].version} 已验收`); } writeStatus(status); writeData(A, stats); process.exit(0); }

const only = on('faces') || on('cards') || on('row'), jobs = [];
if (!only) for (const a of A.CATALOG) {
  if (a.from === 'note' || (ids.length && !ids.includes(a.id))) continue; const s = status[a.id], shape = stats[a.id].shape; let old = 0;
  if (!s) status[a.id] = { version: 1, status: 'accepted', shape }; else if (s.shape !== shape || (on('bump') && ids.includes(a.id))) {
    const past = s.past ?? [], back = on('bump') ? null : past.find(p => p.shape === shape), top = Math.max(s.version, ...past.map(p => p.version), ...Object.keys(sheetsOf(a.id)).map(Number)), rest = [...past.filter(p => p !== back), { version: s.version, status: s.status, shape: s.shape }];
    if (back) { status[a.id] = { ...back, past: rest.filter(p => p.version < back.version) }; if (!status[a.id].past.length) delete status[a.id].past; console.log(a.id, `改回了第 ${back.version} 版的样子`); } else { old = s.version; status[a.id] = { version: top + 1, status: 'review', shape, past: rest }; }
  }
  const v = status[a.id].version, dir = `docs/art/sheets/${a.id}`; if (!old && !on('force') && existsSync(at(`${dir}/v${v}-near.jpg`))) continue; jobs.push({ a, v, old, dir });
}
const CARD = { anvil: {}, rain: {}, wick: {}, owl: {}, mule: {}, herd: {} };                                             // 每种单位的大图机位，可以单独改
/** 每个素材四张：夜战、白昼（只有一种光的就一张）、近景、剪影或全图。 */
const plan = a => { const big = a.kind === 'building' || a.kind === 'landmark', fit = Math.min(6, 540 * 0.55 / ((a.size ?? 8) * 10.4)), z = big ? 1 : Math.min(2, fit); return [a.look !== 'day' && ['night', 'night', { light: 'night', size: 'game', zoom: z }], a.look !== 'night' && ['day', 'day', { light: 'day', size: 'game', zoom: z }], ['near', a.look ?? 'night', { light: 'studio', size: 'near', zoom: 1 }], big ? ['map', a.look ?? 'night', { light: a.look ?? 'night', size: 'map', zoom: 1 }] : ['black', a.look ?? 'night', { light: 'black', size: 'game', zoom: fit }]].filter(Boolean); };
const page = async (b, time, w = 960, h = 540, dpr = 1) => { const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr }), p = await c.newPage(); p.on('pageerror', e => { console.error('网页报错', e.message); process.exitCode = 1; }); await p.goto(`${pathToFileURL(at('docs/art/view.html'))}?time=${time}`); await p.waitForFunction(() => window.__ready, null, { timeout: 90000 }); await p.evaluate(() => { window.__still = 1; }); return p; };
const units = A.CATALOG.filter(a => a.kind === 'unit'), stamp = () => sha(...units.map(a => stats[a.id].shape)), made = readJson('assets/pictures.json', {}); let faces = on('faces'), cards = on('cards');
if (jobs.length || only || made.units !== stamp()) {
  await build({ entryPoints: ['src/art/view.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/art/view.js', logLevel: 'error' }); const b = await browser();
  if (jobs.length) for (const time of ['night', 'day']) {
    const todo = jobs.flatMap(j => plan(j.a).filter(q => q[1] === time).map(q => [j, q])); if (!todo.length) continue; const p = await page(b, time);
    for (const [j, [name, , o]] of todo) save(`${j.dir}/v${j.v}-${name}.jpg`, await p.evaluate(o => { window.__show(o); return window.__png('image/jpeg', 0.86); }, { id: j.a.id, v: null, patch: null, team: 'me', yaw: j.a.turn !== undefined ? j.a.turn * 57 : 35, pitch: 27, state: undefined, ...o })); await p.close();
  }
  const p = await b.newPage();
  for (const j of jobs) { const list = plan(j.a).map(q => q[0]); if (j.old) { const pic = (v, n) => { const f = at(`${j.dir}/v${v}-${n}.jpg`); return existsSync(f) ? 'data:image/jpeg;base64,' + readFileSync(f).toString('base64') : ''; };
    save(`${j.dir}/v${j.v}-compare.jpg`, await p.evaluate(async ({ rows, a, b }) => { const W = 960, H = 540, c = document.createElement('canvas'); c.width = W * 2 + 12; c.height = 44 + rows.length * (H + 12); const g = c.getContext('2d'); g.fillStyle = '#0e1114'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#e9edf0'; g.font = '24px "Microsoft YaHei UI"'; g.fillText(a, 14, 32); g.fillText(b, W + 26, 32); let y = 44; for (const [l, r] of rows) { for (const [s, x] of [[l, 0], [r, W + 12]]) if (s) { const i = new Image(); i.src = s; await i.decode(); g.drawImage(i, x, y, W, H); } y += H + 12; } return c.toDataURL('image/jpeg', 0.86); }, { rows: list.map(n => [pic(j.old, n), pic(j.v, n)]), a: `旧  ${j.a.name} v${j.old}`, b: `新  ${j.a.name} v${j.v}` })); }
    console.log(j.a.id.padEnd(22), `v${j.v}`, j.old ? `（原来 v${j.old}，对比图 ${j.dir}/v${j.v}-compare.jpg）` : '', list.map(n => VIEWS[n]).join('、')); }
  if (made.units !== stamp()) faces = true;                                                              // 单位外观变了，头像跟着重做（大图游戏里没有用到，要的时候加 --cards）
  if (faces) for (const time of ['night', 'day']) { const c = await b.newContext({ viewport: { width: 1920, height: 1080 } }), q = await c.newPage(); await q.goto(`${pathToFileURL(at('docs/play/index.html'))}?tier=high&faces=1&time=${time}&look=night`); await q.waitForFunction(() => window.__ready && window.__faces, null, { timeout: 90000 }); const o = await q.evaluate(async day => { const l = window.__faces; if (day) for (const k in l) { const i = new Image(); i.src = l[k]; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); l[k] = c.toDataURL('image/webp', 0.92); } return l; }, time === 'day'); for (const k in o) save(`docs/play/assets/face-${k}-${time}.${time === 'day' ? 'webp' : 'jpg'}`, o[k]); await c.close(); console.log('菜单头像', time); }
  if (cards) { const q = await page(b, 'night', 1600, 1200, 1); for (const a of units) { const k = a.like + '-' + a.sys, o = { id: a.id, v: null, patch: null, light: 'card', size: 'near', team: 'me', yaw: 38, pitch: 17, zoom: 1, state: 'stand', shift: null, ...CARD[a.like] }, cut = o => q.evaluate(o => window.__cut(o, 1600, 1200), o); let r = await cut(o); { const [x0, y0, x1, y1] = r.box, z = Math.min(1600 * 0.8 / (x1 - x0), 1200 * 0.74 / (y1 - y0)); r = await cut({ ...o, zoom: z, shift: [((x0 + x1) / 2 / 1600 - 0.5) * z, ((y0 + y1) / 2 / 1200 - 0.5) * z] }); }   // 先拍一次量出主体在哪，再居中放大重拍
    save(`docs/play/assets/unit-${k}.webp`, r.url); console.log('选单位大图', `docs/play/assets/unit-${k}.webp`, '主体范围', r.box.join()); } await q.close(); }
  if (on('row')) { const w = 1500, h = 420, q = await page(b, 'night', w, h), list = A.CATALOG.filter(a => (a.kind === 'unit' || a.kind === 'foe') && a.from === 'live').map(a => a.id); const names = await q.evaluate(l => window.__row(l, 1.5), list); save('docs/art/sheets/row.jpg', await q.evaluate(() => window.__png('image/jpeg', 0.9))); writeFileSync(at('docs/art/sheets/row.json'), JSON.stringify(names)); console.log('剪影排队 docs/art/sheets/row.jpg'); await q.close(); }
  if (faces || cards) { made.units = stamp(); writeFileSync(at('assets/pictures.json'), JSON.stringify(made) + '\n'); } await b.close();
} else console.log('外观都没变，没有要出的图');
writeStatus(status); writeData(A, stats);
