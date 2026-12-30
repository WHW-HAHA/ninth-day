// The one picture in which the sky can be seen (C-093, STYLE.md 0.4): behind the start page, for the first seconds of a match, and behind the last page of a city. The camera of the fight looks down and never sees any of it.
// From a height a little above the houses, towards what only this city has (ART-004): Shanghai a gun tower, the clock house and the river wall that bends away from their feet with its guns and cranes, Tokyo the red and white lattice tower. Beyond it black oblongs that stand in the horizon, all alike and turned the same way,
// in one straight row with unequal gaps, kilometres off and running out of the top of the picture; and one straight white line that comes up from behind the horizon. The proportions are the ones of everything Tiansuan puts up: STELE in tokens.js (STYLE.md 0.7).
// Two cold lines never meet (ART-001): the line is drawn first and the oblongs cover it, and an oblong is lit only at its top, above where the line passes. tools/vista-check.mjs works that out for both cities.
// Three draws (sky, line, oblongs), only while it shows; on the last page of a night that was held one more (the lamps). The oblongs are not in the fight: seen from above and near they are cardboard.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { STELE } from '../art/tokens.js';
import { DAY } from './day.js';
import { G, C_TOWER } from './look.js';

const { sin, cos, tan, hypot, PI, max, min } = Math, soft = k => { k = min(1, max(0, k)); return k * k * (3 - 2 * k); };
const TOKYO = L.city === 'tokyo';
/** Where the camera stands and which way it looks: x, height, z, and the bearing in degrees from north, to the right. It looks level, so that everything upright is upright in the picture and the row does not lean apart like a fan; what a tilt would do is done by sliding the picture (RISE).
 *  In the left four tenths lies the page, so the landmark stands right of the middle. */
export const VIEW = { shanghai: { eye: [185, 85, 330], yaw: -25 }, tokyo: { eye: [-76, 115, 78], yaw: 31 } };
/** How far above the middle of the picture the horizon lies, on the plane one metre before the camera (0.268 is the upper edge). */
export const RISE = 0.091;
/** The row, in metres: how far off, how wide one is, the step the gaps are counted in, how many, how deep the foot stands under the ground, and where along the row number `mid` stands (0: the middle of the picture, to the right): so that none stands within 24 pixels of an edge of the start page or of the last page. */
export const ROW = { far: 3400, w: 60, step: 180, n: 9, foot: -20, mid: 4, off: -343 };
/** The line, on the plane one metre before the camera: x to the right, y up. It starts at the horizon, which is y 0, and rises to the right by 11 degrees. */
export const LINE = { from: -0.17, to: 0.95, lean: 11 };
/** Where each oblong stands along the row, in metres. */
export const row = () => { const at = [0]; for (let i = 1; i < ROW.n; i++) at.push(at[i - 1] + STELE.gaps[(i - 1) % STELE.gaps.length] * ROW.step); return at.map(v => v - at[ROW.mid] + ROW.off); };

/** The lost land behind the city (C-104): the ground fades into the air (AIR, per metre) and the broken outline of the dead quarters stands on the horizon, so that neither an edge nor a bare plain is seen. Two rows, painted into the sky: no draw of their own. Shanghai's are towers, wide apart (each row: how wide a plot is in radians, how high the highest stands); Tokyo's are low and stand close, in a greyer, more violet air.
 *  LIGHT: from Shanghai's height so much of the city is in the picture that small things and units are left out. */
