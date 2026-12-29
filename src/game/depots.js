// The seven places to fill up (docs/design/TECH.md 8.3): crates, a supply truck and a lamp for everybody on the ground, a landing H for the gunships.
// Works: amber lines with marks going slowly round, a white lamp and a pale column of light (by day also a tethered balloon). Block lost (ART-184; red is for danger): the same ring broken in four, a slash right across it at the angle of the hatch on the lowered roofs, both pale grey; truck and crates lose most of their colour; lamp, column and balloon gone.
// Strong only for the kind of place the player's own unit can use; brighter still while that unit runs low or is being served. Whoever is being served has a band of light run up and down it.
import * as THREE from 'three';
import { Kit, rect } from '../art/kit.js';
import { stamp } from './kit.js';
import { layout as L } from '../shared/layout.js';
import { loadOf } from '../sim/supply.js';
import { groundY, roofAt } from './world.js';
import { DAY } from './day.js';
import { PREMUL } from './pool.js';
import { RING } from './guides.js';
import { createOverview } from './overview.js';

const S = [-1, 1], WHITE = '#dfeaf2', BLUE = '#3e7fa6', STEEL = '#4a5257', DARK = '#24292c', LAMP = '#eef6ff', TUBE = '#ffd9a6', { sin, cos, hypot, PI, max, min } = Math;
function crate(k, x, y, z, sx, sy, sz, ry, col) { k.push(x, y, z, ry); k.cbox('paint', col, 0, 0, 0, sx, sy, sz, 0.05); k.cbox('dark', DARK, 0, sy * 0.42, 0, sx + 0.03, sy * 0.12, sz + 0.03, 0); for (const s of S) k.cbox('metal', STEEL, s * sx * 0.32, 0, 0, 0.08, sy + 0.03, sz + 0.04, 0); k.pop(); }
/** Ground depot. Crates in the middle, truck along the kerb (z), the mast on the side away from the road (+x). */
const FADED = { WHITE: '#e4e8ec', BLUE: '#5e7888', SHELL: '#817a68' }, FRESH = { WHITE, BLUE, SHELL: '#8b7a4e' };     // faded: 40 % of the saturation, the same brightness
function ground({ WHITE, BLUE, SHELL } = FRESH) {
  const k = new Kit(); k.shadow(0, 0, 2.1, 2.1, 0.6); crate(k, -0.55, 0, 0.5, 1.25, 0.85, 0.95, 0.1, WHITE); crate(k, 0.75, 0, 0.55, 1.1, 0.8, 0.9, -0.15, BLUE); crate(k, 0.05, 0, -0.65, 1.5, 0.75, 0.85, 0.06, WHITE); crate(k, -0.35, 0.85, 0.45, 1.05, 0.7, 0.8, 0.45, BLUE); crate(k, 0.3, 0.75, -0.6, 0.8, 0.55, 0.65, -0.3, WHITE);
  for (let i = 0; i < 4; i++) k.push(-1.05 + i * 0.3, 0, -1.65, 0).tube('metal', SHELL, [0, 0, 0], [0, 1.0, 0], 0.1, 0.1, 7, true, '#3a3224').pop();   // shells standing ready
  // truck: cab towards +z, box body with an open tail
  k.push(0, 0, 6.2); k.shadow(0, 0, 1.6, 3.3, 0.62); k.cbox('dark', DARK, 0, 0.55, -0.1, 1.5, 0.35, 5.6, 0.04); for (const z of [-1.7, 1.75]) for (const s of S) k.push(s * 1.0, 0.5, z, 0, 0, PI / 2).lathe('rubber', ['#15181a', '#15181a', STEEL], [[0.5, -0.17], [0.5, 0.17], [0.3, 0.18], [0, 0.18]], 10).pop();
  k.cbox('paint', WHITE, 0, 0.95, -0.95, 2.2, 1.75, 3.7, 0.08); for (const s of S) k.cbox('paint', BLUE, s * 1.105, 1.45, -0.95, 0.03, 0.42, 3.5, 0); k.cbox('paint', BLUE, 0, 2.7, -0.95, 0.5, 0.03, 3.3, 0); k.cbox('dark', DARK, 0, 1.1, -2.81, 1.8, 1.4, 0.03, 0);
  k.plan('paint', WHITE, rect(-1.05, 1.05, 1.05, 2.75, 0.12), [[0.85, 0], [1.6, 0], [2.25, 0.16, -0.12]], { cap: BLUE }); k.cbox('glass', '#1b2730', 0, 1.55, 2.62, 1.75, 0.55, 0.14, 0); k.cbox('dark', DARK, 0, 0.6, 2.8, 2.0, 0.28, 0.14, 0); k.pop();
  k.push(1.35, 0, -2.4); k.tube('metal', STEEL, [0, 0, 0], [0, 6.4, 0], 0.1, 0.07, 6); k.cbox('conc', '#6b6e6c', 0, 0, 0, 0.7, 0.3, 0.7, 0.05); k.tube('metal', STEEL, [0, 6.3, 0], [-1.35, 6.75, 1.5], 0.05, 0.05, 5); k.cbox('dark', DARK, -1.35, 6.68, 1.6, 0.8, 0.14, 0.5, 0.03); k.pop();
  return k.occlude(0.25).done('hard');
}
function air({ WHITE, BLUE } = FRESH) {
  const k = new Kit(); k.push(0, 0, 0); for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2, x = sin(a) * 8.6, z = cos(a) * 8.6; k.cbox('dark', DARK, x, 0, z, 0.36, 0.22, 0.36, 0.04); }
  k.push(7.3, 0, -6.3, 0.75); k.shadow(0, 0, 1.6, 1.3, 0.55); crate(k, -0.6, 0, 0, 1.2, 0.8, 0.9, 0.08, WHITE); crate(k, 0.7, 0, 0.1, 1.1, 0.75, 0.85, -0.2, BLUE); crate(k, -0.1, 0.8, 0, 1, 0.6, 0.75, 0.3, WHITE); k.tube('metal', STEEL, [1.7, 0, -0.4], [1.7, 6.2, -0.4], 0.1, 0.07, 6); k.tube('metal', STEEL, [1.7, 6.1, -0.4], [0.5, 6.6, 0.4], 0.05, 0.05, 5); k.cbox('dark', DARK, 0.4, 6.5, 0.5, 0.8, 0.14, 0.5, 0.03); k.pop();
  k.pop(); return k.occlude(0.25).done('hard');
}
/** What goes out with the power: the lamp face and its shaft. */
function lights(fly) {
  const k = new Kit(), [x, y, z] = fly ? [7.3 + 0.4 * cos(0.75) + 0.5 * sin(0.75), 6.44, -6.3 - 0.4 * sin(0.75) + 0.5 * cos(0.75)] : [0, 6.62, -0.8]; k.cbox('glowS', DAY ? LAMP : '#6b5f4c', x, y, z, 0.6, 0.07, 0.36, 0);
  if (!DAY) { k.shaft(TUBE, 0.05, [x, y, z], [x, 0.3, z], 0.35, 3.4, 16); k.pool(TUBE, 0.2, x, z, 4.4, 4.4, 0.09); k.halo(TUBE, 0.22, x, y, z, 1.2, 0.006); }
  if (fly) for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; k.cbox('glowS', '#ffb25c', sin(a) * 8.6, 0.22, cos(a) * 8.6, 0.2, 0.1, 0.2, 0); if (!DAY) k.halo('#ff9a3c', 0.6, sin(a) * 8.6, 0.35, cos(a) * 8.6, 0.8, 0.003); }
  // by day a lamp says nothing: a balloon on a cable over the crates, above the sign of the interface
  if (DAY) { const bx = fly ? 7.3 : 0, bz = fly ? -6.3 : 0, by = 17; k.push(bx, by, bz); k.lathe('paint', [BLUE, WHITE, BLUE, BLUE, WHITE, WHITE], [[0.25, 0], [1.25, 0.75], [1.9, 1.9], [2.0, 2.5], [1.75, 3.4], [1.05, 4.15], [0, 4.4]], 14); k.pop(); k.tube('metal', '#59636a', [bx, 1.2, bz], [bx, by + 0.1, bz], 0.045, 0.045, 4); }
  return k.done('hard');
}

