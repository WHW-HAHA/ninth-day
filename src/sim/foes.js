// Elites and the boss: real bodies with hit points. They walk the shortest way to the lighthouse and ignore the lure of the lamps.
import { FOES, DT, HORDE, CITY } from '../shared/constants.js';
import { wrap } from './units.js';
import { roadField, beastField, UNIT } from './field.js';
import { chief } from './beasts.js';

export function spawnFoe(S, type, gate, scale = 1) {
  const cells = S.L.gateCells[gate].spawn, c = cells[Math.floor(S.rand() * cells.length)], F = FOES[type], G = S.L.GATES[gate], boss = chief(type);
  // The boss comes down the middle of the road; closer in, so the last act starts promptly.
  // The south line is nearer to the lighthouse, so there it starts further out.
  // A map can say how far it has to go in all (CITY.way): where the streets wind it sets out nearer, so that nobody has half a minute more to shoot at it.
  const way = boss && CITY[S.L.id]?.way, far = way ? Math.max(60, Math.min(130, way - S.T[S.L.gateCells[gate].front[0]] * UNIT)) : 96 + Math.min(34, S.L.LINE - Math.max(Math.abs(G.x), Math.abs(G.z))), x = boss ? G.x + G.d[0] * far : S.L.cellX(c), z = boss ? G.z + G.d[1] * far : S.L.cellZ(c);
  const f = { id: S.nextId++, type, x, z, ry: Math.atan2(-G.d[0], -G.d[1]), hp: F.hp * scale, maxHp: F.hp * scale, state: 'walk', hitT: 0, gate, t: 0 };
  S.state.foes.push(f); S.ev({ t: 'foeSpawn', id: f.id, type, gate, x, z }); return f;
}
/** Next waypoint: centre of the lowest neighbour cell on the way to the lighthouse. The boss is wider than an alley and has its own way along the roads. */
function ahead(S, f) {
  const c = S.L.cellOf(f.x, f.z); if (f.type === 'boss') return roadField(S.L).next[c]; const N = S.L.grid.n, i = c % N, j = (c / N) | 0; const T = beastField(S.L); let best = T[c], t = -1;
  for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const k = (j + dz) * N + i + dx; if (i + dx < 0 || i + dx >= N || j + dz < 0 || j + dz >= N || T[k] === 0xffff) continue; if (dx && dz && (!S.L.grid.walk[c + dx] || !S.L.grid.walk[c + dz * N])) continue; const v = T[k] + (dx && dz ? 4 : 0); if (v < best) { best = v; t = k; } }
  return t;
}
function walk(S, f, F) {
  const t = ahead(S, f); if (t < 0) return -1; const g = S.L.grid.gate[t]; if (g < 255 && !S.state.gates[g].broken) return g;            // shut barricade in the way
  const heap = S.fort?.posts.length ? S.fort.postAt(t) : null; if (heap) { S.fort.hit(heap, F.gate / F.period * DT); return -1; }
  let v = F.speed * DT * S.ruin.pace(f); if (f.type !== 'boss' && S.field.slowT[t] >= S.tick) v *= HORDE.beam + 0.2;
  const dx = S.L.cellX(t) - f.x, dz = S.L.cellZ(t) - f.z, d = Math.hypot(dx, dz) || 1; f.x += dx / d * Math.min(d, v); f.z += dz / d * Math.min(d, v);
  const e = wrap(Math.atan2(dx, dz) - f.ry); f.ry = wrap(f.ry + Math.sign(e) * Math.min(Math.abs(e), (f.type === 'boss' ? 0.8 : 3) * DT)); return -1;
}
const nearest = (S, f, r, ground, lure = 1) => { let b = null, bd = r; for (const p of S.state.players) { if (p.down || (ground && p.y > 5)) continue; const e = Math.hypot(p.x - f.x, p.z - f.z), d = p.y > 5 ? e * lure : e; if (e < r && d < bd) { bd = d; b = p; } } return b; };
const face = (f, x, z) => { f.ry = Math.atan2(x - f.x, z - f.z); };

