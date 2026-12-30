// 末街: assembles session, city, horde, actors, effects, interface and sound into the page docs/play/index.html.
// ?tier=high|mid|pad|low  ?bots=1 (watch a computer play my seat)  ?seed=  ?t=seconds (skip ahead)  ?slot=  ?name=  ?touch=1  ?lang=en  ?perf=1  ?arsenal=cn|us|ru
import './city.js';                                                     // first: it chooses the map that everything below is built from
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { UNITS, HORDE, MATCH, KINDS, ARSENALS, arsenalOf } from '../shared/constants.js';
import { STYLES } from '../styles.js';
import { M, G, vol, GATE0, C_TOWER } from './look.js';
import { worldSteps, groundY, zoneCirc } from './world.js';
import { createStage, createGovernor, TIERS } from './stage.js';
import { createSeeThrough } from './glass-pass.js';
import { createGlLost, calm } from './gl-lost.js';
import { createFx, MOTE, SMOKE, FLASH } from './fx.js';
import { createActors } from './actors.js';
import { createBeastView, HAS as BEASTS } from './beasts.js';
import { createCues } from './cues.js';
import { createHorde, wallMap, CROWD_X, TIERS as CROWD } from './horde.js';
import { seaMap } from '../sim/sea.js';
import { createGore } from './gore.js';
import { createKillPops } from './kill-pop.js';
import { createHud } from './hud.js';
import { taught } from './teach-line.js';
import { createAmmo } from './ammo.js';
import { createInput } from './input.js';
import { createGoto } from './goto.js';
import { createHold } from './hold.js';
import { createCallIn, HEAVY, KEY as HEAVY_KEY, price, fmt } from './callin.js';
import { createWorks } from './works.js';
import { createWatchUi, watchButton } from './watch-ui.js';
import { createTakeover } from './takeover.js';
import { createSupportAim } from './support-aim.js';
import { createSupportView } from './support-view.js';
import { CALLS } from '../sim/index.js';
import { createAudio } from './audio.js';
import { LocalSession, openSession, lessonFor, lessonDone, lessonAgain, trialFor } from './session.js';
import { createTrialUi, replayButton } from './trial-ui.js';
import { tickModels } from './models.js';
import { T, TIMES, ZH } from './text.js';
import { DAY, SUN } from './day.js';
import { shadowArea } from './shadow-area.js';
import { MOBILE } from './device.js';
import { createPerf } from './perf.js';
import { createBarrel } from './barrel.js';
import { createSightView } from './sight-view.js';
import { createRuins } from './ruin.js';
import { createAsh } from './ash.js';
import { inWreck } from './wrecks.js';
import { createOmen } from './omen.js';
import { createVista } from './vista.js';
import { createDay, repaintRings } from './day-scene.js';
import { ND1, ND1_SKY, ND1_SUN } from './b8-dusk.js';
import { compileAll, enterButton, face, painted, rehearse, unroll, until } from './start.js';
import { loadModels, stats as modelStats } from '../art/baked.js';
import { DT } from '../shared/constants.js';
/** The player's name on this device. A browser may refuse storage (all cookies blocked, storage full): the match must start all the same. */
const savedName = v => { try { return v === undefined ? localStorage.getItem('ls.name') : localStorage.setItem('ls.name', v); } catch { return null; } };

const Q = new URLSearchParams(location.search), MINE = arsenalOf(Q.get('arsenal')) /* whose equipment I fight with */, $ = id => document.getElementById(id), P = STYLES.A.pal, N = L.grid.n, HALF = L.size / 2, C = N * N, TAU = Math.PI * 2;
const DIRECT = Q.get('bots') === '1' || Q.has('t') || Q.get('go') === '1', clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, soft = k => k * k * (3 - 2 * k);
const hash = x => { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); }, breathe = () => new Promise(r => setTimeout(r));
document.documentElement.lang = ZH ? 'zh-CN' : 'en'; document.title = T.title; if (MOBILE) { document.documentElement.classList.add('mob'); $('turn').lastElementChild.textContent = T.turn; } if (DAY) document.body.classList.add('daylight');

let tier = TIERS[Q.get('tier')] ? Q.get('tier') : MOBILE ? 'pad' : 'high'; const forced = TIERS[Q.get('tier')] !== undefined;
const stage = createStage(tier), { scene, camera, rig, renderer, look } = stage; stage.resize(); addEventListener('resize', stage.resize);
const audio = createAudio(); for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => audio.start(), { passive: true });

/* ---------- sky ---------- */
const NIGHT = { bg: '#110d05', fog: '#171104', sky: '#f6fbff', soil: '#434446', hemi: 0.384, sun: '#fafeff', sunK: 0.383, ex: 1.32, fogK: 0.0018 }, DAWN = { bg: '#a9bccb', fog: '#a3b6c6', sky: '#c4d8ea', soil: '#6a665f', hemi: 1.75, sun: '#ffd2a0', sunK: 3.9, ex: 1.12, fogK: 0.0012 };
if (L.free) Object.assign(NIGHT, { bg: '#0b0f15', fog: '#10161f', sky: '#a9b6c6', soil: '#252d3a', hemi: L.city === 'tokyo' ? 1.5 : 1.2, sun: '#c6d2e2', sunK: 0.8, ex: 1.4, fogK: 0.0010 });      // the line above keeps its form, NIGHT = { ... } and one number a name, and src/art/view.js keeps the same numbers (art-check compares them): tools/style-build.mjs, ruin-build.mjs, tokyo-build.mjs and art-check.mjs read the night of Block 8 out of it
scene.background = new THREE.Color(NIGHT.bg); scene.fog = new THREE.FogExp2(NIGHT.fog, NIGHT.fogK); const hemi = new THREE.HemisphereLight(NIGHT.sky, NIGHT.soil, NIGHT.hemi), moon = new THREE.DirectionalLight(NIGHT.sun, NIGHT.sunK); scene.add(hemi, moon);
const MOON = L.free ? [-190, 230, 90] : [170, 230, -120], aim = (x, y, z) => { if (area) area.aim(x, y, z); else moon.position.set(x, y, z); }; let area = null; moon.position.set(...MOON); moon.castShadow = DAY || stage.tier.moon; Object.assign(moon.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 700 }); moon.shadow.mapSize.setScalar(stage.tier.shadow); moon.shadow.bias = -0.0005; moon.shadow.normalBias = 0.12; if (L.free && !DAY) area = shadowArea({ scene, stage, light: moon, dir: moon.position }); renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
if (ND1) { Object.assign(NIGHT, ND1_SKY); MOON.splice(0, 3, ...ND1_SUN); moon.position.set(...MOON); moon.castShadow = false; }      // 第八街区的黄昏（b8-dusk.js，?look=night 退回夜）：主光不投影
const col = [new THREE.Color(), new THREE.Color()], blend = (out, a, b, k) => out.copy(col[0].set(a)).lerp(col[1].set(b), k); let sunUp = false, sunny = null, storm = 0;   // sunny: the daylight scene, only in daylight
function sky(day, gloom) {
  if (vista) gloom *= 1 - 0.75 * vista.k; if (DAY) return sunny.sky(day, gloom, storm);   // from the roof the fires must still show the city
  const k = soft(day); blend(scene.background, NIGHT.bg, DAWN.bg, k); blend(scene.fog.color, NIGHT.fog, DAWN.fog, k); blend(hemi.color, NIGHT.sky, DAWN.sky, k); blend(hemi.groundColor, NIGHT.soil, DAWN.soil, k); hemi.intensity = mix(NIGHT.hemi, DAWN.hemi, k) * (1 - 0.55 * gloom);
  const up = day > 0.42; if (up !== sunUp) { sunUp = up; aim(...(up ? [250, 120, -90] : MOON)); renderer.shadowMap.needsUpdate = true; } moon.color.set(up ? DAWN.sun : NIGHT.sun); moon.intensity = (up ? DAWN.sunK * soft(clamp((day - 0.42) / 0.5, 0, 1)) : NIGHT.sunK * (1 - soft(clamp(day / 0.42, 0, 1)))) * (1 - 0.5 * gloom);
  look.ex.value = mix(NIGHT.ex, DAWN.ex, k) * (1 - 0.15 * gloom); look.day.value = k; look.sat.value = mix(0.92, 1.0, k); G.uDay.value = k; scene.fog.density = mix(NIGHT.fogK, DAWN.fogK, k) * 190 / rig.d; fx.rain.k.value = 0.1 * (1 - 0.8 * rig.map) * (1 - clamp(day * 1.7, 0, 1));
}

