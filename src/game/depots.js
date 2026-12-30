// The places to fill up (C-312, C-187; spec docs/design/ninth-day/specs/city/depot-v3.md): a numbered armoured hatch in the pavement, shut. As soon as one of ours is in the circle its lid shoots up on a rack of crates and shells under three amber lamps, and shuts again when the last has left; without power it stays shut, its number dull. On a landing pad the rack stands as long as there is power.
// Every lamp follows the power and nothing else: lamps lit and the lid flat means there is something to be had, come nearer. When the rack is up is a rule (stepRacks in src/sim/supply.js), how it moves is in rack.js, where it stands in the plan of the city (layout.racks).
// Lines on the ground: an octagon inside the circle of the rules, the slanted sides in the stripe of the city; amber only while the player's own unit runs low. No column of light, no balloon, no arrows going round.
// Whoever is being served has a band of light run up and down it.
import * as THREE from 'three';
import { Kit, rect } from '../art/kit.js';
import { C } from '../art/tokens.js';
import { thing } from './kit.js';
import { layout as L } from '../shared/layout.js';
import { loadOf } from '../sim/supply.js';
import { groundY, roofAt } from './world.js';
import { DAY } from './day.js';
import { PREMUL } from './pool.js';
import { RING } from './guides.js';
import { createOverview } from './overview.js';
import { blocks, rackStep, rackMove, fresh } from './rack.js';

const { sin, cos, max, min, abs } = Math, col = n => C[n], glow = 'glowS', V = (x, y, z) => new THREE.Vector3(x, y, z);
/** The stripe of the city: its colour, and one wide bar or two narrow ones (ART.md 7). Block 8 wears Tokyo's for now. */
const LIVERY = { shanghai: { c: 'shStripe', two: false } }[L.city] ?? { c: 'hazard', two: true };
const PALE = DAY ? 'armorPaleD' : 'armorPaleN', H = 4.65, DOWN = H - 0.195, SC = [1.5, 1.2, 1.4];      // H: height of the rack under its lid; DOWN: how far it travels, so that the lid ends 2 cm proud of the collar and its number stays in sight (ART-392, GD-212). Both before SC. SC: drawn larger than life so that it reads from the playing distance (ART.md 3)
/** A colour of the table at k of its brightness. */
const shade = (n, k) => (k === 1 ? C[n] : '#' + new THREE.Color(C[n]).multiplyScalar(k).getHexString());
/** A flat patch of paint on a face that looks up: four corners [x, z], north-west first, going round by the south. */
const flat = (k, cls, c, y, p) => { const v = p.map(([x, z]) => V(x, y, z)); return k.emit(cls, [[v[0], v[1], v[2], c], [v[0], v[2], v[3], c]]); };
/** The same on the south slope of the collar: [x, t], t from the foot (0) to the top edge (1). */
const slope = (k, cls, c, z0, y1, run, p) => { const v = p.map(([x, t]) => V(x, y1 * t + 0.012, z0 - run * t + 0.016)); return k.emit(cls, [[v[0], v[1], v[2], c], [v[0], v[2], v[3], c]]); };
const SEG = { a: [-1, 1, -1, -1], d: [-1, 1, 1, 1], g: [-1, 1, 0, 0], f: [-1, -1, -1, 0], b: [1, 1, -1, 0], e: [-1, -1, 0, 1], c: [1, 1, 0, 1] }, DIGIT = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
/** One stencilled digit lying on a face that looks up, its top to the north: the camera reads it upright. */
function digit(k, n, cx, cz, w, h, t, y, c) { for (const s of DIGIT[n]) { const [x0, x1, z0, z1] = SEG[s], X0 = n === 1 ? -t / 2 : x0 < 0 && x1 < 0 ? -w / 2 : x0 > 0 ? w / 2 - t : -w / 2, X1 = n === 1 ? t / 2 : x1 < 0 ? -w / 2 + t : w / 2, Z0 = z0 === z1 ? z0 * (h / 2 - t / 2) - t / 2 : z0 * h / 2, Z1 = z0 === z1 ? Z0 + t : z1 * h / 2; flat(k, 'paint', c, y, [[cx + X0, cz + Z0], [cx + X0, cz + Z1], [cx + X1, cz + Z1], [cx + X1, cz + Z0]]); } }
/** Bars of orange and black along x: only on what moves (ART.md 5). dim: as they look without power. */
function hazard(k, y, x0, x1, z0, z1, n, dim) { const w = (x1 - x0) / n, lean = (z1 - z0) * 0.8; for (let i = 0; i < n; i++) flat(k, 'paint', i % 2 ? col('pitch') : shade('hazard', dim), y, [[x0 + i * w + lean, z0], [x0 + i * w, z1], [x0 + (i + 1) * w, z1], [x0 + (i + 1) * w + lean, z0]]); }
function crate(k, x, y, z, sx, sy, sz) { k.cbox('paint', col('hullOlive'), x, y, z, sx, sy, sz, 0); k.cbox('paint', col('hazard'), x, y + sy * 0.38, z + sz / 2, sx * 0.2, sy * 0.24, 0.03, 0); }

