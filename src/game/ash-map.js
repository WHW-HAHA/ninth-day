// Ash on the ground of a city (C-093, STYLE.md 0.5): where it has burnt, as two small maps every surface can read, and the shader lines that read them. No draw of its own.
//   tAsh, 1 m a pixel, made once: r soot, g pale ash, b relief (the lip and the bowl of a crater, 128 = flat), a where it still glows.
//   tLost, 8 m a pixel, r: how much of that is showing. All of it outside the wall from the first second; inside the wall nothing, until a line is lost (ash.js writes it then).
// So a street nobody has lost is clean by construction, and a street that was lost keeps its ash after the lamps are back on.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { rng } from '../builder.js';
import { STELE } from '../art/tokens.js';

const { sin, cos, atan2, hypot, abs, min, max, floor, PI } = Math, S = L.size, H = S / 2, st = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const LOST_N = Math.round(S / 8);
const px = (r, g, b, a = 255) => { const t = new THREE.DataTexture(new Uint8Array([r, g, b, a]), 1, 1); t.needsUpdate = true; return t; };
export const ashU = { tAsh: { value: px(0, 0, 128, 0) }, tLost: { value: px(0, 0, 0) }, uGrid: { value: new THREE.Vector3() } };
/** uGrid: how far Tiansuan's survey grid has been drawn in each of the three lines of defence: 0 nothing, 0 to 1 the lines of the long way one by one from the middle of the map, 1 to GRID_FULL those across. */
export const GRID_FULL = 2;

const [BC, BS] = [cos(STELE.bearing), sin(STELE.bearing)].map(v => v.toFixed(4));
export const ASH_PARS = `uniform sampler2D tAsh,tLost;uniform vec3 uGrid;float aEm=0.,aPale=0.;`;
/** For the ground. Noise of about a metre moves the lookup and breaks every threshold, so a map of 1 m a pixel has edges of a hand's width. day: slabs are pale there, so the ash is mid grey and the soot does the work. */
export const ASH_GROUND = day => `{float lk=texture(tLost,vWP.xz/${S}.+.5).r;if(lk>.02){
  float q=fbm(vec3(vWP.x*.83,vWP.y+7.,vWP.z*.83)),f=fbm(vec3(vWP.x*3.1,2.,vWP.z*3.1)),w=vn(vec3(vWP.x*1.7,5.,vWP.z*1.7));lk=smoothstep(.10,.55,lk+(q-.5)*.5);
  vec4 am=texture(tAsh,(vWP.xz+(vec2(q,w)-.5)*2.6)/${S}.+.5);
  float in_=1.-smoothstep(-6.,2.,outside(vWP.xz));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*${day ? 'vec3(.55,.52,.52)' : 'vec3(.80,.84,.92)'},lk*in_*.8);
  float ash=smoothstep(.30,.56,am.g+(f-.5)*.42+(q-.5)*.30)*lk,so=smoothstep(.26,.66,am.r+(q-.5)*.52+(f-.5)*.22)*lk,re=(am.b-.5)*2.*lk;
  diffuseColor.rgb=mix(diffuseColor.rgb,${day ? 'vec3(.045,.0415,.0445)' : 'vec3(.082,.085,.092)'}*(.55+.95*f)*(.8+.4*w),ash*${day ? '.80' : '.80'});
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.0075,.0078,.0086)*(.5+1.2*f),so*${day ? '.90' : '.93'});aPale=ash*(1.-so)*(.35+.9*f)*(1.-smoothstep(60.,150.,outside(vWP.xz)));
  diffuseColor.rgb=re>0.?diffuseColor.rgb+${day ? 'vec3(.046,.042,.043)' : 'vec3(.085,.087,.092)'}*re*(.5+f)*(1.-.5*so):diffuseColor.rgb*(1.+re*.82);
  aEm=am.a*lk*(1.-smoothstep(.0,.034,abs(fbm(vec3(vWP.x*.72,3.+uClk*.03,vWP.z*.72))-.5)))*smoothstep(.50,.62,vn(vec3(vWP.x*.42,1.,vWP.z*.42)))*(.65+.35*sin(uClk*1.7+q*40.));}}`;