/* ---------- match ---------- */
let fx, world, actors, cues, sights, horde, gore = null, hud, input, holding, god = null /* the god view: watch-ui.js */, wish = { wanted: false }, ruins = null, ash = null, omen = null, vista = null, session = null, time = 0, menu = !DIRECT, finish = -1, result = '', mapHeld = false, seenTick = -1, cost = { sim: 0, horde: 0, actors: 0, hud: 0, draw: 0, all: 0 };
const zoneDark = new Uint8Array(C), shut = new Uint8Array(C), pace = new Float32Array(C).fill(1), lamps = []; let cellsDark = '';
const bearing = new Float32Array(C).fill(9);
for (let c = 0; c < C; c++) if (L.grid.walk[c]) { const dx = L.cellX(c) - L.TOWER.x, dz = L.cellZ(c) - L.TOWER.z; if (Math.hypot(dx, dz) < HORDE.beamRange) { bearing[c] = Math.atan2(dx, dz); } }
const NO_PACE = new Float32Array(C), feed = { walkers: null, runners: null, flow: null, camera, events: [], time: 0, height: 1080, shut, zoneDark, pace }, gone = { on: false, walkers: new Float32Array(C), runners: new Float32Array(C) };

/** The crowd asks once about every metre of the map whether a parked car stands there. Only cells near a car need the exact answer. */
function carAt() { const near = new Uint8Array(C); for (const o of world.fleet.list) for (const a of [-2.7, 0, 2.7]) for (const b of [-2.7, 0, 2.7]) { const c = L.cellOf(o.x + a, o.z + b); if (c >= 0) near[c] = 1; } return (x, z) => { const c = L.cellOf(x, z); return c >= 0 && near[c] === 1 && world.fleet.solid(x, z) || inWreck(x, z); }; }
function newHorde() { horde?.dispose(); horde = createHorde({ renderer, scene, materials: M, tier: CROWD[tier] ? tier : 'low', walk: L.grid.walk, land: seaMap(L).land, home: seaMap(L).home, blocked: carAt(), houses: world.outside ? [...L.buildings, ...world.outside] : L.buildings, groundY, speed: { walker: HORDE.walker, runner: HORDE.runner }, cap: HORDE.cap, seed: 7, gore: gore ??= createGore({ renderer, scene, fx, tier }) }); }

/* Lamps: every circuit has a little life of its own. It browns out while its block is being overrun, stutters and dies, or surges back on. */
class Lamp {
  constructor(i) { this.i = i; this.on = true; this.t = -99; }
  turn(on, now) { if (on !== this.on) { this.on = on; this.t = now; } }
  level(now, health = 1) {
    const u = now - this.t, r = hash(Math.floor(now * 17) + this.i * 13.7);
    if (this.on) { if (u < 0.55) return r > 0.62 ? 0.75 : 0.05; if (u < 2) return 1 + 0.95 * Math.exp(-(u - 0.55) * 3.4); return health < 0.6 ? (r > health * 0.75 + 0.5 ? 0.35 : 1) : 1; }
    return u < 1.15 ? (r > u * 0.95 ? 1 - 0.45 * u : 0.03) : 0;
  }
}
function applyWorld(s) {
  s.zones.forEach((z, i) => { lamps[i].turn(!z.dark, time); world.relays[i].userData.setLit(!z.dark); });
  s.gates.forEach((g, i) => { const l = lamps[GATE0 + i]; l.turn(!g.broken, time); l.k = g.hp / g.maxHp > 0.55 ? 1 : 0.6; const st = g.broken ? 'broken' : g.hp / g.maxHp > 0.55 ? 'ok' : 'hurt', u = world.gates[i].userData; if (u.state !== st) { u.setState(st); sunny?.moved(); } });
  const key = s.zones.map(z => +z.dark).join(''); if (key !== cellsDark) { cellsDark = key; for (let c = 0; c < C; c++) { const z = L.grid.zone[c]; zoneDark[c] = L.grid.outside[c] || z === 255 || s.zones[z].dark ? 1 : 0; } }
  shut.fill(0); s.gates.forEach((g, i) => { if (!g.broken) for (const c of L.gateCells[i].wall) shut[c] = 1; }); for (const o of s.posts) for (const c of o.cells) shut[c] = 1;
  for (const p of s.players) if (p.kind === 'anvil' && !p.down) { const i0 = Math.floor((p.x + HALF - 4) / 4), j0 = Math.floor((p.z + HALF - 4) / 4); for (let j = j0; j < j0 + 3; j++) for (let i = i0; i < i0 + 3; i++) if (Math.hypot(i * 4 + 2 - HALF - p.x, j * 4 + 2 - HALF - p.z) < UNITS.anvil.block) shut[j * N + i] = 1; }
  // the crowd slows in the two rays of the lighthouse once they rest, exactly as in the simulation
  pace.fill(1); if (s.phase !== 'lost') for (const r of s.tower.beams) if (r.on) for (let c = 0; c < C; c++) if (bearing[c] < 9) { const d = Math.abs(bearing[c] - r.a) % TAU; if (Math.min(d, TAU - d) < HORDE.beamHalf) pace[c] = HORDE.beam; }
  if (s.phase === 'lull' || (s.phase === 'boss' && s.phaseT < MATCH.hush)) for (let c = 0; c < C; c++) if (L.grid.outside[c]) pace[c] *= HORDE.ebb;   // the tide outside slackens, as in the simulation
  if (ruins) for (const c of ruins.ground.heaps) pace[c] *= L.slow[c];   // and everybody climbs over rubble at the pace of the rules
}
function light(s, dt) {
  if (DAY) { sunny.zones(omen ? omen.air(s.zones) : s.zones, dt, result, time - finish); storm += ((s.phase === 'boss' ? 1 : 0) - storm) * Math.min(1, dt * 0.25); }
  const { power } = world, end = time - finish, day = result === 'dawn' ? clamp(end / 10, 0, 1) : 0, gloom = result === 'lost' ? clamp(end / 3.5, 0, 1) : 0; sky(day, gloom);
  for (let i = 0; i < L.zones.length; i++) { let v = lamps[i].level(time, s.zones[i].light); if (omen) v *= omen.lamp(i); if (day > 0) v *= day > 0.5 + 0.35 * hash(i * 3.3) ? 0 : 1; if (gloom > 0) { const [x0, z0, x1, z1] = L.zones[i].rect, d = Math.hypot((x0 + x1) / 2 - L.TOWER.x, (z0 + z1) / 2 - L.TOWER.z), q = end - 0.6 - d / 110; if (q > 0) v = q < 0.6 && hash(Math.floor(time * 17) + i) > q * 1.6 ? 0.7 : 0; } power.set(i, v); }
  for (let i = 0; i < L.GATES.length; i++) power.set(GATE0 + i, lamps[GATE0 + i].level(time) * lamps[GATE0 + i].k * (gloom > 0.7 || day > 0.7 ? 0 : 1));
  const hp = s.tower.hp / s.tower.maxHp, tw = result === 'lost' ? (end < 1.4 ? (hash(Math.floor(time * 15)) > end * 0.7 ? 0.9 : 0.05) : 0) : (hp < 0.25 && hash(Math.floor(time * 13)) > 0.86 ? 0.4 : 1) * (1 - 0.9 * soft(clamp((day - 0.55) / 0.35, 0, 1))); power.set(C_TOWER, tw); power.flush();
  fx.beams.position.set(...world.beacon); fx.aimBeams(s.tower.beams, tw * (1 - soft(clamp(day * 2, 0, 1))), dt, mix(1, 0.6, rig.map) * (1 - 0.9 * (vista?.k ?? 0)));
}

