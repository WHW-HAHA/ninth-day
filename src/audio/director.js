// From "what happened in the game" to "which sounds, how loud, in which class". src/game/audio.js wraps this for the browser; the check tool and the listening page drive it directly.
import { MIX } from './bank.js';
import { heard } from './mixer.js';

const SIZE = { s: 'blast_s', m: 'blast_m', l: 'blast_l', xl: 'blast_xl', acid: 'acid_hit' }, ALIAS = { salvo: 'rocket', flare: 'rocket' };
const RUIN = { crack: 'ruin_crack', fall: 'ruin_fall', land: 'ruin_land' };
const CALLED = { flare: ['flare', 'other', 0], pass: ['jet_pass', 'blast', 0.7], gun: ['jet_gun', 'blast', 0.5], shell: ['shell_in', 'blast', 0.2] };      // jets and naval guns (GDD C.30): which sound, which class, how far it pushes the rest down
const RELOAD = { wick: ['reload_wick', 1], rain: ['reload_rain', 1], rain_done: ['reload_anvil', 0.86], anvil: ['reload_anvil', 1], owl: ['reload_wick', 0.8] };
const RAPID = new Set(['rifle', 'pistol', 'mg', 'gun', 'hmg']);
/** Every vehicle standing and going, recordings of real ones (C-313): which two sounds, how fast the going one is played at walking pace and at full speed, and when sprinting. Between them they are faded, not only tuned: a standing engine played faster is not a driving one. */
const DRIVES = { anvil: ['drive_anvil_idle', 'drive_anvil_go', 0.84, 1, 1.12], rain: ['drive_rain_idle', 'drive_rain_go', 0.82, 1, 1.13], mule: ['drive_mule_idle', 'drive_mule_go', 0.8, 1, 1.15], herd: ['drive_herd_idle', 'drive_herd_go', 0.84, 1, 1.12], owl: ['drive_owl_hover', 'drive_owl_go', 0.95, 1, 1.05] };

