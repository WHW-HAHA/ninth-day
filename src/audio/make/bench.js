// Runs in a headless browser (tools/ambience.mjs): bakes the layers with the game's own synth, plays them through the game's own mixer, hands the samples over. Nothing here ends up in the game.
import { SOUNDS, placeSounds } from '../bank.js';
import { createMixer, heard } from '../mixer.js';
import { createDirector } from '../director.js';
import { battle } from '../battle.js';
import { loudness, measure } from '../measure.js';
import { RATE, effort, rng, takes, tidy } from '../synth.js';
import '../../../docs/play/assets/recordings.js';
import CLIPS from './clips.json';
import { decode } from './clips.js';
import { B, CUES, LAYERS, PERIOD, SCENES } from './scenes.js';

const bank = new Map(), cost = {}, AMB = 0.32, OTHER = 0.4, PRE = 0.8 * 10 ** (4.6 / 20), lin = db => 10 ** (db / 20); let clips, still = false;      // PRE: what lies between a bus and the loudspeaker: the 0.8 before the limiter, the limiter's own make-up, and two loudspeakers instead of one (measured: 4.6 dB)
async function bake(p) { if (bank.has(p.id)) return; const a = effort.script, t = performance.now(), list = await takes(p, 3); bank.set(p.id, { p, takes: list, lufs: 0 }); const m = list.map(b => loudness([b.getChannelData(0)], b.sampleRate)), s = bank.get(p.id); s.lufs = p.loop ? m[0].all : m.reduce((n, x) => n + x.max, 0) / m.length; s.small = measure(list[0]).small - m[0].max; cost[p.id] = { name: p.name, script: effort.script - a, whole: performance.now() - t, kb: list.reduce((n, b) => n + b.length * 4, 0) / 1024, lufs: s.lufs, tablet: s.small }; }
window.boot = async () => { clips = await decode(CLIPS); for (const p of [...LAYERS, ...CUES]) await bake(p); effort.longestOwn = effort.longest; for (const p of [...SOUNDS, ...placeSounds('block8', false)]) await bake(p); tidy(); return { clips, cost, longest: effort.longestOwn }; };

/** Starts (or ends) a scene's beds on a mixer. Loudness is asked for in LUFS; what the loop needs for that is worked out here and reported, so that it can be written down as a plain number later. */
const gains = {}, plan = (key, v, skip = []) => {
  const S = SCENES[key], out = []; for (const [id, at, o = {}] of S.beds) { if (skip.includes(id)) continue; const s = bank.get(id), wide = o.wide, trim = v === 'b' ? lin(B.bed) : 1; let g, fc = o.fc; if (at === 'was') { g = (o.g ?? 1) * (v === 'b' ? B.rain : 1); if (id === 'horde') { g = 0.25 + 0.75 * S.thick ** 0.7; fc = 260 * 10 ** (0.9 * S.thick); } } else g = lin(at - s.lufs) / AMB / PRE * trim; out.push({ id, g: wide ? g * 0.71 : g, fc, pan: o.pan ?? 0, wide }); }
  if (v === 'b') { const [id, at] = S.low; out.push({ id, g: lin(at - bank.get(id).lufs) / AMB / PRE }); } gains[v + '_' + key] = out.map(l => [l.id, +l.g.toFixed(3), l.fc ? Math.round(l.fc) : 0, l.wide ? 2 : 1]); return out;
};
const beds = (mix, list, up) => { for (const l of list) for (const side of l.wide ? [-1, 1] : [0]) still = l.id.startsWith('low_') || l.id === 'amb_ground', mix.loop(l.id + side, l.id, { g: l.g, fc: l.fc ?? 0, filter: !!l.fc, pan: side || l.pan, up }), still = false; };
const keys = list => list.flatMap(l => (l.wide ? [l.id + '-1', l.id + '1'] : [l.id + '0']));
const strike = (mix, v, [, id, at, o = {}]) => { const s = bank.get(id), h = heard(o.d ?? 0, s.p.carry); mix.play(id, { cls: 'other', d: o.d ?? 0, pan: o.pan ?? 0, rate: o.rate ?? 1, k: lin(at + (v === 'b' ? B.cue : 0) - s.lufs) / OTHER / PRE / h.g }); };

