// 联机时电脑接管后，一按就能接回来（TECH-016、C-124）：node tools/heavy.mjs node tools/takeover-check.mjs [--shots]
// 真服务器加真页面，一两分钟。接管时间从 45 秒调成 3 秒，其余都是游戏自己的代码；页面从源码现打包到 .tmp/takeover/，不碰 docs/play。
// 两组一前一后，同时只开一个页面：电脑（键盘、左键、右键走路、按住不动、观战、结算）和平板（点街道、左摇杆、按住不动、技能键；最后看单机的 bots=1）。
// --shots：只出提示的截图（电脑、iPad、手机，中英文），放 docs/play/draft/c124/，VER=v2 换文件名。
import { build } from 'esbuild'; import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { launch } from './weapon-lib.mjs'; import { serve } from '../server/node.mjs';
const ROOT = 'E:/last-street', SITE = `${ROOT}/.tmp/takeover/site`, OUT = `${ROOT}/docs/play/draft/c124`, SHOTS = process.argv.includes('--shots'), VER = process.env.VER ?? 'v1', IDLE = 30, began = Date.now();
mkdirSync(SITE, { recursive: true }); cpSync(`${ROOT}/docs/play/index.html`, `${SITE}/index.html`); cpSync(`${ROOT}/docs/play/assets`, `${SITE}/assets`, { recursive: true });
await build({ absWorkingDir: ROOT, entryPoints: ['src/game/main.js'], bundle: true, minify: true, format: 'iife', outfile: `${SITE}/game.js`, logLevel: 'error' });
// counts how often the page has the server told that somebody is there (session.touch, C-123), once a second at most, as the session does it
{ const f = `${SITE}/index.html`, tag = '<script src="game.js"></script>', page = readFileSync(f, 'utf8'); if (!page.includes(tag)) throw new Error('index.html: no game.js tag'); writeFileSync(f, page.replace(tag, () => '<script>{let N;window.__told=0;Object.defineProperty(window,"LastStreetNet",{configurable:true,get:()=>N,set(n){N=n;if(!n)return;const c=n.connect;N={...n,connect:async o=>{const s=await c(o);if(s){const f=s.touch?.bind(s);s.touch=(...a)=>{const n=performance.now();if(n-(window.__at??-1e9)>=1000){window.__at=n;window.__told++}return f?.(...a)}}return s}}}})}</script>' + tag)); }      // the client is inside game.js: caught as it puts its name on the page

const { browser, open } = await launch(), wait = ms => new Promise(r => setTimeout(r, ms)); let bad = 0;
const until = async (f, ms) => { const t = performance.now(); while (!f()) { if (performance.now() - t > ms) return -1; await wait(4); } return performance.now() - t; };

