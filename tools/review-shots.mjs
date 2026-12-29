// node tools/review-shots.mjs portal|game [--only=regex] — the pictures the art-director review asked for (docs/for-review/findings), taken from the released test build docs/test/.
// Writes docs/for-review/shots/r2/{portal,game}/*.jpg and <group>.json (file, list item, how). Real graphics card (tools/weapon-lib.mjs). Reads the build only.
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync } from 'node:fs'; import { pathToFileURL } from 'node:url'; import { launch } from './weapon-lib.mjs';
const ROOT = 'E:/last-street', OUT = `${ROOT}/docs/for-review/shots/r2`, GAME = pathToFileURL(`${ROOT}/docs/test/index.html`).href, PORTAL = pathToFileURL(`${ROOT}/docs/test/portal.html`).href;
const group = process.argv[2], only = new RegExp(process.argv.find(a => a.startsWith('--only='))?.slice(7) ?? '.');
const PC = { w: 1920, h: 1080 }, PC16 = { w: 1600, h: 900 }, PAD = { w: 1133, h: 744, dpr: 2, touch: true }, BAR = { w: 1133, h: 700, dpr: 2, touch: true }, PHONE = { w: 390, h: 844, dpr: 2, touch: true }, SIDE = { w: 844, h: 390, dpr: 2, touch: true };
mkdirSync(`${OUT}/portal`, { recursive: true }); mkdirSync(`${OUT}/game/gray320`, { recursive: true });
const { browser, open } = await launch(); const listFile = `${OUT}/${group}.json`, list = existsSync(listFile) ? JSON.parse(readFileSync(listFile)) : {};
const note = (file, item, how) => { list[file] = [item, how]; writeFileSync(listFile, JSON.stringify(list, null, 1)); console.log(file); };
async function save(page, file, item, how, clip) { const path = `${OUT}/${group}/${file}.jpg`; for (let q = 88; q > 30; q -= 6) { await page.screenshot({ path, type: 'jpeg', quality: q, ...(clip ? { clip } : {}) }); if (statSync(path).size <= 600e3) break; } note(`${file}.jpg`, item, how); }
/** A picture made on a canvas in a blank page (stitching, grey): kept under 600 kB the same way. */
async function paint(file, item, how, fn, arg) { const p = await browser.newPage(); let buf; for (let q = 0.88; q > 0.3; q -= 0.06) { buf = Buffer.from((await p.evaluate(fn, { ...arg, q })).split(',')[1], 'base64'); if (buf.length <= 600e3) break; } writeFileSync(`${OUT}/${group}/${file}.jpg`, buf); await p.close(); note(`${file}.jpg`, item, how); }
const guard = async (name, f) => { if (!only.test(name)) return; try { await f(); } catch (e) { console.error('FAILED', name, e.message.slice(0, 600)); } };

