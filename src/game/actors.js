// Players, elites and the boss: smooths the 10 Hz state into motion, predicts the player's own unit, and turns events into poses and effects.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { UNITS, FOES, PLAYERS } from '../shared/constants.js';
import { moveUnit } from '../sim/units.js';
import * as X from './models.js';
import { FLASH, FIRE, SMOKE, SPARK, HEAD } from './fx.js';
import { groundY, roofAt } from './world.js';
import { createUnitFx } from './unit-fx.js';
import { createUnitAnim, makeRig } from './unit-anim.js';

const TAU = Math.PI * 2, wrap = a => a - TAU * Math.floor(a / TAU + 0.5), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = (a, b, dt, k) => a + (b - a) * (1 - Math.exp(-dt * k));
const MAKE = { anvil: X.anvil, rain: X.rain, wick: X.wick, owl: X.owl }, FOE = { brute: X.brute, spitter: X.spitter, boss: X.boss };

/** Last few samples of one body, played back a little in the past. */
class Track {
  constructor() { this.t = new Float64Array(4).fill(-1); this.v = new Float32Array(16); this.n = 0; this.x = this.z = this.ry = this.aim = 0; }
  push(t, x, z, ry, aim) { const { v } = this; this.t.copyWithin(0, 1); v.copyWithin(0, 4); if (this.n && Math.hypot(x - v[8], z - v[9]) > 14) for (let k = 0; k < 3; k++) { this.t[k] = t - 3 + k; v[k * 4] = x; v[k * 4 + 1] = z; v[k * 4 + 2] = ry; v[k * 4 + 3] = aim; } this.t[3] = t; v[12] = x; v[13] = z; v[14] = ry; v[15] = aim; this.n++; }
  at(t) { const T = this.t, v = this.v; let k = 2; while (k > 0 && T[k] > t) k--; if (T[k] < 0) k = 3; const a = k * 4, b = Math.min(3, k + 1) * 4, u = b > a ? clamp((t - T[k]) / (T[k + 1] - T[k] || 1), 0, 1.25) : 0;
    this.x = v[a] + (v[b] - v[a]) * u; this.z = v[a + 1] + (v[b + 1] - v[a + 1]) * u; this.ry = v[a + 2] + wrap(v[b + 2] - v[a + 2]) * u; this.aim = v[a + 3] + wrap(v[b + 3] - v[a + 3]) * u; }
}

const RINGS = { me: [1.35, 0.52, 0.08], mate: [0.09, 0.62, 0.78], other: [0.11, 0.118, 0.125] };

