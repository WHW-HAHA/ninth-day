// Wire format shared by server and client. No DOM, no Node APIs.
//
// The server keeps one quantized picture of the match (`Model`) and broadcasts the difference to the previous frame, encoded
// once for everybody. WebSocket is reliable and ordered, so a client that got every frame can apply every difference; one that
// joins late or was skipped because its link is slow gets a full picture instead (also encoded once per frame at most).
import { layout, layoutOf } from '../shared/layout.js';
import { DT, PLAYERS, HORDE, KINDS, UNITS, UPGRADES, FOES, RUN, CAPS, SUPPLY, RESPAWN, MERIT, SIGHT, LINES, ARSENALS, arsenalOf, SUPPORT, CRATE, FLEET, SEA } from '../shared/constants.js';
import { fedKey } from '../shared/federations.js';
import { derive } from '../sim/supply.js';
import { PRIORS } from './priors.js';
import { across } from '../sim/lines.js';
import { SeaWire, seaMap } from '../sim/sea.js';
import { planOf } from '../ruin/rules.js';
import { packStance, unpackStance } from '../sim/brace.js';
import { SKILL, SKILLS, BRACE } from '../shared/skill-data.js';

export const STEP_MS = Math.round(DT * 1000);
export const CLIENT = { hello: 1, input: 2, resync: 3, leave: 4, touch: 5 };       // touch: somebody is at the page, nothing else
export const SERVER = { welcome: 1, snap: 2, match: 3, bye: 4 };
export const BYE = { version: 1, full: 2, replaced: 3, busy: 4, abuse: 5, silent: 6, idle: 7 };
export const PHASES = ['muster', 'wave', 'lull', 'boss', 'dawn', 'lost'];
export const FOE_TYPES = Object.keys(FOES), FOE_STATES = ['walk', 'hit', 'spit', 'stand', 'run', 'pounce', 'paw', 'charge', 'halt', 'ram', 'rage'];       // from 'stand' on: the beasts (src/sim/beasts.js)
export const MAX_FOES = 96, NONE = 255;
const TAU = Math.PI * 2;

/* ---------------- bytes ---------------- */
const utf8 = new TextEncoder(), text = new TextDecoder();
export class Writer {
  constructor(size = 1024) { this.b = new Uint8Array(size); this.v = new DataView(this.b.buffer); this.n = 0; }
  room(k) { if (this.n + k <= this.b.length) return; const b = new Uint8Array(Math.max(this.b.length * 2, this.n + k)); b.set(this.b.subarray(0, this.n)); this.b = b; this.v = new DataView(b.buffer); }
  u8(x) { this.room(1); this.b[this.n++] = x; return this; }
  i8(x) { return this.u8(x & 255); }
  u16(x) { this.room(2); this.v.setUint16(this.n, x, true); this.n += 2; return this; }
  i16(x) { this.room(2); this.v.setInt16(this.n, x, true); this.n += 2; return this; }
  u32(x) { this.room(4); this.v.setUint32(this.n, x >>> 0, true); this.n += 4; return this; }
  f32(x) { this.room(4); this.v.setFloat32(this.n, x, true); this.n += 4; return this; }
  vu(x) { x = x >>> 0; this.room(5); while (x > 127) { this.b[this.n++] = (x & 127) | 128; x >>>= 7; } this.b[this.n++] = x; return this; }
  vs(x) { return this.vu((x << 1) ^ (x >> 31)); }                      // zigzag: small either way stays short
  raw(a) { this.room(a.length); this.b.set(a, this.n); this.n += a.length; return this; }
  str(s, max = 4096) { let a = utf8.encode(s); if (a.length > max) a = a.subarray(0, max); return this.vu(a.length).raw(a); }
  /** A copy, because the writer is reused. */
  done() { return this.b.slice(0, this.n); }
  reset() { this.n = 0; return this; }
}
export class Reader {
  constructor(b) { this.b = b; this.v = new DataView(b.buffer, b.byteOffset, b.byteLength); this.n = 0; }
  need(k) { if (this.n + k > this.b.length) throw new RangeError('short message'); }
  u8() { this.need(1); return this.b[this.n++]; }
  i8() { return this.u8() << 24 >> 24; }
  u16() { this.need(2); const x = this.v.getUint16(this.n, true); this.n += 2; return x; }
  i16() { this.need(2); const x = this.v.getInt16(this.n, true); this.n += 2; return x; }
  u32() { this.need(4); const x = this.v.getUint32(this.n, true); this.n += 4; return x; }
  f32() { this.need(4); const x = this.v.getFloat32(this.n, true); this.n += 4; return x; }
  vu() { let x = 0; for (let s = 0; s < 35; s += 7) { const c = this.u8(); x |= (c & 127) << s; if (c < 128) return x >>> 0; } throw new RangeError('bad varint'); }
  vs() { const x = this.vu(); return (x >>> 1) ^ -(x & 1); }
  raw(k) { this.need(k); const a = this.b.subarray(this.n, this.n + k); this.n += k; return a; }
  str(max = 4096) { const k = this.vu(); if (k > max) throw new RangeError('long string'); return text.decode(this.raw(k)); }
}

/* ---------------- version: both ends must agree on the map and on the numbers a client computes with ---------------- */
// Server-only balance (waves, damage to gates...) is left out, so tuning it does not lock out pages built before.
const hash = (h, x) => Math.imul(h ^ x, 16777619) >>> 0;
// One for every city: whoever holds another map is turned away as if he had another version.
const versions = new Map(), versionFor = L => {
  let h = 2166136261; for (const c of 'last-street/17' + JSON.stringify([DT, PLAYERS, KINDS, UNITS, fedKey(), UPGRADES, RUN, CAPS, SUPPLY, RESPAWN, MERIT, L.depots, FOE_TYPES, HORDE.cap, HORDE.hunt, HORDE.beam, HORDE.beamHalf, HORDE.beamRange, HORDE.lure, SIGHT, LINES, SUPPORT.kinds, SUPPORT.keep, CRATE, FLEET, SKILL.live && [SKILLS, BRACE, SKILL.trial], [SEA.deep, SEA.gather, SEA.quiet, SEA.slide, SEA.most, SEA.steps]])) h = hash(h, c.charCodeAt(0));
  const { walk } = (L.base ?? L).grid;      // base: before anything fell. The page lets houses fall on the very map layoutOf() gives, the server does not (TECH-100)
  for (let c = 0; c < walk.length; c++) if (walk[c]) h = hash(h, c); for (const b of seaMap(L).blocks) h = hash(h, b.q); return h;       // and where the sea outside can stand: it goes over the wire by the place of a square in that list
};
export const versionOf = city => { const L = layoutOf(city); if (!versions.has(L.id)) versions.set(L.id, versionFor(L)); return versions.get(L.id); };