export function createDirector(mix, bank, rand = Math.random) {
  const T = () => mix.now(), next = {}, guns = new Map(), others = new Map(); let lastAlarm = -9, cry = 0, thick = 0, city = null, far = 0; const car = { kind: null, v: 0, run: false, t: -9 };
  const clamp01 = v => Math.max(0, Math.min(1, v || 0));
  /** One vehicle, two loops: v 0..1 of its normal speed fades the standing one out and the going one in (equal power; at three quarters of the speed it is all going). near: loudness and dullness by distance, own ones have none. */
  function wheels(key, kind, v, run, { g = 1, fc = 0, pan = 0, up = 0.35 } = {}) {
    const D = DRIVES[kind], a = Math.min(1, v / 0.75) * Math.PI / 2, idle = Math.cos(a), go = Math.sin(a) * (0.72 + 0.28 * v) * (run ? 1.12 : 1), far = fc ? { fc, filter: true, pan: pan || 0.001 } : {};
    if (idle > 0.03) mix.loop(key + '.idle', D[0], { g: g * idle, rate: 1 + 0.22 * v, up, ...far }); else mix.endLoop(key + '.idle', 0.3);
    if (go > 0.03) mix.loop(key + '.go', D[1], { g: g * go, rate: run ? D[4] : D[2] + (D[3] - D[2]) * v, up, ...far }); else mix.endLoop(key + '.go', 0.3);
  }
  const park = (key, s) => { mix.endLoop(key + '.idle', s); mix.endLoop(key + '.go', s, 0.7); };
  /** Events of rapid weapons come with the network's rhythm; the shots keep their own. */
  const beat = (w, len) => { const t = T(), due = next[w] ?? -9, at = due - t > -0.05 && due - t < 0.12 ? Math.max(0, due - t) : 0; next[w] = t + at + len; return at; };
  const me = {
    shot(w, d = 0, mine = false, pan = 0) {
      if (w === 'blast') return me.blast('m', d, pan); if (w === 'acid_hit') return me.blast('acid', d, pan); w = ALIAS[w] ?? w; const s = bank.get(w); if (!s || s.p.loop) return; const b = s.p.burst, cls = mine ? 'self' : 'other';
      if (w === 'acid') { mix.play(w, { cls: 'other', d, pan }); return; } if (mine && (w === 'cannon' || w === 'canister')) mix.dip(1); else if (mine) mix.dip(0.25);
      if (!b) { mix.play(w, { cls, d, pan }); return; }
      const n = mine ? b.n : Math.max(1, Math.round(b.n * (mix.pad ? 0.6 : 0.8) * (1 - Math.min(0.75, d / 160)))), gap = mine ? b.gap : b.gap * b.n / n; // squads further off are drawn with fewer shots, spread over the same time
      mix.play(w, { cls, d, pan, n, gap, loose: b.loose, at: mine && RAPID.has(w) ? beat(w, b.gap * b.n) : mine ? 0 : rand() * 0.06 });
    },
    /** One round and nothing more: for squads, whose men are drawn shot by shot. The same take as in shot(), with the street behind it cut short: at twelve a second the tails would run into one. */
    round(w, d = 0, mine = false, pan = 0) {
      const s = bank.get(w); if (!s || s.p.loop) return; const v = mix.play(w, { cls: mine ? 'self' : 'other', d, pan }), t = T() + (mine ? 0 : heard(d, s.p.carry).late); if (mine) mix.dip(0.12); const c = s.p.cut ?? [0.06, 0.028]; if (v) v.g.gain.setTargetAtTime(0, t + c[0] * (mine ? 1 : 0.6), c[1] * (mine ? 1 : 0.6));
    },
    /** What somebody called in: 'flare', 'pass' (the pair overhead), 'gun' (its cannon), 'shell' (one coming in, 1.15 s before it lands), 'warn' (the marked ground is near). */
    jets(what, d = 0, pan = 0) { if (what === 'warn') { mix.clear(1); mix.play('alarm', { cls: 'alert', rate: 1.35, k: 0.8 }); return; } const [id, cls, dip] = CALLED[what] ?? []; if (!id) return; mix.play(id, { cls, d, pan }); if (dip) mix.dip(dip * heard(d, 120).g); },
    blast(size = 'm', d = 0, pan = 0) { if (size === 'bomb') { mix.play('blast_l', { cls: 'blast', d, pan, k: 0.9, rate: 1.12 }); mix.dip(0.6 * heard(d, 60).g); return; } const id = SIZE[size] ?? 'blast_m'; mix.play(id, { cls: 'blast', d, pan }); if (size !== 's' && size !== 'acid') mix.dip(heard(d, size === 'xl' ? 90 : 45).g * (size === 'm' ? 0.45 : 1) - MIX.duck.from * 0.3); },
    incoming(d = 0, pan = 0) { if (d >= 70) return; const near = d < 25; if (near) mix.clear(0.65); mix.play('incoming', { cls: near ? 'alert' : 'blast', d, pan, k: near ? 1.5 : 1 }); },
    /** on: spins up (0.3 s), then one unbroken roar; off: runs down (0.5 s). Call again with on=true to move it. id tells several squads apart. */
    gatling(on, d = 0, mine = false, pan = 0, id = mine ? 'me' : 'other') {
      const key = 'gat.' + id, o = guns.get(id);
      if (!on) { if (!o) return; guns.delete(id); mix.endLoop(key, 0.06); if (o.mine) { mix.endLoop(key + '.m', 0.5, 0.2); mix.endLoop(key + '.c', 0.5); } return; }
      if (!mine && !o) { let n = 0, far = null; for (const g of guns.values()) if (!g.mine) { n++; if (!far || g.d > far.d) far = g; } if (n >= mix.caps.gatling) { if (far.d <= d) return; me.gatling(false, 0, false, 0, far.id); } }
      const g = o ?? { id, mine }; g.d = d; guns.set(id, g); const h = mine ? { g: 1, fc: 14000 } : heard(d, bank.get('gatling_fire')?.p.carry), cls = mine ? 'self' : 'other';
      if (mine) { mix.loop(key + '.m', 'gatling_motor', { cls, rate: 1, from: 0.3, up: 0.3 }); mix.loop(key + '.c', 'gatling_cases', { cls, up: 0.4, wait: 0.45 }); }
      mix.loop(key, 'gatling_fire', { cls, g: h.g, fc: h.fc, filter: !mine, pan, up: 0.05, wait: mine ? 0.5 : 0.5 + h.late });
    },
    reload(kind) { const [id, r] = RELOAD[kind] ?? RELOAD.wick; mix.play(id, { rate: r }); },
    empty() { const t = T(); if (t - (next.empty ?? -9) < 0.3) return; next.empty = t; mix.play('empty'); },
    supply(what, full = 0) { mix.play(what === 'done' ? 'supply_done' : 'supply_tick', { cls: 'alert', rate: what === 'done' ? 1 : 1 + 0.5 * Math.max(0, Math.min(1, full)) }); },
    /** The player holds the run key: a squad's boots; a vehicle is driven harder (engine() plays it). */
    sprint(on, kind = 'anvil') { car.run = !!on && !!DRIVES[kind]; if (on && kind === 'wick') mix.loop('feet', 'feet', { up: 0.1 }); else mix.endLoop('feet', 0.12); },
    /** What the player sits in and how fast it goes, 0..1 of its normal speed; every frame will do, and it takes the same time to follow however many frames there are. null, or a kind that is not in DRIVES, ends it. */
    engine(kind, v = 0) { const t = T(), dt = Math.max(0, Math.min(0.1, t - car.t)); car.t = t; const k = DRIVES[kind] ? kind : null; if (k !== car.kind) { park('drive', 0.4); car.v = 0; if (!k) car.run = false; } car.kind = k; if (!k) return; car.v += (clamp01(v) - car.v) * (1 - Math.exp(-dt / 0.2)); wheels('drive', k, car.v, car.run); },
    /** Everybody else's vehicles: [{ id, kind, v, d, pan }], ten times a second is enough. Only the nearest are played (two, on a tablet one), small and dull with distance; [] ends them all. */
    fleet(list) {
      const near = list.filter(q => DRIVES[q.kind]).sort((a, b) => a.d * (others.has(a.id) ? 0.8 : 1) - b.d * (others.has(b.id) ? 0.8 : 1)).slice(0, mix.pad ? 1 : 2);
      for (const [id, kind] of others) if (!near.some(q => q.id === id && q.kind === kind)) { others.delete(id); park('v.' + id, 0.6); }
      for (const q of near) { const h = heard(q.d, bank.get(DRIVES[q.kind][1])?.p.carry); if (h.g < 0.06) { if (others.delete(q.id)) park('v.' + q.id, 0.6); continue; } others.set(q.id, q.kind); wheels('v.' + q.id, q.kind, clamp01(q.v), false, { g: h.g * 0.6, fc: h.fc, pan: q.pan, up: 0.5 }); }
    },
    /** The city itself, quietly: its bed under the weather, and something far off every half minute or so. day: the page's DAY. on = false: fades out. */
    place(id, day = false, on = true, fade = 4) { if (!on || !id) { mix.endLoop('place', fade); city = null; return; } if (city !== id) far = T() + 6 + 8 * rand(); city = id; mix.loop('place', `place_${id}_${day ? 'day' : 'night'}`, { up: fade }); },
    /** 0 = empty streets, 1 = the thick of it. */
    hordeBed(a) {
      if (city && T() > far) { far = T() + 24 + 34 * rand(); mix.play('far_' + city, { cls: 'other', d: 90 + 50 * rand(), pan: rand() * 1.8 - 0.9, k: 0.8 }); }
      thick = Math.max(0, Math.min(1, a || 0)); if (thick < 0.02) { mix.endLoop('horde', 1.2); return; } mix.loop('horde', 'horde', { g: 0.25 + 0.75 * thick ** 0.7, fc: 260 * 10 ** (0.9 * thick), filter: true, rate: 0.92 + 0.12 * thick, up: 1.2 });
      const t = T(); if (thick > 0.25 && t > cry) { if (cry) mix.play('horde_cry', { cls: 'other', d: 12 + 60 * rand(), pan: rand() * 2 - 1, k: 0.55 + 0.45 * thick }); cry = t + (0.5 + 2.4 * rand()) / (0.3 + thick); }
    },
    bossStep(d = 0, pan = 0) { mix.play('boss_step', { cls: 'blast', d, pan }); if (d < 40) mix.dip(0.3); },
    towerHit(d = 0, pan = 0) { mix.play('tower_hit', { cls: 'blast', d, pan }); mix.dip(0.9); },
    roar() { mix.play('boss_roar', { cls: 'alert' }); mix.dip(1); },
    crash(d = 0, pan = 0) { mix.play('crash', { cls: 'blast', d, pan }); mix.dip(0.8 * heard(d, 60).g); },
    /** A house coming down, in three parts: 'crack' (the half second before), 'fall' (floor after floor), 'land' (it hits the street). k: how much of it, 0..1. Only the nearest few are played; twenty houses at once are one rumble. */
    ruin(part, d = 0, pan = 0, k = 1) { const id = RUIN[part], t = T(), gap = part === 'land' ? 0.18 : 0.35; if (!id || t - (next[id] ?? -9) < gap) return; next[id] = t; mix.play(id, { cls: 'blast', d, pan, k, rate: part === 'land' ? 1.12 - 0.2 * k : 1 }); if (part !== 'crack') mix.dip(heard(d, 60).g * k * (part === 'land' ? 0.8 : 0.4)); },
    /** less: a gate about to give, one size under a wave: shorter and quieter, the way jets() warns. */
    alarm(less) { const t = T(); if (t - lastAlarm < 1.5) return; lastAlarm = t; mix.clear(less ? 1 : 1.1); mix.play('alarm', less ? { cls: 'alert', rate: 1.35, k: 0.8 } : { cls: 'alert' }); },
    lightOn() { mix.play('light_on', { cls: 'alert' }); }, /** soft: one fuse, no defeat: quieter, and nothing makes way for it. */ lightOff(soft) { if (!soft) mix.clear(1); mix.play('light_off', { cls: 'alert', k: soft ? 0.45 : 1 }); }, click() { mix.play('click', { cls: 'alert' }); },
    ping(k) { const p = bank.get('ping')?.p.pattern; mix.play('ping', { cls: 'alert', notes: p?.[k] ?? p?.[1] }); },
    dawn() { mix.play('dawn', { cls: 'self' }); }, lost() { mix.play('lost', { cls: 'self' }); mix.dip(1); },
    weather(id, on, fade = 2) { on ? mix.loop('weather', id, { up: fade }) : mix.endLoop('weather', fade); },
    hush() { for (const k of [...guns.keys()]) me.gatling(false, 0, false, 0, k); mix.endLoop('horde', 1); me.sprint(false); me.engine(null); me.fleet([]); },
  };
  return me;
}