/** The hatch and its rack. Seen from the south and above: pale collar, dark numbered lid, under the lid three lit shelves. no: 1 to 99. */
function hatch(no) {
  const k = new Kit(); k.scaled(0, 0, 0, ...SC, k => { k.shadow(0, 0, 3.1, 2.1, 0.5);
  const CX = 2.6 / SC[0], CZ = 2.0 / SC[2]; k.plan('conc', col(PALE), rect(-CX, CX, -CZ, CZ, 0.4), [[0, 0], [0.42, 0.3]], { cap: col(PALE) });      // the collar, 5.2 x 4.0 m (GD-210): a low slab with slanted sides, low enough to step on
  flat(k, 'dark', col('pitch'), 0.435, [[-1.24, -0.99], [-1.24, 0.99], [1.24, 0.99], [1.24, -0.99]]);                          // the shaft
  for (const x0 of [-1.12, 0.8]) for (const [o, w] of LIVERY.two ? [[0, 0.16], [0.27, 0.16]] : [[0, 0.43]]) { const x = x0 + o; slope(k, 'paint', col(LIVERY.c), CZ, 0.42, 0.3, [[x - 0.1, 0.94], [x + 0.06, 0.06], [x + 0.06 + w, 0.06], [x - 0.1 + w, 0.94]]); }       // the stripe of the city at both ends of the south slope
  for (const s of [-1, 1]) k.cbox(glow, col('warnAmber'), s * 0.36, 0.13, CZ - 0.13, 0.65, 0.13, 0.1, 0);                      // two lamps of a metre on the south edge: lit while there is power, whatever the rack does (GD-212, ART-482)
  k.bone('rack', 'root', 0, 0, 0);
  k.plan('metal', col('gunmetal'), rect(-1.05, 1.05, -0.92, -0.4), [[0, 0], [H, 0.14]], { cap: false });                       // back plate, narrower towards the top
  for (const s of [-1, 1]) k.plan('metal', col('steel'), rect(s * 0.98 - 0.09, s * 0.98 + 0.09, -0.4, 0.78), [[0, 0], [H, 0]], { cap: false });       // side rails
  for (let i = 0; i < 3; i++) {
    const y = 0.5 + i * 1.75 / SC[1], w = 1.84;
    k.cbox('metal', col('gunmetal'), 0, y - 0.1, 0.2, w, 0.1, 1.2, 0); k.cbox(glow, col('warnAmber'), 0, y + 1.16, 0.74, w - 0.1, 0.12, 0.05, 0);          // shelf, and the strip lamp over its front edge
    if (i < 2) for (let j = 0; j < 3; j++) crate(k, -0.6 + j * 0.6, y, 0.3, 0.52, 0.86, 0.8);
    else for (let j = 0; j < 5; j++) k.tube('paint', col('hullOliveDark'), [-0.68 + j * 0.34, y, 0.38], [-0.68 + j * 0.34, y + 1.0, 0.38], 0.13, 0.13, 5, true, col('liveryWhite'));
  }
  k.plan('dark', col('gunmetal'), rect(-1.22, 1.22, -0.97, 0.97, 0.22), [[H, 0.06], [H + 0.19, 0], [H + 0.25, 0.05]], { cap: col('gunmetal') });   // the lid: the hatch cover when down, the roof of the rack when up
  const y = H + 0.262; for (const [bone, d] of [['live', 1], ['dull', 0.16]]) { k.bone(bone, 'rack', 0, H, 0); for (const [n, x] of [[Math.floor(no / 10), -0.5], [no % 10, 0.5]]) digit(k, n, x, -0.18, 0.62, 1.1, 0.17, y, shade('bone', d)); hazard(k, y, -1.0, 1.0, 0.6, 0.9, 8, d); }      // number and bars twice: as they are, and for a point without power at 40 % of that on the screen, a sixth in light (ART-484); one of the two is shown
  k.on('rack');
  if (!DAY) k.halo(C.warnAmber, 0.3, 0, H - 0.3, 0.95, 2.2, 0.008);
  k.on('root'); if (!DAY) k.pool(C.warnAmber, 0.14, 0, 2.3, 3.0, 2.2, 0.07); });
  return k.occlude(0.25).done('hard');
}
const LAMP = new THREE.Color('#ff9d45');       // the colour of the street lamps (block-world.js)

