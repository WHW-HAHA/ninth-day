// node tools/controls-test.mjs [routes|mouse|aim|shots|touch ...] — mouse and keyboard controls, driven with real Playwright input events only.
// PAGE=path picks another copy of the page; the start of a match is used so that nothing gets in the way.
import { mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const PAGE = pathToFileURL(resolve(process.env.PAGE ?? 'E:/last-street/docs/play/index.html')).href, OUT = 'E:/last-street/docs/play/draft/controls', want = process.argv.slice(2), on = k => !want.length || want.includes(k); mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }); let bad = 0;
const check = (ok, what, more = '') => { console.log(ok ? 'ok  ' : 'FAIL', what, more); if (!ok) bad++; }, hyp = Math.hypot, wait = ms => new Promise(r => setTimeout(r, ms));

async function open(query, { w = 1920, h = 1080, lang = 'zh-CN', ...ctx } = {}) {
  const page = await (await browser.newContext({ viewport: { width: w, height: h }, locale: lang, ...ctx })).newPage(); page.errors = []; page.on('pageerror', e => { page.errors.push(e.message); console.error('pageerror', e.message); }); page.on('console', m => m.type() === 'error' && !/net\.js|ERR_FILE/.test(m.text()) && page.errors.push(m.text()));
  await page.goto(`${PAGE}?${query}`); await page.waitForFunction(() => window.__ready, null, { timeout: 90000 });
  page.me = () => page.evaluate(() => { const i = window.__info(), s = window.__sim(), p = s.state.players[i.me], r = window.__view({}); return { x: i.x, z: i.z, kind: p.kind, aim: p.aim, aimR: p.aimR, cd: p.cd, down: p.down, hp: p.hp, sx: p.x, sz: p.z, rx: r.x, rz: r.z, d: r.d, map: r.map, fx: r.focus.x, fz: r.focus.z }; });
  /** World to screen with the rig's own numbers, and back. */
  page.at = async (x, z) => { const m = await page.me(), T = Math.tan(Math.PI / 12), p = (55 + 9 * (m.map * m.map * (3 - 2 * m.map))) * Math.PI / 180, dx = x - m.fx, dz = z - m.fz, s = Math.sin(p), c = Math.cos(p), depth = m.d - c * dz; return [(dx / depth / T / (w / h) + 1) / 2 * w, (1 + s * dz / depth / T) / 2 * h]; };
  page.rightClick = async (x, z) => { const [px, py] = await page.at(x, z); await page.mouse.move(px, py); await page.mouse.click(px, py, { button: 'right' }); };
  /** Listens in on the commands handed to the simulation. */
  page.tap = () => page.evaluate(() => { const s = window.__sim(), f = s.input; window.__pings = 0; s.input = (i, c) => { window.__cmd = { ...c }; if (c.ping) window.__pings++; return f(i, c); }; }); page.cmd = () => page.evaluate(() => window.__cmd); page.pings = () => page.evaluate(() => window.__pings);
  /** Everybody comes in as infantry (GDD C.22): a test of a heavy unit is handed one where it stands. */
  page.refit = kind => page.evaluate(k => { const S = window.__sim().debug, p = S.state.players[window.__info().me], { x, z } = p; if (p.kind !== k) { S.refit(p, k); Object.assign(p, { x, z }); } }, kind);
  page.shot = async name => { await page.screenshot({ path: `${OUT}/${name}.jpg`, quality: 90, type: 'jpeg' }); console.log('shot', name); }; page.end = async () => { check(!page.errors.length, 'no page errors', page.errors.join(' | ').slice(0, 300)); await page.context().close(); }; return page;
}
const SPEED = { anvil: 7, rain: 9, wick: 6.5, owl: 17 };

