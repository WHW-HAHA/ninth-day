import { launch } from './weapon-lib.mjs';
const { browser, open } = await launch();
// Eye strain check (GDD C.24). Frames go to .tmp/eye; then run: python tools/eye-check.py
// turn: the beam as it is; still: pinned to its starting angle; norain: turning, rain hidden. gate = squad at its gate, plaza = squad 30 m from the lighthouse
const cases = { gateTurn: ['gate', 0, 0], gateStill: ['gate', 1, 0], plazaTurn: ['plaza', 0, 0], plazaStill: ['plaza', 1, 0], rainOn: ['gate', 1, 0, 2], rainOff: ['gate', 1, 1, 2] };
try { await Promise.all(Object.entries(cases).map(async ([n, [where, still, dry, sub = 6]]) => {
  const page = await open('file:///E:/last-street/docs/play/index.html', 'go=1&bots=1&seed=12&slot=6&time=night&t=262', { w: 1280, h: 720 });
  await page.evaluate(({ where, dry }) => { __hold(true); window.S = __sim().debug; window.me = __info().me; window.pin = S.state.tower.beam;
    if (dry) Object.defineProperty(__fx.rain.k, 'value', { get: () => 0, set() {} });
    window.keep = () => { if (where === 'plaza') { const p = S.state.players[me]; p.x = S.L.TOWER.x + 22; p.z = S.L.TOWER.z + 22; } }; keep(); __step(1 / 30, 60); }, { where, dry });
  const ang = [];
  for (let i = 0; i < 54; i++) { ang.push(await page.evaluate(({ still, sub }) => { for (let k = 0; k < sub; k++) { if (still) S.state.tower.beam = pin; keep(); __step(1 / 30, 1, k === sub - 1); } return S.state.tower.beam; }, { still, sub })); await page.screenshot({ path: `E:/last-street/.tmp/eye/${n}_${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
  console.log(n, 'beam', ang[0].toFixed(2), '->', ang.at(-1).toFixed(2), 'errors', page.errors.length); await page.close();
})); } finally { await browser.close(); }