/* ---------------- quantizers ---------------- */
export const Q = { pos: 32, ang: 1024, hp: 2, kills: 4, light: 255, relay: 200, crowd: 2, aimR: 1, heat: 100, stamina: 20, level: 100 };
const ang = a => ((Math.round(a / TAU * Q.ang) % Q.ang) + Q.ang) % Q.ang, unang = q => (q >= Q.ang / 2 ? q - Q.ang : q) / Q.ang * TAU;
const some = (v, k) => (v > 0 ? Math.max(1, Math.round(v * k)) : Math.round(v * k));        // a sliver of life must not round to dead
// Countdowns travel as the tick they end at: that does not change from step to step, so it costs nothing while it runs.
const until = (t, tick, prev) => (t > 1e-6 ? tick + Math.round(t / DT) : prev <= tick ? prev : tick), left = (q, tick) => Math.max(0, (q - tick) * DT);
const c = (k, q, s) => ({ k, q, s }), num = (k, m) => c(k, o => Math.round(o[k] * m), (o, v) => { o[k] = v / m; }), hp = k => c(k, o => some(o[k], Q.hp), (o, v) => { o[k] = v / Q.hp; });
const slow = col => ({ ...col, slow: true });

// Columns ordered by how often they change: the first seven fit a one-byte mask, the first fourteen a two-byte one.
const PLAYER = [
  num('x', Q.pos), num('z', Q.pos), c('ry', p => ang(p.ry), (p, v) => { p.ry = unang(v); }), c('aim', p => ang(p.aim), (p, v) => { p.aim = unang(v); }), hp('hp'), num('aimR', Q.aimR), num('heat', Q.heat),
  c('ammo', p => Math.floor(p.ammo), (p, v) => { p.ammo = v; }), c('reload', (p, t, o) => until(p.reload, t, o), (p, v, t) => { p.reload = left(v, t); }), c('changing', p => p.changing | p.tend << 4, (p, v) => { p.changing = v & 15; p.tend = v >> 4; }), num('stamina', Q.stamina), num('belt', 1),
  c('cd', (p, t, o) => until(p.cd, t, o), (p, v, t) => { p.cd = left(v, t); }),
  c('flags', p => (p.down ? 1 : 0) | (p.hot ? 2 : 0) | (p.bot ? 0 : 4) | (p.winded ? 8 : 0) | (p.run ? 16 : 0) | p.supply << 5 | (p.aimed ? 0 : 128), (p, v) => { p.down = !!(v & 1); p.hot = !!(v & 2); p.bot = !(v & 4); p.winded = !!(v & 8); p.run = !!(v & 16); p.supply = v >> 5 & 3; p.aimed = !(v & 128); }),
  c('gat', (p, t, o) => until(p.gat, t, o), (p, v, t) => { p.gat = left(v, t); }), num('charges', 1), num('spare', 1), c('beltT', (p, t, o) => until(p.beltT, t, o), (p, v, t) => { p.beltT = left(v, t); }),
  c('kind', p => KINDS.indexOf(p.kind) | ARSENALS.indexOf(p.arsenal) << 3, (p, v) => { p.kind = KINDS[v & 7]; p.arsenal = ARSENALS[v >> 3]; p.y = UNITS[p.kind].y; }),      // and whose equipment it is: there is no room for another column
  c('respawnT', (p, t, o) => until(p.respawnT, t, o), (p, v, t) => { p.respawnT = left(v, t); }),
  num('gate', 1), hp('maxHp'),
  c('picks', p => (p.upgrades[0] + 1) | (p.upgrades[1] + 1) << 2 | (p.offer + 1) << 4, (p, v) => { p.upgrades[0] = (v & 3) - 1; p.upgrades[1] = (v >> 2 & 3) - 1; p.offer = (v >> 4) - 1; }),
  slow(num('kills', Q.kills)), slow(num('score', Q.kills)), slow(num('foeDmg', 1)), slow(num('elites', 1)), slow(num('deaths', 1)),
  c('call', p => KINDS.indexOf(p.call) + 1, (p, v) => { p.call = KINDS[v - 1] ?? ''; }), c('callT', (p, t, o) => until(p.callT, t, o), (p, v, t) => { p.callT = left(v, t); }), slow(c('merit', p => Math.floor(p.merit + 1e-6), (p, v) => { p.merit = v; })),
  c('stance', (p, t) => packStance(p, t, DT), (p, v, t) => unpackStance(p, v, t, DT)),       // 32 columns: the mask is full
];
const FOE = [
  num('x', Q.pos), num('z', Q.pos), c('ry', f => ang(f.ry), (f, v) => { f.ry = unang(v); }), c('hp', f => some(f.hp, 1), (f, v) => { f.hp = v; }), c('hitT', (f, t, o) => until(f.hitT, t, o), (f, v, t) => { f.hitT = left(v, t); }),
  c('state', f => Math.max(0, FOE_STATES.indexOf(f.state)), (f, v) => { f.state = FOE_STATES[v]; }),
  c('t', (f, t) => (f.type === 'boss' ? t - Math.round(f.t / DT) : 0), (f, v, t) => { f.t = f.type === 'boss' ? (t - v) * DT : 0; }),
  num('id', 1), c('type', f => FOE_TYPES.indexOf(f.type), (f, v) => { f.type = FOE_TYPES[v]; }), c('maxHp', f => Math.round(f.maxHp), (f, v) => { f.maxHp = v; }), num('gate', 1),
];
const ZONE = [
  num('crowd', Q.crowd), c('light', z => some(z.light, Q.light), (z, v) => { z.light = v / Q.light; }), num('relayProgress', Q.relay), c('dark', z => (z.dark ? 1 : 0), (z, v) => { z.dark = !!v; }),
];
const GATE = [c('hp', g => some(g.hp, 1), (g, v) => { g.hp = v; }), c('flags', g => (g.broken ? 1 : 0) | (g.hot ? 2 : 0) | (g.firm ? 4 : 0) | (g.next ? 8 : 0) | (g.seal ?? 0) << 4, (g, v) => { g.broken = !!(v & 1); g.hot = !!(v & 2); if (g.firm !== undefined || v & 4) g.firm = !!(v & 4); g.next = !!(v & 8); g.seal = v >> 4; }), num('maxHp', 1), c('sealT', (g, t, o) => until(g.sealT, t, o), (g, v, t) => { g.sealT = g.seal ? left(v, t) : 0; })];       // next: the next wave goes for it, which is what the sea outside leans by (SeaFlow.news): a page without it works out another way than the server. seal: who is putting it up again, slot + 1, and until when
// Heaps across streets (C-097). Which cells they lie on follows from the middle and the way they face.
const POST = [num('id', 1), num('slot', 1), num('x', Q.pos), num('z', Q.pos), c('dir', o => ang(o.dir), (o, v) => { o.dir = unang(v); }), hp('hp')];
// Crates set down by jeeps (C.36): how much is left in half portions, and the tick they are gone at, which stands still
const BOX = [num('id', 1), num('slot', 1), num('x', Q.pos), num('z', Q.pos), num('until', 1), c('left', o => some(o.left, 2), (o, v) => { o.left = v / 2; })];
// The racks of the supply points (C-312): up or down, and the tick they get there at, which stands still: nothing goes over the wire while they rest
const RACK = [c('rack', o => o.at * 2 + (o.open ? 1 : 0), (o, v) => { o.at = v >> 1; o.open = !!(v & 1); })];
const beam = i => [c('beam' + i, s => ang(s.tower.beams[i].a), (s, v) => { s.tower.beams[i].a = unang(v); if (!i) s.tower.beam = s.tower.beams[0].a; }), c('lamp' + i, s => Math.round(s.tower.beams[i].k * 50) * 2 + (s.tower.beams[i].on ? 1 : 0), (s, v) => { s.tower.beams[i].k = (v >> 1) / 50; s.tower.beams[i].on = !!(v & 1); })];
const HEAD = [
  c('tower', s => some(s.tower.hp, 1), (s, v) => { s.tower.hp = v; }),
  c('phase', s => PHASES.indexOf(s.phase), (s, v) => { s.phase = PHASES[v]; }), c('wave', s => s.wave, (s, v) => { s.wave = v; }),
  c('phaseT', (s, t) => t - Math.round(s.phaseT / DT), (s, v, t) => { s.phaseT = (t - v) * DT; }), c('phaseLen', s => Math.round(s.phaseLen / DT), (s, v) => { s.phaseLen = v * DT; }),
  c('towerMax', s => Math.round(s.tower.maxHp), (s, v) => { s.tower.maxHp = v; }),
  ...beam(0), ...beam(1), c('haste', s => Math.round(s.field.haste * 100), (s, v) => { s.field.haste = v / 100; }),
  // jets and shells (GDD C.30): the clock of each, and what is marked on the ground, for whoever joins while they are on their way. All of it stands still between two calls
  ...Object.keys(SUPPORT.kinds).flatMap(k => [...['ready', 'at', 'end'].map(f => c(k + f, s => s.support[k][f], (s, v) => { s.support[k][f] = v; })), ...['x', 'z'].map(f => c(k + f, s => Math.round(s.support[k][f] * Q.pos), (s, v) => { s.support[k][f] = v / Q.pos; })), c(k + 'dir', s => ang(s.support[k].dir), (s, v) => { s.support[k].dir = unang(v); }), c(k + 'who', s => s.support[k].slot | ARSENALS.indexOf(s.support[k].arsenal) << 5, (s, v) => { s.support[k].slot = v & 31; s.support[k].arsenal = ARSENALS[v >> 5]; })]),
];