/** Night: ash is the palest thing out there, and it takes the little light the clouds give back; without this the dark side of the wall is nothing but red dots. */
/** Tiansuan's survey grid, drawn on the ground of what is lost and nowhere else, under every mark of the game (STYLE.md 0.7, effects-batch.md 4.5, ART-116). dGrid: 0..1, how much of a line covers this pixel. k: how lost this spot is.
 *  Cells of 16 by 26.7 m, three to five, on one bearing in every city; lines 0.12 m. A line is never drawn thinner than a pixel, what it lacks in width it loses in strength, so it does not flicker while the camera moves. Where a cell is smaller than about a hundred pixels only every fourth line is left, both ways, four times as wide.
 *  Still by design: no clock is read. Whoever wants the lines to come one by one (effects, part C) moves uGrid in steps, one number for each line of defence; ash.js sets it to full or to nothing. Whole lines come and go, never a light that runs along them.
 *  One function for day and night. Widths are measured before the first if: inside a branch they are not defined. In Block 8 there are no lines of defence; there it lies where the dust of a lost neighbourhood lies, by day. */
export const SURVEY = `float dGrid=0.;{vec2 gp=vec2(dot(vWP.xz,vec2(${BC},${BS})),dot(vWP.xz,vec2(-${BS},${BC}))),gc=vec2(16.,${(16 / STELE.deep).toFixed(3)}),gw=max(fwidth(gp),1e-4);${L.free ? `vec4 gr=texture(tLost,vWP.xz/${S}.+.5);vec3 gk=gr.gba*smoothstep(.4,.8,gr.r),gu=uGrid;` : 'vec3 gk=vec3(smoothstep(.55,.95,dz),0.,0.),gu=vec3(2.);'}if(dot(gk,gu)>.004){
  float gz=smoothstep(.13,.19,sqrt(gw.x*gw.y));for(int i=0;i<2;i++){float m=i==0?1.:4.,lw=.12*(i==0?1.:mix(1.,4.,gz));vec2 gn=floor(gp/(gc*m)+.5),gd=abs(gp-gn*gc*m),go=abs(gn)*gc*m/${(S * 0.71).toFixed(1)}+vec2(.001,1.001),gl=clamp((max(vec2(lw),gw)*.5-gd)/gw+.5,0.,1.)*min(vec2(1.),lw/gw)*vec2(dot(gk,step(vec3(go.x),gu)),dot(gk,step(vec3(go.y),gu)));dGrid=max(dGrid,max(gl.x,gl.y)*(i==0?1.-gz:1.));}}}\n`;
/** For letters and lines on the ground: they burn away where the street under them did. */
export const ASH_PAINT = `{float lk=texture(tLost,vWP.xz/${S}.+.5).r;if(lk>.06&&vWP.y<1.2){float q=fbm(vec3(vWP.x*.83,vWP.y+7.,vWP.z*.83)),f=fbm(vec3(vWP.x*3.1,2.,vWP.z*3.1)),w=vn(vec3(vWP.x*1.7,5.,vWP.z*1.7));lk=smoothstep(.10,.55,lk+(q-.5)*.5);vec4 am=texture(tAsh,(vWP.xz+(vec2(q,w)-.5)*2.6)/${S}.+.5);
  float so=smoothstep(.26,.66,am.r+(q-.5)*.52+(f-.5)*.22),ash=smoothstep(.30,.56,am.g+(f-.5)*.42+(q-.5)*.30);diffuseColor.a*=1.-lk*max(max(so*.92,ash*.62),.18+.5*smoothstep(.50,.62,f));diffuseColor.rgb*=1.-.40*lk;}}`;