/** A server of its own and one page in it. The rules are looked at and prepared on the server's side; the page only gets real keys, clicks and fingers. */
async function group(name, query, view) {
  const s = await serve({ port: 0, host: '127.0.0.1', root: SITE, room: { idle: IDLE, seed: 5 } }), page = await open(`http://127.0.0.1:${s.port}/index.html`, `go=1&city=block8&${query}`, view);
  // on a busy machine the page gives up on the server after three seconds and plays alone: that is not what is looked at here
  for (let i = 0; await page.evaluate(() => !!window.__sim()); i++) { if (i === 4) throw new Error('the page does not get to the server in time'); console.log('     played alone, once more'); await page.reload(); await page.waitForFunction(() => window.__ready, null, { timeout: 300000 }); }
  const room = [...s.rooms.values()].find(r => r.humans);
  const slot = await page.evaluate(() => window.__info().me), G = {
    s, page, room, slot, check(ok, what, more = '') { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', `${name}: ${what}`, more); }, me: () => room.sim.state.players[slot],
    hint: () => page.evaluate(() => { const e = document.getElementById('away'); return getComputedStyle(e).visibility === 'visible' ? e.textContent : ''; }),
    /** Hands off until the computer has the seat, and the page knows. False when it does not take it. */
    async gone(ms = 9000) { const p = G.me(); p.hp = p.maxHp; if (await until(() => G.me().bot, ms) < 0) return false; await wait(500); return G.me().bot; },
    /** Does something and says how long it took until the server had the player back. */
    async back(what, act) {
      if (!await G.gone()) { G.check(false, `${what}: the computer never took over, or gave the seat back by itself`); return false; } const text = await G.hint(), t = performance.now(); let ms = -1; const seen = until(() => !G.me().bot, 3000).then(v => { ms = v < 0 ? -1 : performance.now() - t; }); await act(); await seen;
      G.check(ms >= 0 && ms < 1000, `${what}: back within a second`, ms < 0 ? 'never' : `${ms.toFixed(0)} ms`); G.check(!!text, `${what}: the line was on the screen before`, text); return ms >= 0;
    },
    /** The same at once, whatever is held down: as after 45 seconds. */
    async lend() { room.seats[slot].touched = room.now - IDLE; room.step(); G.check(G.me().bot, 'the seat is lent with something held down'); await wait(500); },
    async stays(what, ms = 2000) { let left = false; const t = performance.now(); while (performance.now() - t < ms) { if (!G.me().bot) { left = true; break; } await wait(10); } G.check(!left, what); },
    /** Where the squad has been sent, and does it get there. */
    async walks(what) { await wait(250); const g = await page.evaluate(() => window.__god.input.nav.goal); if (!g) { G.check(false, `${what}: the order to walk was kept`); return; } const far = () => Math.hypot(G.me().x - g[0], G.me().z - g[1]), from = far(); await until(() => far() < 1.5, 7000); G.check(far() < 1.5, `${what}: and the squad walks to the place`, `${from.toFixed(1)} m → ${far().toFixed(1)} m`); },
    async end() { G.check(!page.errors.length, 'no page errors', page.errors.join(' | ').slice(0, 300)); await page.context().close(); await s.close(); },
  }; return G;
}

async function mouse() {
  const g = await group('pc', 'lang=zh&tier=low', { w: 1280, h: 720 }), { page } = g, key = (k, ms = 80) => page.keyboard.press(k, { delay: ms }); await page.mouse.move(700, 250);
  await g.back('W', () => key('w', 400)); await wait(400); g.check(!await g.hint(), 'and the line is gone');
  await g.back('F, a key that sends nothing', () => key('f'));
  { const cd = g.me().cd; await g.back('Space', () => key(' ', 500)); await wait(300); g.check(g.me().cd <= cd, 'Space: the ability was not fired', `cooling ${g.me().cd.toFixed(1)} s`); }
  await g.back('left click', () => page.mouse.click(760, 260)); await wait(200); g.check(await page.evaluate(() => !window.__god.input.cmd.hold), 'left click: still firing, not holding');
  if (await g.back('right click', () => page.mouse.click(790, 330, { button: 'right', delay: 60 }))) await g.walks('right click');
  // a key that stays down counts as somebody there (TECH-019, room.js); once the computer has the seat all the same, it says nothing new, and neither does letting go
  await page.keyboard.down('s'); await wait(400); await g.lend(); await g.stays('a key that stays down does not bring him back'); await g.back('another key meanwhile', () => key('d', 200)); await wait(300); await g.lend(); await page.keyboard.up('s'); await g.stays('nor does letting go of it', 1000);
  // watching: online only while the squad is down
  { const S = g.room.sim.debug; await key('d'); S.hurt(g.me(), 1e9); await until(() => g.me().down, 2000); g.me().respawnT = 60; await wait(400); await key('o'); await wait(700); const on = await page.evaluate(() => window.__god.on); g.check(on && g.me().down, 'down, and watching'); await until(() => g.me().bot, 9000); g.me().respawnT = 60; await wait(400);
    g.check(g.me().bot && !await g.hint(), 'watching: no line'); await key('w', 300); await page.mouse.click(500, 300); await page.mouse.move(600, 300); await page.mouse.down(); await page.mouse.move(700, 360, { steps: 4 }); await page.mouse.up(); await g.stays('watching: keys, a click and a drag do not bring him back', 1200);
    await key('o'); await wait(700); g.check(!await page.evaluate(() => window.__god.on) && g.me().bot, 'O ends the watching and is not taken for more'); g.check(!await g.hint(), 'down: no line'); g.me().respawnT = 0.1; await until(() => !g.me().down, 3000); await wait(400); await g.back('after the watching, a key', () => key('f')); }
  // somebody is there: any movement says so, a key that lies there and repeats does not
  const told = () => page.evaluate(() => window.__told), move = async n => { for (let i = 0; i < n; i++) { await page.mouse.move(600 + i * 9 % 200, 300); await wait(100); } };
  await key('w'); await wait(1200); { const a = await told(); await move(21); const b = await told(); g.check(b - a >= 2 && b - a <= 4, 'the mouse moves: the server is told, once a second', `${b - a} times in 2 s`); await wait(1200); await page.keyboard.down('Shift'); await wait(1200); const c = await told(); for (let i = 0; i < 15; i++) { await page.keyboard.down('Shift'); await wait(100); } g.check(await told() === c, 'a key that only repeats: it is not'); await page.keyboard.up('Shift'); }
  await g.gone(); { const a = await told(); await move(15); g.check(await told() === a && g.me().bot, 'the computer has the seat: moving the mouse neither tells nor brings him back'); }
  await g.gone(); g.room.sim.debug.hitTower(1e9); await until(() => g.room.sim.state.phase === 'lost', 3000); await wait(700); g.check(g.me().bot && !await g.hint(), 'after the end of the match: no line'); await key('f'); await wait(1200); { const a = await told(); await move(12); g.check(!g.me().bot && await told() > a, 'and on the bulletin he is back and moving the mouse counts'); } await g.end();
}

async function touch() {
  const g = await group('ipad', 'lang=zh&tier=pad', { w: 1133, h: 744, touch: true }), { page } = g, cdp = await page.context().newCDPSession(page), at = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ id: 1, x, y }] });
  if (await g.back('tap on the street', () => page.touchscreen.tap(640, 285))) await g.walks('tap on the street');
  const r = await page.locator('#sl').boundingBox(), X = r.x + r.width / 2, Y = r.y + r.height / 2; let z = 0;
  await g.back('left stick', async () => { z = g.me().z; await at('touchStart', X, Y); for (let i = 1; i <= 4; i++) { await at('touchMove', X, Y + i * 10); await wait(20); } }); await wait(700); g.check(g.me().z - z > 1, 'left stick: and it steers at once', `${(g.me().z - z).toFixed(1)} m`);
  await g.lend(); await g.stays('a thumb that lies still does not bring him back'); await g.back('and moves again', () => at('touchMove', X + 30, Y)); await at('touchEnd');
  { const b = await page.locator('#ab').boundingBox(), cd = g.me().cd; await g.back('ability key', () => page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2)); await wait(300); g.check(g.me().cd <= cd, 'ability key: the ability was not fired'); }
  await g.gone(); await g.stays('nobody touches anything: the computer keeps the seat', 2500);
  // a match of one's own, played by the computer: none of this
  await page.goto(`http://127.0.0.1:${g.s.port}/index.html?go=1&city=block8&tier=low&bots=1`); await page.waitForFunction(() => window.__ready, null, { timeout: 300000 }); await page.touchscreen.tap(640, 285); await wait(600);
  g.check(await page.evaluate(() => window.__sim().state.players[window.__info().me].bot) && !await g.hint(), 'alone with bots=1: the computer keeps playing, no line'); await g.end();
}

