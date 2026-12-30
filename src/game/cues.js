// The match tells what happened; this hands it on: to the effects (arms.js), to the ears (docs/design/AUDIO.md) and to the camera shake. main.js only passes events in.
import { layout as L } from '../shared/layout.js';
import { UNITS } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';
import { loadOf, isFull } from '../sim/index.js';
import { SHOCK, DUST } from './fx.js';
import { drawAim } from './aim.js';
import { lineOf, kick, jolt } from './fx-level.js';
import { bomblets, skillLoaded } from '../sim/skills.js';
import { SKILLS } from '../shared/skill-data.js';
import { late as patter, turnOf } from './fx-skills.js';

const { random, hypot, max, min, floor, PI } = Math, clamp = (v, a, b) => min(b, max(a, v)), SHELL = 900, SOUND = { bazooka: 'rocket', missile: 'rocket' };      // weapons that borrow another one's sound
const stored = (() => { const q = new URLSearchParams(location.search).get('shake'); try { return q ? q !== '0' : localStorage.getItem('ls.shake') !== '0'; } catch { return q !== '0'; } })();

/** late: main.js's list of kills to act out on the next frame. horde: () => the crowd (it is rebuilt when the quality changes). */
export function createCues({ fx, audio, actors, rig, camera, late, horde, G = L.TOWER }) {
  let shaking = stored, me = 0, seat = 0, ear = null, u = null, bed = 0, bedT = 0, tick = 0, changing = 0, reload = 0, supply = 0, full = false, load = 1, hot = false, step = null, dryT = 0, pull = false, gatT = 0, carT = 0, magT = -9, t = 0; const palm = camera.position.clone(), v = camera.position.clone(), guns = new Set();
  // every round of a squad cracks by itself; of the others' fewer the further off they are, so that the limit of voices is left to the near ones
  actors.arms.heard = (q, w) => { if (q === u && !ear) audio.round(w, 0, true, 0); else { const d = dist(q.x, q.z); if (d < 220 && random() < (d < 30 ? 0.6 : max(0.12, 0.6 - (d - 30) / 200))) audio.round(w, d, false, pan(q.x, q.z)); } };
  // the drone's little gun has no sound of its own: the pistol's, as if it were some way off, and only half its rounds
  const hum = e => { const q = actors.units[e.slot], own = e.slot === me, d = dist(q.x, q.z) + 38; if (d > 95) return; for (let i = 0; i < 2; i++) fx.later(i * 0.17, () => audio.round('pistol', d, false, own ? 0 : pan(q.x, q.z))); };
  fx.fling = (...a) => horde()?.fling?.(...a); const blast = actors.blast; actors.blast = e => fx.as(e.w, () => blast(e));       // whoever reports an explosion, it is drawn by the line of its weapon (fx-level.js)
  const dist = (x, z) => hypot(x - (ear ?? u).x, z - (ear ?? u).z), pan = (x, z) => { v.set(x, 0, z).project(camera); return clamp(v.z > 1 ? -v.x : v.x, -1, 1); }, shake = k => { if (shaking && k > 0) rig.shake = max(rig.shake, k); };
  const quiet = () => { for (const s of guns) audio.gatling?.(false, 0, s === me, 0, s); guns.clear(); audio.sprint?.(false); audio.hordeBed?.(0); audio.engine?.(null); audio.fleet?.([]); };
  const C = {
    /** Screen shake: on, off, or ask. Remembered in the browser; ?shake=0 turns it off for one visit. */
    shake(on) { if (on !== undefined) { shaking = !!on; try { localStorage.setItem('ls.shake', on ? '1' : '0'); } catch { /* private window */ } } return shaking; }, dist: (x, z) => (u ? dist(x, z) : 0), pan, quake: shake, /** How hard an event shakes, d metres away (fx-level.js). */ jolt,
    /** Before a list of events. where: the ears are at that place instead of at the unit, and no unit is the player's own (the god view, C-100). */
    begin(mine, now, where = null) { seat = mine; ear = where; me = ear ? -1 : mine; t = now; u = actors.units[seat]; if (!shaking) rig.shake = 0; },
    /** One event. True: taken care of, nothing left for main.js to do. */
    event(e, s) {
      switch (e.t) {
        case 'shot': { if (e.w === 'gatling') { actors.shot(e); return true; } if (e.w === 'drone') { actors.shot(e); hum(e); return true; } const own = e.slot === me, d = dist(e.x, e.z); actors.shot(e); if (e.w !== 'rifle' && e.w !== 'pistol') audio.shot(e.w === 'mg' && actors.units[e.slot]?.kind === 'mule' ? 'hmg' : SOUND[e.w] ?? e.w, d, own, own ? 0 : pan(e.x, e.z));       /* a squad is heard round by round, below */ shake(kick(e.w, d, own)); if (e.w === 'rocket') { if (dist(e.tx, e.tz) < 70) fx.later(max(0, e.ft - 0.65), () => audio.incoming?.(dist(e.tx, e.tz), pan(e.tx, e.tz))); } return true; }
        case 'salvo': actors.arms.salvo(e); return true;
        case 'gatling': { const p = s.players[e.slot]; e.on ? guns.add(e.slot) : guns.delete(e.slot); audio.gatling?.(e.on, dist(p.x, p.z), e.slot === me, e.slot === me ? 0 : pan(p.x, p.z), e.slot); return true; }
        case 'blast': { const d = dist(e.x, e.z), size = lineOf(e.w).size, go = () => { actors.blast(e); audio.blast ? audio.blast(size, d, pan(e.x, e.z)) : audio.shot('blast', d); shake(jolt(e.w, d)); };
          if (e.w === 'cannon') fx.later(min(0.25, d / SHELL), go); else go(); if (e.w === 'stomp') { const b = actors.boss, x = b?.x ?? e.x, z = b?.z ?? e.z; if (hypot(x - G.x, z - G.z) < e.r + 22) audio.towerHit?.(d, pan(G.x, G.z)); } return true; }
        case 'kills': if (e.slot === me && (e.w === 'rifle' || e.w === 'pistol' || e.w === 'gatling' || e.w === 'mg' || e.w === 'drone' || e.w === 'gun')) actors.arms.hit(e); if (e.w === 'bomblet') { bomblets(e.x, e.z).forEach((_, k, all) => { const [x, z] = all[turnOf(k, all.length)]; fx.later(patter(k, all.length), () => late.push({ ...e, type: 'kills', x, z, r: SKILLS.rain.cn.r, n: e.n / all.length })); }); return true; }       // one event for six holes
          if (e.w !== 'cannon' || e.slot === undefined) return false; { const q = actors.units[e.slot]; e.type = 'kills'; fx.later(min(0.25, hypot(e.x - q.x, e.z - q.z) / SHELL), () => late.push(e)); return true; }       // the shell needs a moment to get there
        case 'kind': { const q = s.players[e.slot]; if (q.kind !== 'owl') { fx.skirt(q.x, q.z, fx.some(9), 10, 1.6, 1.3); fx.put(SHOCK, q.x, 0.3, q.z, 0, 0, 0, 0.5, 1, 8, 0.36, 0.34, 0.31); } return false; }      // a squad has climbed into something heavy, or out of it
        case 'gateBreak': { const g = L.GATES[e.gate]; audio.crash(dist(g.x, g.z), pan(g.x, g.z)); return false; }
        case 'foeDie': if (e.type === 'boss') audio.crash(dist(e.x, e.z), pan(e.x, e.z)); return false;
      } return false;
    },
    /** Every frame, after the units have moved. live: the player sits in this unit and the match is on. aimR: how far away the unit aims; point: his command, where he points himself; wide: with a thumb. sight: whom somebody can see. */
    frame(dt, s, { live, over, aimR = 0, point = null, wants = false, sight, wide }) {
      const p = s.players[seat]; u = actors.units[seat]; const o = ear ?? u; if (over) { if (tick >= 0) { quiet(); tick = -1; } return; } if (tick < 0) tick = 0;
      if (live && !p.down) drawAim(fx.guides, u, p, s.field, aimR, t, s.foes, sight, wide, point);
      // the crowd as one thick murmur
      if ((bedT -= dt) <= 0) { bedT = 0.1; let n = 0; const W = s.field.walkers, Q = s.field.runners; for (let z = o.z - 60; z <= o.z + 60; z += 4) for (let x = o.x - 60; x <= o.x + 60; x += 4) if (hypot(x - o.x, z - o.z) < 60) { const c = L.cellOf(x, z); if (c >= 0) n += W[c] + Q[c]; } bed += (min(1, n / 400) - bed) * 0.15; audio.hordeBed?.(bed); }
      if ((gatT -= dt) <= 0) { gatT = 0.2; s.players.forEach((q, i) => { const on = q.gat > 0 && !q.down; if (!on && !guns.has(i)) return; on ? guns.add(i) : guns.delete(i); audio.gatling?.(on, dist(q.x, q.z), i === me, i === me ? 0 : pan(q.x, q.z), i); }); }
      if ((carT -= dt) <= 0) { carT = 0.1; const l = []; for (const [i, q] of actors.units.entries()) { if (q.kind === 'wick' || q.rig.downT >= 0 || (q === u && !ear)) continue; const d = dist(q.x, q.z); if (d < 200) l.push({ id: i, kind: q.kind, v: q.speed / unitOf(q.kind, q.sys).speed, d, pan: pan(q.x, q.z) }); } audio.fleet?.(l); }       // everybody else's engines and rotors: the nearest few (C-313)
      const run = !!p.run && !p.down && u.speed > 1 && !ear; audio.sprint?.(run, p.kind); audio.engine?.(ear || p.down ? null : p.kind, u.speed / unitOf(p.kind, p.arsenal).speed);
      // the boss: a footfall every time a leg comes down in its walk
      const b = actors.boss; if (b?.state === 'walk') { const k = floor(((t + b.off) * 1.9 - PI / 2) / PI); if (step !== null && k !== step) { const d = dist(b.x, b.z); audio.bossStep?.(d, pan(b.x, b.z)); shake(jolt('bossStep', d)); if (d < 150) { const p = b.G.userData.hands[k & 1].getWorldPosition(palm), x = p.x, z = p.z; fx.put(SHOCK, x, 0.3, z, 0, 0, 0, 0.6, 1, 7, 0.36, 0.34, 0.31); for (let i = 0; i < 5; i++) { const w = i * 1.257; fx.put(DUST, x + Math.cos(w), 0.5, z + Math.sin(w), Math.cos(w) * 7, 0.7, Math.sin(w) * 7, 1.1, 0.8, 2.6, 0.36, 0.34, 0.31, 0, 2.4); } } } step = k; } else step = null;
      // the player's own hands
      if (p.down || ear) { reload = p.reload; changing = p.changing; supply = 0; load = 1; hot = false; return; }
      if (p.kind === 'wick') { if (p.changing & ~changing && t - magT > 0.5) { magT = t; audio.reload?.('wick'); } changing = p.changing; }
      if (p.kind === 'anvil' && reload > 0.9 && p.reload <= 0.9) audio.reload?.('anvil'); if ((p.kind === 'mule' || p.kind === 'herd') && p.reload > 0 && reload <= 0) audio.reload?.('owl'); if (p.kind === 'rain') { if (p.reload > 0 && reload <= 0) audio.reload?.('rain'); if (p.reload <= 0 && reload > 0) audio.reload?.('rain_done'); } reload = p.reload;
      if (p.kind === 'owl') { if (hot && !p.hot) audio.reload?.('owl'); hot = !!p.hot; }
      const now = loadOf(p), ok = isFull(p); if (p.supply === 1) { if (floor(now * 20) > floor(load * 20) || supply !== 1) audio.supply?.('tick', now); } if (supply === 1 && ok && !full) audio.supply?.('done'); supply = p.supply; load = now; full = ok;
      const U = UNITS[p.kind], none = p.ammo < 1, has = skillLoaded(p), spent = has === null ? (p.kind === 'rain' ? none || p.reload > 0 : p.charges < 1) : !has; if (live && wants && !pull && spent) audio.empty?.(); pull = wants;            // the ability key with nothing left
      if (live && none && !(p.gat > 0) && (dryT -= dt) <= 0) { dryT = 1.2; const a = u.aim; for (let r = 4; r < min(80, U.main.range); r += 4) { const c = L.cellOf(u.x + Math.sin(a) * r, u.z + Math.cos(a) * r); if (c >= 0 && s.field.walkers[c] + s.field.runners[c] > 0.6) { audio.empty?.(); break; } } }
    },
    reset() { quiet(); changing = reload = supply = bed = 0; load = 1; full = false; step = null; },
  };
  return C;
}