/** Blocks with crooked edges: is zone i on either side of the road the boss walks on. */
const atRoad = (L, x, z, i) => { for (let k = 0; k < 8; k++) if (L.zoneAt(x + ROUND[k][0] * 7, z + ROUND[k][1] * 7) === i) return true; return false; }, ROUND = [[0, 1], [0.7, 0.7], [1, 0], [0.7, -0.7], [0, -1], [-0.7, -0.7], [-1, 0], [-0.7, 0.7]];
/** The blocks along its road go dark, lamp by lamp; and the lighthouse is told when it steps into the plaza. */
function darken(S, f, F) {
  const L = S.L; if (!L.grid.outside[L.cellOf(f.x, f.z)]) L.zones.forEach((o, i) => { if (o.blocks) { if (atRoad(L, f.x, f.z, i)) S.dim(i, DT / F.dimTime); return; } const [x0, z0, x1, z1] = o.rect, dx = Math.max(x0 - f.x, 0, f.x - x1), dz = Math.max(z0 - f.z, 0, f.z - z1); if (Math.hypot(dx, dz) < 9) S.dim(i, DT / F.dimTime); });
  if (!S.state.stats.bossInPlaza && L.zoneAt(f.x, f.z) === L.CORE_ZONE) { S.state.stats.bossInPlaza = true; S.say(f.type === 'siege' ? 'siegePlaza' : 'bossPlaza'); }
}
const ACT = {
  brute(S, f, F) {
    const toTower = Math.hypot(f.x - S.L.TOWER.x, f.z - S.L.TOWER.z) - S.L.TOWER.r, p = nearest(S, f, 5.5, true);
    if (p) { f.state = 'hit'; face(f, p.x, p.z); if (f.hitT <= 0) { S.hurt(p, F.unit); f.hitT = F.period; } return; }
    if (toTower < 4) { f.state = 'hit'; if (f.hitT <= 0) { S.hitTower(F.tower); f.hitT = F.period; } return; }
    const g = walk(S, f, F); f.state = g >= 0 ? 'hit' : 'walk'; if (g >= 0 && f.hitT <= 0) { S.hitGate(g, F.gate); f.hitT = F.period; }
  },
  spitter(S, f, F) {
    const p = nearest(S, f, F.range, false, F.airLure), G = S.L.GATES[f.gate], shut = !S.state.gates[f.gate].broken && S.L.grid.outside[S.L.cellOf(f.x, f.z)], gd = Math.hypot(G.x - f.x, G.z - f.z), td = Math.hypot(f.x - S.L.TOWER.x, f.z - S.L.TOWER.z);
    const at = p ? [p.x, p.z] : shut && gd < F.range ? [G.x, G.z] : td < F.range ? [S.L.TOWER.x, S.L.TOWER.z] : null;
    // It hangs back behind the crowd: closes to 60 % of its reach, no further.
    if (!at || Math.hypot(at[0] - f.x, at[1] - f.z) > F.range * 0.6) { if (walk(S, f, F) < 0) f.state = 'walk'; } else f.state = 'spit';
    if (at && f.hitT <= 0) { f.state = 'spit'; face(f, at[0], at[1]); f.hitT = F.period; S.ev({ t: 'shot', foe: f.id, w: 'acid', x: f.x, z: f.z, y: 2, tx: at[0], tz: at[1], ft: F.flight }); S.blasts.push({ t: F.flight, x: at[0], z: at[1], r: F.splash, w: 'acid', dmg: F.unit, air: F.air, gate: shut && gd < F.range ? f.gate : -1, gateDmg: F.gate, towerDmg: !p && !shut && td < F.range ? F.tower : 0 }); }
  },
  boss(S, f, F) {
    const L = S.L, td = Math.hypot(f.x - L.TOWER.x, f.z - L.TOWER.z) - L.TOWER.r; f.t += DT;
    darken(S, f, F);
    if (f.t > F.pack) { f.t = 0; S.shed(f.x, f.z, F.packN); }          // runners drop off its back
    if (f.hitT <= 0) for (const p of S.state.players) if (!p.down && Math.hypot(p.x - f.x, p.z - f.z) < F.reach) { S.hurt(p, F.unit); f.hitT = F.period; f.state = 'hit'; }
    if (f.hitT === F.period) { S.ev({ t: 'blast', x: f.x, z: f.z, r: F.reach, w: 'stomp' }); S.ruin.stomp(f.x, f.z, F.reach + 3); }       // and the houses along the road feel it
    const H = F.hurl; if ((S.hurlT -= DT) <= 0) { const p = nearest(S, f, H.range, false, 0.6); if (p) { S.hurlT = H.period; S.ev({ t: 'shot', foe: f.id, w: 'acid', x: f.x, z: f.z, y: 9, tx: p.x, tz: p.z, ft: H.flight }); S.blasts.push({ t: H.flight, x: p.x, z: p.z, r: H.splash, w: 'acid', dmg: H.unit, air: 1, gate: -1 }); } }
    if (td < 6) { f.state = 'hit'; face(f, L.TOWER.x, L.TOWER.z); if (f.hitT <= 0) { S.hitTower(F.tower); f.hitT = F.period; S.ev({ t: 'blast', x: f.x, z: f.z, r: F.reach, w: 'stomp' }); } return; }
    if (f.state === 'hit' && f.hitT > F.period - 0.6) return;          // plants its feet while it strikes
    const g = walk(S, f, F); f.state = 'walk'; S.ruin.shoulder(f, F.reach); if (g >= 0) S.hitGate(g, F.gate);
  },
};
export function stepFoes(S) {
  S.beasts?.step(); const list = S.state.foes; let k = 0;
  for (const f of list) { if (f.hp <= 0) continue; if (f.stun > S.tick) { list[k++] = f; continue; } f.hitT = Math.max(0, f.hitT - DT); const F = FOES[f.type]; if (F.beast) S.beasts.act[f.type](f, F, darken); else ACT[f.type](S, f, F); list[k++] = f; }
  list.length = k;
}
