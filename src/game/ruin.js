// Houses that come down, on the page (GDD C.27): listens to state.ruin of the match (src/sim/ruin.js), hands it to the picture (src/ruin/view.js) and brings the page's own map up to date, so that feet, wheels, lamps, the crowd,
// the finder of ways and the small map all know what fell. Decides nothing: whatever is in here could be left out and the match would go the same way.
import { layout as L } from '../shared/layout.js';
import { Ground } from '../sim/ruin.js';
import { createRuinView } from '../ruin/view.js';
import { groundY, setLift } from './world.js';
import { createWalls } from './ruin-walls.js';

const { min } = Math, N = L.grid.n, HF = N * 2 - 2;
/** Before anything is drawn and before createActors (which lets go of the city's triangles). onMoved: the fixed shadows are out of date. */
export function createRuins({ scene, renderer, fx, rig, world, tier, onMoved = () => {} }) {
  const view = createRuinView({ scene, renderer, fx, tier, onMoved }), ground = new Ground(L, true); let ruin = null, walls = null, on = null, crackT = {}, fallT = {}, landT = 0, landed = 0, lx = 0, lz = 0, time = 0;
  setLift((x, z) => view.foot(x, z));
  function changed(o) {
    if (!o) return; const { cells, houses } = o; for (const c of cells) { view.trodden(c); walls?.mark(c); } if (houses.size) { for (const h of houses) for (let i = ground.plan.houses[h].first, e = i + ground.plan.houses[h].count; i < e; i++) for (const c of ground.plan.cells[i]) walls?.mark(c); ground.relight(on.sight(), houses); }
    if (cells.length || houses.size) { on.horde()?.reshape?.(); on.nav()?.refresh?.(cells); marks = null; }
  }
  /** Another match, or this one after a jump: everything as it stands, nothing falls. */
  function bind(r) { ruin = r; (r.log ??= []).length = 0; view.set(r); changed(ground.bind(r)); walls?.work(1, 1e9); crackT = {}; fallT = {}; landT = landed = 0; }
  let marks = null;
  const R = {
    view, ground, casters: view.casters, rehearse: view.rehearse, warm: view.warm,
    /** What it needs that comes later: sight() the page's Sight, horde(), wall() the picture of the walls, nav(), props, sunny(), audio, cues() for ears and shaking. */
    connect(o) { on = o; walls = createWalls({ L, blocked: world.fleet.solid, groundY, wall: o.wall }); },
    quality(name) { view.quality(name); },
    /** Once a frame, after the match has moved on and before fx.update(). */
    frame(dt, state) {
      const r = state.ruin; if (!r || !on) return; time += dt; if (r !== ruin) bind(r);
      const log = r.log; for (let i = 0; i < log.length; i++) { const e = log[i]; if (e.t === 'all') { bind(r); break; } view.on(e); this.act(e); } log.length = 0;
      changed(ground.update()); walls.work(dt); if (landed && (landT -= dt) <= 0) this.thud(); view.frame(dt, rig);
    },
    /** Ears, shaking, and whatever stood in the street. */
    act(e) {
      const { bays, houses } = ground.plan, cues = on.cues(), { audio } = on;
      if (e.t === 'warn') { const b = bays[e.bay]; if (time - (crackT[b.house] ?? -9) < 1.2) return; crackT[b.house] = time; audio.ruin?.('crack', cues.dist(b.mx, b.mz), cues.pan(b.mx, b.mz)); }
      else if (e.t === 'fall') { const b = bays[e.bay], d = cues.dist(b.mx, b.mz), n = e.from - e.to; if (time - (fallT[b.house] ?? -9) > 0.9) { fallT[b.house] = time; audio.ruin?.('fall', d, cues.pan(b.mx, b.mz), min(1, 0.55 + n * 0.09)); } cues.quake(min(0.55, 0.16 + 0.07 * n) - d / 110); }
      else if (e.t === 'land') {
        const x = L.cellX(e.cell), z = L.cellZ(e.cell), b = bays[e.bay], dx = x - b.mx, dz = z - b.mz; if (!landed) { landT = 0.12; lx = lz = 0; } landed += e.units; lx += x * e.units; lz += z * e.units;
        if (e.units > 1) { on.props.hit(x, z, 2.6, on.clock(), dx, dz); const c = world.market?.crush(x, z, 2.4); if (c) on.sunny()?.crushed(c); }
      }
    },
    /** All that came down within an eighth of a second is one thud, as loud as it was heavy. */
    thud() { const cues = on.cues(), x = lx / landed, z = lz / landed, d = cues.dist(x, z), k = min(1, 0.35 + landed / 260); on.audio.ruin?.('land', d, cues.pan(x, z), k); cues.quake(min(0.7, landed / 260) - d / 90); landed = 0; },
    /** Rubble a vehicle cannot cross, for the small map: [x, z, share of a cell that is blocked]. Worked out again only when something has changed. */
    get marks() { if (!marks) { marks = []; for (const c of ground.heaps) if (ground.high[c] >= 8) marks.push(c % N * 4 - HF, Math.floor(c / N) * 4 - HF, ground.high[c] > 25 ? 1 : 0.6); } return marks; },
    get stats() { return { ...view.stats, tiles: walls?.left ?? 0 }; },
  };
  return R;
}
/** The small map: heaps as one solid patch with a dark rim, paler where nothing on wheels gets across, over streets and blocks alike. g is in metres of the map. */
export function drawRuins(g, ruins) {
  const m = ruins?.marks; if (!m?.length) return; g.fillStyle = '#040608'; for (let i = 0; i < m.length; i += 3) g.fillRect(m[i] - 4.5, m[i + 1] - 4.5, 9, 9);
  for (const hard of [false, true]) { g.fillStyle = hard ? '#b9ad97' : '#6b6354'; for (let i = 0; i < m.length; i += 3) if ((m[i + 2] === 1) === hard) g.fillRect(m[i] - 2.1, m[i + 1] - 2.1, 4.2, 4.2); }
}