// The people outside the wall (GDD C.37), eight 16 m squares to a row; each row is looked at once a second.
const TIDE = Array.from({ length: SeaWire.W }, (_, k) => c('s' + k, o => o[k], (o, v) => { o[k] = v; }));

/* ---------------- tables: rows of integers, sent as changes ---------------- */
export class Table {
  constructor(cols, rows) { if (cols.length > 32) throw new RangeError(`a table of ${cols.length} columns: the mask of a row holds 32`); this.cols = cols; this.w = cols.length; this.rows = rows; this.cur = new Int32Array(this.w * rows); this.old = new Int32Array(this.w * rows); }
  keep() { this.old.set(this.cur); }
  row(r, obj, tick, all = true) { const { cols, w, cur } = this; for (let k = 0, i = r * w; k < w; k++, i++) if (all || !cols[k].slow) cur[i] = cols[k].q(obj, tick, cur[i]); }
  set(r, obj, tick) { const { cols, w, cur } = this; for (let k = 0, i = r * w; k < w; k++, i++) cols[k].s(obj, cur[i], tick); }
  clear(r) { this.cur.fill(0, r * this.w, (r + 1) * this.w); }
  write(o, full) {                                                     // [rows skipped + 1, column mask, differences...]... 0
    const { w, cur, old } = this; let last = -1;
    for (let r = 0; r < this.rows; r++) {
      let mask = 0; const a = r * w; for (let k = 0; k < w; k++) if (cur[a + k] !== (full ? 0 : old[a + k])) mask |= 1 << k;
      if (!mask) continue; o.vu(r - last).vu(mask); last = r; for (let k = 0; k < w; k++) if (mask & 1 << k) o.vs(cur[a + k] - (full ? 0 : old[a + k]));
    }
    o.u8(0);
  }
  read(i, full) {
    const { w, cur } = this; if (full) cur.fill(0); let r = -1;
    for (;;) { const s = i.vu(); if (!s) return; r += s; if (r >= this.rows) throw new RangeError('row'); const mask = i.vu(); for (let k = 0, a = r * w; k < w; k++) if (mask & 1 << k) cur[a + k] += i.vs(); }
  }
  hash(h) { for (let k = 0; k < this.cur.length; k++) h = hash(h, this.cur[k]); return h; }
}