const ship = b => { const n = b.length, c = b.numberOfChannels, f = new Float32Array(n * 2); for (let i = 0; i < 2; i++) { const d = b.getChannelData(Math.min(i, c - 1)); for (let k = 0; k < n; k++) f[k * 2 + i] = d[k]; } const u = new Uint8Array(f.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
const cutout = (b, from, n) => { const o = new AudioBuffer({ length: n, numberOfChannels: 2, sampleRate: RATE }); for (let i = 0; i < 2; i++) o.getChannelData(i).set(b.getChannelData(i).subarray(from, from + n)); return o; };

/** One period of a scene that joins up with itself: every loop goes into the period a whole number of times, every period throws the same dice, the second one is kept. */
window.scene = async (key, v, only) => {
  const n = PERIOD * RATE, ctx = new OfflineAudioContext(2, n * 2, RATE); let t = 0, R = rng(11); const mix = createMixer(ctx, bank, { clock: () => t, random: () => (still ? 0 : R()) });      // the held sound begins at its beginning, so that its swell falls on the belt's step and on the boss's foot; the rest begins anywhere
  if (only !== 'cues') beds(mix, plan(key, v), 0.01); if (only !== 'beds') for (const p of [0, 1]) { R = rng(23); for (const c of [...SCENES[key].cues].sort((a, b) => a[0] - b[0])) { t = p * PERIOD + c[0]; strike(mix, v, c); } }
  const t0 = performance.now(), b = cutout(await ctx.startRendering(), n, n); return { pcm: ship(b), ms: performance.now() - t0, gains: gains[v + '_' + key] };
};

/* a whole match in 92 seconds, with the guns, warnings and calls the game makes today */
const PLAN = [['muster', 0], ['assault', 14], ['critical', 36], ['lull', 52], ['boss', 64], ['dawn', 79]], END = 92, X = { muster: 2, assault: 5, critical: 3, lull: 5, boss: 2.5, dawn: 5 };
window.match = async (v, part = 'all') => {
  const ctx = new OfflineAudioContext(2, (END + 0.5) * RATE, RATE), E = [], put = (t, f) => E.push([t, f]); let t = 0; const mix = createMixer(ctx, bank, { clock: () => t, random: (R => () => (still ? 0 : R()))(rng(3)) }), dir = createDirector(mix, bank, rng(5)), MINE = ['rain', 'place_block8_night', 'horde'], bed = part !== 'fight', fight = part !== 'bed'; let was = [];
  if (bed) { put(0, () => { dir.weather('rain', true, 1); dir.place('block8', false, true, 1); }); PLAN.forEach(([key, at], i) => { const to = PLAN[i + 1]?.[1] ?? END; put(at, () => { const list = v === 'now' ? [] : plan(key, v, MINE), now = keys(list); for (const k of was) if (!now.includes(k)) mix.endLoop(k, X[key] * 1.6); beds(mix, list, X[key]); was = now; if (v !== 'now' && key !== 'dawn') { const o = Object.fromEntries(plan(key, v).map(l => [l.id, l.g])); mix.loop('weather', 'rain', { g: o.rain, up: X[key] }); mix.loop('place', 'place_block8_night', { g: o.place_block8_night, up: X[key] }); } }); for (const c of v === 'now' ? [] : SCENES[key].cues) if (c[0] + at + 1 < to && c[0] > 0 && !(key === 'boss' && c[1] === 'boss_step')) put(at + c[0], () => strike(mix, v, c)); });
    let a = 0; for (let k = 0; k < END * 10; k++) put(k / 10, () => { const key = PLAN.findLast(p => p[1] <= k / 10)[0]; a += (SCENES[key].thick - a) * 0.035; if (k / 10 < 79) dir.hordeBed(a); }); }
  if (fight) for (const [from, to, seed, share] of [[18, 36, 7, 0.5], [36, 52, 8, 0.8], [66, 79, 9, 0.7]]) { const R = rng(seed); for (const [at, name, args] of battle(to - from, seed, 'wick')) if (['shot', 'blast', 'incoming', 'gatling', 'reload'].includes(name) && (args[2] === true || name === 'gatling' || R() < share)) put(from + at, () => dir[name](...args)); put(to, () => { for (const k of [...mix.loops.keys()]) if (k.startsWith('gat.')) mix.endLoop(k, 0.06); }); }
  if (fight) { put(14, () => dir.alarm()); put(36, () => dir.alarm(true)); put(38, () => dir.lightOff()); put(64, () => dir.roar()); for (let k = 0; k < 7; k++) put(66 + k * 2, () => dir.bossStep(70 - 7 * k, 0.3)); put(77.5, () => dir.crash(20, 0.2)); }
  put(79, () => { dir.hush(); if (bed) { dir.weather('rain', false, 6); dir.place(null, false, false, 6); if (v !== 'now') mix.loop('after', 'rain', { g: 0.3 * (v === 'b' ? B.rain : 1), up: 5 }); } if (fight) dir.dawn(); });
  // two seconds at a time, as they come due: with every shot of the match laid out beforehand the render is four times slower than the sound itself
  let nodes = 0, k = 0; const Q = E.map((e, i) => [...e, i]).sort((a, b) => a[0] - b[0] || a[2] - b[2]), feed = until => { for (; k < Q.length && Q[k][0] + 0.5 < until; k++) { t = Q[k][0] + 0.5; Q[k][1](); nodes = Math.max(nodes, mix.nodes()); } };
  feed(2); for (let s = 2; s < END; s += 2) ctx.suspend(s).then(() => { feed(s + 2); ctx.resume(); });
  const t0 = performance.now(), b = cutout(await ctx.startRendering(), RATE / 2, END * RATE); return { pcm: ship(b), ms: performance.now() - t0, nodes, dropped: mix.stats.dropped };
};
/** One sound of the game as the loudspeaker gets it, and nothing else: to see whether it stands out from a scene. */
window.alone = async (name, args) => { const ctx = new OfflineAudioContext(2, 3 * RATE, RATE); let t = 0.2; const mix = createMixer(ctx, bank, { clock: () => t, random: rng(3) }), dir = createDirector(mix, bank, rng(5)); dir[name](...args); return { pcm: ship(await ctx.startRendering()) }; };