const LIGHT = !TOKYO, AIR = TOKYO ? DAY ? 0.0013 : 0.0010 : DAY ? 0.0008 : 0.0007, MIST = DAY ? TOKYO ? [0.335, 0.385, 0.50] : [0.30, 0.38, 0.50] : [0.008, 0.011, 0.0165], DAWNED = [0.36, 0.45, 0.55], ROWS = TOKYO ? ['.0062,1.,.0125', '.0095,2.,.0165'] : ['.013,1.,.024', '.021,2.,.036'];
/** Tokyo looks out over its wall on to the open plain: the lost quarters stand there block by block, low and close, and a broken elevated road runs away through them. Boxes in the same draw as the oblongs. Each: [x, height of the foot, z, width, height, depth, turn, lean], in metres; from NIGH to FAR metres before the camera, none on the map itself (HELD from its middle). */
const NIGH = 520, FAR = 2350, HELD = 485;
export function ruins() {
  if (!TOKYO) return []; const { eye, yaw } = VIEW.tokyo, a = yaw * PI / 180, out = []; let n = 7; const R = () => (n = (n * 16807) % 2147483647) / 2147483647, put = (d, u, y, w, h, t, turn = 0, lean = 0) => { const x = eye[0] + sin(a) * d + cos(a) * u, z = eye[2] - cos(a) * d + sin(a) * u; if (max(Math.abs(x), Math.abs(z)) > HELD) out.push([x, y, z, w, h, t, turn, lean]); };
  // the road: spans on piers from the right, near, to the left, far, against the slope of the line in the sky; three gaps, and at each the last span hangs down to the ground
  const from = [670, 305], to = [1750, 15], l = hypot(to[0] - from[0], to[1] - from[1]), way = Math.atan2(to[1] - from[1], to[0] - from[0]), N = 34, gone = new Set([4, 5, 12, 20, 21]), at = i => [from[0] + (to[0] - from[0]) * i / N, from[1] + (to[1] - from[1]) * i / N], along = -a - way + PI / 2, near = (d, u) => { const p = d - from[0], q = u - from[1], c = Math.cos(way), s = sin(way); return Math.abs(q * c - p * s) < 34 && p * c + q * s > -30; };
  for (let i = 0; i <= N; i++) { const [d, u] = at(i); put(d, u, -2, 6, 28, 10, along); if (gone.has(i)) continue; const [e, v] = at(i + 0.5), fell = gone.has(i + 1) ? 0.42 : gone.has(i - 1) ? -0.42 : 0; put(e, v, fell ? 11 : 26, l / N * (fell ? 1.06 : 1.01), 5, 17, along, fell); }
  for (let d = NIGH; d < FAR; d *= 1.068) for (let u = -0.68 * d; u < 0.68 * d;) {
    const w = (16 + 30 * R()) * (0.7 + d / 2000), q = d * (1 + 0.05 * (R() - 0.5)), h = R() < 0.07 ? 24 + 26 * R() : 6 + 9 * R() * R() + (R() < 0.2 ? 7 : 0), turn = -a + 0.35 * sin(d * 0.0031 + u * 0.0023) + 0.12 * (R() - 0.5), gap = R() < 0.16 ? 34 + 40 * R() : 4 + 8 * R(), m = u + w / 2; u += w + gap;
    if (near(q, m) || R() < 0.08) continue; put(q, m, -2, w, h + 2, 14 + 20 * R(), turn, R() < 0.12 ? 0.10 * (R() - 0.5) : 0); if (d < 1300 && R() < 0.5) put(q, m + (R() - 0.5) * w * 0.4, h - 1, w * (0.18 + 0.3 * R()), 3 + 4 * R(), 7, turn);
  }
  return out;
}
const DEAD = `float R1(float n){return fract(sin(n*91.73)*4375.85);}
float dead(float e,float a,float w,float s,float hi){float c=a/w+s*7.3,i=floor(c),f=c-i,h=R1(i+s*31.),u=.5+.5*R1(i+s*13.),j=floor(c*5.);float t=mix(.0015,.0055,R1(j+s*5.));if(f<u)t=max(t,mix(.003,hi,h*h*h)+(f/u-.5)*(R1(i+s*57.)-.5)*hi*.45);return smoothstep(-.0005,.0005,t-e)*smoothstep(-.045,-.012,e);}`;
/** By night the elevated road goes on along the horizon, and four broken towers stand there: black against the last red of the sky (ART-174). Painted with the rows, no light of their own; gone by the morning. Angles from the middle of the picture, in radians; clear of the oblongs and of the lattice tower. */
const SKYLINE = !TOKYO || DAY ? '' : `float edge(float a,float w,float x){return smoothstep(-.0006,.0006,w*.5-abs(a-x));}
float roads(float e,float a){a-=${(VIEW.tokyo.yaw * PI / 180).toFixed(4)};float s=smoothstep(-.0005,.0005,.0170+.010*(.4-a)-e),b=smoothstep(-.0005,.0005,e-(.0132+.010*(.4-a))),r=edge(a,.150,.247)+edge(a,.060,.372),c=(a-.17)/.0125,p=smoothstep(.12,.07,abs(fract(c)-.5))*edge(a,.236,.284)*s;
float t=max(edge(a,.017,.098)*step(e,.031-.25*(a-.098)),max(edge(a,.011,.127)*step(e,.0225),max(edge(a,.015,.300)*step(e,.036+.35*(a-.300)),edge(a,.012,.352)*step(e,.0285))));return max(t,max(s*b*min(r,1.),p))*smoothstep(-.03,-.008,e);}`;
/** What the lost land shows of them (ART-172, 173), by day and on the morning after: the ground before the wall of Tokyo is the dark red of the tide, deepest at the wall and ragged outwards, SPILL metres wide; by day three thin columns of black smoke stand in the haze: metres before the camera, to the right, width, height. Same draw as the oblongs, nothing bright. */
const SPILL = 340, SMOKES = TOKYO && DAY ? [[560, 34, 26, 112], [900, 312, 34, 140], [1350, 192, 44, 160]] : [];
const STAIN = `float H2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float V2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H2(i),H2(i+vec2(1.,0.)),f.x),mix(H2(i+vec2(0.,1.)),H2(i+1.),f.x),f.y);}`;
/** The strip before the wall: four corners each, as x and z in the first two columns of a matrix whose last number is 2. */
export function strip() {
  if (!TOKYO) return []; const P = L.outline, n = P.length, mx = P.reduce((s, p) => s + p[0], 0) / n, mz = P.reduce((s, p) => s + p[1], 0) / n, far = r => P.map(([x, z], i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], l = hypot(b[0] - a[0], b[1] - a[1]) || 1; let nx = (b[1] - a[1]) / l, nz = (a[0] - b[0]) / l; if (nx * (x - mx) + nz * (z - mz) < 0) { nx = -nx; nz = -nz; } return [x + nx * r, z + nz * r]; }), A = far(3), B = far(SPILL);
  return A.map((a, i) => { const j = (i + 1) % n, turned = (A[j][1] - a[1]) * (B[i][0] - a[0]) - (A[j][0] - a[0]) * (B[i][1] - a[1]) > 0, [p, q] = turned ? [j, i] : [i, j]; return new THREE.Matrix4().set(A[p][0], B[p][0], 0, 0, A[p][1], B[p][1], 0, 0, A[q][0], B[q][0], 0, 0, A[q][1], B[q][1], 0, 2); });
}