/* ================= portal ================= */
const AT = Date.UTC(2026, 11, 28, 17, 12, 44);
async function portal({ size = PC, query = '', trained = true, signed = true, init } = {}) {
  const p = await open(PORTAL, query, size); if (init) await p.addInitScript(init);
  await p.evaluate(({ trained, signed }) => { localStorage.clear(); localStorage.setItem('ls.intro', '1'); if (signed) { localStorage.setItem('ls.name', '老周'); localStorage.setItem('ls.arsenal', 'cn'); } if (trained) localStorage.setItem('ls.trained', '1'); }, { trained, signed });
  await p.reload(); await p.waitForFunction(() => window.__ready); await p.evaluate(ms => { __portal.hold(true); __portal.setTime(ms); }, AT); return p;
}
const settle = p => p.waitForTimeout(900);
async function shoot(name, item, opt, js, how, after) { await guard(name, async () => { const p = await portal(opt); if (js) await p.evaluate(js); if (after) await after(p); await settle(p); await save(p, name, item, `portal.html${opt.query ? '?' + opt.query : ''} ${opt.size ? `${opt.size.w}x${opt.size.h}` : '1920x1080'}; ${how ?? js}`); await p.context().close(); }); }
const tag = s => `${s.w}x${s.h}`;
async function doPortal() {
  const EN = "__portal.lang('en'); ", I = '开场', L = '登记', A = '档案', G = '地球', M = '手机横拿', K = '军械', F = '档案收录', P = '展示页';
  for (const [size, lang] of [[PC, 'zh'], [PHONE, 'zh']]) {
    await shoot(`intro_line1_${lang}_${tag(size)}`, I, { size }, "__portal.go('intro')");
    await shoot(`intro_line3_${lang}_${tag(size)}`, I, { size }, "__portal.go('intro')", "__portal.go('intro') + Space x2", async p => { await p.keyboard.press('Space'); await p.keyboard.press('Space'); });
    await shoot(`intro_last_${lang}_${tag(size)}`, I, { size }, "__portal.go('intro')", "__portal.go('intro') + Escape", async p => { await p.keyboard.press('Escape'); });
    await shoot(`intro_line3_en_${tag(size)}`, I, { size }, EN + "__portal.go('intro')", "lang('en'), go('intro') + Space x2", async p => { await p.keyboard.press('Space'); await p.keyboard.press('Space'); });
  }
  for (const [size, lang] of [[PC, 'zh'], [PAD, 'zh'], [PHONE, 'zh'], [PC, 'en']]) { const pre = lang === 'en' ? EN : '', o = { size, signed: false, trained: false };
    await shoot(`login_empty_${lang}_${tag(size)}`, L, o, pre + "__portal.go('login')");
    await shoot(`login_picked_${lang}_${tag(size)}`, L, o, pre + "__portal.go('login'); document.querySelector('[data-arsenal=cn] .pick').click()");
    await shoot(`login_error_${lang}_${tag(size)}`, L, o, pre + "__portal.go('login'); document.querySelector('.foot .pick').click()", undefined, async p => { await p.evaluate(() => document.querySelector('.foot').scrollIntoView({ block: 'end' })); });
  }
  for (const [size, lang] of [[PC, 'zh'], [PHONE, 'zh'], [PC, 'en']]) { const pre = lang === 'en' ? EN : '';
    await shoot(`archive_ch1_index_${lang}_${tag(size)}`, A, { size }, pre + "__portal.go('archive')");
    for (const [id, nm] of [['ch5', 'ch5'], ['ch6', 'ch6'], ['six', 'six_cities'], ['words', 'sayings']]) await shoot(`archive_${nm}_${lang}_${tag(size)}`, A, { size }, `${pre}__portal.go('archive'); document.getElementById('${id}').scrollIntoView()`);
  }
  // the globe: find a moment when the offensive is on Shanghai, and one when it is not
  let hit = AT, miss = AT; { const p = await portal(); const r = await p.evaluate(at => { let hit, miss; for (let h = 0; h < 96 && !(hit !== undefined && miss !== undefined); h++) { const t = at + h * 36e5; __portal.setTime(t); const o = __portal.info().offensive; if (o === 'shanghai') hit ??= t; else miss ??= t; } return { hit, miss }; }, AT); hit = r.hit; miss = r.miss; await p.context().close(); }
  for (const size of [PC, PHONE]) {
    await shoot(`globe_first_order_card_zh_${tag(size)}`, G, { size, trained: false }, '__portal.order()');
    await shoot(`globe_first_zh_${tag(size)}`, G, { size, trained: false }, "__portal.go('globe')");
    await shoot(`globe_shanghai_offensive_zh_${tag(size)}`, G, { size }, `__portal.setTime(${hit}); __portal.select('shanghai')`);
    await shoot(`globe_shanghai_no_offensive_zh_${tag(size)}`, G, { size }, `__portal.setTime(${miss}); __portal.select('shanghai')`);
    await shoot(`globe_nowebgl_zh_${tag(size)}`, G, { size, init: "const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); };" }, "__portal.go('globe')", "getContext('webgl') forced to null, go('globe')");
  }
  await shoot(`side_globe_zh_${tag(SIDE)}`, M, { size: SIDE }, "__portal.go('globe')");
  await shoot(`side_globe_shanghai_zh_${tag(SIDE)}`, M, { size: SIDE }, "__portal.select('shanghai')");
  const room = (id, pick) => async p => { await p.evaluate(id => __portal.go(id), id); await p.waitForFunction(() => window.LSDOSSIER, null, { timeout: 60000 }); if (pick) await p.evaluate(([a, b]) => LSDOSSIER.pick(a, b), pick); await p.waitForTimeout(2500); };
  await shoot(`side_arsenal_zh_${tag(SIDE)}`, M, { size: SIDE }, null, "go('arsenal')", room('arsenal'));
  await shoot(`side_foes_brute_zh_${tag(SIDE)}`, M, { size: SIDE }, null, "go('foes'), pick brute", room('foes', ['foes', 'brute']));
  for (const size of [PHONE, BAR]) {
    await shoot(`arsenal_picked_zh_${tag(size)}`, K, { size }, null, "go('arsenal'), ls.arsenal=cn (already picked)", room('arsenal'));
    await shoot(`arsenal_unpicked_tab_zh_${tag(size)}`, K, { size }, null, "go('arsenal'), pick sys=us (not yet picked)", room('arsenal', ['sys', 'us']));
  }
  await guard('arsenal_longpage', async () => { // the whole page of the phone, stitched from screens of the scrolling box
    for (const [nm, pick] of [['picked', null], ['unpicked', ['sys', 'us']]]) { const p = await portal({ size: PHONE }); await room('arsenal', pick)(p);
      const m = await p.evaluate(() => { const s = [...document.querySelectorAll('#page *')].filter(e => e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY)).sort((a, b) => b.clientHeight - a.clientHeight)[0]; if (!s) return null; const r = s.getBoundingClientRect(), b = document.querySelector('[data-key=set]')?.getBoundingClientRect(); window.__s = s; return { top: r.top, h: s.clientHeight, all: s.scrollHeight, btn: b ? { top: b.top, bottom: b.bottom } : null }; });
      console.log('arsenal scroll', nm, JSON.stringify(m)); const shots = [];
      if (!m) { shots.push({ y: 0, b: (await p.screenshot()).toString('base64') }); } else for (let y = 0; ; y += m.h) { const top = Math.min(y, m.all - m.h); await p.evaluate(t => { __s.scrollTop = t; }, top); await p.waitForTimeout(600); shots.push({ y: top, b: (await p.screenshot()).toString('base64') }); if (top >= m.all - m.h) break; }
      const total = m ? m.top + m.all + (844 - m.top - m.h) : 844;
      await paint(`arsenal_longpage_${nm}_zh_390x844`, K, `portal.html 390x844 go('arsenal')${pick ? " pick us" : ''}; screens of the scrolling box stitched; button [data-key=set] at ${m?.btn ? Math.round(m.btn.top) + '-' + Math.round(m.btn.bottom) + ' css px on screen 1' : 'none'}, page height ${Math.round(total)} css px; red lines mark each 844 px screen`,
        async ({ shots, m, total, q }) => { const c = document.createElement('canvas'), k = 1; c.width = 390; c.height = Math.round(total); const g = c.getContext('2d'); const load = b => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/png;base64,' + b; });
          for (let n = 0; n < shots.length; n++) { const i = await load(shots[n].b), s = i.width / 390; if (!m) { g.drawImage(i, 0, 0, 390, 844); break; } if (n === 0) g.drawImage(i, 0, 0, i.width, (m.top + m.h) * s, 0, 0, 390, m.top + m.h); else g.drawImage(i, 0, m.top * s, i.width, m.h * s, 0, m.top + shots[n].y, 390, m.h); if (n === shots.length - 1) { const f = 844 - m.top - m.h; if (f > 0) g.drawImage(i, 0, (m.top + m.h) * s, i.width, f * s, 0, m.top + m.all, 390, f); } }
          g.fillStyle = '#f33'; for (let y = 844; y < c.height; y += 844) g.fillRect(0, y, 390, 1); return c.toDataURL('image/jpeg', q); }, { shots, m, total });
      await p.context().close(); }
  });
  for (const size of [PC16, PHONE]) {
    for (const kind of ['brute', 'spitter']) await shoot(`foes_${kind}_zh_${tag(size)}`, F, { size }, null, `go('foes'), pick ${kind}`, room('foes', ['foes', kind]));
    await shoot(`foes_3known_brute_zh_${tag(size)}`, F, { size, query: 'seen=walker,brute,spitter' }, null, "go('foes'), pick brute (one of 3 on file)", room('foes', ['foes', 'brute']));
    await shoot(`foes_3known_unfiled_dog_zh_${tag(size)}`, F, { size, query: 'seen=walker,brute,spitter' }, null, "go('foes'), pick dog (not on file, 3 known)", room('foes', ['foes', 'dog']));
    await shoot(`foes_none_known_zh_${tag(size)}`, F, { size, query: 'seen=none' }, null, "go('foes'), nothing on file", room('foes'));
  }
  const block = fail => `const a = Element.prototype.append; Element.prototype.append = function (...k) { const s = k[0]; if (s?.tagName === 'SCRIPT' && /portal-dossier/.test(s.src)) { ${fail ? 'setTimeout(() => s.dispatchEvent(new Event("error")), 50);' : ''} return; } return a.apply(this, k); };`;
  await shoot(`late_loading_zh_${tag(PC16)}`, P, { size: PC16, init: block(false) }, "__portal.go('arsenal')", "go('arsenal') with portal-dossier.js held back");
  await shoot(`late_failed_zh_${tag(PC16)}`, P, { size: PC16, init: block(true) }, "__portal.go('arsenal')", "go('arsenal') with portal-dossier.js failing");
}