// a click on the number of a gate is another thing (goto.js: rain stops 60 m short of it), so rain is sent to a bare piece of road
if (on('routes')) for (const [kind, tx, tz] of [['anvil', -62, 136], ['rain', 70, 108], ['wick', 60, 60], ['owl', 150, 100]]) {
  const p = await open('go=1&tier=low&seed=12', { w: 1280, h: 720 }); await p.refit(kind); await wait(600); const a = await p.me();
  await p.keyboard.down('m'); await wait(1600); await p.rightClick(tx, tz); await p.keyboard.up('m'); const t0 = Date.now(), far = hyp(tx - a.x, tz - a.z), limit = far * 1.45 / SPEED[kind] + 8; let m = a, len = 0, still = 0, worst = 0, plaza = 1e9;
  for (;;) { await wait(200); const n = await p.me(), v = hyp(n.x - m.x, n.z - m.z); len += v; m = n; still = v < 0.3 ? still + 0.2 : 0; if (hyp(m.x - tx, m.z - tz) > 3) worst = Math.max(worst, still); plaza = Math.min(plaza, hyp(m.x - 2, m.z)); if (hyp(m.x - tx, m.z - tz) < 1.5 && still > 0.5 || hyp(m.x - tx, m.z - tz) < 9 && still > 3 || Date.now() - t0 > limit * 1000 || m.down) break; }
  const T = (Date.now() - t0) / 1000, off = hyp(m.x - tx, m.z - tz), taken = await p.evaluate(([x, z]) => { const s = window.__sim(); return s.state.players.some((q, i) => i !== window.__info().me && !q.down && q.kind !== 'owl' && Math.hypot(q.x - x, q.z - z) < 6); }, [tx, tz]);      // the street is full of squads now: a tank stops short of people standing on the spot
  check(m.kind === kind && off < (taken && kind !== 'owl' ? 9 : 2) && T < limit, `${kind}: right-click ${far.toFixed(0)} m away, arrives and stops`, `from ${a.x.toFixed(0)},${a.z.toFixed(0)} to ${tx},${tz}: off ${off.toFixed(1)} m${taken ? ' (somebody stands there)' : ''}, drove ${len.toFixed(0)} m in ${T.toFixed(0)} s (limit ${limit.toFixed(0)}), longest halt ${worst.toFixed(1)} s, closest to the lighthouse ${plaza.toFixed(0)} m${tz > 117 ? ', over the bridge' : ''}`);
  await p.end();
}