/* ---------------- adaptive binary range coder (carryless, 32 bit) ---------------- */
// Probabilities start from trained priors in every message, so messages stand alone and can be broadcast.
class Coder {
  constructor() { this.p = new Uint16Array(PRIORS.length); this.hint = new Uint8Array(64); }
  start(o) { this.o = o; this.a = 0; this.z = 0xffffffff; this.p.set(PRIORS); return this; }
  bit(ctx, b) {
    const p = this.p[ctx], m = (this.a + ((this.z - this.a) >>> 12) * (p >>> 4)) >>> 0;
    if (b) { this.z = m; this.p[ctx] = p + ((65535 - p) >> 5); } else { this.a = m + 1; this.p[ctx] = p - (p >> 5); }
    while (((this.a ^ this.z) & 0xff000000) === 0) { this.o.u8(this.z >>> 24); this.a = (this.a << 8) >>> 0; this.z = ((this.z << 8) | 255) >>> 0; }
    return b;
  }
  end() { if (this.a > 0) this.o.u8((this.a >>> 24) + 1); }            // the reader sees zeros past the end
}
class Decoder {
  constructor() { this.p = new Uint16Array(PRIORS.length); this.hint = new Uint8Array(64); }
  start(i) { this.i = i; this.a = 0; this.z = 0xffffffff; this.x = 0; this.p.set(PRIORS); for (let k = 0; k < 4; k++) this.x = ((this.x << 8) | this.next()) >>> 0; return this; }
  next() { const i = this.i; return i.n < i.b.length ? i.b[i.n++] : 0; }
  bit(ctx) {
    const p = this.p[ctx], m = (this.a + ((this.z - this.a) >>> 12) * (p >>> 4)) >>> 0, b = this.x <= m ? 1 : 0;
    if (b) { this.z = m; this.p[ctx] = p + ((65535 - p) >> 5); } else { this.a = m + 1; this.p[ctx] = p - (p >> 5); }
    while (((this.a ^ this.z) & 0xff000000) === 0) { this.a = (this.a << 8) >>> 0; this.z = ((this.z << 8) | 255) >>> 0; this.x = ((this.x << 8) | this.next()) >>> 0; }
    return b;
  }
  end() {}
}

/* ---------------- density field ---------------- */
// Levels follow a square root: a thin crowd needs fine steps, a packed one does not.
const maps = new WeakMap();
/** Walkable cells of a map, grouped into tiles of 8 x 8 (32 m). TILES: where in CELLS a tile begins and ends. */
function mapOf(L) {
  let m = maps.get(L); if (m) return m; const CELLS = [], TILES = [];
  const N = L.grid.n, { walk } = (L.base ?? L).grid; for (let tz = 0; tz < N; tz += 8) for (let tx = 0; tx < N; tx += 8) { const from = CELLS.length; for (let j = tz; j < tz + 8; j++) for (let i = tx; i < tx + 8; i++) if (walk[j * N + i]) CELLS.push(j * N + i); if (CELLS.length > from) TILES.push(from, CELLS.length); }
  // and the ground under every house that can fall (C.27), in tiles of its own at the end: they say nothing until somebody walks there
  { const { cellBay, open } = planOf(L), in_ = c => cellBay[c] >= 0 && open[c] && Math.abs(L.cellX(c)) < L.LINE && Math.abs(L.cellZ(c)) < L.LINE; for (let tz = 0; tz < N; tz += 8) for (let tx = 0; tx < N; tx += 8) { const from = CELLS.length; for (let j = tz; j < tz + 8; j++) for (let i = tx; i < tx + 8; i++) if (in_(j * N + i)) CELLS.push(j * N + i); if (CELLS.length > from) TILES.push(from, CELLS.length); } }
  maps.set(L, m = { CELLS, TILES, cells: CELLS.length, tiles: TILES.length / 2 }); return m;
}
const BODIES = Float32Array.from({ length: 256 }, (_, q) => HORDE.cap * (q / Q.level) ** 2), level = n => Math.min(255, Math.round(Math.sqrt(n / HORDE.cap) * Q.level));
const UNARY = 14, C_TILE = 0, C_LAYER = 6, C_ZERO = 14, C_SIGN = C_ZERO + 2 * 3 * 3 * 2, C_MAG = C_SIGN + 2 * 3 * 3, C_RAW = C_MAG + 2 * 2 * 2 * UNARY;
export const CONTEXTS = C_RAW + 8;
const klass = v => (v === 0 ? 0 : v < 30 ? 1 : 2);

/** The same walk over the cells writes and reads: `io.bit` returns the bit either way. n: walkable cells of the map, so base[n + k] are the runners. */
function codeTile(io, from, to, base, next, n) {
  const { hint } = io; hint.fill(0);                    // hint: did the walkers of this cell change
  for (let l = 0; l < 2; l++) {
    const o = l * n; let any = 0; if (next) for (let k = from; k < to; k++) if (next[o + k] !== base[o + k]) { any = 1; break; }
    let full = 0; for (let k = from; k < to; k++) if (base[o + k]) { full = 1; break; }
    if (!io.bit(C_LAYER + l * 2 + full, any)) continue;
    let h1 = 0, h2 = 0, s1 = 0;
    for (let k = from; k < to; k++) {
      const b = base[o + k], kl = klass(b), d = next ? next[o + k] - b : 0, hot = io.bit(C_ZERO + l * 18 + kl * 6 + (h1 + h2) * 2 + (l ? hint[k - from] : 0), d ? 1 : 0);
      if (!l) hint[k - from] = hot; h2 = h1; h1 = hot; if (!hot) continue;
      const up = b === 0 ? 1 : io.bit(C_SIGN + l * 9 + kl * 3 + s1, d > 0 ? 1 : 0); s1 = up ? 1 : 2;
      const cm = C_MAG + (l * 4 + (kl ? 2 : 0) + up) * UNARY; let m = 1; const want = Math.abs(d);
      while (m <= UNARY && io.bit(cm + m - 1, want > m ? 1 : 0)) m++;
      if (m > UNARY) { let v = 0; for (let e = 7; e >= 0; e--) v = v << 1 | io.bit(C_RAW + e, (want - m) >> e & 1); m += v; }
      base[o + k] = up ? b + m : b - m;
    }
  }
}

