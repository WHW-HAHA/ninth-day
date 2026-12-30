// Players, elites and the boss: smooths the 10 Hz state into motion, predicts the player's own unit, and turns events into poses and effects.
import * as THREE from 'three';
import { C } from '../art/tokens.js';
import { layout as L } from '../shared/layout.js';
import { UNITS, FOES, PLAYERS, UPGRADES, ARSENALS } from '../shared/constants.js';
import { moveUnit } from '../sim/units.js';
import * as X from './models.js';
import { SMOKE, SPARK } from './fx.js';
import { groundY, roofAt, zoneCirc } from './world.js';
import { createUnitFx } from './unit-fx.js';
import { createBeams } from './beams.js';
import { createUnitAnim, makeRig } from './unit-anim.js';
import { createArms } from './arms.js';
import { createProps } from './props.js';
import { createDepots } from './depots.js';
import { emerge } from './emerge.js';
import { createCrates } from './crates.js';
import { RING as CIRCLE, DISC } from './guides.js';
import { DAY } from './day.js';
import { createFxBatch } from './fx-batch.js';

const SWEEP = 7.6;      // the widest rotor (7.0, unit.owl.cn) and a little: a house nearer than this keeps a landing helicopter at roof height, or the blades cut into it
const { abs, min } = Math, TAU = Math.PI * 2, wrap = a => a - TAU * Math.floor(a / TAU + 0.5), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = (a, b, dt, k) => a + (b - a) * (1 - Math.exp(-dt * k));
const MAKE = { anvil: X.anvil, rain: X.rain, wick: X.wick, owl: X.owl, mule: X.mule, herd: X.herd }, FOE = { brute: X.brute, spitter: X.spitter, boss: X.boss };

/** Last few samples of one body, played back a little in the past. */
class Track {
  constructor() { this.t = new Float64Array(4).fill(-1); this.v = new Float32Array(16); this.n = 0; this.x = this.z = this.ry = this.aim = 0; }
  push(t, x, z, ry, aim) { const { v } = this; this.t.copyWithin(0, 1); v.copyWithin(0, 4); if (this.n && Math.hypot(x - v[8], z - v[9]) > 14) for (let k = 0; k < 3; k++) { this.t[k] = t - 3 + k; v[k * 4] = x; v[k * 4 + 1] = z; v[k * 4 + 2] = ry; v[k * 4 + 3] = aim; } this.t[3] = t; v[12] = x; v[13] = z; v[14] = ry; v[15] = aim; this.n++; }
  at(t) { const T = this.t, v = this.v; let k = 2; while (k > 0 && T[k] > t) k--; if (T[k] < 0) k = 3; const a = k * 4, b = Math.min(3, k + 1) * 4, u = b > a ? clamp((t - T[k]) / (T[k + 1] - T[k] || 1), 0, 1.25) : 0;
    this.x = v[a] + (v[b] - v[a]) * u; this.z = v[a + 1] + (v[b + 1] - v[a + 1]) * u; this.ry = v[a + 2] + wrap(v[b + 2] - v[a + 2]) * u; this.aim = v[a + 3] + wrap(v[b + 3] - v[a + 3]) * u; }
}

// Whose ring it is goes to the shader as a number, and the colour follows from it (TECH-036): ours amber, a team mate's bone, the rest grey, thinner and without an arc (ART-024). MATE is also the small ring under a mate's gunship.
const WHO = { me: 0, mate: 1, other: 2 }, MATE = [0.64, 0.59, 0.49];
/** Below the first the life that is left turns alarm red; from the second on it has the colour of its owner again. */
const LOW = 0.3, SAFE = 0.35;
/** The rings on the ground, one shader for the night and one for the day: at night they add light, on sand they need body and a dark edge. Dim on purpose (user, 12-28): never the brightest thing on the street. dim: how strongly they are painted.
 *  a: x, y, z, radius. b: whose (0 own, 1 mate, 2 other), life left 0..1, 1 = being healed + 2 = alarm, where the unit points.
 *  life(): full while nobody is hurt; else it runs clockwise from the top as far as there is life, and what is missing stays as a line of a third of the width (never under a pixel) at half strength, in the owner's colour: the width tells the life, the closed ring whose it is (ART-163, GD-042). The alarm is as bright as the amber, a mate's .7 of ours, and has a thin line of the owner's colour outside it (rim). The order ours, a mate's, a stranger's is told by the width of the line, 1 : 2/3 : 1/2, not by its brightness (ART-164); wide is the width of the alarm and of the arc beside it, line what is left of it for the rest. The end of it is warm bone while a medic works.
 *  The arc in front is thicker: it shows where the unit is pointing without looking at the model. It keeps the owner's colour whatever happens, and stands outside the ring as soon as the ring has life to tell of. */