if (on('mouse')) {
  const p = await open('go=1&tier=low&seed=12', { w: 1280, h: 720 }); let a = await p.me(), b; const drag = async (x0, y0, x1, y1, button = 'left') => { await p.mouse.move(x0, y0); await p.mouse.down({ button }); await p.mouse.move((x0 + x1) / 2, (y0 + y1) / 2, { steps: 6 }); await p.mouse.move(x1, y1, { steps: 6 }); };
  const shown = id => p.evaluate(i => { const e = document.getElementById(i); return getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > 0.5 ? e.textContent : ''; }, id);
  // WASD
  await p.rightClick(a.x, a.z + 45); await wait(1200); b = await p.me(); check(b.z - a.z > 4, 'right-click sets it moving', `${(b.z - a.z).toFixed(1)} m in 1.2 s`); await p.keyboard.down('d'); await wait(400); await p.keyboard.up('d'); await wait(300); a = await p.me(); await wait(1200); b = await p.me(); check(hyp(b.x - a.x, b.z - a.z) < 0.6, 'a WASD key cancels the route', `moved ${hyp(b.x - a.x, b.z - a.z).toFixed(2)} m afterwards`);
  await p.keyboard.down('ArrowDown'); await wait(700); await p.keyboard.up('ArrowDown'); b = await p.me(); check(b.z - a.z > 2, 'arrow keys still drive', `${(b.z - a.z).toFixed(1)} m`);
  // blocked places
  await p.keyboard.down('m'); await wait(1500); await p.rightClick(30, 128); await p.keyboard.up('m'); await wait(400); a = b; await wait(1200); b = await p.me(); check(hyp(b.x - a.x, b.z - a.z) > 3, 'a click in the canal still sends it towards the bank'); await p.keyboard.press('a'); await wait(1200);
  // holding the right button
  a = await p.me(); let q = await p.at(a.x, a.z + 18), r = await p.at(a.x, a.z - 14); await drag(q[0], q[1], r[0], r[1], 'right'); await wait(900); await p.mouse.up({ button: 'right' }); b = await p.me(); check(b.z < a.z - 1.5, 'dragging with the right button moves the destination', `dz ${(b.z - a.z).toFixed(1)}`); await p.keyboard.press('a'); await wait(1500);
  // panning
  await p.mouse.move(640, 250); await wait(900); a = await p.me(); const T = Math.tan(Math.PI / 12), s = Math.sin(55 * Math.PI / 180), c = Math.cos(55 * Math.PI / 180), ground = (px, py, m) => { const u = (px / 1280 * 2 - 1) * T * 16 / 9, v = (1 - py / 720 * 2) * T, k = (s * m.d - 0.3) / (s - v * c); return [m.rx + u * k, m.rz + c * m.d - k * (v * s + c)]; };
  await p.mouse.move(900, 250); for (let o = null, n = 0; n < 20; n++) { await wait(300); const q = await p.me(); if (o && Math.abs(q.aim - o.aim) < 0.001 && hyp(q.rx - o.rx, q.rz - o.rz) < 0.02) break; o = q; } const pre = await p.me(), G = ground(900, 250, pre); await drag(900, 250, 420, 480); await wait(500); const mid = await p.me(), G1 = ground(420, 480, mid);
  check(hyp(G1[0] - G[0], G1[1] - G[1]) < 0.5, 'left-drag: the ground under the cursor stays under it', `off ${hyp(G1[0] - G[0], G1[1] - G[1]).toFixed(2)} m, picture moved ${(mid.rx - pre.rx).toFixed(1)}, ${(mid.rz - pre.rz).toFixed(1)} m`); check(hyp(mid.rx - pre.rx, mid.rz - pre.rz) > 30, 'the camera really travelled');
  check(Math.abs(mid.aim - pre.aim) < 0.03 && Math.abs(mid.aimR - pre.aimR) < 1, 'aim frozen during the drag', `${pre.aim.toFixed(3)} -> ${mid.aim.toFixed(3)} rad, ${pre.aimR.toFixed(1)} -> ${mid.aimR.toFixed(1)} m`);
  await p.mouse.up(); await wait(1500); b = await p.me(); check(hyp(b.rx - mid.rx, b.rz - mid.rz) < 0.1, 'the camera stays where it was left'); check((await shown('back')).includes('回到单位'), 'hint chip', await shown('back')); a = b;
  await p.mouse.move(200, 600); await wait(700); b = await p.me(); check(Math.abs(b.aim - mid.aim) > 0.05, 'aim follows the cursor again after the drag', `${mid.aim.toFixed(2)} -> ${b.aim.toFixed(2)}`);
  for (let i = 0; i < 2; i++) { await drag(1200, 150, 100, 650); await p.mouse.up(); } await wait(300); check(!!(await shown('self')), 'arrow to the unit when it is off screen', await shown('self'));
  a = await p.me(); await p.keyboard.down('m'); await wait(1500); b = await p.me(); check(b.map > 0.98, 'M shows the whole district'); await p.keyboard.up('m'); await wait(1800); b = await p.me(); check(b.map === 0 && hyp(b.rx - a.rx, b.rz - a.rz) < 0.1, 'and goes back to where the camera was');
  await p.mouse.wheel(0, -400); await wait(900); a = b; b = await p.me(); check(b.d < a.d * 0.8, 'wheel still zooms', `${a.d.toFixed(0)} -> ${b.d.toFixed(0)}`); await p.mouse.wheel(0, 400);
  for (let i = 0; i < 9; i++) { await drag(1200, 100, 80, 650); await p.mouse.up(); } b = await p.me(); check(b.rx <= 232.01 && b.rz >= -232.01, 'the pan is clamped', `${b.rx.toFixed(0)}, ${b.rz.toFixed(0)}`);
  await p.keyboard.press('f'); await wait(1800); b = await p.me(); check(hyp(b.rx - b.x, b.rz - b.z) < 16 && !(await shown('back')), 'F comes back to the unit', `${hyp(b.rx - b.x, b.rz - b.z).toFixed(1)} m ahead of it`);
  await drag(900, 250, 600, 400); await p.mouse.up(); await p.keyboard.press('Home'); await wait(1500); b = await p.me(); check(hyp(b.rx - b.x, b.rz - b.z) < 16, 'so does Home');
  a = await p.me(); await p.mouse.move(700, 300); await p.mouse.down(); await p.mouse.move(702, 301); await p.mouse.up(); await wait(400); check(!(await shown('back')), 'a left click without a drag does nothing');
  // ability
  b = await p.me(); check(b.cd === 0, 'ability is ready'); await p.mouse.click(700, 300, { button: 'right' }); await wait(500); b = await p.me(); check(b.cd === 0, 'right-click no longer fires it'); await p.keyboard.press('Space'); await wait(400); b = await p.me(); check(b.cd > 0, 'Space does', `cooling ${b.cd.toFixed(1)} s`);
  // Shift: look at the command that reaches the simulation
  await p.tap(); await p.keyboard.down('Shift'); await p.keyboard.down('w'); await wait(300); let k = await p.cmd(); check(k.run === true && k.mz < -0.9, 'Shift + WASD sends run'); await p.keyboard.press('x'); await p.keyboard.press('2'); await p.keyboard.up('w'); await wait(200);
  b = await p.me(); await p.rightClick(b.x, b.z + 30); await wait(400); k = await p.cmd(); check(k.run === true && k.mz > 0.8, 'Shift on a right-click route sends run', `from ${b.x.toFixed(0)},${b.z.toFixed(0)}: ${k.mx.toFixed(2)}, ${k.mz.toFixed(2)}`); await p.keyboard.up('Shift'); await wait(200); k = await p.cmd(); check(k.run === false && k.mz > 0.8, 'releasing it goes back to walking'); check((await p.pings()) === 1, 'X calls to the others while Shift is held, and a number key does not'); await p.end();
}
if (on('aim')) {
  // what the player points at, as it reaches the simulation (GDD C.16)
  const p = await open('go=1&tier=low&seed=12', { w: 1280, h: 720 }); await p.tap(); const off = async (px, py) => { const k = await p.cmd(), m = await p.me(), [x, y] = await p.at(m.x + k.ax, m.z + k.az); return hyp(x - px, y - py); };
  await p.mouse.move(900, 200); await wait(1500); let k = await p.cmd(), d = await off(900, 200); check(d < 12, 'aim: the cursor is sent without any button or key', `off ${d.toFixed(1)} px, ${hyp(k.ax, k.az).toFixed(0)} m away`); check(k.manual === false, 'aim: not forced');
  await p.mouse.move(400, 520); await wait(1500); d = await off(400, 520); check(d < 12, 'aim: and follows the cursor', `off ${d.toFixed(1)} px`);
  await p.keyboard.down('Control'); await wait(200); k = await p.cmd(); check(k.manual === true, 'aim: Ctrl forces fire at the spot'); await p.keyboard.up('Control'); await wait(200); k = await p.cmd(); check(k.manual === false, 'aim: until it is released');
  const a = await p.me(), k0 = await p.cmd(); await p.mouse.down(); await p.mouse.move(700, 300, { steps: 8 }); await wait(300); k = await p.cmd(); const b = await p.me(); check(hyp(a.sx + k0.ax - b.sx - k.ax, a.sz + k0.az - b.sz - k.az) < 1, 'aim: dragging the picture keeps the last aim'); await p.mouse.up();
  // the barrel: at the cursor when the cursor is on somebody, at the unit's own target when it is not
  const turret = await open('seed=12&slot=6&t=245&tier=low', { w: 1280, h: 720 }); await turret.refit('anvil'); await turret.tap(); const far = () => turret.evaluate(() => { const i = window.__info(), s = window.__sim(), q = s.state.players[i.me], c = window.__cmd, w = x => Math.abs(Math.atan2(Math.sin(x), Math.cos(x))); return { toCursor: w(q.aim - Math.atan2(c.ax, c.az)), drawn: w(window.__barrel() - q.aim) }; });
  await turret.mouse.move(640, 700); let worst = 0, away = 0; await wait(2500); for (let i = 0; i < 25; i++) { await wait(100); const f = await far(); worst = Math.max(worst, f.drawn); away = Math.max(away, f.toCursor); } check(worst < 0.35, 'aim: the drawn barrel stays with the one that shoots', `at most ${worst.toFixed(2)} rad apart, cursor ${away.toFixed(2)} rad away from it`);
  await p.keyboard.down('Control'); worst = 0; const near = () => p.evaluate(() => { const c = window.__cmd, x = window.__barrel() - Math.atan2(c.ax, c.az); return Math.abs(Math.atan2(Math.sin(x), Math.cos(x))); }); for (const x of [300, 900, 500]) { await p.mouse.move(x, 250, { steps: 4 }); await wait(700); worst = Math.max(worst, await near()); } await p.keyboard.up('Control'); check(worst < 0.05, 'aim: by hand the barrel goes to the cursor', `${worst.toFixed(3)} rad`);
  await p.end(); await turret.end();
}
if (on('touch')) {
  const p = await open('go=1&tier=low&seed=12', { w: 844, h: 390, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }); await p.tap(); const c = await p.context().newCDPSession(p), pt = (id, x, y) => ({ id, x, y }), a = await p.me();
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(1, 110, 290)] }); for (let i = 1; i < 12; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [pt(1, 110, 290 + i * 8)] }); await wait(90); if (i === 3) check((await p.cmd()).run === false, 'touch: half a push walks'); } check((await p.cmd()).run === true, 'touch: stick at the edge sends run'); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); const b = await p.me(); check(b.z - a.z > 2 && Math.abs(b.rx - b.x) < 16, 'touch: left stick still drives, camera follows', `${(b.z - a.z).toFixed(1)} m`);
  { const u = await p.cmd(); check(u.ax === 0 && u.az === 0, 'touch: right stick at rest points at nothing', `${u.ax}, ${u.az}`); const q = await p.locator('#sr').boundingBox(), X = q.x + q.width / 2, Y = q.y + q.height / 2; await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(2, X, Y)] }); await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [pt(2, X - 40, Y)] }); await wait(250); const v = await p.cmd(); check(v.ax < -8 && Math.abs(v.az) < 2, 'touch: right stick pushed left points left', `${v.ax.toFixed(1)}, ${v.az.toFixed(1)}`);
    await p.keyboard.down('Control'); await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [pt(2, X - 50, Y)] }); await wait(50); await p.keyboard.up('Control'); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.touchscreen.tap(422, 150); await wait(250); const w = await p.cmd(); check(w.ax === 0 && w.az === 0 && w.manual === false, 'touch: let go, it points at nothing again, and never forces'); }
  await wait(600);
  // a tap is an order to walk; two are an order to run; a finger that stays leads; the stick takes over (tapwalk.js)
  const touchAt = (type, x, y, id = 3) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [pt(id, x, y)] }), rest = async () => { await touchAt('touchStart', 110, 290, 1); await touchAt('touchMove', 110, 330, 1); await wait(150); await touchAt('touchEnd'); await wait(250); };
  await rest(); let d0 = await p.me(); const [gx, gy] = await p.at(d0.x + 12, d0.z + 6); await p.touchscreen.tap(gx, gy); await wait(500); let k = await p.cmd(); check(Math.hypot(k.mx, k.mz) > 0.5 && !k.run, 'touch: a tap on the street walks there', `${k.mx.toFixed(2)}, ${k.mz.toFixed(2)}`);
  await wait(3500); let d1 = await p.me(); check(hyp(d1.x - d0.x - 12, d1.z - d0.z - 6) < 3, 'touch: and gets there', `${hyp(d1.x - d0.x - 12, d1.z - d0.z - 6).toFixed(1)} m off`); k = await p.cmd(); check(Math.hypot(k.mx, k.mz) < 0.05, 'touch: and stops there');
  { const [x, y] = await p.at(d1.x - 14, d1.z); await p.touchscreen.tap(x, y); await wait(60); await p.touchscreen.tap(x, y); await wait(350); k = await p.cmd(); check(k.run === true && k.mx < -0.4, 'touch: two taps and it runs there', `${k.mx.toFixed(2)}, run ${k.run}`); }
  await rest(); k = await p.cmd(); check(Math.hypot(k.mx, k.mz) < 0.05 && !k.run, 'touch: the stick ends the walk');
  { await touchAt('touchStart', 420, 60); await wait(550); const up = await p.cmd(); await touchAt('touchMove', 420, 140); await wait(100); check(Math.hypot(up.mx, up.mz) > 0.5, 'touch: a finger that stays leads the way', `${up.mx.toFixed(2)}, ${up.mz.toFixed(2)}`); await touchAt('touchEnd'); await rest(); }
  await p.end();
}
if (on('shots')) for (const time of ['night', 'day']) {
  const s = time === 'day' ? '_day' : '', p = await open(`go=1&tier=high&seed=12&time=${time}`); await p.refit('anvil'); await p.mouse.move(960, 700); await wait(800); const m = await p.me(); await p.rightClick(m.x - 40, m.z + 42); await wait(180); await p.shot('01_order_given' + s); await wait(2600); await p.shot('02_marker_and_path' + s);
  await p.mouse.move(1500, 250); await p.mouse.down(); await p.mouse.move(500, 900, { steps: 12 }); await p.mouse.up(); await wait(500); await p.shot('03_detached_unit_off_screen' + s); await p.keyboard.press('f'); await wait(1200); await p.mouse.move(1200, 400); await p.mouse.down(); await p.mouse.move(1000, 560, { steps: 8 }); await wait(200); await p.shot('04_detached_unit_in_sight' + s); await p.mouse.up();
  await p.end(); if (time === 'night') for (const lang of ['zh-CN', 'en-US']) { const q = await open('seed=12&tier=high', { lang }); await wait(1000); await q.shot(lang === 'zh-CN' ? '05_start_help' : '05_start_help_en'); await q.end(); }
}
await browser.close(); console.log(bad ? `${bad} FAILED` : 'all passed'); process.exitCode = bad ? 1 : 0;