const inView = (x, z, pad = 1.6) => Math.abs(x - rig.focus.x) < rig.radius * 1.9 * pad && Math.abs(z - rig.focus.z) < rig.radius * 1.4 * pad;
function react(s, list) {
  const me = session.me, u = actors.units[me], dist = (x, z) => Math.hypot(x - u.x, z - u.z); feed.events.length = 0; for (const e of late) { feed.events.push(e); if (e.w) sunny?.kill(e); } late.length = 0; cues.begin(me, time, god?.on ? rig.focus : null); callin.take(list, me); if (!menu) { strikes.take(list, me); works.take(list, me); }
  if (!menu) { if (!god?.on) pops.take(list, me, time); god?.hear(list, s); } horde.brief(list, s.players); for (const e of list) if (!strikeView.event(e, s) && !actors.beasts.event(e, s) && !cues.event(e, s)) switch (e.t) {   // shots, blasts and their sounds: cues.js
    case 'kills': e.type = 'kills'; feed.events.push(e); sunny?.kill(e); break;
    case 'gateHit': if (inView(L.GATES[e.gate].x, L.GATES[e.gate].z)) { const g = L.GATES[e.gate], q = (Math.random() - 0.5) * (g.half * 2 + 4), x = g.x + g.d[0] * 1.6 + g.d[1] * q, z = g.z + g.d[1] * 1.6 + g.d[0] * q; for (let i = 0; i < 4; i++) fx.put(3, x, 1, z, (Math.random() - 0.5) * 7 + g.d[0] * -3, 3 + Math.random() * 5, (Math.random() - 0.5) * 7 + g.d[1] * -3, 0.5, 0.05, 0.05, 1.6, 1, 0.5, -20); fx.put(SMOKE, x, 0.8, z, 0, 1.2, 0, 1.1, 1, 3, 0.10, 0.09, 0.08, 0, 1); } break;
    case 'gateBreak': { fallen.add(e.gate); const g = L.GATES[e.gate], w = g.half + 3; cues.quake(cues.jolt('gateBreak', dist(g.x, g.z))); for (let i = 0; i < 5; i++) { const q = (i / 4 - 0.5) * 2 * w, x = g.x + Math.abs(g.d[1]) * q + g.d[0], z = g.z + Math.abs(g.d[0]) * q + g.d[1]; fx.later(i * 0.07, () => { if (inView(x, z)) fx.boom(x, 0.4, z, 0.8, 12, 0.7); }); for (let k = 0; k < 5; k++) fx.put(SMOKE, x, 1, z, -g.d[0] * (4 + k * 2) + Math.random(), 1.5, -g.d[1] * (4 + k * 2) + Math.random(), 2.6, 2, 7, 0.10, 0.085, 0.07, 0, 1.2); } break; }
    case 'gateRepaired': if (fallen.delete(e.gate) && e.slot === undefined) hud.call('gateRepaired', e); break; // the simulation also sends this for a last touch on an intact one
    case 'zoneDark': audio.lightOff(e.trip); break;      // trip: only a fuse, in the lesson
    case 'zoneLit': { const o = L.zones[e.zone], [x, z] = o.relay; if (time - (litAt[e.zone] ?? -99) < 9) break; litAt[e.zone] = time; hud.call('zoneLit', e); audio.lightOn(); if (DAY) { sunny.cleared(x, z); fx.wave(x, z, 46, 1.6, 0.9, 0.6, 0.2); break; } fx.wave(x, z, 46, 1.6, 1.5, 0.75, 0.2); fx.wave(x, z, 24, 1.1, 1.8, 1, 0.3); fx.light(x, 8, z, 70, 2600, 1, 0.62, 0.25, 1.3); fx.put(FLASH, x, 5, z, 0, 0, 0, 0.9, 6, 13, 2.6, 1.5, 0.5); for (let i = 0; i < 90; i++) { const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * 30; fx.put(MOTE, x + Math.cos(a) * r, 0.3, z + Math.sin(a) * r, 0, 3 + Math.random() * 6, 0, 1.6 + Math.random() * 1.6, 0.22, 0.32, 2.2, 1.15, 0.35, 0, 0.6, r / 34 + Math.random() * 0.3); } break; }
    case 'waveStart': seenFoe.clear(); if (!e.boss) audio.alarm(); if (!e.boss) hud.assault(e.hot, e.wave); break;
    case 'lineLost': { const o = omen?.lost(e.line, s, menu || god?.on ? rig.focus : u); if (o) cues.quake(cues.jolt('lineLost', dist(o.x, o.z))); break; }
    case 'lineBack': omen?.regained(e.line, s, menu || god?.on ? rig.focus : u); break;
    case 'waveEnd': hud.call('waveEnd', e); break;
    case 'callout': hud.call(e.code, e); if (e.code === 'boss' || e.code === 'bossPlaza' || e.code === 'siege' || e.code === 'siegePlaza') { audio.roar(); if (e.code === 'siege') cues.quake(cues.jolt('siege')); } else if (e.code === 'lineLost') audio.lightOff(); else if (e.code !== 'hot') { audio.alarm(e.code === 'gateLow'); if (e.code === 'towerLow') audio.towerHit(); } break;
    case 'foeSpawn': if (e.type !== 'boss' && e.type !== 'siege' && !seenFoe.has(e.type + e.gate)) { seenFoe.add(e.type + e.gate); hud.call(e.type, e); } break;
    case 'foeDie': if (e.type === 'boss') { for (let i = 0; i < 9; i++) fx.later(i * 0.32, () => fx.boom(e.x + (Math.random() - 0.5) * 9, 3 + Math.random() * 4, e.z + (Math.random() - 0.5) * 9, 1.5, 18)); cues.quake(cues.jolt('bossDie')); } else if (inView(e.x, e.z)) fx.boom(e.x, 1, e.z, 0.5, 6, 0.6); break;
    case 'playerDown': if (inView(e.x, e.z)) actors.down(e); if (e.slot === me) { audio.crash(); cues.quake(cues.jolt('playerDown')); } break;
    case 'playerUp': if (inView(e.x, e.z)) actors.up(e); break;
    case 'ping': { const p = s.players[e.slot]; hud.ping(e, p); if (e.kind < 3) fx.wave(e.x, e.z, 14, 1.4, 1.5, 0.3, 0.2); else fx.wave(e.x, e.z, 10, 1.2, 0.82, 0.77, 0.64); if (e.slot === me || p.gate === s.players[me].gate || !p.bot) audio.ping(e.kind); break; }
    case 'offer': if (e.slot === me && !god?.on) audio.click(); break;
    case 'unlock': if (e.done) lessonDone(); hud.call('unlock', e); audio.supply?.('done'); break;
    case 'dawn': case 'lost': conclude(e.t, s); break;
    case 'match': reset(); break;
    case 'net': hud.net(e.status); break;
  }
}
const pops = createKillPops(stage, T.felled); let ammo = null, going = null, callin = null, strikes = null, strikeView = null, works = null, trials = null; const late = [], seenFoe = new Set(), fallen = new Set(), litAt = {};

