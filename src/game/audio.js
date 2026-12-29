// The sound of the game, for the browser. What it sounds like: assets/params/sound.*.json. How it is made and mixed: src/audio/. How to call it: docs/design/AUDIO.md.
import { SOUNDS, placeSounds } from '../audio/bank.js';
import { effort, pace, rest, takes, tidy } from '../audio/synth.js';
import { arrived, dropRecordings, fetchRecordings, recorded } from '../audio/samples.js';
import { standIn } from '../audio/stand-ins.js';
import { createMixer } from '../audio/mixer.js';
import { createDirector } from '../audio/director.js';
import { DAY } from './day.js';
import { layout as L } from '../shared/layout.js';

const SOON = ['click', 'rain', 'wind', 'rifle', 'gun', 'cannon', 'mg', 'rocket', 'blast_m', 'blast_l', 'alarm'], LATE = ['boss_roar', 'boss_step', 'tower_hit', 'dawn', 'lost', 'flare', 'jet_pass', 'jet_gun', 'shell_in', 'blast_xl']; // the order of baking: what the first minute needs, the rest, what only the end needs
const rank = p => (SOON.includes(p.id) ? SOON.indexOf(p.id) : LATE.includes(p.id) ? 99 : 50);
const EVENTS = ['shot', 'round', 'blast', 'incoming', 'jets', 'gatling', 'reload', 'empty', 'supply', 'rotor', 'sprint', 'hordeBed', 'bossStep', 'towerHit', 'roar', 'crash', 'ruin', 'alarm', 'lightOn', 'lightOff', 'click', 'ping', 'lost', 'engine', 'tower'];

export function createAudio() {
  const keep = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const tier = new URLSearchParams(location.search).get('tier'); let light = tier ? tier === 'low' || tier === 'pad' : matchMedia('(pointer: coarse)').matches;
  let ac = null, mix = null, dir = null, muted = keep('ls.mute') === '1', level = +(keep('ls.vol') ?? 1), born = 0, sky = true, baked = 0, stood = 0, spent = 0, playing = false; if (!(level >= 0 && level <= 1)) level = 1;
  const bank = new Map(), when = {}, sorted = [...SOUNDS, ...placeSounds(L.city, DAY)].filter(p => p.id !== (DAY ? 'rain' : 'wind')).sort((a, b) => rank(a) - rank(b)), vol = () => (muted ? 0 : level * level);

  // The layers are put together once, off-line, while the page loads; it needs no touch and runs on the browser's own audio thread, the page's part of it in slices (synth.js).
  // The recordings come in behind the start screen (samples.js). Whatever is made of them waits for them, everything else goes first; if a match begins without them, or nothing else is left to do, synthetic stand-ins are made and replaced later.
  const ready = (async () => {
    if (!(window.OfflineAudioContext || window.webkitOfflineAudioContext)) return;
    const since = performance.now(), at = k => { when[k] ??= Math.round(performance.now() - since); }, coming = fetchRecordings().then(ok => { at(ok ? 'here' : 'gaveUp'); return ok; }), todo = [...sorted], bare = sorted.filter(recorded);
    while (todo.length) {
      const here = arrived(), makeshift = !here && bare.length > 0 && (playing || todo.every(recorded)), p = makeshift ? bare.shift() : todo.find(q => here || !recorded(q));
      if (!p) { tidy(); if (await coming) continue; break; }
      try { const t = await takes(makeshift ? standIn(p) : p, makeshift ? 2 : light ? (p.length > 0.9 ? 2 : 3) : 9); if (makeshift) stood++; else if (stood && recorded(p) && !bare.includes(p)) stood--; bank.set(p.id, { p, takes: t }); if (!makeshift) baked++; } catch (e) { console.warn('sound', p.id, e); }
      if (!makeshift) todo.splice(todo.indexOf(p), 1); if (p.id === 'rifle') at(makeshift ? 'makeshift' : 'rifle'); if (p.id === 'rain' || p.id === 'wind' || p.id.startsWith('place_')) weather(); await rest();
    }
    at('all'); tidy(); if (!todo.length) dropRecordings();
  })();
  const weather = () => { if (dir && sky) { dir.weather(DAY ? 'wind' : 'rain', true, 2); dir.place(L.city, DAY); } };

  function start() {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    if (!ac) { try { ac = new C({ latencyHint: 'interactive' }); } catch { ac = new C(); } born = performance.now(); mix = createMixer(ac, bank, { pad: light, volume: vol() }); dir = createDirector(mix, bank); weather(); }
    wake();
  }
  const wake = () => { if (!ac) return; if (muted || document.hidden) { if (ac.state === 'running') ac.suspend().catch(() => {}); } else if (ac.state !== 'running' && ac.state !== 'closed') ac.resume().catch(() => {}); };
  /** Nothing is queued on a context that stands still, or it would all go off at once when it wakes. */
  const live = () => ac && !muted && !document.hidden && (ac.state === 'running' || performance.now() - born < 300);

  // Safari only lets sound begin inside a finished touch or click; after a phone call or a trip to another app it has to be asked again
  for (const e of ['touchend', 'pointerup', 'click', 'keydown']) addEventListener(e, () => { if (!ac || ac.state !== 'running') start(); }, { passive: true });
  document.addEventListener('visibilitychange', wake); addEventListener('pagehide', () => ac?.suspend().catch(() => {})); addEventListener('pageshow', wake);

  const api = {
    start, ready, get muted() { return muted; },
    toggle() { muted = !muted; keep('ls.mute', muted ? '1' : '0'); if (mix) mix.volume(vol()); if (muted) setTimeout(wake, 150); else wake(); return muted; },
    /** 0..1, remembered in the browser. Without an argument: tells the present setting. */
    volume(v) { if (v === undefined) return level; level = Math.max(0, Math.min(1, +v || 0)); keep('ls.vol', String(level)); mix?.volume(vol()); return level; },
    /** 'low' and 'pad' use the smaller voice limits. */
    tier(name) { light = name === 'low' || name === 'pad'; mix?.setPad(light); },
    dawn() { if (!ac) return; sky = false; dir.hush(); dir.weather(DAY ? 'wind' : 'rain', false, 6); dir.place(null, DAY, false, 6); if (live()) dir.dawn(); },
    reset() { sky = playing = pace.gentle = true; if (!ac) return; dir.hush(); weather(); },
    /** baked of `of`; stood: how many are still synthetic stand-ins; when: milliseconds after the start the recordings were `here`, the `rifle` was made of them, `all` was done; bake: the page's own thread; mb: finished sounds in memory; loops: what is running. */
    stats: () => ({ baked, of: sorted.length, stood, when: { ...when }, bake: { ...effort }, mb: [...bank.values()].reduce((n, s) => n + s.takes.reduce((m, b) => m + b.length * 4, 0), 0) / 1048576, loops: mix ? [...mix.loops.keys()] : [], scriptMs: spent, state: ac?.state ?? 'none', light, ...(mix ? { nodes: mix.nodes(), now: mix.voices(), ...mix.stats } : {}) }),
  };
  // on/off sounds must be able to end while muted; the rest is simply not played
  const ENDS = { gatling: a => !a[0], rotor: a => !a[0], sprint: a => !a[0], hordeBed: a => !a[0], engine: a => !a[0], tower: a => !(a[0] > 0) };
  for (const name of EVENTS) api[name] = (...a) => { if (!dir || !(live() || ENDS[name]?.(a))) return; const t = performance.now(); try { dir[name](...a); } catch (e) { console.warn('sound', name, e); } spent += performance.now() - t; };
  window.__sound = api;                                                // for tools, like __info
  return api;
}