/** tier: returns the quality now in force; the low one goes without spray, rotor wash and damage flames. */
export function createActors(scene, fx, tier = () => 'high') {
  const ufx = createUnitFx(scene), anim = createUnitAnim(fx, ufx, tier);
  const root = new THREE.Group(); scene.add(root); const v3 = new THREE.Vector3();
  const units = Array.from({ length: PLAYERS }, (_, slot) => ({ slot, tr: new Track(), x: 0, z: 0, y: 0, ry: 0, aim: 0, lx: 0, lz: 0, vx: 0, vz: 0, speed: 0, head: 0, dist: 0, fire: [-9, -9], side: 0, shotT: -9, model: null, key: '', bank: {}, rig: makeRig(), mx: 0, mz: 0, flat: true, shown: false, hurt: 0, hp: 0, seen: false }));
  const pools = { brute: [], spitter: [], boss: [] }, foes = new Map(), dying = [];
  let play = 0, latest = -1, arrived = 0, t = 0;

  /* ---------- identity rings on the ground ---------- */
  const rg = new THREE.InstancedBufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); rg.setIndex([0, 2, 1, 0, 3, 2]);
  const ringA = new Float32Array(PLAYERS * 4), ringC = new Float32Array(PLAYERS * 4), ra = new THREE.InstancedBufferAttribute(ringA, 4), rc = new THREE.InstancedBufferAttribute(ringC, 4); ra.setUsage(THREE.DynamicDrawUsage); rc.setUsage(THREE.DynamicDrawUsage); rg.setAttribute('a', ra); rg.setAttribute('b', rc); rg.instanceCount = PLAYERS;
  const rings = new THREE.Mesh(rg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uPx: { value: 0.001 } },
    vertexShader: 'attribute vec4 a,b;uniform float uPx;varying vec2 q;varying vec4 c;varying float w;void main(){vec4 m=viewMatrix*vec4(a.xyz,1.);w=(b.r<.1?.72:b.r<.2?.55:1.)*max(.2,-m.z*uPx*1.5)/a.w;q=position.xz*(1.+w);c=b;gl_Position=a.w<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(a.x+q.x*a.w,a.y,a.z+q.y*a.w,1.);}',
    // the arc in front of the unit is thicker: it shows where the unit is pointing without looking at the model
    fragmentShader: 'varying vec2 q;varying vec4 c;varying float w;void main(){float r=length(q),k=1.-smoothstep(w*.5,w,abs(r-1.));float d=dot(q/max(r,.01),vec2(sin(c.w),cos(c.w)));k+=.8*step(.2,max(c.g,c.r))*smoothstep(.93,.95,d)*(1.-smoothstep(w,w*1.8,abs(r-1.-w)));gl_FragColor=vec4(c.rgb*k,1.);}' }));
  rings.frustumCulled = false; rings.layers.set(1); rings.renderOrder = 3; scene.add(rings);

  function dress(u, kind, team) {
    const key = kind + team; if (u.key === key) return; if (u.model) u.model.removeFromParent(); u.shown = false; u.key = key;
    if (!u.bank[key]) { const m = MAKE[kind](X.TEAM[team]); m.traverse(o => { o.castShadow = false; }); u.bank[key] = m; } u.model = u.bank[key]; if (u.kind !== kind) u.floor = undefined; u.kind = kind; u.team = team; u.y = kind === 'owl' ? 22 : 0;
  }
  const show = (u, on) => { if (u.shown === on) return; u.shown = on; if (on) root.add(u.model); else u.model.removeFromParent(); };
  const muzzle = (u, o) => { if (!u.shown || !o) { v3.set(u.x + Math.sin(u.aim) * 4, u.y + 2.2, u.z + Math.cos(u.aim) * 4); return v3; } o.updateWorldMatrix(true, false); return v3.setFromMatrixPosition(o.matrixWorld); };

  /* ---------- the player's own unit ---------- */
  const me = { x: 0, z: 0, y: 0, ry: 0, aim: 0, aimR: 30, kind: 'anvil', live: false }, trail = [];
  function predict(cmd, dt, now) {
    Object.assign(me, moveUnit(me, cmd, dt, L)); trail.push(now, me.x, me.z, me.ry); if (trail.length > 4 * 60) trail.splice(0, 4);
  }
  // The server lags behind by an unknown time, so compare it with the nearest place we have recently been, not with where we are.
  function correct(p) {
    if (p.down || !me.live || p.kind !== me.kind) { me.x = p.x; me.z = p.z; me.ry = p.ry; me.aim = p.aim; me.aimR = p.aimR; me.kind = p.kind; me.live = !p.down; trail.length = 0; return; }
    let best = Math.hypot(p.x - me.x, p.z - me.z), ex = p.x - me.x, ez = p.z - me.z, er = wrap(p.ry - me.ry); for (let k = 0; k < trail.length; k += 4) { const a = p.x - trail[k + 1], b = p.z - trail[k + 2], d = Math.hypot(a, b); if (d < best) { best = d; ex = a; ez = b; er = wrap(p.ry - trail[k + 3]); } }
    if (best > 9) { me.x = p.x; me.z = p.z; me.ry = p.ry; trail.length = 0; } else { const k = best > 0.4 ? 0.3 : 0.08; me.x += ex * k; me.z += ez * k; me.ry += er * 0.1; }
  }

  /* ---------- state in ---------- */
  function sync(state, slot, now) {
    if (state.tick === latest) return; latest = state.tick; arrived = now;
    state.players.forEach((p, i) => { const u = units[i]; u.tr.push(state.tick, p.x, p.z, p.ry, p.aim); if (p.hp < u.hp - 0.5) u.hurt = t; u.hp = p.hp; u.maxHp = p.maxHp; });
    if (!state.players[slot].bot) correct(state.players[slot]); else me.live = false;
    if (!A.over) for (const f of state.foes) {
      let o = foes.get(f.id); if (!o) { const G = pools[f.type].pop() ?? spawn(f.type); o = { id: f.id, type: f.type, G, tr: new Track(), state: 'walk', since: t, x: f.x, z: f.z, hp: 1, off: (f.id * 1.7) % 6 }; foes.set(f.id, o); }
      o.tr.push(state.tick, f.x, f.z, f.ry, 0); const s = f.state === 'walk' ? 'walk' : 'attack'; if (s !== o.state) { o.state = s; o.since = t; } o.hp = f.hp / f.maxHp; o.seen = latest;
    }
    if (!A.over) for (const [id, o] of foes) if (o.seen !== latest) { o.dieT = t; dying.push(o); foes.delete(id); }
  }
  const spawn = type => { const m = FOE[type](); m.traverse(o => { o.castShadow = false; }); return m; };

  /* ---------- every frame ---------- */
  const A = { units, foes, me, root, boss: null, over: false,
    /** Dawn: every special one still standing topples as the light arrives. */
    fall(delay) { A.over = true; for (const o of foes.values()) { o.dieT = t + delay(o.x, o.z); dying.push(o); } foes.clear(); },
    /** Build every model once before the match so that nothing stutters later. */
    *warm() { for (const k of Object.keys(MAKE)) for (const m of ['me', 'mate', 'other']) { MAKE[k](X.TEAM[m]); yield; } for (let i = 0; i < 6; i++) { pools.brute.push(spawn('brute')); pools.spitter.push(spawn('spitter')); } yield; pools.boss.push(spawn('boss')); yield; },
    sync, predict,
    update(dt, time, state, slot, focus, radius, camera) {
      t = time; const goal = latest + Math.min(3, (time - arrived) * 10) - 1.05; if (Math.abs(goal - play) > 8) play = goal; else play += dt * 10 + (goal - play - dt * 10) * Math.min(1, dt * 6);
      anim.begin(t, tier(), fx.far.d > 420); const armed = state.phase === 'wave' || state.phase === 'boss', mine = state.players[slot], bot = mine.bot; rings.material.uniforms.uPx.value = fx.uT ? camera.userData.px : 0.001;
      for (let i = 0; i < units.length; i++) {
        const u = units[i], p = state.players[i], own = i === slot; dress(u, p.kind, own ? 'me' : p.gate === mine.gate ? 'mate' : 'other');
        if (own && !bot && me.live) { u.x = me.x; u.z = me.z; u.ry = me.ry; u.aim = me.aim; } else { u.tr.at(play); u.x = u.tr.x; u.z = u.tr.z; u.ry = u.tr.ry; u.aim = u.tr.aim; }
        if (Math.hypot(u.x - u.lx, u.z - u.lz) > 12) { u.lx = u.x; u.lz = u.z; } const idt = dt > 0 ? 1 / dt : 0, vx = (u.mx = u.x - u.lx) * idt, vz = (u.mz = u.z - u.lz) * idt; u.vx = ease(u.vx, vx, dt, 8); u.vz = ease(u.vz, vz, dt, 8); u.speed = Math.hypot(u.vx, u.vz); u.dist += Math.hypot(u.x - u.lx, u.z - u.lz); u.lx = u.x; u.lz = u.z;
        const o = i * 4, on = !p.down; ringA[o] = u.x; ringA[o + 1] = groundY(u.x, u.z) + 0.1; ringA[o + 2] = u.z; ringA[o + 3] = on ? (own ? 5.4 : (u.kind === 'wick' ? 3.6 : 4.5) * (u.team === 'mate' ? 1 : 0.84)) : 0;
        const c = RINGS[u.team]; ringC[o] = c[0]; ringC[o + 1] = c[1]; ringC[o + 2] = c[2]; ringC[o + 3] = u.aim;
        const vis = Math.abs(u.x - focus.x) < radius * 1.9 && Math.abs(u.z - focus.z) < radius * 1.5; if (u.kind === 'owl') { const roof = roofAt(u.x, u.z, 5), here = roofAt(u.x, u.z); u.floor = here || groundY(u.x, u.z); u.flat = roof === here; if (on) u.y = ease(u.y, Math.max(UNITS.owl.y, roof + 5), dt, 3); } else u.y = groundY(u.x, u.z);
        anim.notice(u, p, vis); show(u, vis); if (vis) anim.pose(u, p, dt, armed);
      }
      ra.needsUpdate = rc.needsUpdate = true; anim.end();
      A.boss = null;
      for (const o of foes.values()) { o.tr.at(play); o.x = o.tr.x; o.z = o.tr.z; const vis = o.type === 'boss' || (Math.abs(o.x - focus.x) < radius * 1.9 && Math.abs(o.z - focus.z) < radius * 1.5); if (vis !== !!o.G.parent) vis ? root.add(o.G) : o.G.removeFromParent(); if (!vis) continue;
        o.G.position.set(o.x, groundY(o.x, o.z), o.z); o.G.rotation.y = o.tr.ry; const s = time - o.since; o.G.userData.pose(o.state === 'walk' ? time + o.off : s / FOES[o.type].period * (o.type === 'brute' ? 1.3 : o.type === 'spitter' ? 1.5 : 3.2), o.state);
        if (o.type === 'boss') { A.boss = o; const fl = 0.85 + 0.15 * Math.sin(time * 9) * Math.sin(time * 5.3); fx.hold(o.x + Math.sin(o.tr.ry) * 6, 4, o.z + Math.cos(o.tr.ry) * 6, 38, 900 * fl, 1, 0.36, 0.08); if (Math.random() < dt * 14) fx.put(SPARK, o.x + (Math.random() - 0.5) * 6, 6 + Math.random() * 3, o.z + (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4, 4 + Math.random() * 5, (Math.random() - 0.5) * 4, 1.3, 0.06, 0.06, 2.4, 0.8, 0.15, -3, 0.5); if (Math.random() < dt * 9) fx.put(SMOKE, o.x + (Math.random() - 0.5) * 5, 7, o.z + (Math.random() - 0.5) * 5, 1, 3, 0, 2.4, 2, 6, 0.10, 0.035, 0.012, 0, 0.6); }
        else if (o.type === 'spitter') fx.hold(o.x, 2.4, o.z, 11, 26, 0.42, 1, 0.08);
      }
      for (let k = dying.length - 1; k >= 0; k--) { const o = dying[k], s = time - o.dieT, end = o.type === 'boss' ? 1e9 : 5; if (!o.G.parent && s < 0.2) root.add(o.G); o.G.position.y = s > end - 1.5 ? -(s - end + 1.5) * 1.4 : 0; o.G.userData.pose(clamp(s, 0, 6), 'die'); if (s > end) { o.G.removeFromParent(); pools[o.type].push(o.G); dying.splice(k, 1); } }
    },
    /** Puts one of everything in view for a frame; returns the function that clears it away. */
    showcase(at) { const all = [pools.brute[0], pools.spitter[0], pools.boss[0], ...units.slice(0, 1).flatMap(u => u.model ? [u.model] : [])], add = Object.keys(MAKE).map(k => MAKE[k](X.TEAM.other)); for (const m of [...all.slice(0, 3), ...add]) { m.position.set(at.x, 0, at.z); root.add(m); } return () => { for (const m of [...all.slice(0, 3), ...add]) m.removeFromParent(); }; },
    reset() { A.over = false; for (const o of [...foes.values(), ...dying]) { o.G.removeFromParent(); pools[o.type].push(o.G); } foes.clear(); dying.length = 0; latest = -1; me.live = false; anim.clear(); for (const u of units) { u.tr = new Track(); u.rig = makeRig(); u.fire[0] = u.fire[1] = u.shotT = -9; } },
    shot, down() {}, up() {},                                     // both are read from the state (unit-anim.js), so a wreck is there however late you come to it
  };

  // (a salvo waits a quarter of a second for the rack to swing up)
  /** Muzzle and breech are looked up when the rocket really leaves, so it comes out of the rack wherever that points by then. */
  function launch(u, tx, tz, ft, k, flash) {
    if (u.kind !== 'rain') return; const d = u.model.userData, m = muzzle(u, d.muzzle); fx.rocket(m.x + Math.random() - 0.5, m.y, m.z + Math.random() - 0.5, tx, tz, ft); if (flash) fx.light(m.x, m.y + 1, m.z, 20, 190 * flash, 1, 0.62, 0.26, 0.12); if (!u.shown) return; const b = muzzle(u, d.breech); anim.rocketOff(u, b.x, b.y, b.z, k);
  }

  /** One `shot` event: where it leaves the model, what flies, what flashes. */
  function shot(e) {
    if (e.foe !== undefined) { const o = foes.get(e.foe), y = 2.6; const ft = e.ft, g = -14, vy = -y / ft - 0.5 * g * ft; fx.put(HEAD, o?.x ?? e.x, y, o?.z ?? e.z, (e.tx - e.x) / ft, vy, (e.tz - e.z) / ft, ft, 0.8, 0.9, 0.5, 1.5, 0.08, g); fx.ring(e.tx, e.tz, FOES.spitter.splash, ft, 0.12, 0.42, 0.03); return; }
    const u = units[e.slot]; if (!u?.model || u.rig.downT >= 0) return; const d = u.model.userData, P = d.parts, dx = Math.sin(u.aim), dz = Math.cos(u.aim), sh = (n) => (Math.random() - 0.5) * n; u.shotT = t;
    switch (e.w) {
      case 'cannon': { u.side ^= 1; u.fire[u.side] = t; const m = muzzle(u, d.muzzles?.[u.side]), D = Math.hypot(e.tx - m.x, e.tz - m.z); fx.tracer(m.x, m.y, m.z, e.tx, 0.6, e.tz, 260, 0.13, 3, 1.8, 0.8); fx.muzzle(m.x, m.y, m.z, dx, dz, 1.35); anim.shove(u, 0.62); return D; }
      case 'mg': { const y = u.y + 2.9; for (let i = 0; i < 3; i++) fx.tracer(u.x, y, u.z, e.tx + sh(3), 0.8, e.tz + sh(3), 130, 0.035, 2.4, 1.15, 0.4, i * 0.09); return; }
      case 'canister': { const m = muzzle(u, d.muzzles?.[0]), x = m.x, y = m.y, z = m.z; u.fire[0] = u.fire[1] = t; anim.shove(u, 1.25); const A = UNITS.anvil.ability; for (let i = 0; i < 42; i++) { const a = u.aim + sh(A.half * 2), r = A.range * (0.5 + Math.random() * 0.6); fx.tracer(x, y, z, x + Math.sin(a) * r, 0.4, z + Math.cos(a) * r, 95 + Math.random() * 50, 0.045, 2.8, 1.5, 0.5); } fx.muzzle(x, y, z, dx, dz, 2.6); for (let i = 0; i < 16; i++) { const a = u.aim + sh(A.half * 1.6), v = 12 + Math.random() * 26; fx.put(FIRE, x, y, z, Math.sin(a) * v, sh(3), Math.cos(a) * v, 0.35, 1, 2.8, 1, 1, 1, 0, 2.5); fx.put(SMOKE, x, y, z, Math.sin(a) * v, 1, Math.cos(a) * v, 1.5, 1.2, 4, 0.2, 0.12, 0.07, 0, 2.2); } return; }
      case 'rocket': { const k = Math.max(0, Math.round((e.ft - UNITS.rain.main.flight) / 0.15)), go = () => launch(u, e.tx, e.tz, e.ft - k * 0.08, 0.7, 0.8); k ? fx.later(k * 0.08, go) : go(); return; } // the four leave in a ripple but land when the match says
      case 'salvo': { const r = UNITS.rain.ability.r, wait = 0.24; u.rig.salvoT = t; fx.ring(e.tx, e.tz, r, e.ft + 0.3, 1.1, 0.42, 0.08); for (let i = 0; i < 12; i++) { const a = Math.random() * TAU, q = Math.sqrt(Math.random()) * r * 0.8; fx.later(wait + i * 0.05, () => launch(u, e.tx + Math.sin(a) * q, e.tz + Math.cos(a) * q, e.ft - wait, 0.55, i % 3 ? 0 : 1.1)); } return; }
      case 'rifle': { for (let i = 0; i < 3; i++) { const dl = i * 0.08 + Math.random() * 0.04; if (anim.rifle(u, dl, u.hp / u.maxHp, v3) < 0) break; const { x, y, z } = v3; fx.tracer(x, y, z, e.tx + sh(2.4), 1, e.tz + sh(2.4), 150, 0.03, 2.5, 1.5, 0.6, dl); fx.put(FLASH, x, y, z, 0, 0, 0, 0.05, 0.36, 0.5, 2.6, 1.7, 0.7, 0, 0, dl); } if (Math.random() < 0.4) fx.light(u.x + dx * 2, 2, u.z + dz * 2, 11, 45, 1, 0.7, 0.35, 0.08); return; }
      case 'gun': { const m = muzzle(u, d.muzzle); for (let i = 0; i < 3; i++) fx.tracer(m.x, m.y, m.z, e.tx + dx * (i * 2 - 1) + sh(1.6), 0.4, e.tz + dz * (i * 2 - 1) + sh(1.6), 170, 0.05, 2.8, 1.5, 0.55, i * 0.09); fx.put(FLASH, m.x + dx, m.y, m.z + dz, 0, 0, 0, 0.06, 0.9, 1.2, 2.8, 1.8, 0.8); for (let i = 0; i < 2; i++) fx.put(SPARK, e.tx + sh(3), 0.3, e.tz + sh(3), sh(6), 5 + Math.random() * 4, sh(6), 0.35, 0.04, 0.04, 2, 1, 0.3, -20, 0, 0.12); fx.light(e.tx, 1.5, e.tz, 9, 38, 1, 0.6, 0.25, 0.1); return; }
      case 'strike': { const A = UNITS.owl.ability, m = muzzle(u, d.muzzle), x = m.x, y = m.y, z = m.z; for (let k = 0; k < 6; k++) { const q = 8 + (A.len - 8) * k / 5, bx = u.x + dx * q, bz = u.z + dz * q; fx.later(k * 0.12, () => fx.tracer(x + (k % 2 ? 1.6 : -1.6) * dz, y, z - (k % 2 ? 1.6 : -1.6) * dx, bx, 0.4, bz, Math.hypot(q, y) / 0.33, 0.12, 3, 1.7, 0.7)); } fx.muzzle(x, y, z, dx, dz, 1.4); return; }
      case 'flare': { fx.put(HEAD, u.x, u.y + 2, u.z, (e.tx - u.x) / e.ft, 26 / e.ft, (e.tz - u.z) / e.ft, e.ft, 0.9, 1.2, 3, 2.3, 1.5, 0); return; }
    }
  }
  return A;
}
