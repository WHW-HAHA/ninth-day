import { launch } from './weapon-lib.mjs';
const { browser, open } = await launch();
// Eye strain check (GDD C.24). Frames go to .tmp/eye; then run: python tools/eye-check.py
// node tools/eye-check.mjs [night|day] [page, default docs/play/index.html]
// Own unit = a player's rifle squad with no hand on the controls (a bot's camera swings with its aim, a player's does not).
// turn: the two rays as the match moves them; still: pinned to their starting bearings and strength; rainOff: rain hidden. gate = squad at its gate, plaza = squad 30 m from the lighthouse
const [time = 'night', where_ = 'docs/play/index.html'] = process.argv.slice(2); (await import('node:fs')).mkdirSync('E:/last-street/.tmp/eye', { recursive: true });
const cases = { gateTurn: ['gate', 0, 0], gateStill: ['gate', 1, 0], plazaTurn: ['plaza', 0, 0], plazaStill: ['plaza', 1, 0], rainOn: ['gate', 1, 0, 2], rainOff: ['gate', 1, 1, 2] };
try { await Promise.all(Object.entries(cases).map(async ([n, [where, still, dry, sub = 6]]) => {
  const page = await open('file:///E:/last-street/' + where_, `go=1&bots=1&seed=12&slot=6&time=${time}&t=262`, { w: 1280, h: 720 });
  await page.evaluate(({ where, dry }) => { __hold(true); window.S = __sim().debug; window.me = __info().me; const T = S.state.tower; if (S.refit && S.state.players[me].kind !== 'wick') { const p = S.state.players[me], { x, z } = p; S.refit(p, 'wick'); p.x = x; p.z = z; } window.pin = T.beams ? JSON.stringify(T.beams) : T.beam; window.hold = () => { if (T.beams) T.beams.forEach((b, i) => Object.assign(b, JSON.parse(pin)[i])); else T.beam = pin; };
    if (dry) Object.defineProperty(__fx.rain.k, 'value', { get: () => 0, set() {} });
    window.keep = () => { S.state.players[me].bot = false; if (S.state.players[me].hp < 100) S.state.players[me].hp = 100; if (where === 'plaza') { const p = S.state.players[me]; p.x = S.L.TOWER.x + 22; p.z = S.L.TOWER.z + 22; } }; keep(); __step(1 / 30, 60); }, { where, dry });
  const ang = [];
  for (let i = 0; i < 54; i++) { ang.push(await page.evaluate(({ still, sub }) => { for (let k = 0; k < sub; k++) { if (still) hold(); keep(); __step(1 / 30, 1, k === sub - 1); } return S.state.tower.beams ? S.state.tower.beams.map(b => b.a.toFixed(2)).join('/') : S.state.tower.beam.toFixed(2); }, { still, sub })); await page.screenshot({ path: `E:/last-street/.tmp/eye/${n}_${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
  console.log(n, 'beam', ang[0], '->', ang.at(-1), 'errors', page.errors.length); await page.close();
})); } finally { await browser.close(); }