/* ================= game ================= */
const CITY = { shanghai: '上海', tokyo: '东京', block8: '第八街区' };
async function probe(city) {
  const p = await open(GAME, `city=${city}&time=night&tier=high&bots=1&t=1&seed=12`);
  const r = await p.evaluate(() => { __hold(true); const s = __sim(), S = s.state, D = s.debug, L = D.L, out = {}; let best = 0, n = 0, lost = [];
    while (S.phase !== 'dawn' && S.phase !== 'lost' && n < 60000) { s.step(); s.drainEvents(); n++;
      S.lines?.forEach((l, k) => { if (l.lost && !lost[k]) { lost[k] = 1; out.fall ??= { t: S.time, k }; } });
      for (const f of S.foes) if (f.type === 'siege') out.siege ??= { t: S.time };
      if (S.phase === 'wave' && S.wave >= 2 && S.wave <= 5 && n % 15 === 0) L.GATES.forEach((g, i) => { if (S.gates[i].broken) return; const k = S.players.findIndex(q => !q.down && q.kind !== 'owl' && Math.hypot(q.x - g.x, q.z - g.z) < 22); if (k < 0) return; let c = 0; const W = D.field.walkers; for (let j = 0; j < W.length; j++) if (W[j] && Math.abs(L.cellX(j) - g.x) < 30 && Math.abs(L.cellZ(j) - g.z) < 30) c += W[j]; const score = c * (g.d[1] === -1 ? 1.3 : 1); if (score > best) { best = score; out.mid = { t: S.time, gate: i, slot: k, crowd: c }; } });
      if (!out.lull && S.phase === 'lull' && S.wave >= 2 && S.phaseLen > 14) out.lull = { t: S.time + (S.phaseLen - S.phaseT) - 13, wave: S.wave };
    }
    out.end = { t: S.time, phase: S.phase }; return out; });
  await p.context().close(); console.log(city, JSON.stringify(r)); return r;
}
async function match(city, time, t, slot, size = PC, extra = '') {
  const query = `city=${city}&time=${time}&tier=high&bots=1&seed=12&t=${Math.max(0, t).toFixed(1)}&slot=${slot}${extra}`, p = await open(GAME, query, size); await p.evaluate(() => __hold(true)); await p.addStyleTag({ content: '#offer{display:none!important}' }); p.how = `index.html?${query} ${size.w}x${size.h}`; return p;
}
const run = (p, sec) => p.evaluate(sec => { for (let left = sec; left > 0; left -= 1) __step(1 / 30, Math.round(Math.min(1, left) * 30)); }, sec);
/** Stops the war where it is; only the picture goes on. */
const freeze = p => p.evaluate(() => { __sim().step = () => {}; });
/** Puts the camera somewhere at once. zoom: 'near' | 'tactical' | 'battle' | 'map' | a number. at: [x, z], else where it is. */
const view = (p, zoom, at) => p.evaluate(([zoom, at]) => { const r = __view({}), z = zoom === 'near' ? r.zmin : zoom === 'tactical' ? 1 : zoom === 'battle' ? r.zmax * 0.5 : zoom === 'map' ? r.zmax : zoom;
  const s = Math.min(1, Math.max(0, (z - 0.5 * r.zmax) / (0.5 * r.zmax))), e = r.zmax > 1.6 ? s * s * (3 - 2 * s) : 0, d0 = r.base * z, o = { zoom: z, d: d0 * Math.pow(r.whole / d0, e), map: 0, wantMap: false, ...(at ? { x: at[0], z: at[1] } : {}) };
  __view(o); __step(1e-4, 1, false); __view(o); __step(1e-4, 1); }, [zoom, at]);