const RING = DAY ? { blending: THREE.NormalBlending, dim: 0.24, wide: '1.15:b.x<1.5?.95:.7', line: '.667:b1.x<1.5?.538:.547', out: '2.4', own: '1.,.30,.02', mate: '.40,.34,.23', other: '.33,.325,.305', red: '1.63,.112,.032', tip: '.871,.680,.381',
  main: `k=1.-smoothstep(v*.55,v*.95,e);float p=front*(1.-smoothstep(c*.8,c*1.5,abs(r-1.-c*.8)))*(b1.y>.995?1.:smoothstep(c*.5,c*.9,r-1.));p=max(p,rim(r));k*=l.a;l.rgb=mix(l.rgb,who,step(k,p));k=max(k,p);float a=max(k,.35*(1.-smoothstep(v*1.1,v*2.3,e)));gl_FragColor=vec4(l.rgb*k/max(a,.001),a*DIM);` }
  : { blending: THREE.AdditiveBlending, dim: 0.045, wide: '1.:b.x<1.5?.72:.55', line: '1.:b1.x<1.5?.926:.909', out: '2.8', own: '1.35,.52,.08', mate: MATE.join(), other: '.42,.45,.477', red: '2.53,.173,.049', tip: '1.31,1.02,.57',
    main: `k=1.-smoothstep(v*.5,v,e);float p=.8*front*(1.-smoothstep(c,c*1.8,abs(r-1.-c)))*(b1.y>.995?1.:smoothstep(c*.7,c*1.1,r-1.));p=max(p,rim(r));gl_FragColor=vec4((l.rgb*l.a*k+who*p)*DIM,1.);` };
const RING_VERT = `attribute vec4 a,b;uniform float uPx;varying vec2 q;varying vec4 b1;varying float w;varying float px;
  void main(){vec4 m=viewMatrix*vec4(a.xyz,1.);px=-m.z*uPx/a.w;w=(b.x<.5?${RING.wide})*max(.2/a.w,px*1.5);q=position.xz*(1.+w*${RING.out});b1=b;vec4 g=viewMatrix*vec4(a.x+q.x*a.w,a.y,a.z+q.y*a.w,1.);g.xyz+=normalize(-g.xyz)*.6;gl_Position=a.w<=0.?vec4(2.,2.,2.,1.):projectionMatrix*g;}`;
const RING_FRAG = `varying vec2 q;varying vec4 b1;varying float w;varying float px;
  float alarm=0.,on=1.;vec4 life(vec3 who){if(b1.x>1.5||b1.y>.995)return vec4(who,1.);float f=fract(atan(q.x,-q.y)*.159155);on=1.-smoothstep(b1.y-w*.12,b1.y,f);alarm=on*step(1.5,b1.z);vec3 c=b1.z>1.5?vec3(${RING.red})*(b1.x>.5?.7:1.):who;return vec4(mix(who,mix(c,vec3(${RING.tip}),step(.5,mod(b1.z+.25,2.)-.25)*step(b1.y-.05,f)),on),mix(.5,1.,on));}
  float rim(float r){return alarm*(1.-smoothstep(w*.25,w*.6,abs(r-1.-w*1.5)));}
  void main(){float r=length(q),e=abs(r-1.),k,front=step(b1.x,1.5)*smoothstep(.93,.95,dot(q/max(r,.01),vec2(sin(b1.w),cos(b1.w))));vec3 who=b1.x<.5?vec3(${RING.own}):b1.x<1.5?vec3(${RING.mate}):vec3(${RING.other});vec4 l=life(who);float c=w*(b1.z>1.5&&b1.x<1.5?1.:b1.x<.5?${RING.line}),v=max(mix(w*(b1.x<.5?${RING.line})*.45,mix(c,w,alarm),on),px*.85);${RING.main.replace('DIM', RING.dim)}}`;