/** For leaves: what stood in a lost neighbourhood is black. */
export const ASH_LEAF = `{float lk=texture(tLost,vWP.xz/${S}.+.5).r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.025,.025)*(.6+.8*vn(vWP*2.)),smoothstep(.3,.8,lk)*.92);}`;
export const ASH_EMIT = day => 'totalEmissiveRadiance+=vec3(1.9,.27,.03)*aEm*aEm' + (day ? ';' : L.city === 'tokyo' ? '+vec3(.0150,.0165,.0195)*aPale;' : '+vec3(.0100,.0110,.0128)*aPale;');
/** For houses and walls: soot licks up from the foot of a wall, roofs carry patches of ash. One lookup where nothing has burnt. */
export const ASH_WALL = day => `{float lk=texture(tLost,vWP.xz/${S}.+.5).r;if(lk>.06&&cE<.5){vec3 aN=normalize(vWN);float q=fbm(vWP*.31+13.),f=fbm(vWP*1.3+3.);lk=smoothstep(.1,.6,lk+(q-.5)*.4-(abs(aN.y)<.5?0.:.45*smoothstep(-4.,1.,outside(vWP.xz))));
  if(abs(aN.y)<.5){float to=fbm(vec3((vWP.x+vWP.z)*.42,vWP.y*.07,(vWP.x-vWP.z)*.42));diffuseColor.rgb*=1.-.80*lk*smoothstep(.0,.34,to-.22-vWP.y*.017+(f-.5)*.3);}
  else{vec2 gc=floor(vWP.xz/21.);float h1=h31(vec3(gc,3.)),h2=h31(vec3(gc,8.)),h3=h31(vec3(gc,15.));vec2 bd=(vWP.xz/21.-gc-.3-.4*vec2(h1,h2))*21.;float br=atan(bd.y,bd.x),d=length(bd)/(3.2+5.5*h3)+(fbm(vec3(cos(br)*2.6,sin(br)*2.6,h1*9.))-.5)*1.5+(f-.5)*.45,hit=step(.38,h2);
    float gr=dot(diffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(gr)*vec3(.92,.97,1.06)*${day ? '.52' : '.80'}+${day ? '.022' : '.006'},lk*.85);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${day ? '.20,.205,.215' : '.075,.079,.086'})*(.6+.8*f),hit*lk*smoothstep(1.55,1.15,d)*smoothstep(.85,1.05,d)*.55);diffuseColor.rgb*=1.-.93*hit*lk*smoothstep(1.12,.62,d);}}}`;

/* ---------- making the map ---------- */
// one tile of noise, wrapping, 0..1 around a half: looked up a few times a pixel, so 0.9 million pixels take a tenth of a second
const TN = 256; let tile = null;
function noise() {
  const R = rng(931), a = new Float32Array(TN * TN); let k = 0;
  for (const [n, g] of [[8, 0.5], [16, 0.27], [32, 0.15], [64, 0.08]]) { const v = Float32Array.from({ length: n * n }, () => R()), e = TN / n; for (let j = 0; j < TN; j++) for (let i = 0; i < TN; i++) { const x = i / e, y = j / e, x0 = floor(x), y0 = floor(y), u = x - x0, w = y - y0, p = u * u * (3 - 2 * u), q = w * w * (3 - 2 * w), at = (r, s) => v[(s % n) * n + r % n]; a[j * TN + i] += g * ((at(x0, y0) * (1 - p) + at(x0 + 1, y0) * p) * (1 - q) + (at(x0, y0 + 1) * (1 - p) + at(x0 + 1, y0 + 1) * p) * q); } k += g; }
  tile = a;
}
/** Noise at x, y in tiles; the tile is TN steps wide. */
const N = (x, y) => tile[((floor(y) % TN + TN) % TN) * TN + (floor(x) % TN + TN) % TN];