/* ---------------- events ---------------- */
const EV = { shot: 1, acid: 2, blast: 3, kills: 4, gateHit: 5, offer: 6, json: 7, bore: 8, fall: 9 }, SAME_SLOT = 32, SAME_POS = 64, SAME_W = 128;
export const WEAPONS = ['cannon', 'mg', 'canister', 'rocket', 'rifle', 'pistol', 'gatling', 'gun', 'strike', 'crush', 'acid', 'stomp', 'bazooka', 'drone', 'rubble', 'bomb', 'shell', 'chain', 'missile', 'howitzer', 'sabot', 'bomblet', 'breaker', 'barrage', 'hornet', 'lance', 'carpet', 'hunter', 'airburst', 'plunge'];
const FX = new Set(['shot', 'blast', 'kills', 'gateHit']);             // pure effects: a client that falls behind may miss them
export const isEffect = e => FX.has(e.t);
const enc12 = (v, size) => Math.max(0, Math.min(4095, Math.round((v + size / 2) / size * 4095))), dec12 = (q, size) => q / 4095 * size - size / 2;       // size: of the map, metres
const DRONE = UNITS.wick.ability.drone;                                 // a burst always has as many rounds, so the wire leaves that out
const SIZE = { shot: 9, blast: 5, kills: 7, gateHit: 4, offer: 4 };
const tidy = (k, v) => (typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 100) / 100 : v);
export function writeEvents(o, list, size = 640) {
  let slot = -1, pos = -1, w = -1; o.vu(list.length);
  const at = (x, z) => enc12(x, size) * 4096 + enc12(z, size), put = q => { o.u8(q >>> 16).u8(q >>> 8 & 255).u8(q & 255); pos = q; };
  for (const e of list) {
    const wi = 'w' in e ? WEAPONS.indexOf(e.w) : 0, plain = (SIZE[e.t] === Object.keys(e).length || e.w === 'drone') && wi >= 0 && (e.slot === undefined || (e.slot >= 0 && e.slot < NONE));
    if (e.t === 'shot' && e.w === 'cannon' && e.from !== undefined) { o.u8(EV.bore).u8(slot = e.slot); put(at(e.tx, e.tz)); o.u8(Math.min(255, Math.round(e.from))); w = wi; }
    else if (plain && e.t === 'shot' && e.slot !== undefined) {
      const q = at(e.tx, e.tz), fly = e.ft > 0, f = (e.slot === slot ? SAME_SLOT : 0) | (q === pos ? SAME_POS : 0) | (wi === w && !fly ? SAME_W : 0); o.u8(EV.shot | f);
      if (e.slot !== slot) o.u8(slot = e.slot); if (!(f & SAME_W)) o.u8(wi | (fly ? 128 : 0)); if (!(f & SAME_POS)) put(q); if (fly) o.u8(Math.min(255, Math.round(e.ft * 50))); w = wi;
    } else if (plain && e.t === 'shot' && e.w === 'acid') { o.u8(EV.acid).vu(e.foe); put(at(e.x, e.z)); put(at(e.tx, e.tz)); o.u8(Math.round(e.y * 8)).u8(Math.round(e.ft * 50)); }
    else if (plain && e.t === 'blast') { const q = at(e.x, e.z), f = (q === pos ? SAME_POS : 0) | (wi === w ? SAME_W : 0); o.u8(EV.blast | f); if (wi !== w) o.u8(w = wi); if (q !== pos) put(q); o.u8(Math.min(255, Math.round(e.r * 8))); }
    else if (plain && e.t === 'kills') {
      const q = at(e.x, e.z), f = (e.slot === slot ? SAME_SLOT : 0) | (q === pos ? SAME_POS : 0) | (wi === w ? SAME_W : 0); o.u8(EV.kills | f);
      if (e.slot !== slot) o.u8(slot = e.slot); if (wi !== w) o.u8(w = wi); if (q !== pos) put(q); o.u8(Math.min(255, Math.round(e.r * 8))).vu(Math.max(1, Math.round(e.n * 16)));
    } else if (plain && e.t === 'gateHit') o.u8(EV.gateHit).u8(e.gate).vu(Math.round(e.dmg * 8)).vu(Math.round(e.hp));
    else if (plain && e.t === 'offer') o.u8(EV.offer).u8(e.slot).u8(e.pick);
    else if (e.t === 'foeDie' && 'w' in e && wi >= 0 && FOE_TYPES.includes(e.type)) { o.u8(EV.fall).u8(FOE_TYPES.indexOf(e.type)).u8(wi).u8(e.slot ?? NONE).vu(e.id); put(at(e.x, e.z)); slot = w = -1; }       // a beast: dogs die by the dozen
    else o.u8(EV.json).str(JSON.stringify(e, tidy), 1000);              // rare ones, and any kind the simulation grows later
  }
}
/** `players` supplies what an event leaves out because the snapshot already says it: where the shooter stands. */
export function readEvents(i, players, out, size = 640) {
  let slot = -1, pos = 0, w = 0; const take = () => (pos = i.u8() * 65536 + i.u8() * 256 + i.u8()), X = q => dec12(Math.floor(q / 4096), size), Z = q => dec12(q % 4096, size);
  for (let n = i.vu(); n > 0; n--) {
    const h = i.u8(), f = h & 224;
    switch (h & 31) {
      case EV.shot: { if (!(f & SAME_SLOT)) slot = i.u8(); let fly = false; if (!(f & SAME_W)) { const b = i.u8(); w = b & 127; fly = b > 127; } if (!(f & SAME_POS)) take(); const ft = fly ? i.u8() / 50 : 0, p = players[slot]; if (!p) throw new RangeError('slot'); if (WEAPONS[w] === 'drone') { out.push({ t: 'shot', slot, w: 'drone', tx: X(pos), tz: Z(pos), n: DRONE.rounds }); break; } out.push({ t: 'shot', slot, w: WEAPONS[w], x: p.x, z: p.z, y: p.y, tx: X(pos), tz: Z(pos), ft }); break; }
      case EV.bore: { slot = i.u8(); take(); w = WEAPONS.indexOf('cannon'); const p = players[slot]; if (!p) throw new RangeError('slot'); out.push({ t: 'shot', slot, w: 'cannon', x: p.x, z: p.z, y: p.y, tx: X(pos), tz: Z(pos), ft: 0, from: i.u8() }); break; }
      case EV.acid: { const foe = i.vu(), a = take(), b = take(); out.push({ t: 'shot', foe, w: 'acid', x: X(a), z: Z(a), y: i.u8() / 8, tx: X(b), tz: Z(b), ft: i.u8() / 50 }); break; }
      case EV.blast: if (!(f & SAME_W)) w = i.u8(); if (!(f & SAME_POS)) take(); out.push({ t: 'blast', x: X(pos), z: Z(pos), r: i.u8() / 8, w: WEAPONS[w] }); break;
      case EV.kills: if (!(f & SAME_SLOT)) slot = i.u8(); if (!(f & SAME_W)) w = i.u8(); if (!(f & SAME_POS)) take(); out.push({ t: 'kills', x: X(pos), z: Z(pos), r: i.u8() / 8, n: i.vu() / 16, slot, w: WEAPONS[w] }); break;
      case EV.gateHit: out.push({ t: 'gateHit', gate: i.u8(), dmg: i.vu() / 8, hp: i.vu() }); break;
      case EV.offer: { const s = i.u8(), pick = i.u8(); out.push({ t: 'offer', slot: s, pick, options: (UPGRADES[players[s].kind][pick] ?? []).map(o => o.id) }); break; }
      case EV.fall: { const type = FOE_TYPES[i.u8()], by = WEAPONS[i.u8()], who = i.u8(), id = i.vu(); take(); if (!type || !by) throw new RangeError('fall'); slot = w = -1; out.push({ t: 'foeDie', id, type, x: X(pos), z: Z(pos), slot: who === NONE ? undefined : who, w: by }); break; }
      case EV.json: out.push(JSON.parse(i.str(1100))); break;
      default: throw new RangeError('event');
    }
  }
}