export function createDepots(scene, { fx }) {
  const D = L.depots, root = new THREE.Group(), view = createOverview(scene); scene.add(root);
  const sites = D.map((d, i) => {
    const y = d.air ? max(groundY(d.x, d.z), roofAt(d.x, d.z)) : groundY(d.x, d.z), [ox, oz] = L.racks[d.id], hx = d.x + ox, hz = d.z + oz, G = thing(hatch(i + 1)), o = new THREE.Group(); o.add(G); o.position.set(hx, d.air ? y : groundY(hx, hz), hz);
    o.traverse(q => { q.castShadow = false; }); o.visible = false; root.add(o); return { d, o, G, y, hx, hz, on: true, ...fresh(d.air) };
  });
  /* lines on the ground, all in one draw. Colours by name from the table, through the same conversion as the models (ART-391) */
  const glsl = n => { const c = new THREE.Color(C[n]); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; }, PAINT = { BONE: glsl('bone'), CITY: glsl(LIVERY.c), DIM: glsl('boneDim'), AMBER: glsl('warnAmber') };
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 2, 1, 0, 3, 2]); const a = new Float32Array(D.length * 4), b = new Float32Array(D.length * 4), A = new THREE.InstancedBufferAttribute(a, 4), B = new THREE.InstancedBufferAttribute(b, 4); g.setAttribute('p0', A); g.setAttribute('p1', B); const e = new Float32Array(D.length * 4), E = new THREE.InstancedBufferAttribute(e, 4); g.setAttribute('p2', E); g.instanceCount = D.length; sites.forEach((s, i) => { a.set([s.d.x, s.y + 0.04, s.d.z, s.d.r], i * 4); b.set([1, s.d.air ? 1 : 0, 0, 0], i * 4); });
  // p1: works, landing pad, somebody is being served. p2: the player's unit can use it, runs low.
  const uT = { value: 0 }, lines = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT }, vertexShader: 'attribute vec4 p0,p1,p2;varying vec2 q,st;varying vec4 k;varying float r;void main(){r=p0.w;q=position.xz*r*1.06;k=p1;st=p2.xy;vec4 m=viewMatrix*vec4(p0.x+q.x,p0.y,p0.z+q.y,1.);m.xyz+=normalize(-m.xyz)*.32;gl_Position=projectionMatrix*m;}',
    fragmentShader: `varying vec2 q,st;varying vec4 k;varying float r;uniform float uT;float ln(float d,float w){float f=fwidth(d);return 1.-smoothstep(w-f,w+f,abs(d));}
      void main(){vec2 p=abs(q);float R=r*.924,dg=(p.x+p.y)*.70711,ax=max(p.x,p.y),oc=max(ax,dg),slant=step(ax,dg),along=slant>.5?(p.x-p.y)*.70711:min(p.x,p.y);
      float w=.5+.5*sin(uT*2.4),lo=st.y*k.x,edge=${LIVERY.two ? 'ln(oc-R+.14,.14+.08*lo)' : 'ln(oc-R+mix(.14,.39,slant),mix(.14,.39,slant)+.08*lo)'},inner=${LIVERY.two ? 'ln(oc-R+.64,.14)*slant' : '0.'},dash=mix(step(fract(along/1.6),.5),1.,k.x);       // the outline; the slanted sides are the city's stripe: two lines of 0.28 m, 0.22 m between them, or one of 0.78 m (ART-390)
      float H=0.;if(k.y>.5){H=max(ln(p.x-1.5,.32)*step(p.y,2.6),ln(q.y,.32)*step(p.x,1.5));H=max(H,ln(oc-4.9,.12));}
      vec3 bone=BONE*${DAY ? '1.' : '.8'},city=CITY*${DAY ? '1.' : '.8'},grey=DIM*${DAY ? '.8' : '.5'},amber=AMBER*${DAY ? '.8' : '(.5+.12*w)'};
      float can=.55+.45*st.x,m=max(max(edge,inner)*dash,H);vec3 c=mix(grey,mix(mix(bone,city,slant*(1.-step(.5,H))),amber,lo),k.x)*can;float al=m*mix(.7,.95,k.x);
      float in2=ln(oc-R+1.3+.5*w,.09)*lo;c=mix(c,amber,step(m,in2));al=max(al,in2*.7);                                                                    // running low: all eight sides amber, and a second line breathes inside
      float ser=k.z*exp(-pow((oc-R*fract(uT*.7))*.9,2.))*.3*step(oc,R);gl_FragColor=vec4(c*al+amber*ser,al);}`.replace(/BONE|CITY|DIM|AMBER/g, n => PAINT[n]) }));
  lines.frustumCulled = false; lines.layers.set(1); lines.renderOrder = 2; lines.name = 'depots'; scene.add(lines);
  return {
    frame(dt, t, state, units, me, focus, R) {
      view.frame(t, state, units, me, fx.far.d);
      uT.value = t; let any = false, dirty = false; const far = fx.whole(), mine = state.players[me], low = !mine.down && ((mine.kind === 'wick' && loadOf(mine) < 0.5) || mine.hp < mine.maxHp * 0.5 || mine.supply > 0), fly = mine.kind === 'owl'; any = far;
      sites.forEach((s, i) => {
        const st = state.depots?.[i], on = st?.on ?? true, near = abs(s.d.x - focus.x) < R * 1.9 + 14 && abs(s.d.z - focus.z) < R * 1.5 + 14; s.on = on; s.o.visible = near && !far; any ||= near;
        // nobody is lifted or run through (GD-211): asked of the units as they are drawn, with the speed the picture has (actors.js), so it is the same at 45 and at 120 pictures a second and online (ART-480)
        let inWay = false; for (let k = 0; k < units.length && !inWay; k++) { const u = units[k]; inWay = !state.players[k].down && u.kind !== 'owl' && blocks(u.kind, u.x, u.z, u.ry, u.vx, u.vz, s.hx, s.hz, undefined, state.players[k].arsenal); }
        if (s.d.air) rackStep(s, dt, on, inWay); else if (st) rackMove(s, dt, st, state.tick, inWay, !near);
        if (s.o.visible) { const p = s.G.userData.parts; p.rack.position.y = -DOWN * SC[1] * (1 - s.h); p.live.scale.setScalar(on ? 1 : 1e-4); p.dull.scale.setScalar(on ? 1e-4 : 1); s.G.userData.par[2] = on ? 1 : 0; }      // every lamp follows the power and nothing else (GD-212); with the rack down its own lamps are under the ground
        if (b[i * 4] !== +on || b[i * 4 + 2] !== +(st?.serving > 0)) { b[i * 4] = +on; b[i * 4 + 2] = +(st?.serving > 0); dirty = true; } { const j = i * 4, can = !!s.d.air === fly, wa = can && low && on ? 1 : 0; e[j] += ((can ? 1 : 0) - e[j]) * min(1, dt * 4); e[j + 1] += (wa - e[j + 1]) * min(1, dt * 4); }
        if (near && on && !DAY && !far) fx.hold(s.hx, s.y + 3, s.hz + 2.4, 12, 55 + 35 * min(1, s.h), LAMP.r, LAMP.g, LAMP.b);       // the one borrowed light: colour of the street lamps, at the south foot; less of it while the shelves with their lamps are under the ground
      });
      E.needsUpdate = true; if (dirty) B.needsUpdate = true; lines.visible = any;
      // the band of light: up and down once every one and a half seconds, seen by everybody
      units.forEach((u, i) => { if (state.players[i].supply !== 1 || state.players[i].down || !u.shown || far) return; const w = (t * 0.7 + i * 0.13) % 1, h = u.kind === 'wick' ? 2 : 3.6, r = u.kind === 'wick' ? 3 : u.kind === 'owl' ? 3.6 : 3.4, y = u.y + 0.3 + h * (1 - Math.abs(w * 2 - 1)); fx.guides.show(RING, u.x, u.z, r, 0.2, [1.1, 0.62, 0.16], { k: 0.95, y }); fx.guides.show(RING, u.x, u.z, r, 0.55, [1.1, 0.5, 0.1], { k: 0.16, y: y - 0.25 }); });
    },
    reset() { for (const s of sites) { s.on = true; Object.assign(s, fresh(s.d.air)); } }, sites, root, view,
  };
}
