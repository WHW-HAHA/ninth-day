// From "what happened in the game" to "which sounds, how loud, in which class". src/game/audio.js wraps this for the browser; the check tool and the listening page drive it directly.
import { MIX } from './bank.js';
import { heard } from './mixer.js';

const SIZE = { s: 'blast_s', m: 'blast_m', l: 'blast_l', xl: 'blast_xl', acid: 'acid_hit' }, ALIAS = { salvo: 'rocket', flare: 'rocket' };
const RUIN = { crack: 'ruin_crack', fall: 'ruin_fall', land: 'ruin_land' };
const CALLED = { flare: ['flare', 'other', 0], pass: ['jet_pass', 'blast', 0.7], gun: ['jet_gun', 'blast', 0.5], shell: ['shell_in', 'blast', 0.2] };      // jets and naval guns (GDD C.30): which sound, which class, how far it pushes the rest down
const RELOAD = { wick: ['reload_wick', 1], rain: ['reload_rain', 1], rain_done: ['reload_anvil', 0.86], anvil: ['reload_anvil', 1], owl: ['reload_wick', 0.8] };
const RAPID = new Set(['rifle', 'pistol', 'mg', 'gun', 'hmg']);
const DRIVES = { mule: { id: 'engine_mule', idle: 0.62, top: 1.02, run: 1.2, soft: 0.42 }, herd: { id: 'engine_herd', idle: 0.7, top: 1, run: 1.13, soft: 0.5 } };      // the vehicles with an engine of their own: speed of the recording standing, driving, sprinting; how loud it is standing

export function createDirector(mix, bank, rand = Math.random) {
  const T = () => mix.now(), next = {}, guns = new Map(); let lastAlarm = -9, cry = 0, thick = 0, city = null, far = 0, wired = false; const car = { kind: null, v: 0, run: false, t: -9 }, hum = { on: false, hp: 1, near: 1, next: 0, back: 0, low: 1, sag: 1, fresh: false };
  /** The player's own vehicle, one loop: how fast and how loud follows how it drives. */
  function drive() { const D = DRIVES[car.kind]; if (!D) { mix.endLoop('drive', 0.5, 0.5); return; } mix.loop('drive', D.id, { g: D.soft + (1 - D.soft) * car.v ** 0.8, rate: car.run ? D.run : D.idle + (D.top - D.idle) * car.v, from: D.idle, up: 0.7 }); }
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
    rotor(on, near = 1) { on && near > 0.02 ? mix.loop('rotor', 'rotor', { g: near, rate: me.rush === 'owl' ? 1.18 : 1, from: 0.7, up: 0.8 }) : mix.endLoop('rotor', 0.8, 0.5); },
    sprint(on, kind = 'anvil') {
      if (DRIVES[kind] || (!on && DRIVES[car.kind])) { car.run = on; if (!wired) { car.kind = on ? kind : null; car.v = 1; } drive(); if (DRIVES[kind]) { me.rush = null; mix.endLoop('engine', 0.6, 0.6); mix.endLoop('feet', 0.12); return; } }
      me.rush = on ? kind : null; const id = kind === 'wick' ? 'feet' : 'engine', other = id === 'feet' ? 'engine' : 'feet'; if (!on) { mix.endLoop('engine', 0.6, 0.6); mix.endLoop('feet', 0.12); return; }
      mix.endLoop(other, 0.2); if (kind !== 'owl') mix.loop(id, id, { rate: id === 'feet' ? 1 : kind === 'rain' ? 1.45 : 1.15, from: id === 'feet' ? 1 : 0.65, up: id === 'feet' ? 0.1 : 0.9 });
    },
    /** What the player sits in and how fast it goes, 0..1 of its normal speed; every frame will do, and it takes the same time to follow however many frames there are. Kinds without an engine of their own (DRIVES) end it. */
    engine(kind, v = 0) { wired = true; const t = T(), dt = Math.max(0, Math.min(0.1, t - car.t)); car.t = t; const k = DRIVES[kind] ? kind : null; if (k !== car.kind) { mix.endLoop('drive', 0.4, 0.5); car.v = 0; if (!k) car.run = false; } if (!k && !car.kind) return; car.kind = k; car.v += (Math.max(0, Math.min(1, v || 0)) - car.v) * (1 - Math.exp(-dt / 0.13)); drive(); },
    /**
     * The Silence Spire (C-107; since C-118 the current of a switchyard, a recording: nothing low in it, because the low chord belongs to the monoliths, WORLD.md). hp 0..1, d metres to it; call it all the time, ten times a second is enough. Whole: even, forgotten after a few seconds. From three quarters down it drops out for a moment, more often and longer the less is left, sags a little in pitch and gets duller. At 0 it runs down in half a second and is gone.
     * While it is out, what it keeps away leaks in: the hum of the monoliths, faint at first, plain when the tower is nearly gone. Only in those gaps.
     * Both lie in the background class, so guns and explosions push them down like the rain.
     */
    tower(hp = 1, d = 0) {
      const t = T(), H = hum; H.hp = Math.max(0, Math.min(1, hp || 0)); if (H.hp <= 0) { if (H.on) mix.endLoop('hum', 0.5, 0.45); mix.endLoop('leak', 0.6); H.on = H.fresh = false; return; } H.near = 0.55 + 0.45 * heard(d, 90).g; const ill = Math.max(0, Math.min(1, (0.78 - H.hp) / 0.7));
      if (!H.on) { H.on = true; H.next = t; H.back = 0; H.low = H.sag = 1; }
      if (ill > 0) { if (H.back && t >= H.back) { H.low = 1; H.back = 0; H.sag = 1 - 0.05 * ill * rand(); H.next = t + (0.35 + rand()) * (4.2 - 3.6 * ill); } else if (!H.back && t >= H.next) { H.low = 0.55 - 0.53 * ill * (0.6 + 0.4 * rand()); H.back = t + 0.08 + (0.1 + 1.2 * ill) * (0.3 + 0.7 * rand()); H.sag = 1 - 0.09 * ill; } } else { H.low = H.sag = 1; H.back = 0; H.next = t + 1; }
      const o = mix.loop('hum', 'tower_hum', { g: H.near * H.low * (1 - 0.45 * ill), rate: H.sag, fc: 7000 - 4200 * ill, filter: true, up: H.fresh ? 0.12 : 4 }); if (o && !H.fresh && t >= o.ramp) H.fresh = true;
      if (ill > 0) mix.loop('leak', 'monolith_hum', { g: H.back ? 0.2 + 0.8 * ill : 0, up: 0.36 }); else mix.endLoop('leak', 1);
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
    dawn() { mix.play('dawn', { cls: 'self' }); }, lost() { me.tower(0); mix.play('lost', { cls: 'self' }); mix.dip(1); },
    weather(id, on, fade = 2) { on ? mix.loop('weather', id, { up: fade }) : mix.endLoop('weather', fade); },
    hush() { for (const k of [...guns.keys()]) me.gatling(false, 0, false, 0, k); mix.endLoop('rotor', 0.3); mix.endLoop('horde', 1); me.sprint(false); car.kind = null; car.v = 0; mix.endLoop('drive', 0.4, 0.5); },
  };
  return me;
}