const bare = (p, on) => p.evaluate(on => { let s = document.getElementById('__bare'); if (!on) return s?.remove(); s = Object.assign(document.createElement('style'), { id: '__bare', textContent: 'body *{visibility:hidden!important;transition:none!important}#view{visibility:visible!important}' }); document.head.append(s); }, on);
async function both(p, name, item, how) { await save(p, name, item, how); await bare(p, true); await save(p, `${name}_noui`, item, how + '; all DOM but #view hidden'); await bare(p, false); }
const SCALES = ['near', 'tactical', 'battle', 'map'], size = s => `${s.w}x${s.h}`;
async function startPage(city, time, sz, item) { const query = `city=${city}&time=${time}&tier=high&seed=12`, p = await open(GAME, query, sz); await p.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 120000 }); await p.waitForTimeout(3500); await both(p, `${city}_${time}_start_zh_${size(sz)}`, item, `index.html?${query} ${size(sz)}; start page`); await p.context().close(); }
async function endPage(city, time, end, sz, item) { const p = await match(city, time, end.t - 4, 3, sz); await p.waitForFunction(() => 1); await run(p, 3); await p.evaluate(() => { for (let i = 0; i < 600 && !/dawn|lost/.test(__sim().state.phase); i++) __step(1 / 30, 1, false); __step(1 / 30, 30); __hold(false); });
  await p.waitForFunction(() => document.body.classList.contains('over'), null, { timeout: 60000 }); await p.waitForTimeout(6000); const res = await p.evaluate(() => __sim().state.phase); await both(p, `${city}_${time}_end_${res === 'dawn' ? 'won' : 'lost'}_zh_${size(sz)}`, item, `${p.how}; played to the end (${res})`); await p.context().close(); }