function reset() { gore?.reset(session?.state?.stats.killed ?? 0); fallen.clear(); for (const k in litAt) delete litAt[k]; actors.reset(); actors.beasts.clear(); hud.clear(); pops.clear(); finish = -1; result = ''; gone.on = false; seenTick = -1; cellsDark = ''; for (const l of lamps) { l.on = true; l.t = time - 99; } renderer.shadowMap.needsUpdate = true; document.body.classList.remove('over', 'done'); snapNext = true; sights?.cut(); audio.reset(); input.reset(); going.reset(); callin.reset(); strikes.reset(); strikeView.reset(); works.reset(); barrel.reset(); cues.reset(); omen?.jump(session?.state?.lines); }
let snapNext = true;
function conclude(kind, s) {
  if (finish >= 0) return; finish = time; result = kind; if (kind === 'dawn') audio.dawn(); else audio.lost();
  hud.clear(); document.body.classList.add('done'); if (!menu) hud.end(kind, s, session.me); if (kind === 'dawn') audio.lightOn();
  if (kind === 'dawn') { gore.still = true; actors.beasts.over(); actors.fall((x, z) => 1 + Math.hypot(x - L.TOWER.x, z - L.TOWER.z) / 60); // whatever still walks falls down as the light reaches it
    gone.on = true; gone.walkers.set(s.field.walkers); gone.runners.set(s.field.runners); for (let c = 0; c < C; c++) { const n = gone.walkers[c] + gone.runners[c]; if (n < 0.3) continue; const x = L.cellX(c), z = L.cellZ(c); fx.later(1 + Math.hypot(x - L.TOWER.x, z - L.TOWER.z) / 45 + Math.random() * 1.5, () => { gone.walkers[c] = gone.runners[c] = 0; late.push({ type: 'kills', x, z, r: 2, n }); }); }
  }
  if (menu) return; const p = s.players[session.me], e = $('end'); e.className = kind === 'dawn' ? 'won' : 'lost'; e.querySelector('h2').textContent = kind === 'dawn' ? T.won : T.lost; e.querySelector('p').textContent = kind === 'dawn' ? T.wonSub : T.lostSub; if (s.teach) { const n = s.teach.did.filter(Boolean).length, q = e.querySelector('p'), o = document.createElement('span'); if (!n && kind === 'dawn') q.textContent = T.teach.none; o.className = 'did'; o.textContent = T.teach.done(n); q.append(o); taught(); } const f = n => Math.round(n).toLocaleString('en-US');
  e.querySelector('.sum').innerHTML = [...(god?.on ? [] : [[f(p.kills * CROWD_X), T.youEnd]]), [f(s.stats.killed * CROWD_X), T.teamEnd], [`${s.zones.filter((z, i) => !z.dark && !s.lines?.[L.zones[i].line]?.lost).length}/${L.zones.length}`, T.litEnd]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join(''); omen?.page(s); const mine = session; setTimeout(() => { if (session === mine && finish >= 0) { document.body.classList.remove('play'); document.body.classList.add('over'); } }, kind === 'dawn' ? 9000 : 4500);
}

/* ---------- one frame ---------- */
/** One heartbeat, p 0..1: a strong knock and a weaker one a quarter later. The red band round the screen follows it when the squad is nearly dead (C-231). */
const knock = p => p < 0 ? 0 : Math.min(1, p * 18) * Math.exp(-7 * p), pulse = p => Math.min(1, 1.4 * Math.max(knock(p), 0.7 * knock(p - 0.25)));
const cmd = () => input.cmd, takeover = createTakeover(), barrel = createBarrel(); let sentAt = 0, blindness = 0;
let lightsDue = false;                                                 // the map of moving lights must be painted again, also when frames in between were not drawn
/** Whom the picture is about, for the house that turns to glass (glass-pass.js): my squad, or nobody while I look at the map, the city or the end of the match. */
const see0 = [], subject = { x: 0, z: 0, y: 0, floor: 0, gait: 'foot', roof: false }; let see = null, seenAs = -1;
function look2(dt, s, cut) {
  const u = actors.units[session.me], away = !u || menu || god?.on || rig.map > 0.25 || vista?.k > 0.05 || Math.abs(u.x - rig.focus.x) > rig.radius * 1.7 || Math.abs(u.z - rig.focus.z) > rig.radius * 1.35; cut ||= seenAs !== session.me; seenAs = session.me;
  if (!away) { const up = u.kind === 'owl' && u.y - u.floor > 3; Object.assign(subject, { x: u.x, z: u.z, y: u.y + 1, floor: up ? u.floor : groundY(u.x, u.z), gait: up ? 'air' : u.kind === 'wick' ? 'foot' : 'car', roof: up && (u.over ?? 0) > 0.5 }); } see.glass.size(renderer.domElement.width, renderer.domElement.height); see.frame(dt, camera.position, away ? null : subject, cut);
}
function frame(dt, draw = true) {
  const t0 = performance.now(); time += dt; session.tick?.(dt); const s = session.state, me = session.me, ev = session.events(), t1 = performance.now(); if (me < 0) return;
  G.uClk.value = time % 1000; tickModels(time);
  if (s.tick !== seenTick) { seenTick = s.tick; applyWorld(s); works.sync(s); actors.sync(actors.beasts.split(s, me), me, time); }
  react(s, ev); const own = s.players[me], u = actors.units[me];
  if (!menu && !own.bot) { const m = actors.me.live ? actors.me : own; going.update(time, s, me, m); callin.update(time, s, me); trials.update(s, me); strikes.update(time, s, me, u); works.update(time, s, me, u); holding.update(time, !own.down); const tapped = input.read(m.x, m.z, own.kind, own.down, false, own.arsenal); if (tapped || time - sentAt > 0.045) { sentAt = time; input.cmd.day = DAY; session.input(input.cmd); } if (actors.me.live) { for (const e of ev) if (e.t === 'shot' && e.slot === me && e.w !== 'pistol' && e.w !== 'bazooka' && e.w !== 'missile' && e.w !== 'drone') barrel.shot(e, input.cmd); const { call, gat, reload } = own; Object.assign(actors.me, { call, gat, reload }); actors.predict(barrel.lead(input.cmd, own, dt), dt, time); } }
  const lent = !menu && own.bot && !session.local && !god?.on; if (!menu && own.bot) input.read(u.x, u.z, own.kind, own.down || !lent, lent);      // lent: online, the computer has my seat until I touch something

  // camera: a little ahead of the unit, towards what the player points at (not what the unit has picked for itself: the picture would sway)
  if (menu) { const a = time * 0.05; rig.wantMap = false; rig.update(dt, (L.free ? L.GATES[1].x : 4) + Math.sin(a) * 26, (L.free ? L.GATES[1].z + 62 : -118) + Math.cos(a * 0.7) * 22, snapNext); }
  else if (!god?.frame(dt, s, mapHeld, u)) { const c = input.cmd, l = Math.hypot(c.ax, c.az), r = clamp((own.bot ? own.aimR : l) * 0.2, 0, 15) * (own.down ? 0 : 1), sx = own.bot ? Math.sin(u.aim) : l > 0.1 ? c.ax / l : 0, sz = own.bot ? Math.cos(u.aim) : l > 0.1 ? c.az / l : 0; rig.wantMap = mapHeld; input.cam.update(dt, u.x + sx * r, u.z + sz * r - (u.kind === 'owl' ? 6 : 0), snapNext); } const cut = snapNext; snapNext = false; const eye = god?.on ? rig.focus : u; vista?.frame(dt, time, menu ? 1 : finish >= 0 ? 2 : 0);
  actors.update(dt, time, s, me, rig.focus, rig.radius, camera); actors.beasts.update(dt, time); for (const q of actors.units) if (q.kind !== 'wick' && q.kind !== 'owl' && q.speed > 0.5) { if (world.fleet.shove(q.x, q.z, UNITS[q.kind].r)) sunny?.moved(); const c = world.market?.crush(q.x, q.z, UNITS[q.kind].r); if (c) sunny.crushed(c); }
  sights.update(dt, s, actors.units, own, actors.me, rig); for (const o of world.relays) if (Math.abs(o.position.x - rig.focus.x) < rig.radius * 2.4 && Math.abs(o.position.z - rig.focus.z) < rig.radius * 2) o.userData.tick(time);   // the stage leaves out the ones off the picture; hiding them here cost them their fixed shadow
  G.uXr.value.set(eye.x, eye.z, eye === u ? 62 : 80, clamp(1 - rig.map * 4, 0, 1) * (DAY ? 1 : 1 - look.day.value) * (eye === u && u.kind === 'owl' ? 1 - (u.over ?? 0) : 1)); if (menu) G.uXr.value.set(rig.focus.x, rig.focus.z, 90, vista ? 0 : 1); if (vista?.k > 0) G.uXr.value.w *= 1 - vista.k; look2(dt, s, cut);
  cues.frame(dt, s, { live: !menu && !own.bot && finish < 0, over: menu || finish >= 0, aimR: actors.me.aimR, point: input.cmd, wants: input.cmd?.ability, wide: !!input.cmd?.wide, sight: sights.sight });
  strikeView.frame(time, dt, s, me, !menu && finish < 0); if (!menu && !god?.on) { callin.frame(fx.guides, u); strikes.frame(fx.guides); works.frame(fx.guides, dt); } omen?.frame(dt, time, s, menu); light(s, dt); ruins.frame(dt, s); ash?.frame(dt, time, eye, menu || finish >= 0, vista.k > 0.4); const ta = performance.now();

  feed.gates = s.gates; feed.next = s.phase === 'lull' || s.phase === 'muster' ? session.sim?.debug.coming?.() : null; feed.walkers = gone.on ? gone.walkers : s.field.walkers; feed.runners = gone.on ? gone.runners : s.field.runners; feed.flow = s.field.flow; feed.drift = s.field.drift; feed.hunted = s.field.hunted; feed.haste = s.field.haste ?? 1; feed.pace = pace; feed.time = time; feed.height = renderer.domElement.height; { const m = clamp((rig.zoom / rig.zmax - 0.5) / 0.5, 0, 1); feed.map = soft(clamp(Math.max(rig.map, rig.zmax > 1.6 ? soft(m) : 0) * 1.5 - 0.5, 0, 1)); }       // the far end of the wheel is the same map as M
  feed.me = me; feed.support = s.support; feed.aim = menu || god?.on || finish >= 0 ? null : own.bot || input.touch ? { x: u.x + Math.sin(u.aim) * own.aimR, z: u.z + Math.cos(u.aim) * own.aimR } : input.aim;      // where the player points and strikes come down nobody is left out of the picture (horde.js, CAP)
  horde.update(dt, feed); const t2 = performance.now();
  fx.far.d = rig.d; const c = fx.rain.c.value, q = clamp(rig.d / 200, 0.5, 3); c.copy(rig.focus); fx.rain.box.value.set(125 * q, 70 * q, 85 * q); fx.rain.len.value = 0.95 * Math.min(q, 1.3); if (fx.update(time, camera, renderer.domElement.height)) lightsDue = true;
  const mood = s.zones[zoneCirc(u.x, u.z)]?.dark && !menu && !god?.on && finish < 0 ? 1 : 0; blindness += (mood - blindness) * Math.min(1, dt * 1.5); look.vg.value = DAY ? mix(mix(0.42, 1.15, blindness), 0.3, rig.map) : mix(mix(0.85, 2.3, blindness), 0.3, Math.max(rig.map, look.day.value)); const struck = clamp(1 - (time - (u.hurt || -9)) / 0.6, 0, 1); look.hurt.value = finish >= 0 || menu || god?.on || own.bot && !DIRECT ? 0 : own.down ? 0.7 + 0.6 * struck : Math.max(0.4 * struck, u.low ? 0.25 + 0.55 * pulse(time * 1.1 % 1) : 0);      // the stronger of the two, never their sum: bitten without end the heartbeat still shows (GD-267). u.low: the same state as the ring at the feet, red below 30 %, off at 35 % (GD-268)
  if (!menu) { hud.update(time, s, me, actors, world.power.power, input); pops.update(time, rig.map > 0.5 || vista?.k > 0.05); ammo.update(time, s, me, actors.units[me]); takeover.frame(input, session, stage, u, lent, own.down || finish >= 0 || s.phase === 'dawn' || s.phase === 'lost'); } const t3 = performance.now();
  if (DAY) { sunny.kick(dt, actors.units, feed, inView, time); sunny.frame(dt); if (draw) sunny.castShadows([actors.root], horde, ruins.casters); }
  area?.follow(); if (draw) { if (lightsDue) { lightsDue = false; fx.paint(renderer); } stage.render(); } const t4 = performance.now();
  cost.sim = session.cost ?? 0; cost.horde = t2 - ta; cost.actors = ta - t1 + (performance.now() - t4); cost.hud = t3 - t2; cost.draw = t4 - t3; cost.all = t4 - t0;
}

/* ---------- quality ---------- */
const setTier = n => { tier = n; stage.setTier(n); audio.tier?.(n); ruins?.quality(n); ash?.quality(n); newHorde(); };
const governor = MOBILE ? createGovernor(() => {                  // smoother edges first, then the crowd and the low tier, resolution last; when the scripts are what is slow, fewer pixels would not help
  const busy = governor.script() > 13; if (stage.samples && !busy) { stage.setSamples(0); return 'aa off'; }
  if (tier !== 'low') { setTier('low'); return 'tier low'; }
  if (stage.scale > 0.75 && !busy) { stage.setScale(stage.scale > 0.9 ? 0.85 : 0.7); return 'scale ' + stage.scale; } return null;
}, 22.2, () => { stage.setScale(1); if (tier !== 'pad') setTier('pad'); stage.setSamples(TIERS.pad.aa); }) : createGovernor(() => {                          // resolution first, then the crowd, then bloom
  if (stage.scale > 0.75) { stage.setScale(stage.scale > 0.9 ? 0.85 : 0.7); return 'scale ' + stage.scale; }
  if (tier !== 'low') { const bloom = stage.bloom.enabled; setTier(tier === 'high' ? 'mid' : 'low'); stage.bloom.enabled = bloom; return 'horde ' + tier; }
  if (stage.bloom.enabled) { stage.bloom.enabled = false; return 'bloom off'; } return null;
}, 21);
function sync() { const g = renderer.getContext(), q = new Uint8Array(4); renderer.setRenderTarget(null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, q); return performance.now(); }
let hold = false;
const lost = createGlLost({ stage, tier: () => tier, session: () => session, menu: () => menu, quiet: () => dispatchEvent(new Event('blur')), async back(lower, step, off) { if (lower && tier !== 'low') setTier(tier === 'high' ? 'mid' : 'low'); else newHorde(); const calmDown = gore.still, out = session.state.foes.length ? () => {} : actors.showcase(rig.focus), away = camera.clone(); away.position.y = 5000; gore.reset(session.state.stats.killed); if (!session.local) react(session.state, calm(session.events())); renderer.shadowMap.needsUpdate = true; const s = compileAll(stage, () => { horde.update(0, { ...feed, walkers: NO_PACE, runners: NO_PACE, events: [], camera: away }); fx.paint(renderer); if (DAY) sunny.castShadows([actors.root], horde, ruins.casters); stage.render(); }); out(); step(0.3); await until(s.ready); if (off()) return; await s.collect(); if (off()) return; step(0.8); await breathe(); sunny?.moved(); lightsDue = snapNext = renderer.shadowMap.needsUpdate = true; frame(0.001); for (let i = 0; i < 16; i++) gore.frame(0.11, time, 0, 0, false); gore.still = calmDown; frame(0.001); } });      // the card was taken away: what lived on it only is made again (gl-lost.js)
/** Average whole-frame time in ms with the GPU forced to finish at both ends. */
window.__bench = n => { hold = true; for (let i = 0; i < 4; i++) frame(1 / 60); const a = sync(); for (let i = 0; i < n; i++) frame(1 / 60); const t = (sync() - a) / n; hold = false; return t; };
/** CPU parts per frame, and the time the GPU needs for the picture alone. */
window.__benchDetail = n => {
  hold = true; const sum = { sim: 0, horde: 0, actors: 0, hud: 0, draw: 0, all: 0 }, worst = [], simMax = []; let calls = 0, tris = 0; for (let i = 0; i < n; i++) { frame(1 / 60); for (const k in sum) sum[k] += cost[k]; worst.push(cost.all); simMax.push(cost.sim); calls += renderer.info.render.calls; tris += renderer.info.render.triangles; } for (const k in sum) sum[k] = +(sum[k] / n).toFixed(3);
  const a = sync(); for (let i = 0; i < n; i++) stage.render(); const drawn = (sync() - a) / n; hold = false; worst.sort((x, y) => x - y); return { cpu: sum, cpuP95: +worst[Math.floor(n * 0.95)].toFixed(2), simStepMax: +Math.max(...simMax).toFixed(2), pictureOnly: +drawn.toFixed(2), calls: Math.round(calls / n), tris: Math.round(tris / n), horde: { ...horde.stats, ms: undefined }, tier, scale: stage.scale, size: [renderer.domElement.width, renderer.domElement.height] };
};
window.__step = (dt = 1 / 30, n = 1, draw = true) => { hold = true; for (let i = 0; i < n; i++) frame(dt, draw && i === n - 1); return info(); }; window.__hold = v => { hold = v; };

function info() { const s = session.state, u = actors.units[session.me]; return { tier, scale: stage.scale, phase: s.phase, wave: s.wave, time: s.time, me: session.me, x: u.x, z: u.z, dark: s.zones.map((z, i) => (z.dark ? i : -1)).filter(i => i >= 0), gates: s.gates.map(g => Math.round(g.hp)), tower: Math.round(s.tower.hp), alive: Math.round(s.stats.alive), horde: horde.stats, foes: s.foes.length, ms: governor.avg(), steps: governor.steps }; }
window.__squad = () => actors.units[session.me].model.userData.soldiers?.map(m => m.root.rotation.y) ?? []; window.__muzzles = () => (actors.units[session.me].model.userData.soldiers ?? []).map(m => { m.muzzle.updateWorldMatrix(true, false); const e = m.muzzle.matrixWorld.elements; return e[13] - groundY(e[12], e[14]); }); window.__info = info; window.__see = () => see; window.__camera = () => camera; window.__units = () => actors.units; window.__at3 = o => { o.updateWorldMatrix(true, false); return Array.from(o.matrixWorld.elements).slice(12, 15); }; window.__cost = () => ({ ...cost, programs: renderer.info.programs.length, calls: renderer.info.render.calls, tris: renderer.info.render.triangles }); window.__census = () => { for (const k in M) M[k].name = k; return stage.census(); }; window.__sim = () => session.sim; window.__stills = () => world.gates.map(o => { const lo = [1e9, 1e9], hi = [-1e9, -1e9], v = o.position.clone(); o.traverse(m => { if (!m.isMesh || !m.visible || !m.parent.visible || m.material.transparent) return; const a = m.geometry.attributes.position; for (let i = 0; i < a.count; i += 3) { v.fromBufferAttribute(a, i); if (m.isSkinnedMesh) m.applyBoneTransform(i, v); v.applyMatrix4(m.matrixWorld); lo[0] = Math.min(lo[0], v.x); lo[1] = Math.min(lo[1], v.z); hi[0] = Math.max(hi[0], v.x); hi[1] = Math.max(hi[1], v.z); } }); return [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2]; }); window.__barrel = () => actors.units[session.me].aim; window.__shaders = () => { const g = renderer.getContext(), all = renderer.info.programs; return { count: all.length, failed: all.filter(p => !g.getProgramParameter(p.program, g.LINK_STATUS)).map(p => p.name + ' ' + g.getProgramInfoLog(p.program)) }; }; window.__crowd = () => horde; window.__ruins = () => ruins; window.__sight = { get view() { return sights; }, show: on => sights.show(on), parts: () => ({ stage, G, ash, omen, vista, vol, fx, renderer, L }) }; window.__view = v => Object.assign(rig, v); // for the test scripts

/** By day the portraits are cut out: a black backdrop that vanishes at night would sit on a sunlit street as a dark halo. */
function blackout(c) { const g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height), p = d.data, r = p[0] + 5, q = p[1] + 5, b = p[2] + 5; for (let i = 0; i < p.length; i += 4) { p[i] = Math.max(0, p[i] - r); p[i + 1] = Math.max(0, p[i + 1] - q); p[i + 2] = Math.max(0, p[i + 2] - b); p[i + 3] = Math.min(255, Math.max(p[i], p[i + 1], p[i + 2]) * 9); } g.putImageData(d, 0, 0); }
/* ---------- pictures of the units for the start screen, taken high above the city with the game's own camera and post ---------- */
async function portraits() {
  const out = {}, cam = new THREE.PerspectiveCamera(26, stage.W / stage.H, 1, 60), pass = stage.composer.passes[0], back = scene.background, keep = [hemi.intensity, moon.intensity, scene.fog.density, look.vg.value], O = new THREE.Vector3(0, 600, 0); cam.layers.enable(1); pass.camera = cam; scene.background = new THREE.Color(0); hemi.intensity = 2.6; moon.intensity = 5; scene.fog.density = 0; look.vg.value = 0; moon.position.set(-120, 230, 160); const sky = hemi.color.clone(); if (DAY) hemi.color.set('#cdbfa6');
  const { anvil, rain, wick, owl, mule, herd, TEAM } = await import('./models.js'), D = { mule: [mule, 15, 1.1, 0.75], herd: [herd, 19, 1.2, 0.75], anvil: [anvil, 19, 1.0, 0.75], rain: [rain, 21, 1.2, 0.8], wick: [wick, 19, 2.3, 0.5], owl: [owl, 23, 0.1, 0.7] };
  for (const a of ARSENALS) for (const k of KINDS) { const [make, d, y, ry] = D[k], m = make(TEAM.me, a); m.position.copy(O); m.rotation.y = ry; if (k === 'owl') { m.userData.setAltitude(0.9); m.userData.spin(0.3); } if (k === 'wick') m.userData.pose(0.4, 'stand'); m.traverse(o => { o.castShadow = false; if (o.isMesh && o.material.isShaderMaterial && k === 'owl') o.visible = false; }); scene.add(m); const s = Math.min(1, stage.W / stage.H / 1.35); cam.position.set(0, O.y + y + Math.sin(0.52) * d / s, Math.cos(0.52) * d / s); cam.lookAt(0, O.y + y, 0); stage.render();
    const c = document.createElement('canvas'), H = renderer.domElement.height, W = Math.min(renderer.domElement.width, H * 4 / 3); c.width = 480; c.height = 360; c.getContext('2d').drawImage(renderer.domElement, (renderer.domElement.width - W) / 2, (H - W * 0.75) / 2, W, W * 0.75, 0, 0, 480, 360); if (DAY) blackout(c); out[`${k}-${a}`] = DAY ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.85); m.removeFromParent(); await breathe(); }
  pass.camera = camera; scene.background = back; [hemi.intensity, moon.intensity, scene.fog.density, look.vg.value] = keep; hemi.color.copy(sky); if (DAY) sunny.placeSun(); else aim(...MOON); return out;
}

