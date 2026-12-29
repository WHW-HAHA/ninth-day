// Houses that come down, on the page (GDD C.27): listens to state.ruin of the match (src/sim/ruin.js), hands it to the picture (src/ruin/view.js) and brings the page's own map up to date, so that feet, wheels, lamps, the crowd,
// the finder of ways and the small map all know what fell. Decides nothing: whatever is in here could be left out and the match would go the same way.
//
// When a house goes, one step of the match brings thirty falls and sixty landings at once, in the very frame that has paid for the step already: 7 to 9 ms of work on top, the worst frame of a collapse (C-111). So the page only takes the news in that frame.
// The pictures between two steps, which have little else to do, work it off in slices of BUDGET ms: first what one sees and hears, a bay at a time, then the page's map, one part of it a frame. The eye is told a frame or three late; the rules never wait for it.
import { layout as L } from '../shared/layout.js';
import { Ground } from '../sim/ruin.js';
import { Field } from '../sim/field.js';
import { Sight } from '../shared/sight.js';
import { Ruin } from '../ruin/rules.js';
import { createRuinView } from '../ruin/view.js';
import { groundY, setLift } from './world.js';
import { createWalls } from './ruin-walls.js';
import { ZH } from './text.js';

/** Said once a match, the first time a house near the player is hurt, or the first time one falls anywhere (C-100). */
const HINT = ZH ? { mouse: '重武器会打塌楼房；指着楼按住 Ctrl 可以直接打楼', touch: '重武器会打塌楼房；长按「自动开火」可以直接打楼' } : { mouse: 'Heavy weapons bring houses down; point at one and hold Ctrl to fire at it', touch: 'Heavy weapons bring houses down; long-press “Firing” to aim at them' }, NEAR = 120;
const { min } = Math, N = L.grid.n, HF = N * 2 - 2, BUDGET = 2.5, HURRY = 0.3;                           // ms a frame; seconds after which a backlog may take twice as long
/** Before anything is drawn and before createActors (which lets go of the city's triangles). onMoved: the fixed shadows are out of date. */
export function createRuins({ scene, renderer, fx, rig, world, tier, onMoved = () => {} }) {
  const view = createRuinView({ scene, renderer, fx, tier, onMoved }), ground = new Ground(L, true); let ruin = null, walls = null, on = null, crackT = {}, fallT = {}, landT = 0, landed = 0, told = false, seen = 0, lx = 0, lz = 0, time = 0;
  setLift((x, z) => view.foot(x, z));
  const news = [], jobs = [], walk = L.grid.walk.slice(); let shown = 0, tick = -1, wait = 0, late = 0, rest = 0;       // news: events not yet shown, from shown on. jobs: parts of the page's map still to be brought up to date. walk: as the crowd last heard of it. wait: since something was last done, late: since the news came in
  /** Takes over what ground.update() found: as jobs, each small enough for a frame. all: the crowd's map in any case. */
  function owe(o, all = false) {
    if (!o) return; const { cells, houses } = o; if (!cells.length && !houses.size) return; jobs.push(() => { for (const c of cells) { view.trodden(c); walls?.mark(c); } for (const h of houses) for (let i = ground.plan.houses[h].first, e = i + ground.plan.houses[h].count; i < e; i++) for (const c of ground.plan.cells[i]) walls?.mark(c); });
    if (houses.size) jobs.push(() => ground.relight(on.sight(), houses));
    jobs.push(() => { let other = all; for (const c of cells) if (walk[c] !== L.grid.walk[c]) { walk[c] = L.grid.walk[c]; other = true; } if (other) on.horde()?.reshape?.(); });      // rubble alone does not change where the crowd can go, and it draws its whole map anew
    jobs.push(() => { on.nav()?.refresh?.(cells); marks = null; });
  }
  const finish = () => { for (const f of jobs) f(); jobs.length = 0; };
  /** One slice: goes on until the time is up. */
  function work() {
    const t0 = performance.now(), most = late > HURRY ? BUDGET * 2 : BUDGET, over = () => performance.now() - t0 > most;
    while (shown < news.length) { const e = news[shown++]; view.on(e); R.act(e); if (over()) return; } news.length = shown = 0;
    for (;;) { if (!jobs.length) owe(ground.update()); if (!jobs.length) break; jobs.shift()(); if (over()) return; } late = 0;
  }
  /** Another match, or this one after a jump: everything as it stands, nothing falls. */
  function bind(r) { ruin = r; (r.log ??= []).length = 0; news.length = jobs.length = shown = 0; wait = late = 0; view.set(r); owe(ground.bind(r), true); finish(); walls?.work(1, 1e9); crackT = {}; fallT = {}; landT = landed = 0; }
  let marks = null;
  const R = {
    view, ground, casters: view.casters, warm: view.warm,
    /** view.rehearse(), and the same for the map: a house comes down on a map of its own, and what has to be worked out afterwards is, often enough for the browser to have compiled it. Cold, the way of the horde alone takes 12 ms; warm, three. */
    *rehearse() {
      yield* view.rehearse(); const g = new Ground(L), r = new Ruin(null, g.plan), way = new Field(g.V), lit = L.zones.map(() => false), sight = new Sight(g.V); g.bind(r); let k = 0;
      for (const h of g.plan.houses) { if (h.count < 6 || k++ > 5) continue; for (let i = h.first; i < h.first + h.count; i++) r.drop(g.plan.bays[i], 0, r.tick + 1 + i % 4, i % 16, 0); for (let i = 0; i < 24; i++) { r.step(); g.update(); } g.route(); way.reroute(lit); g.relight(sight, new Set([h.id])); on.horde()?.reshape?.(); yield; }
    },
    /** What it needs that comes later: sight() the page's Sight, horde(), wall() the picture of the walls, nav(), props, sunny(), audio, cues() for ears and shaking. */
    connect(o) { on = o; walls = createWalls({ L, blocked: world.fleet.solid, groundY, wall: o.wall, renderer }); },
    quality(name) { view.quality(name); },
    /** Once a frame, after the match has moved on and before fx.update(). */
    frame(dt, state) {
      const r = state.ruin; if (!r || !on) return; time += dt; if (r !== ruin) bind(r); if (state.time < seen - 5) told = false; seen = state.time;
      const log = r.log; for (let i = 0; i < log.length; i++) { const e = log[i]; if (e.t === 'all') { bind(r); break; } news.push(e); } log.length = 0;
      const fresh = r.tick !== tick; tick = r.tick; rest += dt; if (news.length || jobs.length || ground.changed !== r.changed) { wait += dt; late += dt; if (!fresh || wait > 0.05) { wait = 0; work(); } } else { wait = late = 0; if (!fresh || rest > 0.05) { walls.work(rest); rest = 0; } }
      if (landed && (landT -= dt) <= 0) this.thud(); view.frame(dt, rig);
    },
    /** Ears, shaking, and whatever stood in the street. */
    act(e) {
      const { bays, houses } = ground.plan, cues = on.cues(), { audio } = on; if (e.t === 'fall') on.fell?.(bays[e.bay], e.from - e.to); if (!told && (e.t === 'fall' || e.t === 'hurt' && cues.dist(bays[e.bay].mx, bays[e.bay].mz) < NEAR) && on.say?.(HINT)) told = true;
      if (e.t === 'warn') { const b = bays[e.bay]; if (time - (crackT[b.house] ?? -9) < 1.2) return; crackT[b.house] = time; audio.ruin?.('crack', cues.dist(b.mx, b.mz), cues.pan(b.mx, b.mz)); }
      else if (e.t === 'fall') { const b = bays[e.bay], d = cues.dist(b.mx, b.mz), n = e.from - e.to; if (time - (fallT[b.house] ?? -9) > 0.9) { fallT[b.house] = time; audio.ruin?.('fall', d, cues.pan(b.mx, b.mz), min(1, 0.55 + n * 0.09)); } cues.quake(min(0.55, 0.16 + 0.07 * n) - d / 110); }
      else if (e.t === 'land') {
        const x = L.cellX(e.cell), z = L.cellZ(e.cell), b = bays[e.bay], dx = x - b.mx, dz = z - b.mz; if (!landed) { landT = 0.12; lx = lz = 0; } landed += e.units; lx += x * e.units; lz += z * e.units;
        if (e.units > 1) { on.props.hit(x, z, 2.6, on.clock(), dx, dz); const c = world.market?.crush(x, z, 2.4); if (c) on.sunny()?.crushed(c); }
      }
    },
    /** All that came down within an eighth of a second is one thud, as loud as it was heavy. */
    thud() { const cues = on.cues(), x = lx / landed, z = lz / landed, d = cues.dist(x, z), k = min(1, 0.35 + landed / 260); on.audio.ruin?.('land', d, cues.pan(x, z), k); cues.quake(min(0.7, landed / 260) - d / 90); landed = 0; },
    /** Rubble that stops vehicles, for the small map: { all, hard }, outlines in metres. all: a rocket truck does not get across (0.8 m). hard: a tank does not either (2.5 m), with its slope, which is a pixel and a half wide there. Worked out again only when something has changed. */
    get marks() {
      if (!marks) { const { high, heaps } = ground, all = heaps.filter(c => high[c] >= 8), core = c => high[c] > 25; marks = { all: outlines(all), hard: outlines(all.filter(c => core(c) || core(c + 1) || core(c - 1) || core(c + N) || core(c - N))), px: 0, lines: null }; }
      return marks;
    },
    get stats() { return { ...view.stats, tiles: walls?.left ?? 0 }; },
  };
  return R;
}
const inside = new Uint8Array(N * N), left = (d, V) => (d === 1 ? -V : d === V ? 1 : d === -1 ? V : -1);
/** Cells that touch, also at a corner, become one patch: its rim as closed lines [x, z, x, z, ...] in metres. Runs through the middles of the edges and is evened out twice, so a house that stands askew has no steps. Specks and pinholes under three cells are left out. */
function outlines(cells) {
  const out = [], V = N + 1, next = new Map(), put = (a, b) => { const o = next.get(a); if (o) o.push(b); else next.set(a, [b]); }; for (const c of cells) inside[c] = 1;
  for (const c of cells) { const x = c % N, z = (c - x) / N, v = z * V + x; if (!inside[c - N]) put(v, v + 1); if (!inside[c + 1]) put(v + 1, v + 1 + V); if (!inside[c + N]) put(v + 1 + V, v + V); if (!inside[c - 1]) put(v + V, v); }       // the patch is on the right hand
  for (const c of cells) inside[c] = 0;
  for (const [first] of next) while (next.get(first).length) {
    let p = [], at = first, dir = 0, area = 0; const start = next.get(first)[0] - first;
    do { const o = next.get(at), k = o.length > 1 && o[1] - at === left(dir, V) ? 1 : 0, to = o.splice(k, 1)[0], x = at % V, z = (at - x) / V, u = to % V, w = (to - u) / V; area += x * w - u * z; p.push((x + u) * 2 - HF - 2, (z + w) * 2 - HF - 2); dir = to - at; at = to; } while (at !== first || next.get(at).length && start !== left(dir, V));       // where two cells meet at a corner the line comes by twice
    if (Math.abs(area) < 6) continue; for (let k = 0; k < 2; k++) { const n = p.length; p = p.map((v, i) => (p[(i + n - 2) % n] + 2 * v + p[(i + 2) % n]) / 4); } out.push(p);
  }
  return out;
}
/** Lines at 45 degrees, gap metres apart, as far as they run inside the outlines. */
function hatch(loops, gap) {
  const rows = new Map(), o = new Path2D(), q = gap * Math.SQRT2; for (const p of loops) for (let i = 0, n = p.length; i < n; i += 2) { const x = p[i], z = p[i + 1], u = p[(i + 2) % n], w = p[(i + 3) % n], a = (x + z) / q, b = (u + w) / q; for (let k = Math.ceil(min(a, b)); k < Math.max(a, b); k++) { const t = (k - a) / (b - a), s = x - z + (u - w - x + z) * t, r = rows.get(k); if (r) r.push(s); else rows.set(k, [s]); } }
  for (const [k, r] of rows) { r.sort((a, b) => a - b); for (let i = 0; i + 1 < r.length; i += 2) { o.moveTo((k * q + r[i]) / 2, (k * q - r[i]) / 2); o.lineTo((k * q + r[i + 1]) / 2, (k * q - r[i + 1]) / 2); } } return o;
}
const trace = loops => { const o = new Path2D(); for (const p of loops) { o.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) o.lineTo(p[i], p[i + 1]); o.closePath(); } return o; };
/** The small map: every patch of rubble has a thin rim in bone and is hatched; faint and wide where a tank still gets across, clear and close where nothing on wheels or tracks does. Four strokes, however much has fallen. g is in metres of the map. */
export function drawRuins(g, ruins) {
  const m = ruins?.marks; if (!m?.all.length) return; const px = min(2, devicePixelRatio || 1) / g.getTransform().a;       // a pixel of the page, in metres
  if (m.px !== px) { m.px = px; m.lines = [[0.35, trace(m.all)], [0.35, hatch(m.all, 6 * px)], [0.7, trace(m.hard)], [0.7, hatch(m.hard, 3 * px)]]; }
  g.strokeStyle = '#e9e2d0'; g.lineWidth = px; for (const [a, p] of m.lines) { g.globalAlpha = a; g.stroke(p); } g.globalAlpha = 1;
}