/** What an event leaves behind in the state: the light of a flare (C-322). Whoever joins while one burns does without it, 15 seconds at most. */
export function heed(s, list) {
  if (s.flares.length) s.flares = s.flares.filter(f => f.until > s.tick); for (const e of list) if (e.t === 'flare' && e.until > s.tick && !s.flares.some(f => f.until === e.until && f.slot === e.slot)) { const { slot, x, z, r, until } = e; s.flares.push({ slot, x, z, r, until }); }
}
const SQUARES = new Array(SeaWire.W).fill(0);
/* ---------------- the quantized picture of a match ---------------- */
export class Model {
  /** `shape` is the state of any fresh sim in this city: it tells which statistics exist, how many blocks and gates. */
  constructor(shape, L = layout) {
    this.L = L; this.map = mapOf(L); const CELL_COUNT = this.map.cells, TILE_COUNT = this.map.tiles; this.stats = Object.keys(shape.stats); const st = shape.stats;
    const STAT = this.stats.map(k => (typeof st[k] === 'boolean' ? c(k, o => (o[k] ? 1 : 0), (o, v) => { o[k] = !!v; }) : num(k, 1)));
    this.tables = { head: new Table(HEAD, 1), players: new Table(PLAYER, shape.players.length), foes: new Table(FOE, MAX_FOES), zones: new Table(ZONE, shape.zones.length), gates: new Table(GATE, shape.gates.length), posts: new Table(POST, LINES.post.all), crates: new Table(BOX, CRATE.all), racks: new Table(RACK, shape.depots.length), sea: new Table(TIDE, (this.sea = new SeaWire(L)).rows), stats: new Table(STAT, 1) };
    this.list = Object.values(this.tables); this.names = shape.players.map(() => ''); this.renamed = [];
    this.tick = 0; this.base = new Uint8Array(CELL_COUNT * 2); this.next = new Uint8Array(CELL_COUNT * 2); this.waited = new Uint8Array(TILE_COUNT); this.pickd = new Uint8Array(TILE_COUNT); this.weight = new Float32Array(TILE_COUNT); this.cost = 0.6; this.deferred = 0;
    this.foeRow = new Map(); this.enc = new Coder(); this.dec = new Decoder(); this.tmp = new Writer(4096); this.zero = null; this.foeObj = new Map(); this.postRow = new Map(); this.postObj = new Map(); this.boxRow = new Map(); this.boxObj = new Map();
  }

