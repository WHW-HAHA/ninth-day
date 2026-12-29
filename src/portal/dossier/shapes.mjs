// node src/portal/dossier/shapes.mjs — the outlines on the row of buttons under the showrooms, photographed from the models themselves → shapes.json (then run tools/portal-build.mjs). Run it again when a model changes its shape.
import { launch } from '../../../tools/weapon-lib.mjs'; import { writeFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url';
const W = 156, H = 75, BIG = 4, SIDE = { anvil: [-90, 6], rain: [-90, 6], owl: [-78, 10], wick: [-20, 6], walker: [-14, 5], brute: [-35, 6], spitter: [-30, 5], boss: [-50, 6], dog: [-60, 8], charger: [-86, 5], siege: [-86, 5] };
const { browser, open } = await launch(), page = await open(pathToFileURL('E:/last-street/docs/play/portal.html').href, 'lang=zh', { w: 900, h: 600 }), out = {};
await page.evaluate(() => { localStorage.setItem('ls.intro', '1'); __portal.go('arsenal'); }); await page.waitForFunction(() => window.LSDOSSIER);
const files = await page.evaluate(() => { window.S = LSDOSSIER.createStage(document.createElement('canvas'), { marks() {}, lost() {} }); return Object.fromEntries(Object.entries(LSDOSSIER.MODELS).map(([k, m]) => [k, m.files])); });
for (const [id, list] of Object.entries(files)) {
  for (const f of list) await page.addScriptTag({ url: pathToFileURL(`E:/last-street/docs/play/portal-models/${f}.js`).href }).catch(() => {});
  out[id] = await page.evaluate(([id, W, H, K, [y, p]]) => {
    const c = S.mask(id, 'foes', W * K, H * K, y, p), t = Object.assign(document.createElement('canvas'), { width: c.width, height: c.height }), g = t.getContext('2d'); g.drawImage(c, 0, 0); const d = g.getImageData(0, 0, t.width, t.height).data; let a = 1e9, b = 1e9, e = 0, f = 0;
    for (let i = 3, n = 0; i < d.length; i += 4, n++) if (d[i] > 100) { const x = n % t.width, q = Math.floor(n / t.width); a = Math.min(a, x); e = Math.max(e, x); b = Math.min(b, q); f = Math.max(f, q); }      // cut to the shape, then fill the button with it
    const k = Math.min(W / (e - a + 1), H / (f - b + 1)), o = Object.assign(document.createElement('canvas'), { width: Math.round((e - a + 1) * k), height: Math.round((f - b + 1) * k) }), q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(t, a, b, e - a + 1, f - b + 1, 0, 0, o.width, o.height); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#000'; q.fillRect(0, 0, o.width, o.height); return o.toDataURL('image/webp', 1);
  }, [id, W, H, BIG, SIDE[id.split('.')[0]]]);
}
await browser.close(); writeFileSync(new URL('./shapes.json', import.meta.url), JSON.stringify(out, null, 0) + '\n'); console.log(Object.keys(out).length, 'outlines,', JSON.stringify(out).length, 'bytes');
