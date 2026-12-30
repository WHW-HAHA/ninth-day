// C-307 小样共用：开页面、摆场景、量界面占屏。只读 docs/play，不改 src。
import { launch } from '../../../../tools/weapon-lib.mjs'; import { readFileSync } from 'node:fs';
export const U = 'file:///E:/last-street/docs/play/index.html', OUT = 'E:/last-street/docs/play/draft/mobile-hud/', TMP = 'E:/last-street/.tmp/c307/';
export const SIZES = { phone: { w: 844, h: 390, touch: true, hasTouch: true }, small: { w: 667, h: 375, touch: true, hasTouch: true }, pad: { w: 1133, h: 744, touch: true, hasTouch: true } };
export { launch };
/** 页面里跑：摆出「正在交战」的同一时刻。kind 由网址定。 */
export const scene = () => { __hold(true); const S = window.S = __sim().debug; window.L = S.L; window.me = () => S.state.players[__info().me];
  window.run = s => { for (let i = 0; i < Math.round(s * 30); i++) __step(1 / 30, 1, i % 10 === 0); __step(1e-4, 1); };
  run(1.5); const want = new URLSearchParams(location.search).get('kind'); if (want && me().kind !== want && S.refit) { const q = me(), { x, z } = q; S.refit(q, want); q.x = x; q.z = z; } run(46); const p = me(), g = p.gate, G = L.GATES[g], d = G.d, n = [-d[1], d[0]]; p.x = G.x - d[0] * 24; p.z = G.z - d[1] * 24; p.merit = 60;
  const mates = S.state.players.filter(a => a !== p && !a.down).slice(0, 3), kinds = ['anvil', 'mule', 'herd'], at = [[-6, 9], [-13, -8], [-2, -10]];
  mates.forEach((a, i) => { try { if (S.refit && a.kind !== kinds[i]) S.refit(a, kinds[i]); } catch (e) {} a.x = p.x + d[0] * at[i][0] + n[0] * at[i][1]; a.z = p.z + d[1] * at[i][0] + n[1] * at[i][1]; });
  const fill = k => { for (const c of L.gateCells[g].approach) S.field.walkers[c] = Math.max(S.field.walkers[c], k); };
  fill(6); run(3); fill(6); run(2.5); p.hp = Math.max(p.hp, p.maxHp * 0.8); window.__c7 = { ammo: p.ammo };
  return { gate: g, kind: p.kind, hp: p.hp, ammo: p.ammo, phase: S.state.phase, mates: mates.map(a => [a.kind, Math.round(a.x - p.x), Math.round(a.z - p.z)]) }; };
/** 页面里跑：换状态。normal / alert / merit / ammo */
export const state = k => { const p = me(), g = S.state.gates[p.gate]; p.merit = 60; p.ammo = __c7.ammo; p.hp = Math.max(p.hp, p.maxHp * 0.8);
  if (k === 'normal') run(0.4);
  if (k === 'merit') { p.merit = 1500; run(1.2); }
  if (k === 'ammo') { p.ammo = Math.floor(p.ammo * 0.08); run(1.6); }
  if (k === 'alert') { S.hitGate?.(p.gate, g.hp - g.maxHp * 0.12); run(1.6); }
  return { merit: p.merit, ammo: p.ammo, alert: document.getElementById('alert')?.className, can: document.querySelectorAll('#calls .can').length }; };