  /** Server side: take the picture of this step. `all` also refreshes the once-a-second columns. */
  capture(s, all = false) {
    const T = this.tables, t = this.tick = s.tick; for (const x of this.list) x.keep(); all ||= s.phase === 'dawn' || s.phase === 'lost';
    T.head.row(0, s, t); s.players.forEach((p, i) => { T.players.row(i, p, t, all || (t + i) % 10 === 0); });
    this.renamed.length = 0; s.players.forEach((p, i) => { if (this.names[i] !== p.name) { this.names[i] = p.name; this.renamed.push(i); } });
    s.zones.forEach((z, i) => T.zones.row(i, z, t)); s.gates.forEach((g, i) => T.gates.row(i, g, t)); s.depots.forEach((o, i) => T.racks.row(i, o, t)); this.#rows(s.posts, this.postRow, T.posts, o => o.id, (r, o) => T.posts.row(r, o, t)); this.#rows(s.crates, this.boxRow, T.crates, o => o.id, (r, o) => T.crates.row(r, o, t)); if (all || t % 5 === 0) T.stats.row(0, s.stats, t); for (let r = 0; r < T.sea.rows; r++) if (all || (t + r) % SEA.steps === 0) T.sea.row(r, this.sea.take(r, s.field.sea), t);
    this.#rows(s.foes, this.foeRow, T.foes, f => f.id, (r, f, fresh) => { if (fresh || !FOES[f.type].soft || (t + f.id) % 2) T.foes.row(r, f, t); });       // dogs, of which there are many, every other step
    const { next } = this, { CELLS, cells: CELL_COUNT } = this.map, { walkers: W, runners: R } = s.field; for (let k = 0; k < CELL_COUNT; k++) { const w = W[CELLS[k]], r = R[CELLS[k]]; next[k] = w > 0 ? level(w) : 0; next[CELL_COUNT + k] = r > 0 ? level(r) : 0; }
  }
  /** Gives every listed object a row for as long as it lives. */
  #rows(list, map, table, key, put) {
    const live = new Set(list.map(key)); for (const [k, r] of map) if (!live.has(k)) { table.clear(r); map.delete(k); }
    if (!list.length) return; const used = new Set(map.values()); let r = 0;
    for (const o of list) { const k = key(o); let at = map.get(k), fresh = false; if (at === undefined) { while (used.has(r)) r++; if (r >= table.rows) continue; at = r; used.add(r); map.set(k, r); fresh = true; } put(at, o, fresh); }
  }

  /**
   * The difference to the previous frame. `budget` caps its bytes, roughly: when more of the field has changed, the tiles that
   * matter most go now (most changed, longest waited) and the rest a few frames later.
   */
  writeDelta(o, budget = 1700) {
    const start = o.n;
    o.vu(this.tick); for (const t of this.list) t.write(o, false);
    o.vu(this.renamed.length); for (const i of this.renamed) o.u8(i).str(this.names[i]);
    const { base, next, waited, pickd, weight } = this, { TILES, cells: N, tiles: TILE_COUNT } = this.map, cand = []; let total = 0;
    for (let t = 0; t < TILE_COUNT; t++) {
      // Differences of one level can wait for the tile's own turn, twice a second; they would be a third of the traffic.
      const turn = (this.tick + t) % 5 === 0; let n = 0, e = 0; for (let k = TILES[t * 2]; k < TILES[t * 2 + 1]; k++) for (const q of [k, k + N]) { const d = next[q] - base[q]; if (!d) continue; if (!turn && (d === 1 || d === -1) && next[q] && base[q]) continue; n++; e += d < 0 ? -d : d; }
      pickd[t] = 0; if (!n) { waited[t] = 0; continue; } waited[t] = Math.min(250, waited[t] + 1); weight[t] = e * waited[t]; pickd[t] = 1; total += n; cand.push(t, n);
    }
    this.deferred = 0; budget = Math.max(300, budget - (o.n - start));
    if (total * this.cost > budget) { const by = []; for (let k = 0; k < cand.length; k += 2) by.push([cand[k], cand[k + 1]]); by.sort((a, b) => weight[b[0]] - weight[a[0]]); let sum = 0; for (const [t, n] of by) { if (sum * this.cost > budget) { pickd[t] = 0; this.deferred++; } else sum += n; } total = sum; }
    const from = o.n, z = this.enc.start(o); this.#tiles(z, t => pickd[t], next); z.end();
    if (total > 100) this.cost = this.cost * 0.95 + (o.n - from) / total * 0.05;
    for (let t = 0; t < TILE_COUNT; t++) if (pickd[t]) waited[t] = 0;
  }
  /** After a jump in time: nothing left to send in pieces. Every client needs a full picture next. */
  settle() { this.base.set(this.next); this.waited.fill(0); }
  /** Everything, for whoever has nothing. Matches what the others hold after the same frame. */
  writeFull(o) {
    const { TILES, cells: CELL_COUNT } = this.map; o.vu(this.tick); for (const t of this.list) t.write(o, true); o.vu(this.names.length); this.names.forEach((s, i) => o.u8(i).str(s));
    const zero = this.zero ??= new Uint8Array(CELL_COUNT * 2); zero.fill(0); const z = this.enc.start(o), b = this.base; this.#tiles(z, t => { for (let k = TILES[t * 2]; k < TILES[t * 2 + 1]; k++) if (b[k] || b[k + CELL_COUNT]) return 1; return 0; }, b, zero); z.end();
  }
  #tiles(io, wants, next, base = this.base) {
    const { TILES, cells: CELL_COUNT, tiles: TILE_COUNT } = this.map; let last = 0; for (let t = 0; t < TILE_COUNT; t++) {
      const a = TILES[t * 2], b = TILES[t * 2 + 1]; let full = 0; for (let k = a; k < b; k++) if (base[k] || base[k + CELL_COUNT]) { full = 1; break; }
      last = io.bit(C_TILE + full * 2 + last, next ? wants(t) : 0); if (last) codeTile(io, a, b, base, next, CELL_COUNT);
    }
  }
  /** Client side. Reads either form; throws on nonsense, after which only a full picture helps. */
  read(i, full) {
    this.tick = i.vu(); for (const t of this.list) t.read(i, full);
    for (let n = i.vu(); n > 0; n--) { const s = i.u8(); this.names[s] = i.str(); }
    if (full) this.base.fill(0); const d = this.dec.start(i); this.#tiles(d, null, null);
  }
  checksum() { let h = 2166136261; for (const t of this.list) h = t.hash(h); const b = this.base; for (let k = 0; k < b.length; k++) h = hash(h, b[k]); return h; }

  /** Client side: write the picture into a state shaped like the sim's, keeping its objects. */
  apply(s) {
    const T = this.tables, t = s.tick = this.tick; s.time = t * DT; T.head.set(0, s, t);
    s.players.forEach((p, i) => { T.players.set(i, p, t); p.name = this.names[i]; }); s.zones.forEach((z, i) => T.zones.set(i, z, t)); s.gates.forEach((g, i) => T.gates.set(i, g, t)); s.depots.forEach((o, i) => T.racks.set(i, o, t)); T.stats.set(0, s.stats, t);
    this.#objects(T.foes, 7, this.foeObj, s.foes, t, () => ({ id: 0, type: '', x: 0, z: 0, ry: 0, hp: 0, maxHp: 0, state: 'walk', hitT: 0, gate: 0, t: 0 }), (r, f) => { T.foes.cols[8].s(f, T.foes.cur[r * T.foes.w + 8]); });   // the type first: another column asks for it
    this.#objects(T.posts, 0, this.postObj, s.posts, t, () => ({ id: 0, slot: 0, x: 0, z: 0, dir: 0, hp: 0, maxHp: LINES.post.hp, cells: null })); for (const o of s.posts) o.cells ??= across(this.L, this.L.cellOf(o.x, o.z), o.dir) ?? [];
    this.#objects(T.crates, 0, this.boxObj, s.crates, t, () => ({ id: 0, slot: 0, x: 0, z: 0, left: 0, until: 0 }));
    derive(s, this.L);
    const { base } = this, { CELLS, cells: CELL_COUNT } = this.map, { walkers: W, runners: R } = s.field; for (let k = 0; k < CELL_COUNT; k++) { const at = CELLS[k]; W[at] = BODIES[base[k]]; R[at] = BODIES[base[CELL_COUNT + k]]; }
    for (let r = 0; r < T.sea.rows; r++) { T.sea.set(r, SQUARES, t); this.sea.give(r, SQUARES); } this.sea.show(s.field);
  }
  #objects(table, idCol, map, list, tick, make, first) {
    const rows = []; for (let r = 0; r < table.rows; r++) { const id = table.cur[r * table.w + idCol]; if (id > 0) rows.push([id, r]); }
    rows.sort((a, b) => a[0] - b[0]); const live = new Set(rows.map(a => a[0])); for (const k of map.keys()) if (!live.has(k)) map.delete(k);
    list.length = 0; for (const [id, r] of rows) { let o = map.get(id); if (!o) map.set(id, o = make()); first?.(r, o); for (let k = 0; k < table.w; k++) table.cols[k].s(o, table.cur[r * table.w + k], tick); list.push(o); }
  }
}
/** Field names of a player the wire carries, so a test can notice when the simulation grows a new one. */
export const PLAYER_KEYS = ['slot', 'kind', 'arsenal', 'x', 'z', 'y', 'ry', 'aim', 'aimR', 'hp', 'maxHp', 'down', 'respawnT', 'cd', 'heat', 'hot', 'ammo', 'spare', 'belt', 'charges', 'reload', 'beltT', 'gat', 'stance', 'stanceT', 'changing', 'tend', 'supply', 'stamina', 'winded', 'run', 'aimed', 'bot', 'name', 'gate', 'kills', 'score', 'foeDmg', 'elites', 'deaths', 'merit', 'call', 'callT', 'upgrades', 'offer'];
export const FOE_KEYS = ['id', 'type', 'x', 'z', 'ry', 'hp', 'maxHp', 'state', 'hitT', 'gate', 't'];

