// node tools/weapon-rocket.mjs <版本> [night,day] — 一枚火箭：出膛、飞行中、落地前。上排正常缩放，下排放大三倍。
import { mkdirSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { pack, launch, rig } from './weapon-lib.mjs';
const [ver = 'v0', times = 'night,day'] = process.argv.slice(2), OUT = 'E:/last-street/docs/play/draft/weapons', TMP = 'E:/last-street/.tmp/weapons/cells'; mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });
const url = await pack('rocket'), { browser, open } = await launch();
for (const time of times.split(',')) {
  const p = await open(url, `seed=12&tier=high&t=200&kind=rain&slot=3&time=${time}&name=me`); await rig(p); await p.mouse.move(960, 60); await p.addStyleTag({ content: 'body *:not(canvas):not(:has(canvas)){visibility:hidden!important}' });
  await p.evaluate(() => { const S = __S, fx = __fx, put = fx.put, up = fx.update.bind(fx); window.__r = null; fx.put = (...a) => { if (a[0] === 14 && fx.rank === 3 && !window.__r) window.__r = { a, t: fx.uT.value }; put(...a); }; fx.update = (t, c, h) => { window.__c = c; return up(t, c, h); };
    for (const q of S.state.players) if (q.slot !== 3) Object.assign(q, { x: 150, z: 60 }); __at(3, { x: 0, z: -112, aim: Math.PI, reload: 3, hp: 400 }); for (let i = 0; i < 90; i++) { if (i % 20 === 0) __fill(1, 9, 2, 120); __step(1 / 60, 1, false); } window.__r = null; S.state.players[3].reload = 0; for (let i = 0; i < 900 && !window.__r; i++) __step(1 / 60, 1, false); });
  const cells = [], at = [];
  for (const k of [0.09, 0.5, 0.93]) { const [x, y] = await p.evaluate(k => { const { a, t } = window.__r, life = a[7], n = Math.max(1, Math.round((t + life * k - __fx.uT.value) * 60)); const r = __view({}); if (!window.__u) { window.__u = r.update.bind(r); r.update = dt => window.__u(dt, window.__f[0], window.__f[1], true); }
      const pos = s => [a[1] + a[4] * s, a[2] + a[5] * s + 0.5 * a[13] * s * s, a[3] + a[6] * s], s = life * k; window.__f = [pos(s)[0], pos(s)[2]]; __step(1 / 60, n); const tau = __fx.uT.value - t, q = pos(tau), v = window.__c.position.clone().set(...q).project(window.__c); return [(v.x * 0.5 + 0.5) * 1920, (0.5 - v.y * 0.5) * 1080]; }, k);
    const f = `${TMP}/rk_${time}_${cells.length}.png`; await p.screenshot({ path: f }); cells.push(f); at.push(Math.round(x), Math.round(y)); }
  console.log(time, at.join(), '报错', p.errors.length); await p.context().close();
  execFileSync('python', ['-I', '-c', `import sys\nfrom PIL import Image\nfs=sys.argv[2:5];p=[int(v) for v in sys.argv[5:]]\nw=Image.new('RGB',(1926,1284),(255,255,255))\nfor i,f in enumerate(fs):\n  a=Image.open(f).convert('RGB');x,y=p[i*2],p[i*2+1]\n  for r,k in ((0,1),(1,3)):\n    h=320//k\n    X=min(max(x,h),1920-h);Y=min(max(y,h),1080-h)\n    w.paste(a.crop((X-h,Y-h,X+h,Y+h)).resize((640,640),Image.LANCZOS),(i*643,r*643))\nw.save(sys.argv[1],quality=92)`, `${OUT}/${ver}_rocket-3x_${time}.jpg`, ...cells, ...at.map(String)]);
}
await browser.close();