/** 页面里跑：按真实 DOM 矩形量。fixed 常驻（含摇杆实心头）、ring 摇杆透明圈、trans 临时（警报、播报、提示）、world 钉在战场上的字。 */
export const measure = (dump = false) => { const W = innerWidth, H = innerHeight, G = new Uint8Array(W * H), BIT = { fixed: 1, trans: 2, world: 4, ring: 8 }, parts = {}, list = [], skipped = [];
  const TRANS = ['alert', 'feed', 'learn', 'offer', 'work', 'fall', 'back', 'net', 'sos', 'home', 'self', 'c7tip'], WORLD = ['tags', 'depots', 'pops'], SKIP = ['start', 'end', 'turn'];
  const alpha = c => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return c && c !== 'transparent' ? 1 : 0; const v = m[1].split(/[ ,/]+/).filter(Boolean); return v.length > 3 ? parseFloat(v[3]) : 1; };
  const walk = (e, cat, key, op) => { if (e.nodeType !== 1) return; const id = e.id, cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return; op *= +cs.opacity; if (op < 0.05) return;
    if (SKIP.includes(id) || (e.tagName === 'CANVAS' && id !== 'mm' && !e.closest('#hud'))) return;
    if (TRANS.includes(id) || e.classList?.contains('edge') || e.classList?.contains('tip')) cat = 'trans'; else if (WORLD.includes(id) || e.classList?.contains('tag')) cat = 'world';
    if (id && e.parentElement && (e.parentElement.id === 'hud' || e.parentElement === document.body || id === 'calls' || id === 'ab')) key = id;
    const svg = e.tagName.toLowerCase() === 'svg', leaf = svg || e.tagName === 'CANVAS' || e.tagName === 'IMG';
    const text = !leaf && [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim()), bg = alpha(cs.backgroundColor) > 0.04 || cs.backgroundImage !== 'none', bd = ['Top', 'Right', 'Bottom', 'Left'].some(s => parseFloat(cs['border' + s + 'Width']) > 0 && alpha(cs['border' + s + 'Color']) > 0.04 && cs['border' + s + 'Style'] !== 'none');
    const before = getComputedStyle(e, '::before'), after = getComputedStyle(e, '::after'), pseudo = [before, after].some(q => q.content && q.content !== 'none' && q.content !== 'normal');
    if (leaf || text || bg || bd || pseudo) { const r = e.getBoundingClientRect(); let x0 = Math.max(0, Math.round(r.left)), y0 = Math.max(0, Math.round(r.top)), x1 = Math.min(W, Math.round(r.right)), y1 = Math.min(H, Math.round(r.bottom));
      if (x1 > x0 && y1 > y0) { if ((x1 - x0) * (y1 - y0) > 0.8 * W * H) skipped.push(id || e.className); else { const stick = e.classList.contains('stick'), c = stick ? 'ring' : cat, bit = BIT[c], round = parseFloat(cs.borderTopLeftRadius) >= Math.min(r.width, r.height) * 0.49 || cs.borderTopLeftRadius === '50%', cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2, rx = r.width / 2, ry = r.height / 2; let n = 0;
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (round && ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 > 1) continue; const i = y * W + x; if (!(G[i] & bit)) { G[i] |= bit; n++; } }
        const k = c === 'ring' ? 'ring' : key || id || 'other'; parts[k] = (parts[k] ?? 0) + (c === 'fixed' || c === 'ring' ? n : 0); if (c !== 'fixed' && c !== 'ring') parts['~' + k] = (parts['~' + k] ?? 0) + n;
        if (dump) list.push([c, k, (id ? '#' + id : e.tagName.toLowerCase() + '.' + String(e.className?.baseVal ?? e.className).split(' ')[0]), x0, y0, x1 - x0, y1 - y0, text ? e.textContent.trim().slice(0, 14) : '']); } } }
    if (svg) return; for (const c of e.children) walk(c, cat, key, op); };
  for (const e of document.body.children) walk(e, 'fixed', '', 1);
  const count = m => { let n = 0; for (let i = 0; i < G.length; i++) if (G[i] & m) n++; return n; }, pct = n => +(100 * n / (W * H)).toFixed(1);
  /** 含屏幕中心的最大空矩形；另给「高不小于 65% 时最宽多少」和「宽不小于 55% 时最高多少」 */
  const hole = m => { const cx = W >> 1, cy = H >> 1, Lf = new Int32Array(H), Rt = new Int32Array(H); for (let y = 0; y < H; y++) { if (G[y * W + cx] & m) { Lf[y] = Rt[y] = -1; continue; } let a = cx, b = cx; while (a > 0 && !(G[y * W + a - 1] & m)) a--; while (b < W - 1 && !(G[y * W + b + 1] & m)) b++; Lf[y] = a; Rt[y] = b + 1; }
    let best = [0, 0, 0, 0, 0], w65 = 0, h55 = 0; if (Lf[cy] < 0) return { rect: [0, 0, 0, 0], w: 0, h: 0, w65: 0, h55: 0 };
    for (let y1 = cy, l1 = 0, r1 = W; y1 >= 0 && Lf[y1] >= 0; y1--) { l1 = Math.max(l1, Lf[y1]); r1 = Math.min(r1, Rt[y1]); for (let y2 = cy, l = l1, r = r1; y2 < H && Lf[y2] >= 0; y2++) { l = Math.max(l, Lf[y2]); r = Math.min(r, Rt[y2]); const w = r - l, h = y2 - y1 + 1; if (w * h > best[4]) best = [l, y1, w, h, w * h]; if (h >= 0.65 * H) w65 = Math.max(w65, w); if (w >= 0.55 * W) h55 = Math.max(h55, h); } }
    return { rect: best.slice(0, 4), w: pct(best[2] * H), h: pct(best[3] * W), w65: +(100 * w65 / W).toFixed(1), h55: +(100 * h55 / H).toFixed(1) }; };
  const P = {}; for (const k in parts) if (parts[k]) P[k] = pct(parts[k]);
  return { W, H, fixed: pct(count(1)), withTrans: pct(count(3)), withWorld: pct(count(7)), ring: pct(count(8)), holeFixed: hole(1), holeAll: hole(3), parts: P, skipped, list: dump ? list : undefined }; };
export const css = f => readFileSync(f, 'utf8');

/** 把几张图竖着拼成一张，带标题。items: [{ label, file }]；scale 缩放。写之前确认文件名不存在。 */
export async function sheet(browser, items, out, { width = 844, title = '', cols = 1 } = {}) { const { existsSync } = await import('node:fs'); if (existsSync(out)) throw new Error('exists: ' + out);
  const ctx = await browser.newContext({ viewport: { width: width * cols + 24 * (cols + 1), height: 600 }, deviceScaleFactor: 1 }), page = await ctx.newPage();
  const html = `<body style="margin:0;background:#0b0d10;color:#e9e2d0;font:600 15px/1.4 'Microsoft YaHei',sans-serif;padding:16px 24px">${title ? `<h1 style="font:700 20px/1.3 SimSun,serif;margin:0 0 10px">${title}</h1>` : ''}<div style="display:grid;grid-template-columns:repeat(${cols},${width}px);gap:14px 24px">${items.map(i => `<figure style="margin:0"><figcaption style="padding:4px 0 6px;border-left:4px solid #ff7a1a;padding-left:8px;margin-bottom:6px">${i.label}</figcaption><img src="file:///${i.file}" style="width:${width}px;display:block"></figure>`).join('')}</div></body>`;
  const { writeFileSync } = await import('node:fs'), tmp = TMP + 'sheet_' + process.pid + '.html'; writeFileSync(tmp, '<!doctype html><meta charset=utf-8>' + html); await page.goto('file:///' + tmp); await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0), null, { timeout: 60000 }); await page.screenshot({ path: out, fullPage: true }); await ctx.close(); }