/* ---------------- client messages ---------------- */
export const cleanName = s => String(s ?? '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]/g, '').trim().slice(0, 16);
export const TOKEN = 16;
/** The byte after the kind: bit 0 a token follows, the bits above it the arsenal (constants.js). */
export function hello({ name = '', kind, arsenal, token = null, city }) { const o = new Writer(96).u8(CLIENT.hello).u32(versionOf(city)).u8(KINDS.includes(kind) ? KINDS.indexOf(kind) : NONE).u8((token ? 1 : 0) | ARSENALS.indexOf(arsenalOf(arsenal)) << 1); if (token) o.raw(token); return o.str(cleanName(name), 64).done(); }
export function readHello(i) { const version = i.u32(), k = i.u8(), f = i.u8(), token = f & 1 ? i.raw(TOKEN).slice() : null; return { version, kind: KINDS[k], arsenal: arsenalOf(ARSENALS[f >> 1]), token, name: cleanName(i.str(64)) }; }
const s8 = v => Math.round(Math.max(-1, Math.min(1, +v || 0)) * 127), CALLS = Object.keys(SUPPORT.kinds), m16 = v => Math.round(Math.max(-1000, Math.min(1000, +v || 0)) * Q.pos), AIM = 90, s16 = v => Math.round(Math.max(-364, Math.min(364, +v || 0)) * AIM);       // rockets reach 350 m
const FORT = ['seal', 'block'], PINGS = 5, PICKS = 3;                   // the tap byte holds three small numbers, one counted in steps of the other two: ping 0 to 4, pick 0 to 2, and which unit or what to build
if (KINDS.length > 8 || PINGS * PICKS * (1 + KINDS.length + FORT.length) > 256) throw new RangeError(`${KINDS.length} kinds of unit: the player table has three bits for them, below those of the arsenal, and the tap byte has to hold them too`);
/** 11 bytes, 12 with a tap (ping, pick, and one of: another kind of unit, a barricade to seal, a street to block), 7 more with a call for jets or shells (bit 128: which, where, which way). seq comes back in snapshots; ack is the last frame the client holds. */
export function input(o, seq, ack, cmd) {
  const u = CALLS.includes(cmd.support?.kind) ? cmd.support : null, extra = Math.max(0, Math.min(PINGS - 1, cmd.ping | 0)) + PINGS * (Math.max(0, Math.min(PICKS - 1, cmd.pick | 0)) + PICKS * (cmd.kind ? KINDS.indexOf(cmd.kind) + 1 : FORT.includes(cmd.fort) ? KINDS.length + 1 + FORT.indexOf(cmd.fort) : 0));
  o.reset().u8(CLIENT.input).u8(seq).u16(ack & 65535).i8(s8(cmd.mx)).i8(s8(cmd.mz)).i16(s16(cmd.ax)).i16(s16(cmd.az)).u8((cmd.ability ? 1 : 0) | (extra ? 2 : 0) | (cmd.run ? 4 : 0) | (cmd.manual ? 8 : 0) | (cmd.wide ? 16 : 0) | (cmd.hold ? 32 : 0) | (cmd.day ? 64 : 0) | (u ? 128 : 0)); if (extra) o.u8(extra); if (u) o.u8(CALLS.indexOf(u.kind)).i16(m16(u.x)).i16(m16(u.z)).u16(ang(+u.dir || 0)); return o.done();
}
export function readInput(i) {
  const seq = i.u8(), ack = i.u16(), cmd = { mx: i.i8() / 127, mz: i.i8() / 127, ax: i.i16() / AIM, az: i.i16() / AIM, ability: false, run: false, manual: false, wide: false, hold: false, day: false, ping: 0, pick: 0, kind: null, support: null, fort: null }, f = i.u8(); cmd.day = !!(f & 64); cmd.hold = !!(f & 32); cmd.ability = !!(f & 1); cmd.run = !!(f & 4); cmd.manual = !!(f & 8); cmd.wide = !!(f & 16);
  if (f & 2) { const e = i.u8(), k = Math.floor(e / PINGS / PICKS) - 1; cmd.ping = e % PINGS; cmd.pick = Math.floor(e / PINGS) % PICKS; cmd.kind = KINDS[k] ?? null; cmd.fort = FORT[k - KINDS.length] ?? null; } if (f & 128) { const kind = CALLS[i.u8()], x = i.i16() / Q.pos, z = i.i16() / Q.pos, dir = unang(i.u16() % Q.ang); if (kind) cmd.support = { kind, x, z, dir }; } const l = Math.hypot(cmd.mx, cmd.mz); if (l > 1) { cmd.mx /= l; cmd.mz /= l; } return { seq, ack, cmd };
}