/** Streets at any angle: turned with the nearest one, its back (+x) to the houses on that side. */
function beside(d) { let m = 1e9, a = 0; for (const r of L.roads) r.pts.forEach((p, i) => { const q = r.pts[i + 1]; if (!q) return; const x = q[0] - p[0], z = q[1] - p[1], t = max(0, Math.min(1, ((d.x - p[0]) * x + (d.z - p[1]) * z) / (x * x + z * z || 1))), u = d.x - p[0] - x * t, v = d.z - p[1] - z * t, l = Math.hypot(u, v) - r.half; if (l < m) { m = l; a = Math.atan2(x, z); if (u * Math.cos(a) - v * Math.sin(a) < 0) a += PI; } }); return a; }

export function createDepots(scene, { fx }) {
  const D = L.depots, root = new THREE.Group(), view = createOverview(scene), protos = [ground(), air(), lights(false), lights(true), ground(FADED), air(FADED)]; scene.add(root);
  const sites = D.map((d, i) => {
    const y = d.air ? max(groundY(d.x, d.z), roofAt(d.x, d.z)) : groundY(d.x, d.z), along = Math.abs(d.x) < 12 ? 0 : i === 0 ? 0.6 : PI / 2, out = along === 0 ? Math.sign(d.x) : Math.sign(d.z);          // out: which side of the street the houses are on
    const G = stamp(protos[d.air ? 1 : 0]), lit = stamp(protos[d.air ? 3 : 2]), dead = stamp(protos[d.air ? 5 : 4]), o = new THREE.Group(); dead.visible = false; o.add(G, lit, dead); o.position.set(d.x, y, d.z); o.rotation.y = d.air || i === 0 ? along * (d.air ? 0 : 1) : L.free ? beside(d) : along + (out > 0 === (along === 0) ? 0 : PI); o.traverse(q => { q.castShadow = false; }); o.visible = false; root.add(o); return { d, o, G, dead, lit, y, on: true, t: -9, lx: 0, lz: 0 };
  });
  /* lines on the ground, all seven in one draw */
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 2, 1, 0, 3, 2]); const a = new Float32Array(D.length * 4), b = new Float32Array(D.length * 4), A = new THREE.InstancedBufferAttribute(a, 4), B = new THREE.InstancedBufferAttribute(b, 4); g.setAttribute('p0', A); g.setAttribute('p1', B); const e = new Float32Array(D.length * 4), C = new THREE.InstancedBufferAttribute(e, 4); g.setAttribute('p2', C); g.instanceCount = D.length; sites.forEach((s, i) => { a.set([s.d.x, s.y + 0.04, s.d.z, s.d.r], i * 4); b.set([1, s.d.air ? 1 : 0, 0, s.o.rotation.y], i * 4); });
  const uT = { value: 0 }, lines = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT }, vertexShader: 'attribute vec4 p0,p1,p2;varying vec2 q,st;varying vec4 k;varying float r;void main(){r=p0.w;q=position.xz*r*1.06;k=p1;st=p2.xy;vec4 m=viewMatrix*vec4(p0.x+q.x,p0.y,p0.z+q.y,1.);m.xyz+=normalize(-m.xyz)*.32;gl_Position=projectionMatrix*m;}',
    fragmentShader: `varying vec2 q,st;varying vec4 k;varying float r;uniform float uT;float ln(float d,float w){float f=fwidth(d);return 1.-smoothstep(w-f,w+f,abs(d));}
      void main(){float d=length(q),an=atan(q.x,q.y),c=cos(k.w),s=sin(k.w);vec2 p=vec2(q.x*c-q.y*s,q.x*s+q.y*c);float m;
      if(k.y>.5){float H=max(ln(abs(p.x)-1.5,.32)*step(abs(p.y),2.6),ln(p.y,.32)*step(abs(p.x),1.5));m=max(max(ln(d-r+.18,.13),H),ln(d-4.9,.16)*step(.25,fract(an*3.8197)));}
      else{float e=ln(d-r+.18,.13);vec2 b=abs(p)-vec2(1.75);float box=max(b.x,b.y),corner=ln(box,.1)*step(.9,min(abs(p.x),abs(p.y)));m=max(e,corner);float ch=abs(fract((abs(p.x)*.9+p.y)/1.6)-.5);m=max(m,step(ch,.16)*step(abs(p.x),1.1)*step(abs(abs(p.y)-r*.70),.8)*step(p.y,0.));}
      float sl=max(ln(d-r+.18,.13)*step(abs(fract(an*.6366)-.5),.37),ln((q.x+q.y)*.7071,.26)*step(d,r-.18));m=mix(sl,m,k.x);
      float w=.5+.5*sin(uT*2.4),z=fract(an*1.9099-uT*.09*k.x)-.5,g=(d-r+1.05)/.62,ar=step(abs(g),1.)*step(abs(z+.10*abs(g)-.02),.115)*k.x;m=max(m,ar*(.45+.55*st.x));      // twelve arrow heads going round inside the edge
      vec3 on=vec3(1.,.50,.09)*${DAY ? '.95' : '(.55+.12*w)'}*(.55+.45*st.x+st.y*(.35+.45*w)),off=vec3(.60,.575,.52);vec3 l=mix(off,on,k.x);m*=.6+.4*max(st.x,1.-k.x);m*=mix(${DAY ? '.35' : '.25'},1.,k.x);float ser=k.z*exp(-pow((d-r*fract(uT*.7))*.9,2.))*.35*step(d,r);gl_FragColor=vec4(l*m+on*ser,m*mix(1.,${DAY ? '.92' : '.6'},k.x));}` }));
  lines.frustumCulled = false; lines.layers.set(1); lines.renderOrder = 2; lines.name = 'depots'; scene.add(lines);
  /* a column of light over each, all in one draw: upright quads that turn to the camera, no harder than a lit mist. In the map view they keep a width of a few pixels */
  const HIGH = 24, uPx = { value: 0.001 }, cg = new THREE.InstancedBufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); cg.setIndex([0, 1, 2, 0, 2, 3]); cg.setAttribute('p0', A); cg.setAttribute('p1', B); cg.setAttribute('p2', C); cg.instanceCount = D.length;
  const cols = new THREE.Mesh(cg, new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT, uPx }, vertexShader: `attribute vec4 p0,p1,p2;uniform float uPx;varying vec3 q;varying vec2 st;void main(){float a=p2.z;if(a<.01){gl_Position=vec4(2.,2.,2.,1.);return;}float px=-(viewMatrix*vec4(p0.xyz,1.)).z*uPx;vec4 m=viewMatrix*vec4(p0.x,p0.y+position.y*max(${HIGH}.,px*70.),p0.z,1.);m.x+=position.x*max(4.2,px*13.);q=vec3(position.xy,a);st=p2.xy;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec3 q;varying vec2 st;uniform float uT;void main(){float x=q.x*q.x,y=clamp(q.y,0.,1.),e=max(1.-x,0.);float a=(exp(-x*5.)*.7+exp(-x*26.)*.5)*e*pow(1.-y,.8)*smoothstep(0.,.05,y)*(.9+.1*sin(y*22.-uT*1.6))*q.z*(1.+st.y*(.35+.35*sin(uT*2.4)));vec3 c=${DAY ? 'vec3(.62,.82,1.)' : 'vec3(1.,.74,.42)*(.13+.22*st.y)'};gl_FragColor=${DAY ? 'vec4(vec3(.90,.97,1.)*min(a*.95,.8),min(a*.95,.8))' : 'vec4(c*a*.95,a*.3)'};}` }));
  cols.frustumCulled = false; cols.layers.set(1); cols.renderOrder = 4; cols.name = 'depots'; scene.add(cols);
  return {
    frame(dt, t, state, units, me, focus, R) {
      view.frame(t, state, units, me, fx.far.d);
      uT.value = t; uPx.value = fx.uPx.value; let any = false, dirty = false; const far = fx.whole(), mine = state.players[me], low = !mine.down && ((mine.kind === 'wick' && loadOf(mine) < 0.5) || mine.hp < mine.maxHp * 0.5 || mine.supply > 0), fly = mine.kind === 'owl'; any = far;
      sites.forEach((s, i) => { const st = state.depots?.[i], on = st?.on ?? true, near = Math.abs(s.d.x - focus.x) < R * 1.9 + 14 && Math.abs(s.d.z - focus.z) < R * 1.5 + 14; if (on !== s.on) { s.on = on; s.t = t; } const q = t - s.t, lit = on ? q > 0.5 || sin(q * 50) > 0.2 : q < 0.7 && sin(q * 43) > 0; s.o.visible = near && !far; s.lit.visible = lit; s.G.visible = on; s.dead.visible = !on; any ||= near;
        if (b[i * 4] !== +on || b[i * 4 + 2] !== +(st?.serving > 0)) { b[i * 4] = +on; b[i * 4 + 2] = +(st?.serving > 0); dirty = true; } { const j = i * 4, can = !!s.d.air === fly, k = on ? (q < 1.2 ? max(0, q / 1.2) : 1) : max(0, 1 - q * 2), st = can ? 1 : 0, wa = can && low && on ? 1 : 0; e[j] += (st - e[j]) * min(1, dt * 4); e[j + 1] += (wa - e[j + 1]) * min(1, dt * 4); e[j + 2] = k * (can ? 1 : 0.2); } if (near && lit && !DAY && !far) fx.hold(s.d.x + (s.d.air ? 6 : 0), s.y + 6.2, s.d.z - (s.d.air ? 5 : 0), 15, 42, 1, 0.80, 0.52); });
      C.needsUpdate = true; if (dirty) B.needsUpdate = true; lines.visible = any;
      // the band of light: up and down once every one and a half seconds, seen by everybody
      units.forEach((u, i) => { if (state.players[i].supply !== 1 || state.players[i].down || !u.shown || far) return; const w = (t * 0.7 + i * 0.13) % 1, h = u.kind === 'wick' ? 2 : 3.6, r = u.kind === 'wick' ? 3 : u.kind === 'owl' ? 3.6 : 3.4, y = u.y + 0.3 + h * (1 - Math.abs(w * 2 - 1)); fx.guides.show(RING, u.x, u.z, r, 0.2, [1.1, 0.62, 0.16], { k: 0.95, y }); fx.guides.show(RING, u.x, u.z, r, 0.55, [1.1, 0.5, 0.1], { k: 0.16, y: y - 0.25 }); });
    },
    reset() { for (const s of sites) { s.on = true; s.t = -9; } }, sites, root, view,
  };
}