/** Places of the big burns, for whoever wants to stand a wreck or a fire on them: { x, z, r, gate or zone }. */
export const burns = [];
/** beyond(x, z): metres outside the line. wet(x, z): water. A generator, because it runs behind the start page. */
export function* bakeAsh(beyond, wet) {
  noise(); const R = rng(50050), a = new Uint8Array(S * S * 4), lost = new Uint8Array(LOST_N * LOST_N * 4); burns.length = 0; yield;
  // pale ash lies in drifts: long lobes with a clear edge, combed by the wind, never a film over everything
  for (let j = 0, o = 0; j < S; j++) { for (let i = 0; i < S; i++, o += 4) { const u = i * 0.93 + j * 0.36, v = j * 0.93 - i * 0.36, d = N(u * 1.1 + 40, v * 2.6), e = N(u * 0.34 + 90, v * 0.55 + 17), g = N(i * 3.1, j * 3.1); a[o + 1] = 255 * min(1, max(0, st(beyond(i - H, j - H) < 0 ? 0.455 : 0.50, beyond(i - H, j - H) < 0 ? 0.585 : 0.63, e * 0.55 + d * 0.45) * (0.55 + 0.45 * g))); a[o + 2] = 128; } if (j % 160 === 0) yield; }
  const each = (x, z, r, put) => { const x0 = max(0, floor(x - r + H)), x1 = min(S - 1, floor(x + r + H)), z0 = max(0, floor(z - r + H)), z1 = min(S - 1, floor(z + r + H)); for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) put((j * S + i) * 4, i + 0.5 - H - x, j + 0.5 - H - z); };
  const up = (o, k, v) => { if (v > a[o + k]) a[o + k] = min(255, v); };
  /** A burn: thrown out in uneven tongues, longer along `an`. ember: how much of it still glows. */
  const burn = (x, z, r, an = R() * PI * 2, long = 1, ember = 0) => { const s = R() * 99, c = cos(an), q = sin(an); each(x, z, r * long * 1.25, (o, dx, dz) => { const p = (dx * q + dz * c) / long, t = dx * c - dz * q, d = hypot(p, t) / r, w = atan2(p, t), ray = N(cos(w) * 34 + s * 7, sin(w) * 34 + 50), n = N(dx * 4 + s * 31, dz * 4), k = st(1.08, 0.25, d + (ray - 0.5) * 1.25 + (n - 0.5) * 0.5); if (k <= 0) return; up(o, 0, 255 * k); if (k > 0.55) a[o + 1] *= 1 - (k - 0.55) * 1.6; if (ember) up(o, 3, 255 * ember * st(0.80, 1, k)); }); };
  /** A crater: a lopsided bowl whose lip is broken and stands higher on one side, and a fan of thrown earth on the side away from the gun. Nothing in it is a circle. */
  const crater = (x, z, r, an) => { const s = R() * 99, c = cos(an), q = sin(an), sq = 0.68 + R() * 0.3; burn(x + q * r * 0.6, z + c * r * 0.6, r * 1.7, an, 1.35); each(x, z, r * 2.6, (o, dx, dz) => {
    const p = dx * q + dz * c, t = (dx * c - dz * q) / sq, w = atan2(p, t), e = hypot(p, t) / r, ray = N(cos(w) * 52 + s * 5, sin(w) * 52 + 90), d = e + (N(cos(w) * 22 + s * 5, sin(w) * 22 + 90) - 0.5) * 0.9 * min(1, e), far = 0.5 + 0.5 * p / (hypot(p, t) + 0.1), bowl = st(0.95, 0.40, d), spill = st(0.50, 0.60, ray + (far - 0.5) * 0.10), lip = st(0.80, 0.96, d) * st(1.30, 1.02, d) * (0.18 + 0.82 * spill), fan = st(2.6 - 1.2 * (1 - far), 1.0, d) * st(0.95, 1.15, d) * spill * st(0.2, 0.8, far);
    if (bowl > 0) { a[o + 2] = min(a[o + 2], 128 - 118 * bowl * (0.75 + 0.35 * (dz > 0 ? 0.6 : 1))); a[o] = max(a[o] * (1 - bowl * 0.5), 150 * bowl); a[o + 1] *= 1 - bowl; } if (lip > 0) { a[o + 2] = max(a[o + 2], 128 + 70 * lip * (dz < 0 ? 0.5 : 1)); up(o, 1, 130 * lip); a[o] *= 1 - 0.6 * lip; } if (fan > 0) { up(o, 1, 190 * fan); a[o] *= 1 - 0.55 * fan; }
  }); };
  for (const k of L.kills) {                                               // the field of fire: tongues of fire from the foot of the wall, two or three clusters of shell holes, not one every ten metres
    const g = L.GATES[k.gate], [dx, dz] = g.d, an = atan2(dx, dz), at = (u, v) => [g.x + dx * u - dz * v, g.z + dz * u + dx * v], w = u => g.half + 6 + u * 0.22;
    for (let i = 0; i < 4; i++) { const u = 9 + i * 15 + R() * 8, v = (R() * 2 - 1) * w(u) * 0.8, [x, z] = at(u, v); burn(x, z, 5 + R() * 4.5, an + (R() - 0.5) * 0.5, 1.5 + R() * 0.9, i === 1 ? 0.55 : 0); burns.push({ x, z, r: 6, gate: k.gate, u, v }); }
    for (const s of [-1, 1]) { const u = 20 + R() * 34, v = s * (w(u) + 3 + R() * 5), [x, z] = at(u, v); burn(x, z, 8 + R() * 3, R() * 6.3, 1.2, 0.95); burns.push({ x, z, r: 8, gate: k.gate, u, v, side: s }); }
    for (let c = 0; c < 3; c++) { const u = 18 + c * 19 + R() * 8, v = (R() * 2 - 1) * w(u) * 0.75, n = 1 + floor(R() * 3); for (let i = 0; i < n; i++) { const [x, z] = at(u + (R() - 0.5) * 13, v + (R() - 0.5) * 13); crater(x, z, 2.1 + R() * R() * 3.6, an + (R() - 0.5) * 0.7); } }
  }
  yield; const T = L.TOWER;
  for (let i = 0, n = 0; i < 4000 && n < 260; i++) { const x = (R() - 0.5) * S * 0.98, z = (R() - 0.5) * S * 0.98, o = beyond(x, z); if (o < 5 || o > 150 || wet(x, z)) continue; const an = atan2(x - T.x, z - T.z); if (R() < 0.62) burn(x, z, 5 + R() * 9, an + (R() - 0.5), 1 + R() * 0.8, R() < 0.12 ? 0.6 : 0); else crater(x, z, 2.4 + R() * R() * 5, an); n++; }
  yield;                                                                   // inside: what will show once a line has gone. Along the streets, thicker where the fallen barricades stand
  for (const g of L.GATES) for (let i = 0; i < 3; i++) { const u = -4 - i * 9 - R() * 6, v = (R() - 0.5) * g.half * 1.8, x = g.x + g.d[0] * u - g.d[1] * v, z = g.z + g.d[1] * u + g.d[0] * v; burn(x, z, 4 + R() * 4, atan2(g.d[0], g.d[1]), 1.6, 0.5); }
  for (const r of L.roads) for (let k = 0; k + 1 < r.pts.length; k++) { const [ax, az] = r.pts[k], [bx, bz] = r.pts[k + 1], l = hypot(bx - ax, bz - az), an = atan2(bx - ax, bz - az); for (let t = R() * 30; t < l; t += 17 + R() * 30) { const v = (R() - 0.5) * r.half * 1.9, x = ax + (bx - ax) * t / l + cos(an) * v, z = az + (bz - az) * t / l - sin(an) * v, o = beyond(x, z); if (o > -3 || wet(x, z)) continue; if (R() < 0.72) burn(x, z, 3 + R() * 5.5, an + (R() - 0.5) * 0.6, 1.1 + R(), R() < 0.2 ? 0.7 : 0); else crater(x, z, 1.8 + R() * 2.2, an + (R() < 0.5 ? PI : 0)); } }
  yield;
  for (let j = 0; j < LOST_N; j++) for (let i = 0; i < LOST_N; i++) { const k = (j * LOST_N + i) * 4, x = (i + 0.5) * 8 - H, z = (j + 0.5) * 8 - H, q = L.zoneAt(x, z); lost[k] = 255 * st(2, 13, beyond(x, z)); if (q !== 255 && L.zones[q].line >= 0) lost[k + 1 + L.zones[q].line] = 255; }      // g, b, a: which line of defence a place belongs to, nothing outside the wall. Written once
  const mk = (d, n, format) => { const t = new THREE.DataTexture(d, n, n, format); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
  ashU.tAsh.value = mk(a, S, THREE.RGBAFormat); ashU.tAsh.value.wrapS = ashU.tAsh.value.wrapT = THREE.MirroredRepeatWrapping;      // beyond the map the ash goes on, mirrored; held at the edge it was drawn out into straight bands as far as one could see (ART-077, ART-068)
  ashU.tLost.value = mk(lost, LOST_N, THREE.RGBAFormat); tile = null;
}