/* ---------- start ---------- */
/** Hands everything that stands still to the stage, which then only walks what the camera sees. */
function settle() {
  // A material shared by plain and by instanced meshes makes three look its program up again on every switch, several times a frame. Each sort gets its own copy; the programs are the same ones.
  const twins = new Map(); for (const o of scene.children) if (o.isInstancedMesh) { const k = o.material.uuid + !!o.instanceColor; let m = twins.get(k); if (!m) { m = o.material.clone(); m.onBeforeCompile = o.material.onBeforeCompile; m.customProgramCacheKey = o.material.customProgramCacheKey; m.name = o.material.name; twins.set(k, m); } o.material = m; }
  for (const o of [...scene.children]) if (o.isMesh && !o.isInstancedMesh && !o.matrixAutoUpdate && o.frustumCulled) stage.keep(o);
  world.gates.forEach((o, i) => stage.keep(o, L.GATES[i].half + 16)); for (const o of world.relays) stage.keep(o, 8, true); stage.keep(world.mark, 22);
}
const seed = Q.has('seed') ? +Q.get('seed') : undefined, slot = Q.has('slot') ? +Q.get('slot') : null;
let started = false;                                                     // ?seed and ?t only shape the first match
async function enter(name) {
  const watching = wish.wanted || !!god?.on || !started && Q.get('watch') === '1'; wish.wanted = false;
  const next = await openSession({ name, arsenal: MINE, slot, watch: watching || Q.get('bots') === '1', ...(started ? {} : { seed, skip: +(Q.get('t') ?? 0) }) }); started = true; session?.close(); session = next; menu = false; reset(); applyWorld(session.state); if (DAY) { storm = 0; sunny.jump(session.state.zones); sunny.past(session.state.stats.killed); world.market?.reset(); sunny.moved(); } for (const l of lamps) l.t = time - 99; setBody('play'); god.begin(name, MINE, watching); if (session.me < 0) throw new Error('no seat');
}
const setBody = c => { document.body.className = c + (DAY ? ' daylight' : ''); };
/** Night or day. The two looks share no materials, so the page starts over; everything typed so far is kept. */
function timeSwitch() {
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window: the address carries it */ } };
  for (const k of ['night', 'day']) { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: T.time[TIMES[k]] }), on = (k === 'day') === DAY; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', on); $('time').append(b);
    b.onclick = () => { save('ls.time', k); if (on) return; save('ls.name', $('nick').value.trim()); const q = new URLSearchParams(location.search); q.set('time', k); location.search = q.toString(); }; }
}
async function boot() {
  const marks = window.__load = {}; let t0 = performance.now(); const mark = k => { const n = performance.now(); marks[k] = Math.round(n - t0); t0 = n; };
  const start = $('start'); start.querySelector('h1').textContent = T.title; start.querySelector('p').textContent = T.sub; $('again').textContent = T.again; $('nick').placeholder = T.name; $('nick').value = savedName() ?? ''; $('hint').textContent = lessonFor({}) ? T.teach.keys[MOBILE ? 1 : 0] : MOBILE ? T.touch : T.keys; if (DIRECT) setBody('play'); timeSwitch();
  // the start screen can be used from here on; everything below happens behind it, in pieces (start.js)
  const faces = Object.fromEntries(KINDS.map(k => [k, face(k, MINE)])), button = enterButton($('enter'), T, () => go()), quick = () => DIRECT || button.wanted;
  const open = trialFor({}) && !lessonFor({}); $('plan').textContent = open ? T.trial.plan : T.plan; if (open) { $('where').querySelector('.e').textContent = T.trial.name; replayButton(() => { lessonAgain(); button.press(); }); if (MOBILE) $('hint').textContent = T.trial.touch; } if (!lessonFor({})) $('kinds').innerHTML = HEAVY.map(k => `<figure title="${T.role[k]}"><img alt="" src="${faces[k]}"><figcaption>${T.kind[k]}<span>${open ? T.trial.price : `${T.callin.merit} <b>${fmt(price(k))}</b>`}</span></figcaption></figure>`).join('');
  $('enter').onclick = button.press; wish = watchButton(); $('nick').addEventListener('keydown', e => { if (e.key === 'Enter') button.press(); }); await painted();
  mark('page'); await loadModels(); button.step(0.05); fx = createFx(scene, { dust: stage.tier.dust }); await breathe(); let part = 0; world = await unroll(worldSteps(scene, renderer), () => button.step(0.05 + 0.05 * ++part)); for (let i = 0; i <= C_TOWER; i++) lamps.push(new Lamp(i)); await breathe();
  mark('city'); ruins = stage.ruins = createRuins({ scene, renderer, fx, rig, world, tier, onMoved: () => { if (DAY) sunny?.moved(true); else if (moon.castShadow) stage.fixed.ask(); } }); ash = createAsh({ scene, fx, rig, tier, ground: groundY }); omen = createOmen({ scene, fx, ash, audio }); vista = createVista({ scene, camera, stage }); see = createSeeThrough({ scene, renderer, ground: ruins.ground, roots: see0 });      // reads the city's triangles, so before createActors() lets go of them
  actors = createActors(scene, fx, () => (tier === 'pad' ? 'low' : tier)); see0.push(actors.root); actors.beasts = createBeastView({ scene, fx, rig, actors, audio, dust: () => stage.tier.dust }); cues = createCues({ fx, audio, actors, rig, camera, late, horde: () => horde }); sights = createSightView(scene); if (Q.get('seen') === '1') sights.show(); actors.props.onFall = () => sunny?.moved(); if (DAY) { repaintRings(scene); sunny = createDay({ scene, stage, fx, world, sun: moon, hemi }); } for (const _ of actors.warm(MINE)) await breathe(); button.step(0.5); newHorde(); mark('models'); marks.live = modelStats.live; if (Q.get('faces')) window.__faces = await portraits();   // tools/art-sheet.mjs --faces
  hud = createHud({ stage, input: () => input, on: { sight: () => sights.sight, low: () => tier === 'low', away: () => !!god?.on, click: () => audio.click(), mute: () => audio.toggle(), muted: () => audio.muted, map: () => { mapHeld = !mapHeld; }, call: k => { if (callin.want !== k) callin.press(k); } } }); window.__hud = hud; ammo = createAmmo(stage); input = createInput(stage, { sl: $('sl'), sr: $('sr'), ability: $('ab') }, { hold: () => audio.click?.(), map: v => { mapHeld = v; }, call: i => { if (god?.on) return; const k = HEAVY.find(k => HEAVY_KEY[k] === i + 1), f = CALLS[i - 3]; k ? callin.press(k) : f ? strikes.press(f) : works.press(); } }); holding = createHold(input, $('ab'), () => audio.click?.()); going = createGoto({ nav: input.nav, cam: input.cam, say: k => hud.going(k), shut: () => { mapHeld = false; } }); callin = createCallIn({ faces, input, going, say: (...a) => hud.say(...a), click: () => audio.click(), chime: () => audio.supply?.('done') });
  strikes = createSupportAim({ stage, input, sight: () => sights.sight, say: (...a) => hud.say(...a), click: () => audio.click() }); strikeView = createSupportView({ fx, audio, actors, cues, rig, stage }); window.__strikes = { aim: strikes, view: strikeView }; works = createWorks({ stage, input, fx, near: inView, moved: () => sunny?.moved(), say: (...a) => hud.say(...a), click: () => audio.click(), chime: () => audio.supply?.('done') }); window.__works = works; trials = createTrialUi({ session: () => session, input, say: (...a) => hud.say(...a), click: () => audio.click() }); god = window.__god = createWatchUi({ stage, input, session: () => session, say: (...a) => hud.say(...a), click: () => audio.click() });
  ruins.connect({ sight: () => sights.sight, horde: () => horde, wall: wallMap, nav: () => input.nav, props: actors.props, sunny: () => sunny, audio, cues: () => cues, clock: () => time, fell: (b, n) => god?.fell(b, n), say: t => { if (menu || god?.on) return false; hud.say(input.touch ? t.touch : t.mouse); return true; } }); for (const _ of ruins.rehearse()) await breathe(); mark('ruins');
  // one of every kind of thing stands in the scene while the driver builds the shaders, on its own threads
  const herdAway = BEASTS ? actors.beasts.show(rig.focus) : () => {}, all = actors.showcase(rig.focus), none = { walkers: new Float32Array(C), runners: new Float32Array(C), flow: new Int8Array(C * 2) }, away = camera.clone(); away.position.y = 5000;
  const shaders = compileAll(stage, () => ruins.warm(() => see.warm(() => { horde.update(0, { ...feed, ...none, camera: away }); fx.paint(renderer); if (DAY) sunny.castShadows([actors.root], horde, ruins.casters); stage.render(); }))); settle(); if (DAY) sunny.moved(); mark('compile'); button.step(0.55); await breathe();
  if (DIRECT) await enter(Q.get('name') ?? savedName() ?? T.you); else { session = new LocalSession({ seed: 11, watch: true, slot: 3 }); await rehearse(session.sim, 96, DT, quick, k => button.step(0.55 + 0.25 * k)); }
  for (const _ of see.prepare([L.TOWER, session.state.players[session.me] ?? L.TOWER])) await breathe(); mark('session'); for (const _ of see.prepare([L.TOWER], 1e9)) { if (shaders.ready()) break; await breathe(); } await until(shaders.ready); await shaders.collect(); mark('link'); button.step(0.85);
  // draw every kind of thing once, so that no shader is compiled in the middle of a fight
  frame(1 / 60); await breathe(); renderer.shadowMap.needsUpdate = true; frame(1 / 60); all(); herdAway(); await breathe(); fx.blast(rig.focus.x, rig.focus.z, 4, 'cannon'); fx.tracer(0, 1, 0, 1, 1, 1, 10, 1, 1, 1, 1); frame(1 / 60); await breathe();
  mark('shaders'); if (!forced && !MOBILE) { const probe = () => { let ms = window.__bench(4); for (let i = 0; i < 3 && ms > 7; i++) ms = Math.min(ms, window.__bench(6)); return ms; /* a fast machine is recognised at once */ }; let ms = probe(); if (ms > 10) { tier = tier === 'high' ? 'mid' : 'low'; stage.setTier(tier); newHorde(); frame(1 / 60); ms = probe(); if (ms > 13 && tier === 'mid') { tier = 'low'; stage.setTier(tier); newHorde(); } } }
  mark('probe'); document.body.classList.add('ready');
  async function go() { if ($('enter').disabled) return; $('enter').disabled = true; const name = $('nick').value.trim(); savedName(name); audio.start(); audio.click(); await enter(name || T.you); $('enter').disabled = false; }
  $('again').onclick = () => { const p = session.state.players[session.me]; audio.click(); if (session.local) enter(god.on ? god.name : p.name); else { setBody('play ready'); if (session.state.phase === 'dawn' || session.state.phase === 'lost') return; } };
  let prev = performance.now(), n = 0; const perf = Q.get('perf') === '1' && createPerf(() => ({ cost, tier, scale: stage.scale, samples: stage.samples, steps: governor.steps, size: `${renderer.domElement.width}x${renderer.domElement.height}`, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, load: marks, worker: !!session.worker })), upright = matchMedia('(orientation:portrait)');
  requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); const ms = now - prev; prev = now; if (lost.hold() || hold || (MOBILE && upright.matches && session.local)) return; if (!forced && n > 30) governor.frame(ms, cost.all); /* before drawing: a step down resizes the canvas, which wipes it */ frame(Math.min(0.1, Math.max(0.001, ms / 1000))); if (++n === 5) window.__ready = info(); if (perf) perf(ms); });
  button.ready();                                                        // pressed while still loading: goes in now
}
boot().catch(e => { console.error(e); $('enter').textContent = String(e.message ?? e); throw e; });