async function shots() {
  mkdirSync(OUT, { recursive: true });
  for (const [name, q, view] of [['pc', 'tier=high', { w: 1600, h: 900 }], ['ipad', 'tier=pad', { w: 1133, h: 744, dpr: 2, touch: true }], ['phone', 'tier=pad', { w: 844, h: 390, dpr: 2, touch: true }], ['small', 'tier=pad', { w: 667, h: 375, dpr: 2, touch: true }], ['pcday', 'tier=high&time=day', { w: 1600, h: 900 }], ['ipadsouth', 'tier=pad', { w: 1133, h: 744, dpr: 2, touch: true }]]) for (const lang of ['zh', 'en']) {
    if (lang === 'en' ? name.startsWith('ipad') || name === 'pcday' : name === 'small') continue; const g = await group(name, `lang=${lang}&${q}`, view); g.room.skip(900); if (!view.touch) await g.page.mouse.move(view.w * 0.55, view.h * 0.3); else await g.page.touchscreen.tap(view.w / 2, view.h * 0.3); await until(() => g.me().bot, 20000); const i = g.room.layout.GATES.findIndex(o => o.d[1] > 0.9), south = g.room.layout.GATES[i]; for (let k = 0; k < 25; k++) { if (name === 'ipadsouth') Object.assign(g.me(), { gate: i, x: south.x - south.d[0] * 14, z: south.z - south.d[1] * 14 }); await wait(100); }       // at a gate below the squad the line goes above it g.room.sim.debug.say('towerHalf'); g.room.sim.debug.say('towerLow'); await wait(900);
    const file = `${OUT}/takeover_${name}_${lang}_${VER}.jpg`; await g.page.screenshot({ path: file, type: 'jpeg', quality: 90 });
    const hit = await g.page.evaluate(() => { const o = document.getElementById('away'), a = o.getBoundingClientRect(), list = [...document.querySelectorAll('#night,#map,#unit .bars,#calls .c,#score .k,#score .ic svg,#feed div,#callkey,#menukey,#ab,.stick,#hold,#work,.edge')].filter(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return s.display !== 'none' && +s.opacity > 0 && r.width && r.left < a.right && r.right > a.left && r.top < a.bottom && r.bottom > a.top; }).map(e => e.id || e.getAttribute('class') || e.parentNode.id); return { on: getComputedStyle(o).visibility === 'visible', box: [a.left, a.top, a.width, a.height].map(Math.round), list, out: a.left < 0 || a.right > innerWidth }; });
    g.check(hit.on && !hit.list.length && !hit.out, `${lang}: the line is there and lies on nothing else`, JSON.stringify(hit)); console.log('shot', file); await g.end();
  }
}

if (SHOTS) await shots(); else { await mouse(); await touch(); } await browser.close(); console.log(bad ? `${bad} FAILED` : 'all passed', `(${((Date.now() - began) / 1000).toFixed(0)} s)`); process.exit(bad ? 1 : 0);