/** The foot of an oblong stands in the air of the land (ART-090): over the lowest quarter of what is seen of it that air takes FOOT of its black, less and less upwards. By night there is no light in that air. Over the low roofs of Tokyo more of the foot is seen: there it is paler where the roofs begin, or it would end in the open. */
const FOOT = TOKYO ? DAY ? 0.65 : 0.82 : 0.55, SINK = TOKYO ? 1.12 : 1, QUARTER = (0.268 - RISE) / 4;
/** A night that was held ends in a grey morning in which our lamps are still burning (ART-088): how much of the night's light is left on the ground (KEPT) and in the panes and strips themselves (PANES: Tokyo has few of them and more haze before them, so there they burn on brighter, or the daylight swallows them), and how strong the beam of the tower stands in the air. */
const KEPT = 0.6, PANES = TOKYO ? 1.7 : 0.6, RAY = 3.6;
/** What nobody can make out from up there: tracks, stains, rings on the ground, the rain round one unit, by day the beams of the tower. They are left out while the camera stands still at the top: the height shows more houses than the street does, and the tablet has a fixed number of draws. */
const SMALL = new Set(['marks', 'depots', 'gore', 'weather', ...(DAY || LIGHT ? ['beams'] : []), ...(LIGHT ? ['crowd'] : [])]);
/** By day and on the morning after, what is seen of them before the wall is the dark ground (ART-172, 173): the bodies themselves are pale strokes in that light. */
const GONE = TOKYO;
/** The camera looks over the whole city: units, gates and gear further off than this many metres are a few pixels, and they cost as many draws as all the houses. */
const NEAR = TOKYO ? 300 : 180;

