// Is a decoded state the original within the precision of the wire? Shared by net-test and netbench.
import { HORDE, DT } from '../src/shared/constants.js';
import { Q } from '../src/net/protocol.js';
import { layoutOf } from '../src/shared/layout.js';
import { seaMap } from '../src/sim/sea.js';
const turn = d => Math.abs(((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI), ANG = Math.PI / Q.ang + 1e-6, TICK = DT * 0.51;
/** `s` the server's state, `f` the decoded one; land: where the sea outside the wall lies (GDD C.37), which travels in 16 m squares and is only roughly the same. Returns { wrong: [text], total, cell }. */
export function compare(s, f, land = seaMap(layoutOf('block8')).land) {
  const wrong = [], near = (what, a, b, tol) => { if (!(Math.abs(a - b) <= tol)) wrong.push(`${what} ${a} != ${b}`); }, same = (what, a, b) => { if (a !== b) wrong.push(`${what} ${a} != ${b}`); };
  same('tick', s.tick, f.tick); same('phase', s.phase, f.phase); same('wave', s.wave, f.wave); near('time', s.time, f.time, 1e-6); near('phaseT', s.phaseT, f.phaseT, TICK); near('phaseLen', s.phaseLen, f.phaseLen, TICK);
  near('tower', s.tower.hp, f.tower.hp, 1); s.tower.beams.forEach((b, i) => { const o = f.tower.beams[i]; near('beam ' + i, turn(b.a - o.a), 0, ANG); near('lamp ' + i, b.k, o.k, 0.011); same('lamp on ' + i, b.on, o.on); }); near('haste', s.field.haste, f.field.haste, 0.006); near('towerMax', s.tower.maxHp, f.tower.maxHp, 0.5);
  s.zones.forEach((z, i) => { same(`zone ${i} dark`, z.dark, f.zones[i].dark); near(`zone ${i} light`, z.light, f.zones[i].light, 1 / Q.light); near(`zone ${i} relay`, z.relayProgress, f.zones[i].relayProgress, 0.51 / Q.relay); near(`zone ${i} crowd`, z.crowd, f.zones[i].crowd, 0.51 / Q.crowd); });
  s.gates.forEach((g, i) => { same(`gate ${i} broken`, g.broken, f.gates[i].broken); same(`gate ${i} hot`, g.hot, f.gates[i].hot); near(`gate ${i} hp`, g.hp, f.gates[i].hp, 1); near(`gate ${i} maxHp`, g.maxHp, f.gates[i].maxHp, 0.5); same(`gate ${i} seal`, g.seal, f.gates[i].seal); near(`gate ${i} sealT`, g.sealT, f.gates[i].sealT, TICK); });
  same('posts', s.posts.length, f.posts.length); s.posts.forEach((a, i) => { const b = f.posts[i]; if (!b) return; for (const k of ['id', 'slot', 'x', 'z', 'maxHp']) same(`post ${k}`, a[k], b[k]); near('post hp', a.hp, b.hp, 1 / Q.hp); near('post dir', turn(a.dir - b.dir), 0, 1e-9); same('post cells', a.cells.join(), b.cells.join()); });
  same('crates', s.crates.length, f.crates.length); s.crates.forEach((a, i) => { const b = f.crates[i]; if (!b) return; for (const k of ['id', 'slot', 'until']) same(`crate ${k}`, a[k], b[k]); near('crate x', a.x, b.x, 0.51 / Q.pos); near('crate z', a.z, b.z, 0.51 / Q.pos); near('crate left', a.left, b.left, 0.51); });
  s.players.forEach((p, i) => {
    const q = f.players[i]; for (const k of ['slot', 'kind', 'down', 'hot', 'bot', 'name', 'gate', 'offer', 'y', 'spare', 'belt', 'charges', 'changing', 'supply', 'winded', 'run']) same(`player ${i} ${k}`, p[k], q[k]); same(`player ${i} upgrades`, p.upgrades.join(), q.upgrades.join());
    for (const [k, tol] of [['x', 0.51 / Q.pos], ['z', 0.51 / Q.pos], ['hp', 1 / Q.hp], ['maxHp', 1 / Q.hp], ['aimR', 0.51], ['heat', 0.51 / Q.heat], ['cd', TICK], ['respawnT', TICK], ['reload', TICK], ['beltT', TICK], ['gat', TICK], ['stamina', 0.51 / Q.stamina]]) near(`player ${i} ${k}`, p[k], q[k], tol);
    if (Math.floor(p.ammo) !== q.ammo) wrong.push(`player ${i} ammo ${p.ammo} != ${q.ammo}`);
    for (const k of ['ry', 'aim']) near(`player ${i} ${k}`, turn(p[k] - q[k]), 0, ANG);
    for (const k of ['kills', 'score', 'foeDmg']) if (q[k] > p[k] + 1 || p[k] - q[k] > (k === 'foeDmg' ? 9000 : 3000)) wrong.push(`player ${i} ${k} ${p[k]} != ${q[k]}`);                   // once a second; a salvo on a boss is thousands at once. net-test checks these three exactly
  });
  same('foes', s.foes.length, f.foes.length); s.foes.forEach((a, i) => { const b = f.foes[i]; if (!b) return; for (const k of ['id', 'type', 'state', 'gate']) same(`foe ${k}`, a[k], b[k]); for (const [k, tol] of [['x', 0.51 / Q.pos], ['z', 0.51 / Q.pos], ['hp', 1], ['maxHp', 0.5], ['hitT', TICK], ['t', TICK]]) near(`foe ${a.id} ${k}`, a[k], b[k], tol); near('foe ry', turn(a.ry - b.ry), 0, ANG); });
  for (const k in s.support) { const a = s.support[k], b = f.support[k]; for (const q of ['ready', 'at', 'end', 'slot', 'arsenal']) same(`support ${k} ${q}`, a[q], b[q]); near(`support ${k} x`, a.x, b.x, 0.51 / Q.pos); near(`support ${k} z`, a.z, b.z, 0.51 / Q.pos); near(`support ${k} dir`, turn(a.dir - b.dir), 0, ANG); }
  s.depots.forEach((d, i) => { for (const k of ['on', 'serving', 'waiting']) same(`depot ${i} ${k}`, d[k], f.depots[i][k]); }); for (const k in s.slots) same(`slots ${k}`, s.slots[k], f.slots[k]);
  for (const k in s.stats) if (typeof s.stats[k] === 'boolean' ? s.phase !== 'boss' && s.stats[k] !== f.stats[k] : Math.abs(s.stats[k] - f.stats[k]) > 4500) wrong.push(`stats ${k} ${s.stats[k]} != ${f.stats[k]}`);                   // twice a second
  let a = 0, b = 0, cell = 0, sq = 0, n = 0, sea = 0, there = 0; for (let c = 0; c < s.field.walkers.length; c++) if (land[c]) { sea += s.field.walkers[c]; there += f.field.walkers[c]; } else for (const w of ['walkers', 'runners']) { const u = s.field[w][c], v = f.field[w][c]; a += u; b += v; const d = Math.abs(u - v); if (d > cell) cell = d; if (u > 0 || v > 0) { sq += d; n++; } }
  if (Math.abs(a - b) > 5 + a * 0.02) wrong.push(`field total ${a} != ${b}`); if (s.tick > 60 && Math.abs(sea - there) > 100 + sea * 0.2) wrong.push(`the sea ${sea} != ${there}`); if (cell > HORDE.cap * 0.12) wrong.push(`a cell is off by ${cell}`); return { wrong, total: Math.abs(a - b), sum: a, cell, mean: sq / (n || 1) };
}