/** tier: returns the quality now in force; the low one goes without spray, rotor wash and damage flames. */
export function createActors(scene, fx, tier = () => 'high') {
  const ufx = createUnitFx(scene), anim = createUnitAnim(fx, ufx, tier, createBeams(scene));
  const root = new THREE.Group(), ground = createFxBatch(scene); scene.add(root); const v3 = new THREE.Vector3();
  const units = Array.from({ length: PLAYERS }, (_, slot) => ({ slot, tr: new Track(), x: 0, z: 0, y: 0, ry: 0, aim: 0, lx: 0, lz: 0, vx: 0, vz: 0, speed: 0, head: 0, dist: 0, fire: [-9, -9], side: 0, shotT: -9, model: null, key: '', bank: {}, rig: makeRig(), mx: 0, mz: 0, flat: true, shown: false, hurt: 0, hp: 0, life: 1, low: false, healT: -9, seen: false }));
  const pools = { brute: [], spitter: [], boss: [] }, foes = new Map(), dying = [];
  let play = 0, latest = -1, arrived = 0, t = 0;

  /* ---------- identity rings on the ground ---------- */
  const rg = new THREE.InstancedBufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); rg.setIndex([0, 2, 1, 0, 3, 2]);
  const ringA = new Float32Array(PLAYERS * 4), ringC = new Float32Array(PLAYERS * 4), ra = new THREE.InstancedBufferAttribute(ringA, 4), rc = new THREE.InstancedBufferAttribute(ringC, 4); ra.setUsage(THREE.DynamicDrawUsage); rc.setUsage(THREE.DynamicDrawUsage); rg.setAttribute('a', ra); rg.setAttribute('b', rc); rg.instanceCount = PLAYERS;
  const rings = new THREE.Mesh(rg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: RING.blending, uniforms: { uPx: { value: 0.001 } }, vertexShader: RING_VERT, fragmentShader: RING_FRAG }));
  rings.frustumCulled = false; rings.layers.set(1); rings.renderOrder = 3; scene.add(rings);

  /* The small rings under the soldiers are paint in the baked model, and a baked team colour can only be the colour of the side made darker: too dark, orange turns red and cyan stays cyan. So they are painted here, once for each model. */
  /* What the lamp on his back throws on the ground stays with our own men; under the others the pad is ink at night too, so that the feet alone say which squad is ours (ART-165). */
  /* The shadow under a man is a round one (0.3: kit.js, FX): the square one of the vehicles stood out as four black tiles as soon as his lamp was off (ART-284). */
  /* The strip of team colour round a vehicle stays with our own, in orange; on everybody else's it takes the colour of the side of the hull, so that the brightest white on it is the slanted stripe and the number (ART-311). Whose it is the ring and the name tell. */
  const COAT = { cn: C.rigCnDark, us: C.rigUsDark, ru: C.rigRuDark };
  const SMALL = { me: new THREE.Color(C.meRing), mate: new THREE.Color(C.mateRing) }, painted = new Set();
  function make(kind, team, sys) {
    const m = MAKE[kind](team !== 'me' && kind !== 'wick' ? COAT[sys ?? ARSENALS[0]] : X.TEAM[team], sys), g = m.userData.fx?.geometry; if (!g || painted.has(g)) return m; painted.add(g); const f = g.attributes.aF, c = g.attributes.color, k = SMALL[team]; let hit = false; for (let i = 0; i < f.count; i++) { const z = f.getZ(i); if (kind === 'wick' && z < 0.5) { f.setZ(i, 0.3); hit = f.needsUpdate = true; } else if (k && z > 6.5) { c.setXYZ(i, k.r, k.g, k.b); hit = true; } else if (kind === 'wick' && team !== 'me' && z > 0.5 && z < 1.5) { c.setXYZ(i, 0, 0, 0); hit = true; } } if (hit) c.needsUpdate = true; return m;
  }
  function dress(u, kind, team, sys) {
    const key = kind + team + sys; if (u.key === key) return; if (u.model) u.model.removeFromParent(); u.shown = false; u.key = key;
    if (!u.bank[key]) { const m = make(kind, team, sys); m.traverse(o => { o.castShadow = false; }); u.bank[key] = m; } u.model = u.bank[key]; if (u.kind !== kind) u.floor = undefined; u.kind = kind; u.team = team; u.sys = sys; u.y = kind === 'owl' ? UNITS.owl.y : 0;
  }
  /** The flat of a roof: roofAt() adds room for the lift housing on the tallest houses. */
  const topAt = (x, z) => { let h = 0; for (const b of L.stand ?? L.buildings) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) h = Math.max(h, b.h + 1); return h; };
  /** What a gunship needs so high up: where it really is. A soft shadow straight below (by night its own light does that), and a small ring in the colour of its side. */
  function under(u, own) {
    const h = u.y - u.floor, k = own ? 1 : u.team === 'mate' ? 0.6 : 0.35; if (h < 3.5) return; if (DAY) for (const [r, a] of [[4.2, 0.16], [3.2, 0.2], [2, 0.24]]) fx.guides.show(DISC, u.x, u.z, r, 0, [0, 0, 0], { k: a * (0.6 + 0.4 * k), y: u.floor + 0.12 });
    if (own || u.team === 'mate') fx.guides.show(CIRCLE, u.x, u.z, 1.1, 0.13, own ? [1.15, 0.6, 0.12] : MATE, { k: 0.8 * k, y: u.floor + 0.2 });
  }
  const show = (u, on) => { if (u.shown === on) return; u.shown = on; if (on) root.add(u.model); else u.model.removeFromParent(); };
  const muzzle = (u, o) => { if (!u.shown || !o) { v3.set(u.x + Math.sin(u.aim) * 4, u.y + 2.2, u.z + Math.cos(u.aim) * 4); return v3; } o.updateWorldMatrix(true, false); return v3.setFromMatrixPosition(o.matrixWorld); };

  const arms = createArms({ fx, ufx, units, foes, anim, muzzle, low: () => tier() === 'low' }), props = createProps(scene, { fx, ufx }), depots = createDepots(scene, { fx, ufx }), crates = createCrates(scene, { fx, ufx }); arms.props = props;

  /* ---------- the player's own unit ---------- */
  const me = { x: 0, z: 0, y: 0, ry: 0, aim: 0, aimR: 30, kind: 'anvil', arsenal: '', live: false }, trail = [];
  function predict(cmd, dt, now) {
    Object.assign(me, moveUnit(me, cmd, dt, L)); trail.push(now, me.x, me.z, me.ry); if (trail.length > 4 * 60) trail.splice(0, 4);
  }
  // The server lags behind by an unknown time, so compare it with the nearest place we have recently been, not with where we are. A radian off counts like 1.5 m: a vehicle that turns on the spot has been in one place with many headings.
  function correct(p) {
    me.arsenal = p.arsenal; me.stance = p.stance; if (p.down || !me.live || p.kind !== me.kind) { me.x = p.x; me.z = p.z; me.ry = p.ry; me.aim = p.aim; me.aimR = p.aimR; me.kind = p.kind; me.live = !p.down; trail.length = 0; return; }
    let best = Math.hypot(p.x - me.x, p.z - me.z), ex = p.x - me.x, ez = p.z - me.z, er = wrap(p.ry - me.ry), near = best + 1.5 * Math.abs(er); for (let k = 0; k < trail.length; k += 4) { const a = p.x - trail[k + 1], b = p.z - trail[k + 2], d = Math.hypot(a, b), e = wrap(p.ry - trail[k + 3]), v = d + 1.5 * Math.abs(e); if (v < near) { near = v; best = d; ex = a; ez = b; er = e; } }
    if (best > 9) { me.x = p.x; me.z = p.z; me.ry = p.ry; trail.length = 0; } else { const k = best > 0.4 ? 0.3 : 0.08; me.x += ex * k; me.z += ez * k; me.ry += er * (Math.abs(er) > 0.1 ? 0.3 : 0.1); }       // which way a vehicle points decides where it fits: far off, it must not stay so for long
  }

  /* ---------- state in ---------- */
  function sync(state, slot, now) {
    if (state.tick === latest) return; const latest0 = latest; latest = state.tick; arrived = now;
    state.players.forEach((p, i) => { const u = units[i]; u.tr.push(state.tick, p.x, p.z, p.ry, p.aim); if (p.hp < u.hp - 0.5) u.hurt = t; else if (p.hp > u.hp + 0.01 && p.hp < p.maxHp && u.hp > 0) u.healT = t; u.hp = p.hp; u.maxHp = p.maxHp; });
    if (!state.players[slot].bot) correct(state.players[slot]); else me.live = false;
    if (!A.over) for (const f of state.foes) {
      let o = foes.get(f.id); if (!o) { const G = pools[f.type].pop() ?? spawn(f.type); o = { id: f.id, type: f.type, G, tr: new Track(), state: 'walk', since: t, born: latest0 < 0 ? -99 : t, x: f.x, z: f.z, hp: 1, off: (f.id * 1.7) % 6 }; foes.set(f.id, o); }
      o.tr.push(state.tick, f.x, f.z, f.ry, 0); const s = f.state === 'walk' ? 'walk' : 'attack'; if (s !== o.state) { o.state = s; o.since = t; } o.hp = f.hp / f.maxHp; o.seen = latest;
    }
    if (!A.over) for (const [id, o] of foes) if (o.seen !== latest) { o.dieT = t; dying.push(o); foes.delete(id); }
  }
  const spawn = type => { const m = FOE[type](); m.traverse(o => { o.castShadow = false; }); return m; };

  /* ---------- every frame ---------- */
  const A = { units, foes, me, root, arms, props, depots, ufx, boss: null, over: false,
    /** Dawn: every special one still standing topples as the light arrives. */
    fall(delay) { A.over = true; for (const o of foes.values()) { o.dieT = t + delay(o.x, o.z); dying.push(o); } foes.clear(); },
    /** Build every model once before the match so that nothing stutters later. */
    *warm(mine = ARSENALS[0]) { for (const k of Object.keys(MAKE)) for (const m of ['me', 'mate', 'other']) for (const s of ARSENALS) if (m !== 'me' || s === mine) { make(k, m, s).userData.lite?.(m !== 'me'); yield; } for (let i = 0; i < 6; i++) { pools.brute.push(spawn('brute')); pools.spitter.push(spawn('spitter')); } yield; pools.boss.push(spawn('boss')); yield; },
    sync, predict,
    update(dt, time, state, slot, focus, radius, camera) {
      t = time; const goal = latest + Math.min(3, (time - arrived) * 10) - 1.05; if (Math.abs(goal - play) > 8) play = goal; else play += dt * 10 + (goal - play - dt * 10) * Math.min(1, dt * 6);
      { const u = units[slot]; fx.guard?.(u.x, u.y + 1, u.z, u.kind === 'owl' ? 5 : 6); } fx.quality(tier()); anim.begin(t, tier(), fx.far.d > 420, units); arms.begin(t, focus, radius, state); const armed = state.phase === 'wave' || state.phase === 'boss', mine = state.players[slot], bot = mine.bot; rings.material.uniforms.uPx.value = fx.uT ? camera.userData.px : 0.001;
      for (let i = 0; i < units.length; i++) {
        const u = units[i], p = state.players[i], own = i === slot; dress(u, p.kind, own ? 'me' : p.gate === mine.gate ? 'mate' : 'other', p.arsenal);
        if (own && !bot && me.live) { u.x = me.x; u.z = me.z; u.ry = me.ry; u.aim = me.aim; } else { u.tr.at(play); u.x = u.tr.x; u.z = u.tr.z; u.ry = u.tr.ry; u.aim = u.tr.aim; }
        if (u.kind === 'owl') { const dx = u.x - L.TOWER.x, dz = u.z - L.TOWER.z, d = Math.hypot(dx, dz); if (d < 12) { const a = d > 0.5 ? Math.atan2(dx, dz) : u.ry; u.x = L.TOWER.x + Math.sin(a) * 12; u.z = L.TOWER.z + Math.cos(a) * 12; } }      // round the lighthouse, never through it
        if (Math.hypot(u.x - u.lx, u.z - u.lz) > 12) { u.lx = u.x; u.lz = u.z; } const idt = dt > 0 ? 1 / dt : 0, vx = (u.mx = u.x - u.lx) * idt, vz = (u.mz = u.z - u.lz) * idt; u.vx = ease(u.vx, vx, dt, 8); u.vz = ease(u.vz, vz, dt, 8); u.speed = Math.hypot(u.vx, u.vz); u.dist += Math.hypot(u.x - u.lx, u.z - u.lz); u.lx = u.x; u.lz = u.z;
        const o = i * 4, on = !p.down; ringA[o] = u.x; ringA[o + 1] = groundY(u.x, u.z) + 0.1; ringA[o + 2] = u.z; ringA[o + 3] = on ? (own ? 5.4 : (u.kind === 'wick' ? 3.6 : 4.5) * (u.team === 'mate' ? 1 : 0.84)) : 0;
        const life = on ? clamp(p.hp / p.maxHp, 0, 1) : 1; u.low = u.low ? life < SAFE : life < LOW; u.life = on && dt > 0 && abs(life - u.life) < 0.6 ? ease(u.life, life, dt, 9) : life;
        ringC[o] = WHO[u.team]; ringC[o + 1] = life === 1 && u.life > 0.985 ? 1 : min(u.life, 0.994); ringC[o + 2] = (t - u.healT < 0.6 ? 1 : 0) + (u.low ? 2 : 0); ringC[o + 3] = u.aim;
        const vis = Math.abs(u.x - focus.x) < radius * 1.9 && Math.abs(u.z - focus.z) < radius * 1.5; if (u.kind === 'owl') { const roof = roofAt(u.x, u.z, SWEEP), top = roofAt(u.x, u.z, 9), here = roofAt(u.x, u.z); u.floor = here ? topAt(u.x, u.z) : groundY(u.x, u.z); u.flat = roof === here; u.over = ease(u.over ?? 0, here ? 1 : 0, dt, 3); ringA[o + 1] = u.floor + 0.1;
          if (on) { const low = p.supply === 1 && u.flat && u.speed < 1.5 && t - u.shotT > 1.5; const out = p.call === 'wick'; u.y = ease(u.y, out ? (roof || u.floor) + 2.4 : low ? u.floor + 2.4 : Math.max(UNITS.owl.y, top + 3.5), dt, low && !out ? 1.1 : 2.2);      // always at the same height, but for the lift housing on the tallest houses: that stands higher than it flies
            if (!fx.whole()) under(u, own); } } else u.y = groundY(u.x, u.z);
        anim.notice(u, p, vis); show(u, vis); if (vis) { u.model.userData.lite?.(!own && (u.kind === 'wick' && tier() === 'low' || abs(u.x - focus.x) + abs(u.z - focus.z) > 90)); anim.pose(u, p, dt, armed, state.zones[zoneCirc(u.x, u.z)]?.dark, own); }
      }
      for (let i = 0; i < units.length; i++) { const p = state.players[i]; units[i].up_r = p.kind === 'rain' ? UPGRADES.rain[0][p.upgrades?.[0]]?.r ?? 1 : 1; } ra.needsUpdate = rc.needsUpdate = true; arms.frame(dt, state.players); props.frame(dt, t, units, foes, state.players); depots.frame(dt, t, state, units, slot, focus, radius); crates.frame(dt, t, state, units, slot, focus, radius);
      A.boss = null; A.camera = camera;
      for (const o of foes.values()) { o.tr.at(play); o.x = o.tr.x; o.z = o.tr.z; const vis = o.type === 'boss' || (Math.abs(o.x - focus.x) < radius * 1.9 && Math.abs(o.z - focus.z) < radius * 1.5); if (vis !== !!o.G.parent) vis ? root.add(o.G) : o.G.removeFromParent(); if (!vis) continue;
        o.G.position.set(o.x, groundY(o.x, o.z) + emerge(o.type, time - o.born), o.z); o.G.rotation.y = o.tr.ry; const s = time - o.since; o.G.userData.pose(o.state === 'walk' ? time + o.off : s / FOES[o.type].period * (o.type === 'brute' ? 1.3 : o.type === 'spitter' ? 1.5 : 3.2) + (o.type === 'boss' ? 1.74 : 0), o.state);
        if (o.type === 'boss') { A.boss = o; const fl = 0.85 + 0.15 * Math.sin(time * 9) * Math.sin(time * 5.3); const heart = o.G.userData.furnace.getWorldPosition(v3), hx = heart.x, hy = heart.y, hz = heart.z; fx.hold(hx, 4, hz, 38, 900 * fl, 1, 0.36, 0.08); if (Math.random() < dt * 14) fx.put(SPARK, hx + (Math.random() - 0.5) * 4, hy + Math.random() * 2, hz + (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, 4 + Math.random() * 5, (Math.random() - 0.5) * 4, 1.3, 0.06, 0.06, 2.4, 0.8, 0.15, -3, 0.5); if (Math.random() < dt * 5) fx.put(SMOKE, hx - Math.sin(o.tr.ry) * 8 + (Math.random() - 0.5) * 4, hy + 6, hz - Math.cos(o.tr.ry) * 8 + (Math.random() - 0.5) * 4, 1, 3, 0, 2.4, 1.2, 4, 0, 0, 0, 0, 0.6); }
      }
      for (let k = dying.length - 1; k >= 0; k--) { const o = dying[k], s = time - o.dieT, end = o.type === 'boss' ? 1e9 : 5; if (!o.G.parent && s < 0.2) root.add(o.G); o.G.position.y = s > end - 1.5 ? -(s - end + 1.5) * 1.4 : 0; o.G.userData.pose(clamp(s, 0, 6), 'die'); if (s > end) { o.G.removeFromParent(); pools[o.type].push(o.G); dying.splice(k, 1); } }
      anim.end(); ground.frame(tier() === 'low' ? units : []);
    },
    /** Puts one of everything in view for a frame; returns the function that clears it away. */
    showcase(at) { const all = [pools.brute[0], pools.spitter[0], pools.boss[0], ...units.slice(0, 1).flatMap(u => u.model ? [u.model] : [])], add = Object.keys(MAKE).map(k => make(k, 'other')); for (const m of [...all.slice(0, 3), ...add]) { m.position.set(at.x, 0, at.z); root.add(m); } return () => { for (const m of [...all.slice(0, 3), ...add]) m.removeFromParent(); }; },
    reset() { A.over = false; for (const o of [...foes.values(), ...dying]) { o.G.removeFromParent(); pools[o.type].push(o.G); } foes.clear(); dying.length = 0; latest = -1; me.live = false; anim.clear(); arms.reset(); props.reset(); depots.reset(); crates.reset(); fx.clear(); for (const u of units) { u.tr = new Track(); u.rig = makeRig(); u.fire[0] = u.fire[1] = u.shotT = u.healT = -9; } },
    shot: arms.shot, blast: arms.blast, down() {}, up() {},                                     // both are read from the state (unit-anim.js), so a wreck is there however late you come to it
  };

  return A;
}
