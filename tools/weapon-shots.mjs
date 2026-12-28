// node tools/weapon-shots.mjs <版本> [场景,场景] [day|night] [old] — 每种武器一组连拍（开火、飞行、命中、之后），存 docs/play/draft/weapons/。
import { mkdirSync, writeFileSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { pack, launch, rig } from './weapon-lib.mjs';
const [ver = 'v0', want = 'all', time = 'night', old] = process.argv.slice(2), OUT = 'E:/last-street/docs/play/draft/weapons', TMP = 'E:/last-street/.tmp/weapons/cells'; mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });
const url = await pack(old ? 'shots-old' : 'shots', { base: !!old }), { browser, open } = await launch();
/* 每个场景：谁、站哪、朝哪看（鼠标在屏幕上的位置）、准备、等什么、之后第几毫秒各拍一张。 */
const N = 1, SC = {
  cannon: { kind: 'anvil', slot: 3, pos: [0, -158], mouse: [960, 120], prep: '__fill(1,9,14,120)', wait: "log.some(e=>e.t==='shot'&&e.w==='cannon'&&e.slot===3)", at: [17, 110, 330, 1000] },
  canister: { kind: 'anvil', slot: 3, pos: [0, -172], mouse: [960, 160], prep: '__fill(1,9,4,60)', tap: 1, wait: "log.some(e=>e.t==='shot'&&e.w==='canister'&&e.slot===3)", at: [17, 90, 300, 2200] },
  rocket: { kind: 'rain', slot: 3, pos: [0, -112], mouse: [960, 60], prep: '__fill(1,9,2,120)', cam: [0, -188], wait: "log.some(e=>e.t==='shot'&&e.w==='rocket'&&e.slot===3)", at: [120, 900, 2010, 2350, 3100, 5500] },
  salvo: { kind: 'rain', slot: 3, pos: [0, -112], mouse: [960, 60], prep: '__fill(1,9,2,120)', tap: 1, cam: [0, -186], wait: "log.some(e=>e.t==='salvo'&&e.slot===3)", at: [250, 1300, 2300, 2900, 3500, 6500] },
  rifle: { kind: 'wick', slot: 4, pos: [0, -174], mouse: [960, 200], prep: '__fill(1,8,2,60)', wait: "log.filter(e=>e.t==='shot'&&e.w==='rifle'&&e.slot===4).length>3", at: [17, 80, 400, 2500] },
  gatling: { kind: 'wick', slot: 4, pos: [0, -174], mouse: [960, 200], prep: '__fill(1,9,2,80)', tap: 1, wait: "log.some(e=>e.t==='gatling'&&e.on&&e.slot===4)", at: [200, 1200, 3000, 7500] },
  gun: { kind: 'owl', slot: 5, pos: [0, -150], mouse: [960, 160], prep: '__fill(1,8,2,90)', wait: "log.filter(e=>e.t==='shot'&&e.w==='gun'&&e.slot===5).length>3", at: [17, 90, 500, 2500] },
  strike: { kind: 'owl', slot: 5, pos: [0, -168], mouse: [960, 160], prep: '__fill(1,9,2,90)', tap: 1, wait: "log.some(e=>e.t==='shot'&&e.w==='strike'&&e.slot===5)", at: [120, 420, 900, 3000] },
  acid: { kind: 'anvil', slot: 3, pos: [0, -160], mouse: [960, 300], prep: "S0()", cam: [2, -170], wait: "log.some(e=>e.t==='shot'&&e.w==='acid')", at: [100, 550, 1050, 2600] },
  boss: { kind: 'wick', slot: 4, pos: [0, -158], mouse: [960, 200], prep: '__fill(1,5,4,30);S1()', cam: [0, -180], wait: "log.some(e=>e.t==='shot'&&e.w==='acid'&&e.y>5)", at: [100, 550, 1120, 2600] },
  owl_top: { kind: 'owl', slot: 5, pos: [120, -93], mouse: [960, 160], prep: '0', wait: 'true', at: [900], run: 60, ui: 1 },
  owl_street: { kind: 'owl', slot: 5, pos: [-2, -146], mouse: [960, 200], prep: '__fill(1,8,2,90);__at(5,{ammo:300,heat:0})', wait: "log.filter(e=>e.t==='shot'&&e.w==='gun'&&e.slot===5).length>3", at: [17, 90, 250, 500] },
  owl_roof: { kind: 'owl', slot: 5, pos: [-10, -150], mouse: [880, 200], prep: '__fill(1,9,2,90)', tap: 1, wait: "log.some(e=>e.t==='shot'&&e.w==='strike'&&e.slot===5)", at: [420, 700, 1100, 1500] },
  owl_near: { kind: 'owl', slot: 5, pos: [0, -120], mouse: [960, 200], prep: '0', wait: 'true', at: [900], run: 60, ui: 1, zoom: -1, full: 1 },
  owl_pad: { kind: 'owl', slot: 5, pos: [-86, -94], mouse: [960, 200], hp: 60, prep: '__at(5,{hp:60})', wait: 'S.state.players[5].supply===1', at: [2600], run: 20, ui: 1 },
  owl_ipad: { kind: 'owl', slot: 5, pos: [-2, -146], mouse: [560, 160], prep: '__fill(1,8,2,90);__at(5,{ammo:300,heat:0})', wait: "log.filter(e=>e.t==='shot'&&e.w==='gun'&&e.slot===5).length>3", at: [90], ui: 1, full: 1, size: { w: 1133, h: 744, dpr: 2, touch: true }, tier: 'pad' },
  aim_anvil: { kind: 'anvil', slot: 3, pos: [0, -160], mouse: [1010, 120], prep: '__fill(1,9,14,120)', wait: 'S.tick%20===0', at: [500], calm: 1 },
  depot_on: { kind: 'wick', slot: 3, pos: [-7, -90], mouse: [960, 200], prep: '__at(3,{ammo:200,charges:0})', wait: 'S.state.players[3].supply===1', at: [900], run: 20 },
  depot_off: { kind: 'anvil', slot: 3, pos: [-4, -90], mouse: [960, 200], prep: 'Object.assign(__S.state.zones[8],{dark:true,light:0});__S.hold[8]=60', wait: '!S.state.depots[1].on', at: [2500], run: 1 },
  depot_plaza: { kind: 'wick', slot: 4, pos: [26, 29], mouse: [960, 200], prep: '__at(4,{ammo:300})', wait: 'S.state.players[4].supply===1', at: [900], run: 20, cam: [10, -2] },
  depot_air: { kind: 'owl', slot: 5, pos: [-86, -94], mouse: [960, 200], hp: 60, prep: '__at(5,{hp:60})', wait: 'S.state.players[5].supply===1', at: [900], run: 20 },
  depot_low: { kind: 'wick', slot: 3, pos: [2, -112], mouse: [960, 200], prep: '__at(3,{ammo:200,charges:0})', wait: 'true', at: [900], run: 20, ui: 1, cam: [-4, -92] },
  depot_map: { kind: 'wick', slot: 3, pos: [2, -112], mouse: [960, 200], prep: '__at(3,{ammo:200,charges:0})', wait: 'true', at: [2500], run: 20, key: 'KeyM', full: 1 },
  empty: { kind: 'wick', slot: 4, pos: [0, -160], mouse: [960, 200], prep: '__at(4,{ammo:0,charges:0})', wait: 'S.tick%20===0', at: [100, 400, 700, 900], run: 30, clip: { x: 800, y: 530, width: 320, height: 200 } },
  props: { kind: 'anvil', slot: 3, pos: [0, -60], mouse: [960, 200], prep: '0', wait: 'true', at: [150, 400, 1400], run: 2, knock: 1 },
  lamp: { kind: 'anvil', slot: 3, pos: [-8.6, -112], mouse: [960, 200], prep: '0', wait: 'true', at: [1200, 1700, 2100, 3000], run: 2, key: 'KeyW', clip: { x: 640, y: 430, width: 640, height: 400 } },
  lane: { kind: 'anvil', slot: 3, pos: [0, -176], mouse: [960, 120], prep: '__fill(1,9,14,120)', wait: "log.some(e=>e.t==='shot'&&e.w==='cannon'&&e.slot===3)", at: [120, 350, 700, 1300], clip: { x: 640, y: 100, width: 640, height: 400 } },
  aim_crowd: { kind: 'wick', slot: 4, pos: [0, -160], mouse: [960, 200], prep: '__fill(1,9,14,120)', wait: "log.filter(e=>e.t==='shot'&&e.slot===4).length>4", at: [17, 120], ui: 1 },
  aim_wall: { kind: 'wick', slot: 4, pos: [0, -150], mouse: [1500, 420], prep: '__clear(4,110)/*fill*/', wait: 'true', at: [300], run: 60, ui: 1 },
  aim_auto: { kind: 'wick', slot: 4, pos: [0, -150], mouse: [500, 700], prep: '__near(4,9,-9)', wait: "log.filter(e=>e.t==='shot'&&e.slot===4).length>4", at: [17, 120], ui: 1 },
  aim_guard: { kind: 'wick', slot: 4, pos: [0, -160], mouse: [960, 200], prep: '__fill(1,9,22,120);__near(4,5,3)', wait: "log.filter(e=>e.t==='shot'&&e.slot===4).length>4", at: [17, 120, 250, 380], ui: 1 },
  aim_owl: { kind: 'owl', slot: 5, pos: [0, -140], mouse: [960, 200], prep: '__fill(1,8,2,90)', wait: "log.filter(e=>e.t==='shot'&&e.w==='gun'&&e.slot===5).length>2", at: [17], ui: 1 },
  hurt1: { kind: 'wick', slot: 4, pos: [0, -160], mouse: [960, 200], prep: '__fill(1,8,10,60)', hp: 100, wait: "log.filter(e=>e.t==='shot'&&e.w==='rifle'&&e.slot===4).length>4", at: [17, 200], zoom: -1 },
  hurt2: { kind: 'wick', slot: 4, pos: [0, -160], mouse: [960, 200], prep: '__fill(1,8,10,60)', hp: 25, wait: "log.filter(e=>e.t==='shot'&&e.w==='rifle'&&e.slot===4).length>4", at: [17, 200], zoom: -1 },
  aim_rain: { kind: 'rain', slot: 3, pos: [0, -138], mouse: [990, 90], prep: '__fill(1,9,14,140)', wait: 'S.tick%20===0', at: [500], run: 60, calm: 1 },
};
const list = want === 'all' ? Object.keys(SC) : want.split(',');
const clip0 = process.env.FULL ? null : { x: 330, y: 80, width: 1260, height: 760 };
for (const name of list) {
  const s = SC[name], clip = s.full ? undefined : clip0, p = await open(url, `seed=12&tier=${s.tier ?? process.env.TIER ?? 'high'}&t=200&kind=${s.kind}&slot=${s.slot}&time=${time}&name=me`, s.size); await rig(p); await p.mouse.move(...s.mouse);
  await p.evaluate(({ s }) => { const S = window.__S; window.S1 = () => { if (S.boss) return; const f = { id: 9002, type: 'boss', x: 0, z: -205, ry: 0, hp: 9e5, maxHp: 9e5, state: 'walk', hitT: 9, gate: 1, t: 0 }; S.state.foes.push(f); S.boss = f; S.hurlT = 2; }; window.S0 = () => { __fill(1, 5, 6, 70); S.state.foes.push({ id: 9001, type: 'spitter', x: 4, z: -196, ry: 0, hp: 3800, maxHp: 3800, state: 'walk', hitT: 1.7, gate: 1, t: 0 }); };
    for (const q of S.state.players) if (q.slot !== s.slot && Math.hypot(q.x, q.z + 184) < 90) Object.assign(q, { x: 150, z: 60 }); __at(s.slot, { x: s.pos[0], z: s.pos[1], ry: Math.PI, aim: Math.PI, reload: 3, hp: 400, cd: 3 }); S.priv[s.slot].t1 = 1.5; new Function(s.prep)(); }, { s });
  await p.evaluate(({ s }) => { for (let i = 0; i < (s.run ?? 90); i++) { const S = window.__S; if (i % 20 === 0) new Function(s.prep.includes('fill') ? s.prep : '0')(); S.state.players[s.slot].hp = s.hp ?? 400; __step(1 / 60, 1, false); } window.__log.length = 0; __S.state.players[s.slot].reload = s.calm ? 3 : 0; __S.state.players[s.slot].cd = 0; }, { s });
  if (s.cam || process.env.CAM) await p.evaluate(([x, z]) => { const r = __view({}), up = r.update.bind(r); r.update = dt => up(dt, x, z, true); }, process.env.CAM?.split(',').map(Number) ?? s.cam);
  if (!s.ui && !s.full) await p.addStyleTag({ content: 'body *:not(canvas):not(:has(canvas)){visibility:hidden!important}' });
  if (s.knock) await p.evaluate(() => { const l = __props.items.filter(o => Math.hypot(o.x, o.z + 55) < 45); console.log(l.length); l.forEach((o, i) => { if (i % 2) __props.hit(o.x, o.z, 0.3, __fx.uT.value, 1, 0.4); }); });
  if (s.zoom) for (let i = 0; i < 12; i++) await p.mouse.wheel(0, s.zoom * 240);
  if (s.key) await p.keyboard.down(s.key);
  if (s.tap) await p.keyboard.press('Space'); const got = await p.evaluate(w => __until(w, 900), s.wait); if (got < 0) console.log(name, '没等到'); let now = 0; const cells = [];
  for (const [i, ms] of s.at.entries()) { await p.evaluate(([d, calm]) => { const n = Math.max(1, Math.round(d * 60)); if (calm === undefined) __step(d / n, n); else for (let i = 0; i < n; i++) { __S.state.players[calm].reload = 0.24; __step(d / n, 1); } }, [(ms - now) / 1000, s.calm ? s.slot : undefined]); now = ms; const f = `${TMP}/${name}_${time}_${i}.png`; await p.screenshot({ path: f, ...(clip ? { clip: s.clip ?? clip } : {}) }); cells.push(f); }
  if (p.errors.length) console.log(name, 'errors', p.errors.length); const st = await p.evaluate(() => window.__fx?.stats?.()); console.log(name, time, 'steps', got, JSON.stringify(st ?? null)); await p.context().close();
  execFileSync('python', ['-I', 'E:/last-street/tools/weapon-sheet.py', `${OUT}/${ver}_${name}_${time}.jpg`, ...cells]);
}
await browser.close();