async function doGame() {
  const M = {}; for (const c of ['shanghai', 'tokyo', 'block8']) M[c] = await probe(c);
  const jobs = [];
  for (const city of ['shanghai', 'tokyo', 'block8']) for (const time of ['night', 'day']) jobs.push(async () => {
    const g1 = city === 'block8' ? '组8 第八街区现状' : '组1 同一时刻五个尺度', m = M[city].mid;
    await guard(`${city}_${time}_mid`, async () => { const p = await match(city, time, m.t - 6, m.slot); await run(p, 6); await freeze(p); const at = await p.evaluate(() => { const r = __view({}); return [r.x, r.z]; });
      for (const s of SCALES) { await view(p, s, at); await both(p, `${city}_${time}_${s}_1920x1080`, g1, `${p.how}; ran 6 s, war frozen, camera zoom=${s}`); } await p.context().close(); });
    await guard(`${city}_${time}_start`, () => startPage(city, time, PC, g1));
    await guard(`${city}_${time}_end`, () => endPage(city, time, M[city].end, PC, g1));
  });
  for (const city of ['shanghai', 'tokyo']) for (const time of ['night', 'day']) jobs.push(async () => {
    const item = '组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里)';
    await guard(`${city}_${time}_pad_start`, () => startPage(city, time, PAD, item)); await guard(`${city}_${time}_pad_end`, () => endPage(city, time, M[city].end, PAD, item));
  });
  // the Gaze: three frames as the bar crosses what the camera looks at, then the whole map
  for (const [city, time] of [['shanghai', 'night'], ['shanghai', 'day'], ['tokyo', 'night']]) jobs.push(() => guard(`${city}_${time}_gaze`, async () => {
    const l = M[city].lull, p = await match(city, time, l.t - 3, M[city].mid.slot); await run(p, 3);
    const left = await p.evaluate(() => { const S = __sim().state, L = __sim().debug.L, r = __view({}), a = ((S.wave + 1) * 2.399 + 0.5) % 6.2832, w = [Math.cos(a), Math.sin(a)]; let reach = 0; for (const [x, z] of L.outline) reach = Math.max(reach, Math.abs(x * w[0] + z * w[1])); reach += 30; return { u: (r.x * w[0] + r.z * w[1] + reach) * 11 / (2 * reach), left: S.phaseLen - S.phaseT }; });
    const want = 13 - (left.u - 0.35); await run(p, Math.max(0, left.left - want)); 
    for (const i of [1, 2, 3]) { await save(p, `${city}_${time}_gaze_tactical_f${i}`, '组4 注视光带 三帧', `${p.how}; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart`); if (i < 3) await run(p, 0.35); }
    await p.context().close();
    const q = await match(city, time, l.t + 2, M[city].mid.slot); await run(q, 2); for (const i of [1, 2, 3]) { await view(q, 'map'); await save(q, `${city}_${time}_gaze_map_f${i}`, '组4 注视光带 三帧(全图)', `${q.how}; zoom=map; frames 1.5 s apart`); if (i < 3) await run(q, 1.5); } await q.context().close();
  }));
  // the Fall, and the line lost / taken back seen from the whole map
  for (const [city, time] of [['shanghai', 'night'], ['shanghai', 'day'], ['tokyo', 'night'], ['tokyo', 'day']]) jobs.push(() => guard(`${city}_${time}_fall`, async () => {
    const f = M[city].fall, p = await match(city, time, f.t - 4, M[city].mid.slot); await run(p, 2); await view(p, 'map'); await save(p, `${city}_${time}_line_before_map`, '组7 失守和复灯 全图', `${p.how}; zoom=map, before the line is lost`);
    const where = () => p.evaluate(k => { const S = __sim().state, L = __sim().debug.L, seen = __view({}); let b = null, d = 1e9; L.zones.forEach(z => { if (z.line !== k) return; const mx = (z.rect[0] + z.rect[2]) / 2, mz = (z.rect[1] + z.rect[3]) / 2; let g = 1e9; L.GATES.forEach((q, j) => { if (q.line === k && S.gates[j].broken) g = Math.min(g, Math.hypot(q.x - mx, q.z - mz)); }); const v = Math.hypot(seen.x - mx, seen.z - mz) + g * 0.6; if (v < d) { d = v; b = z; } }); return b.relay; }, f.k);
    await view(p, 1); const found = await p.evaluate(k => { for (let i = 0; i < 900; i++) { if (__sim().state.lines[k].lost) return true; __step(1 / 30, 1, false); } return false; }, f.k); if (!found) throw new Error('line not lost');
    const spot = await where(); for (const i of [1, 2, 3]) { if (i > 1) await run(p, 0.7); await view(p, 2.2, spot); await save(p, `${city}_${time}_fall_battle_f${i}`, '组4 落光 三帧', `${p.how}; line ${f.k} lost, camera on the column (zoom 2.2); frames 0.7 s apart`); }
    await run(p, 9); await view(p, 'map'); await save(p, `${city}_${time}_line_lost_map`, '组7 失守和复灯 全图', `${p.how}; zoom=map, about 11 s after line ${f.k} was lost`);
    await p.evaluate(k => { const s = __sim(), S = s.state, D = s.debug; D.L.GATES.forEach((g, i) => { const q = S.gates[i]; if (g.line === k && q.broken) { q.broken = false; q.hp = q.maxHp; q.seal = 0; D.fort.sealed(i); } }); }, f.k);
    await run(p, 1.2); await view(p, 'map'); await save(p, `${city}_${time}_relight_map_a`, '组7 失守和复灯 全图', `${p.how}; barricades of line ${f.k} put back by test hook (sim.debug), 1.2 s after`);
    await run(p, 6); await view(p, 'map'); await save(p, `${city}_${time}_relight_map_b`, '组7 失守和复灯 全图', `${p.how}; same, 7 s after`); await p.context().close();
  }));
  jobs.push(() => guard('shanghai_night_siege', async () => {
    const s = M.shanghai.siege, p = await match('shanghai', 'night', s.t - 2, M.shanghai.mid.slot); await run(p, 3);
    const pos = () => p.evaluate(() => { const f = __sim().state.foes.find(f => f.type === 'siege'); return f && [f.x, f.z]; });
    for (const [i, wait] of [[1, 2], [2, 8], [3, 14], [4, 40], [5, 40], [6, 40]]) { await run(p, wait); const at = await pos(); if (!at) break; console.log('siege', i, at.map(Math.round).join(','), await p.evaluate(() => __sim().state.phase)); for (const [nm, z] of [['tactical', 1], ['tactical_wide', 1.8], ['battle', 'battle']]) { await view(p, z, at); await both(p, `shanghai_night_siege${i}_${nm}`, '组5 攻城兽进场', `${p.how}; camera on the siege beast, zoom=${z}; moment ${i}`); } }
    await p.context().close();
  }));
  for (const city of ['shanghai', 'tokyo']) for (const kind of ['guns', 'jets']) jobs.push(() => guard(`${city}_day_${kind}`, async () => {
    const m = M[city].mid, p = await match(city, 'day', m.t - 5, m.slot); await run(p, 5);
    const r = await p.evaluate(([kind, gi]) => { const s = __sim(), S = s.state, D = s.debug, L = D.L, g = L.GATES[gi], W = D.field.walkers, me = S.players[__info().me]; let sx = 0, sz = 0, n = 0; for (let j = 0; j < W.length; j++) { const x = L.cellX(j), z = L.cellZ(j); if (W[j] && (x - g.x) * g.d[0] + (z - g.z) * g.d[1] > 3 && Math.hypot(x - g.x, z - g.z) < 60) { sx += x * W[j]; sz += z * W[j]; n += W[j]; } }
      const c = n ? [sx / n, sz / n] : [g.x + g.d[0] * 20, g.z + g.d[1] * 20], dir = Math.atan2(g.d[0], g.d[1]);
      for (const k of [0, 8, 16, 26, 40]) { const x = c[0] + g.d[0] * k, z = c[1] + g.d[1] * k, x0 = kind === 'jets' ? x - Math.sin(dir) * 20 : x, z0 = kind === 'jets' ? z - Math.cos(dir) * 20 : z; const why = D.support.call(me, kind, x0, z0, dir, true); if (!why) return { at: [x, z], n, k }; } return { why: 'refused' }; }, [kind, m.gate]);
    if (!r.at) throw new Error('strike refused'); const delay = await p.evaluate(kind => (__sim().state.support[kind].at - __sim().state.tick) / 30, kind);
    const tick = () => p.evaluate(kind => { const S = __sim().state, o = S.support[kind]; return { tick: S.tick, at: o.at, end: o.end }; }, kind); const k = await tick(), dt = await p.evaluate(() => 1 / 20);
    const secs = (k.at - k.tick) * await p.evaluate(() => { const a = __sim().state, t0 = a.tick, s0 = a.time; __step(1 / 30, 15); return (__sim().state.time - s0) / Math.max(1, __sim().state.tick - t0); });
    await run(p, Math.max(0, secs * 0.45 - 0.5)); await view(p, 1.5, r.at); await both(p, `${city}_day_${kind}_circle`, '组6 白昼落弹圈压在尸群上', `${p.how}; support.call('${kind}', free) on the crowd outside gate ${m.gate}; warning mark shown`);
    if (kind === 'jets') { await run(p, secs * 0.5); for (const i of [1, 2, 3, 4]) { await view(p, 1.5, r.at); await save(p, `${city}_day_jets_pass_f${i}`, '组6 战机通场', `${p.how}; as above, during the pass, frames 0.3 s apart`); await run(p, 0.3); } }
    await p.context().close();
  }));
  let next = 0; await Promise.all([0, 1, 2].map(async () => { while (next < jobs.length) await jobs[next++](); }));
}

/** Group 2: every picture of group 1 again, 320 wide and grey. */
async function grays() {
  for (const [file, [item]] of Object.entries(list)) { if (!item.startsWith('组1') || file.startsWith('gray320/') || !only.test(file)) continue;
    await paint(`gray320/${file.replace('.jpg', '')}_gray320`, '组2 320 宽灰度', `grey 320px of ${file}`, async ({ src, q }) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = 320; c.height = Math.round(320 * i.height / i.width); const g = c.getContext('2d'); g.filter = 'grayscale(1)'; g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', q); }, { src: 'data:image/jpeg;base64,' + readFileSync(`${OUT}/game/${file}`).toString('base64') }); }
}
if (group === 'portal') await doPortal(); else if (group === 'gray') { throw new Error('use game --gray'); } else if (process.argv.includes('--gray')) await grays(); else await doGame();
await browser.close();