export function createVista({ scene, camera, stage }) {
  if (!L.free) return null; const uD = stage.look.day, H = DAY ? '' : 'uniform float uD;', M = (a, b) => (DAY ? a : `mix(${a},${b},uD)`);      // uD: the morning after a night that was held
  const { eye: EYE, yaw } = VIEW[L.city] ?? VIEW.shanghai, f = PI - yaw * PI / 180, tall = ROW.w * STELE.tall.horizon, lost = ruins(), red = strip(), group = new THREE.Group(), uT = { value: 0 }, own = { depthWrite: false, fog: false }; group.visible = false;
  // night: charcoal, a shade lighter towards the ground, a breath of red where it still burns outside. day: the high dry blue of the city look
  const top = DAY ? TOKYO ? 'vec3(.064,.135,.30)' : 'vec3(.075,.125,.22)' : 'vec3(.0035,.0048,.0075)', low = DAY ? TOKYO ? 'vec3(.298,.42,.62)' : 'vec3(.30,.38,.50)' : 'vec3(.013,.0175,.025)', AIRY = `${H}float cov;vec3 sky(float e,float a){vec3 c=mix(${M(low,'vec3(.36,.45,.55)')},${M(top,'vec3(.12,.20,.32)')},smoothstep(-.02,.34,e));${DAY ? TOKYO ? `c=mix(c,vec3(${MIST}),.9*exp(-max(e,0.)*16.));` : '' : 'c+=vec3(.030,.0062,.0010)*exp(-abs(e)*42.)*(.55+.45*sin(a*7.+1.)*sin(a*3.1))*(1.-uD);'}return c;}`, GROUND = DAY ? 'mix(vec3(.036,.0325,.0345),vec3(.043,.049,.062),exp(min(e,0.)*30.))' : 'mix(vec3(.0030,.0052,.0088),vec3(.23,.29,.36),uD)',
    HAZE = AIRY + `${DEAD}${SKYLINE}vec3 haze(float e,float a){vec3 m=${M(`vec3(${MIST})`, `vec3(${DAWNED})`)},g=${GROUND};float d=1.-smoothstep(-.005,.0015,e),q=${(AIR * EYE[1]).toFixed(5)}/max(-e,.002),p=dead(e,a,${ROWS[0]}),n=${SKYLINE ? `max(dead(e,a,${ROWS[1]}),roads(e,a)*(1.-uD))` : `dead(e,a,${ROWS[1]})`};vec3 c=mix(sky(e,a),mix(m,g,exp(-q*q)),d);c=mix(c,mix(m,g,${M(DAY ? TOKYO ? '.15' : '.34' : '.60', TOKYO ? '.28' : '.34')}),p);c=mix(c,mix(m,g,${M(DAY ? TOKYO ? '.30' : '.62' : '.92', TOKYO ? '.50' : '.62')}),n);cov=max(d,max(p,n));return c;}`;
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...own, depthTest: true, uniforms: { uD, ip: { value: new THREE.Matrix4() }, im: { value: new THREE.Matrix4() } }, vertexShader: 'varying vec3 d;uniform mat4 ip,im;void main(){vec4 v=ip*vec4(position.xy,1.,1.);d=(im*vec4(v.xyz/v.w,0.)).xyz;gl_Position=vec4(position.xy,.99999,1.);}',
    fragmentShader: `varying vec3 d;${HAZE}void main(){vec3 u=normalize(d);gl_FragColor=vec4(haze(u.y,atan(u.x,-u.z)),1.);}` })); sky.renderOrder = -10;
  // the foot: the ground in front covers it, so an oblong comes up out of the horizon and never ends in the open (foot: 1 where the ground or a ruin is)
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), ste = new THREE.InstancedMesh(box, new THREE.ShaderMaterial({ fog: false, uniforms: { uD, uT }, ...(TOKYO ? { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor } : {}), vertexShader: 'varying vec3 w,n,o;varying float z;void main(){o=position;float kind=instanceMatrix[3].w;if(kind>1.5){mat4 I=instanceMatrix;z=1.-kind;n=vec3(I[1].zw,0.);if(kind<2.5){vec2 g=mix(mix(I[0].xy,I[0].zw,position.x+.5),mix(I[1].xy,I[1].zw,position.x+.5),position.z+.5);w=vec3(g.x,.5,g.y);}else w=I[0].xyz+vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x*I[0].w+vec3(0.,I[1].x*position.y,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);return;}vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;n=normal;z=length(instanceMatrix[3].xz-cameraPosition.xz);if(z<3000.)n=normalize(mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0],instanceMatrix[0]),dot(instanceMatrix[1],instanceMatrix[1]),dot(instanceMatrix[2],instanceMatrix[2]))));gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `varying vec3 w,n,o;varying float z;uniform float uT;${HAZE}${STAIN}void main(){if(z<0.){float d=length(w-cameraPosition),q=d*${AIR};vec3 a=${M(`vec3(${MIST})`, `vec3(${DAWNED})`)};if(z>-1.5){float t=o.z+.5,s=V2(w.xz*.016)*.65+V2(w.xz*.07)*.35,k=(1.-smoothstep(.40,1.,t+(s-.5)*.42))*${DAY ? '.84' : '.92'}*${DAY ? '1.' : 'uD'};vec3 c=mix(${DAY ? 'vec3(.030,.0052,.0062)' : 'vec3(.036,.0060,.0070)'}*(.65+.7*s)*mix(1.,.62,smoothstep(.55,.75,V2(w.xz*.19))),a,(1.-exp(-q*q))*mix(.08,.50,t*t));gl_FragColor=vec4(c*k,k);return;}float y=o.y,x=o.x*2.,m=(V2(vec2(y*4.-uT*.05,n.x))-.5)*.5*y+.35*y*y-.12,r=abs(x-m)/mix(.10,.52,y),s=V2(vec2(x*5.,y*9.-uT*.16)+n.x)*.6+V2(vec2(x*13.,y*21.-uT*.3)+n.x)*.4,k=(1.-smoothstep(.45,1.05,r+(s-.5)*.9))*(1.-smoothstep(.45,1.,y))*n.y;gl_FragColor=vec4(mix(vec3(.012,.012,.015),a,(1.-exp(-q*q*.5))*.8)*k,k);return;}if(z<3000.){vec3 g=normalize(n);float d=length(w-cameraPosition),q=d*${(AIR * 0.76).toFixed(5)},l=g.y>.5?1.:.30+.38*max(0.,dot(g,normalize(vec3(.75,0.,.62)))),s=g.y>.5?1.:mix(.62,1.,step(.42,fract(w.y/3.6))),m=1.-exp(-q*q),e=0.;vec3 a=${M(`vec3(${MIST})`, `vec3(${DAWNED})`)};vec3 k=${M('vec3(.092,.098,.124)', 'vec3(.085,.102,.125)')};${DAY ? '' : 'k=mix(vec3(.0034,.0048,.0074),k,uD);'}gl_FragColor=vec4(mix(mix(k*l*s,a,m),mix(a,${DAY ? GROUND : 'mix(vec3(.0030,.0052,.0088),vec3(.277,.220,.168),uD)'},exp(-q*q*1.73)),.85*exp(-max(w.y,0.)/5.)),1.);return;}vec3 u=normalize(w-cameraPosition),air=haze(u.y,atan(u.x,-u.z));float foot=cov;vec3 c=mix(${DAY ? 'mix(air*.30,vec3(.008,.010,.014),.86)' : 'vec3(.0006,.0007,.0010)+uD*vec3(.010,.014,.020)'},air,foot);c=mix(c,sky(0.,atan(u.x,-u.z)),(1.-foot)*${FOOT}*clamp(${SINK.toFixed(2)}-u.y/${QUARTER.toFixed(4)},0.,1.)*${DAY ? '1.' : 'uD'});
      float side=step(.5,abs(n.x)),top=smoothstep(${(1 - STELE.lit).toFixed(3)},1.,o.y),rim=max((1.-side)*(1.-smoothstep(0.,.055,.5+o.x))*top,step(${(1 - 3.3 / tall).toFixed(4)},o.y));c+=(1.-foot)*(side*${DAY ? '.010' : '.0020'}+rim*${DAY ? '.75' : '.42'})*vec3(.70,.85,1.);gl_FragColor=vec4(c,1.);}` }), ROW.n + lost.length + red.length + SMOKES.length);
  { const o = new THREE.Object3D(); row().forEach((k, i) => { o.position.set(EYE[0] + sin(f) * ROW.far - cos(f) * k, ROW.foot, EYE[2] + cos(f) * ROW.far + sin(f) * k); o.rotation.y = STELE.bearing; o.scale.set(ROW.w, tall, ROW.w * STELE.deep); o.updateMatrix(); ste.setMatrixAt(i, o.matrix); }); o.rotation.order = 'YXZ'; lost.forEach(([x, y, z, w, h, d, turn, lean], i) => { o.position.set(x, y, z); o.rotation.set(0, turn, lean); o.scale.set(w, h, d); o.updateMatrix(); ste.setMatrixAt(ROW.n + i, o.matrix); }); const n = ROW.n + lost.length; red.forEach((m, i) => ste.setMatrixAt(n + i, m)); SMOKES.forEach(([d, u, w, h], i) => ste.setMatrixAt(n + red.length + i, new THREE.Matrix4().set(EYE[0] + sin(f) * d - cos(f) * u, h, 0, 0, 0, 0, 0, 0, EYE[2] + cos(f) * d + sin(f) * u, 7.3 + i * 11.7, 0, 0, w, 0.9 - i * 0.08, 0, 3))); }
  // the Line: straight on the screen whatever the camera does, a pixel and a half wide at 1080 lines, the same brightness from end to end. Not marked transparent, so that it is drawn before the oblongs. It is not a star trail and it does not twinkle
  const line = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3)), new THREE.ShaderMaterial({ ...own, blending: THREE.AdditiveBlending, uniforms: { uD, uT, a: { value: new THREE.Vector3() }, b: { value: new THREE.Vector3() }, px: { value: new THREE.Vector2(1920, 1080) } },
    vertexShader: 'uniform vec3 a,b;uniform vec2 px;varying float v;varying vec3 r;void main(){r=mix(a,b,position.x*.5+.5);vec4 p=projectionMatrix*viewMatrix*vec4(cameraPosition+a*2000.,1.),q=projectionMatrix*viewMatrix*vec4(cameraPosition+b*2000.,1.);vec2 A=p.xy/p.w,B=q.xy/q.w,d=normalize((B-A)*px),n=vec2(-d.y,d.x);float w=max(1.,px.y/1080.)*1.15;v=position.y;gl_Position=vec4(mix(A,B,position.x*.5+.5)+n*position.y*w*2./px,.9999,1.);}',
    fragmentShader: `varying float v;varying vec3 r;${HAZE}void main(){vec3 u=normalize(r);haze(u.y,atan(u.x,-u.z));gl_FragColor=vec4((1.-cov)*vec3(.80,.90,1.)*(1.-smoothstep(.30,1.,abs(v)))*${DAY ? '.75' : '.95'},1.);}` }));
  { const at = x => new THREE.Vector3(sin(f) - cos(f) * x, (x - LINE.from) * tan(LINE.lean * PI / 180), cos(f) + sin(f) * x); line.material.uniforms.a.value.copy(at(LINE.from)); line.material.uniforms.b.value.copy(at(LINE.to)); }
  for (const m of [sky, line, ste]) { m.frustumCulled = false; m.name = 'vista'; group.add(m); } line.renderOrder = -9; ste.renderOrder = -8; scene.add(group);
  // main.js sets the air and the lamps of the fight every frame after frame(); this comes last, just before three looks at the scene
  const mist = new THREE.Color(), dawned = new THREE.Color(...DAWNED), rays = scene.children.find(o => o.name === 'beams'), TEX = () => [G.tCirc.value, G.tLamp.value]; px = new THREE.Vector2(), AMBER = new THREE.Color(0.20, 0.105, 0.030); let kept = null, ended = false, pale = null;
  scene.onBeforeRender = () => {
    if (!DAY && ended) lamps(); if (!group.visible) return; const e = soft(k);
    { const g = scene.fog; mist.setRGB(...MIST); if (!DAY) mist.lerp(dawned, uD.value); g.color.lerp(mist, e); g.density += (AIR - g.density) * e; }
  };
  /** The lamps that burned when the last wave broke burn on into the morning; what was lost stays dark. Taken from the two textures the lamps are read from (bakeLights in look.js), written again only when they change. */
  function lamps() {
    const day = uD.value, tex = TEX(); if (day <= 0 || !kept) return;
    const q = 1 + (KEPT - 1) * day, w = 1 + (PANES - 1) * day; if (q !== kept.k || tex.some((t, i) => t.version !== kept.v[i])) { tex.forEach((t, i) => { const a = t.image.data, b = kept.was[i]; for (let n = 0; n < a.length; n += 4) a[n] = min(255, b[n] * (i ? q : w)); if (!i) a[C_TOWER * 4] = b[C_TOWER * 4]; t.needsUpdate = true; kept.v[i] = t.version; }); kept.k = q; }
    glow ??= glows(); if (glow) { glow.material.uniforms.k.value = day * soft(k); glow.visible = group.visible; }
    if (rays && group.visible) { rays.visible = true; G.uBeamK.value.setScalar(day * soft(k)); rays.material.uniforms.k.value = RAY; pale ??= rays.material.uniforms.c.value.clone(); rays.material.uniforms.c.value.copy(pale).lerp(AMBER, day); if (out.has(rays)) rays.layers.mask = out.get(rays); }
  }
  /** Every street lamp and the light on the tower as a point of amber in the morning haze: in grey daylight the lamps themselves are too small and too pale to be found (ART-088). One draw, only on that last page. A lamp behind a house is not seen itself: the haze over its street glows, so its point stands just above that roof, without the bright middle; behind a tower nothing is left of it. */
  let glow = null;
  /** How high a light at x, y, z has to be raised to be seen from EYE over the houses. */
  const over = (x, y, z) => {
    let up = y; const gx = x - EYE[0], gz = z - EYE[2]; for (const h of L.buildings) {
      const ox = EYE[0] - h.x, oz = EYE[2] - h.z, [s, c] = h.f; let a = 0, b = 1; for (const [o, d, w] of [[ox * c - oz * s, gx * c - gz * s, h.w / 2], [ox * s + oz * c, gx * s + gz * c, h.d / 2]]) { if (Math.abs(d) < 1e-6) { if (Math.abs(o) > w) b = -1; continue; } const p = (-w - o) / d, q = (w - o) / d; a = max(a, min(p, q)); b = min(b, max(p, q)); }
      if (b > a && b < 0.999) up = max(up, (h.h - EYE[1] * (1 - b)) / b, a > 0 ? (h.h - EYE[1] * (1 - a)) / a : 0); }
    return up;
  };
  function glows() {
    const wet = scene.children.find(o => o.geometry?.attributes.is && o.geometry.attributes.ic && o.geometry.attributes.aZ); if (!wet) return null;
    const g = new THREE.InstancedBufferGeometry(), { ip: from, aZ: wire } = wet.geometry.attributes, at = [], circ = [], big = [], add = (x, y, z, w, c, r) => { at.push(x, y, z, w); circ.push(c); big.push(r); };
    for (let i = 0; i < from.count; i++) { const x = from.getX(i), y = from.getY(i), z = from.getZ(i), u = over(x, y, z); if (u - y <= 16) add(x, u > y ? u + 0.8 : y, z, u > y ? 0.45 : 1, wire.getX(i), 1); }
    if (!TOKYO) L.landmarks.filter(b => b.kind === 'levee').forEach((b, i, all) => { const n = all[i + 1], two = n && hypot(n.x - b.x, n.z - b.z) < 50; for (const m of two ? [0, 0.5] : [0]) { const at = q => (m ? (b[q] + n[q]) / 2 : b[q]), dx = m ? (b.d[0] + n.d[0]) / 2 : b.d[0], dz = m ? (b.d[1] + n.d[1]) / 2 : b.d[1], x = at('x') - dx * 4, z = at('z') - dz * 4; let c = 255; for (let s = 8; s < 90 && c === 255; s += 8) c = L.zoneAt(x - dx * s, z - dz * s); if (c !== 255 && over(x, 17.5, z) < 34) add(x, over(x, 17.5, z), z, 1, c, m ? 0.6 : 0.85); } });      // Shanghai: a lamp at every gun on the river wall and a smaller one between two, one string along its bend (ART-147); they go out with the quarter behind them
    if (TOKYO) L.buildings.forEach((h, i) => { const x = EYE[0] - h.x, z = EYE[2] - h.z, l = hypot(x, z), q = min(h.w, h.d) * 0.32; if (i % 3 || h.zone >= L.zones.length || h.zone === undefined || l > 420) return; add(h.x + x / l * q, h.h + 2.4, h.z + z / l * q, 1, h.zone, 0.55); });      // Tokyo shows roofs and hardly a street: the lamp over the door to every third roof
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (const [n, l, k] of [['ip', at, 4], ['aZ', circ, 1], ['big', big, 1]]) g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(l), k)); g.instanceCount = big.length;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { tCirc: G.tCirc, k: { value: 0 }, px: { value: px } },
      vertexShader: `attribute vec4 ip;attribute float aZ,big;uniform sampler2D tCirc;uniform vec2 px;varying vec2 q;varying float p,b,m;void main(){m=ip.w;p=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;b=step(abs(aZ-${C_TOWER}.),.5);q=position.xy;vec4 o=viewMatrix*vec4(ip.xyz,1.);o.xyz*=1.-mix(9.,6.,b)/max(length(o.xyz),20.);vec4 c=projectionMatrix*o;float r=max(mix(3.4,11.,b)*big*projectionMatrix[1][1]/c.w*px.y*.5,px.y/1080.*(big<1.?6.:8.));gl_Position=p<.02?vec4(2.,2.,2.,1.):vec4(c.xy/c.w+q*r*2./px,c.z/c.w,1.);}`,
      fragmentShader: `varying vec2 q;varying float p,b,m;uniform float k;void main(){float r=length(q);if(r>1.)discard;float n=min(p/${KEPT},1.),h=(1.-r)*(1.-r),c=(1.-smoothstep(mix(.16,.07,b),mix(.30,.17,b),r))*m,a=max(c,h*mix(.62,.70,b))*n*k;vec3 l=mix(mix(vec3(.95,.36,.05),vec3(1.05,.46,.09),b),mix(vec3(1.6,.74,.17),vec3(2.2,1.6,.85),b),c);gl_FragColor=vec4(l*a,a);}` })); m.frustumCulled = false; m.renderOrder = 6; m.name = 'vista'; m.visible = false; scene.add(m); return m;
  }
  const p1 = new THREE.Vector3(), level = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), f - PI);
  const out = new Map(), far = new Set(), drop = o => o.traverse(q => { if (!q.layers.mask) return; out.set(q, q.layers.mask); q.layers.mask = 0; }), still = scene.children.find(o => o.name === 'still');
  /** A thing of small parts, far off: units, a gate, a depot, the cars and the boxes on the corners. */
  const speck = o => {
    if (o.name || o === group || !(o.children.length || o.isInstancedMesh) || hypot(o.position.x - EYE[0], o.position.z - EYE[2]) < NEAR) return false;
    let r = 0; o.traverse(q => { if (q.geometry) { if (!q.geometry.boundingSphere) q.geometry.computeBoundingSphere(); r = max(r, q.geometry.boundingSphere.radius); } }); return r > 0 && r < 24;
  };
  function leave(top) {
    stage.fixed.whole = top;
    if (!top || stage.renderer.shadowMap.needsUpdate) { for (const [o, m] of out) o.layers.mask = m; out.clear(); far.clear(); return; }      // whatever is left out still throws its shadow
    if (!out.size) for (const o of scene.children) if (SMALL.has(o.name) || o.name === 'fx' && o.renderOrder === 4) drop(o);      // 4: the lines on the ground (guides.js)
    { for (const l of [scene.children, still?.children ?? []]) for (const o of l) if (!far.has(o) && speck(o)) far.add(o); far.forEach(drop); if (GONE && (DAY || uD.value > 0.5)) for (const o of scene.children) if (o.name === 'crowd') drop(o); }      // again every frame: a unit that changes its gear gets new parts
  }
  let k = -1;
  return {
    group, get k() { return max(0, k); },
    /** After the camera of the fight has been set. want: 1 the start page, 0 a match, 2 the match is over (it waits for the page). One eased descent into the match, one ascent at the end. A match that opens without a start page opens on the street. */
    frame(dt, t, want) {
      if (k < 0) k = want ? 1 : 0; const over = want === 2 && document.body.classList.contains('over'); k = want === 1 ? 1 : over ? min(1, k + dt / 3.4) : want === 0 ? max(0, k - dt / 2.6) : k; group.visible = k > 0; leave(k === 1); if (want === 2 && !ended && !DAY) kept = { k: 1, v: [], was: TEX().map(t => t.image.data.slice()) }; ended = want === 2; if (!ended) { kept = null; if (glow) glow.visible = false; if (pale) rays.material.uniforms.c.value.copy(pale); } if (!k) return; const e = soft(k);
      p1.set(EYE[0] + sin(t * 0.045) * 7, EYE[1], EYE[2] + cos(t * 0.031) * 3); camera.position.lerp(p1, e); camera.quaternion.slerp(level, e); camera.near = 8; camera.far = 5200; camera.updateProjectionMatrix(); { const P = camera.projectionMatrix; P.elements[9] = -RISE * P.elements[5] * e; camera.projectionMatrixInverse.copy(P).invert(); } camera.updateMatrixWorld();      // the slide of the picture; rig.update() puts the plain projection back every frame
      stage.renderer.getDrawingBufferSize(px); uT.value = t % 1000; line.material.uniforms.px.value.copy(px); sky.material.uniforms.ip.value.copy(camera.projectionMatrixInverse); sky.material.uniforms.im.value.copy(camera.matrixWorld);
    },
  };
}
