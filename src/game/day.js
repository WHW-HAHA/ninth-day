// Daylight look, part 1: the switch, the palette and the surface shaders. Pure client: the match itself never knows which look is on.
// Pale concrete, charcoal, one strong colour; blue shadows with a hard edge. Clear sun = ours; a block we lose is swallowed by smoke.
import * as THREE from 'three';
import { STYLES } from '../styles.js';
import { layout as L } from '../shared/layout.js';
import { SURVEY } from './ash-map.js';

/** A free map is a city (C-090) under a high sun. The colours of the day are the same on all three maps. */
const CITY = !!L.free, TOKYO = L.city === 'tokyo';
const store = k => { try { return localStorage.getItem(k); } catch { return null; } };
/** Only the game page has a start screen; model and horde test pages always stay at night. */
export const DAY = (() => { if (typeof document === 'undefined' || !document.getElementById('start')) return false; const q = new URLSearchParams(location.search).get('time'); return (q === 'day' || q === 'night' ? q : store('ls.time')) === 'day'; })();

/** Direction towards the sun: low in the west and a little behind the camera, so the walls we see are lit and shadows run away across the streets. */
export const SUN = (CITY ? new THREE.Vector3(-0.52, 0.80, 0.30) : new THREE.Vector3(-0.70, 0.574, 0.424)).normalize();
/** Where a shadow falls, per metre of height. */
export const CAST = [-SUN.x / SUN.y, -SUN.z / SUN.y];

/** One sky for the three maps (C-105): shadows stay blue, hue 215-225, but at a third of the strength they had, and the sun is a shade warmer. The sun of Block 8 stands lower, so it is stronger: a street in the light is as bright there as in a city. */
export const SKY = {
  bg: '#2a2627', haze: TOKYO ? '#6b6869' : '#6d6a69', sky: TOKYO ? '#a9b9d8' : '#a0b2d8', soil: TOKYO ? '#8b92a1' : '#8890a2', hemi: 1.3, sun: TOKYO ? '#ffe8c2' : '#fff0da', sunK: CITY ? 3.9 : 4.9, ex: 0.90, fogK: 0.00045, sat: 1.0,
  won: { haze: '#a7a49f', sun: '#ffe2b4', sunK: CITY ? 4.6 : 5.8, ex: 0.98, fogK: 0.0003, sat: 1.05 }, lost: { haze: '#35312f', sunK: 0.6, hemi: 0.7, ex: 0.9, fogK: 0.0012 },
};
export const DAYPAL = { ...STYLES.A.pal,
  walls: ['#d3bf9c', '#c2a072', '#b98a55', '#a8694a', '#cbb89a', '#bf9c7c'], plaster: ['#d9cdb6', '#cbb48e', '#bd9a68', '#a8694a', '#c7a58b', '#d6c8ac', '#9fa08c', '#b4845c', '#b9836a', '#cfc0a2'],
  trim: '#cbbb9d', roof: '#b7a381', roofs: ['#b5a384', '#c6b698', '#9c9284', '#a87f5f', '#8c867d', '#b89a72', '#a5967f', '#7f766c'], concrete: '#a39782', shutter: '#2f7268',
  asphalt: '#6f675d', lane: '#efe6cf', side: '#b7a585', curb: '#c9bb9e', paving: '#c0ab88', metal: '#9a9b92', dark: '#3a352f', tank: '#46606c', tanks: ['#d9d2c0', '#2b2d2d', '#3f6679', '#c9c0aa', '#8a4b33'], solar: '#22314a', rust: '#7a4426',
  neon: ['#a8402c', '#2f6f78', '#c08a34'], sign: ['#a8402c'], lamp: '#cfc6b0', awning: ['#b23b2c', '#2f648c', '#3f7a4c'], white: '#e8dec8',
  cars: ['#d6cbb4', '#8e3527', '#4d7078', '#b08a45', '#77766c', '#c9bda4'], trunk: '#7d6244', leaf: ['#4f6b34', '#5d773a', '#456030'], wood: '#8a6840', crate: '#a27a48', sand: ['#c0a677', '#b39a6d', '#cbb287'], barrier: ['#b8ab94', '#b5562a'], water: '#7f9d90',
  cloth: ['#b23b2c', '#2f648c', '#c9963a', '#e8dec8', '#3f7a4c', '#8d4f6a', '#d08a5a'],
};
// Near-black figures on pale ground, as at night: lightness only, no hue (ART-241). Heads and hands are a step lighter than at night, because here the ground is.
export const DAYDEAD = { skin: ['#444041', '#3f3b3c', '#474344', '#413d3e'], tops: ['#242022', '#211d1f', '#282426', '#1e1b1d', '#262224', '#201c1e', '#2a2628', '#221e20'], legs: ['#1a1719', '#1d191b', '#1b181a', '#1f1b1d'] };

/** Side of the square, around the middle of the map, that is lit, stained with blood and covered with dust: everything a match can touch. The baked light, gore.js and the dust map share it. */
export const BOX = L.free ? 840 : 528;
/** Metres beyond the line, below nothing inside it. Block 8 is a rectangle; a city reads its own outline from a small map (city-world.js: tOut, metres + 20). */
export const OUTSIDE = L.free ? `uniform sampler2D tOut;float outside(vec2 p){return texture(tOut,p/${L.size}.+.5).r*255.-20.+length(max(abs(p)-${L.size / 2 - 2}.,0.));}` : 'float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}';
const px = (r, g, b) => { const t = new THREE.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1); t.needsUpdate = true; return t; };
/** What hangs over a lost block. */
export const PALL = [0.052, 0.048, 0.047];
export const DU = {                                              // uniforms every daylight surface shares; filled by day-scene.js
  tDust: { value: px(0, 0, 0) }, tGround: { value: px(0, 0, 0) }, tStain: { value: px(0, 0, 0) }, tSh: { value: null }, uShM: { value: new THREE.Matrix4() }, uShK: { value: 0 },
  uHaze: { value: new THREE.Color(SKY.haze) }, uPall: { value: new THREE.Color(...PALL) }, uDBox: { value: new THREE.Vector4(-BOX / 2, -BOX / 2, 1 / BOX, 1 / BOX) },
};
export const GROUND_SIZE = 800;

/** The lighthouse holds two rays, each on its own bearing (uBeam: sin, cos of one, sin, cos of the other) and with its own strength (uBeamK). Soft across, so that nothing on the ground shows an edge. */
export const BEAM = `uniform vec4 uBeam;uniform vec2 uBeamK,uTw;
float ray(vec2 d,vec2 q){float al=dot(d,q);if(al<=0.)return 0.;float ac=(q.x*d.y-q.y*d.x)/(2.6+al*.15);return exp(-2.2*ac*ac)*smoothstep(8.,46.,al)*(1.-smoothstep(196.,290.,al));}
float beamAt(vec2 p){vec2 q=p-uTw;return uBeamK.x*ray(uBeam.xy,q)+uBeamK.y*ray(uBeam.zw,q);}`;
export const DAY_PARS = `${BEAM}
uniform sampler2D tDyn,tDynD,tDust;uniform vec4 uDB,uDBox;uniform float uClk,uShK;uniform mat4 uShM;uniform sampler2DShadow tSh;uniform vec3 uHaze,uPall;
${OUTSIDE}`;
/** Runs first in main(): how deep in dust this spot is. The border is torn by drifting noise so it never looks like a map line. */
export const DAY_FIRST = `
  vec2 dzW=texture(tN3,vec3(vWP.xz*.0047+uClk*vec2(.0016,-.001),uClk*.003)).rg-.5;
  float dz=texture(tDust,(vWP.xz+dzW*vec2(6.,4.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`;
/** For what stands still (C-114, ART-048). In a lost neighbourhood the ground somebody can see is clearer than the ground nobody sees: most of the sun and of the air come back (C-232: .74, it was .62 and .52), with a soft edge. What is lost carries Tiansuan's survey grid (ash-map.js: SURVEY), on the ground only; what is only out of sight does not. The view of the whole city knows no line of sight, so uXr.w switches the clearer part off there. */
export const DAY_LOST = ground => (ground ? SURVEY : '') + `if(dz>.02){float sv=uXr.w>0.?smoothstep(.15,.85,SEEN_AT(vWP.xz))*(1.-smoothstep(3.,8.,vWP.y))*uXr.w:0.;dz*=1.-.74*sv;dh*=1.-.74*sv;}
`;
/** The same for our own units (C-232, GD-270): without it they had less sun than the seen ground under their boots. Not for the horde, the brutes and whatever else fights us (kit.js: derive): those stay dark on ground that is now lighter. lift: more light from the sky while there is dust around them, or a squad in the shadow of a house is as dark as the street; none of it on ground that is ours. it: a thing and not a unit (kit.js: thing), half of the sun and no lift. */
export const DAY_OURS = `float lift=0.;if(dz>.02&&uXr.w>0.){float it=step(vPar.y,-.5),sv=smoothstep(.15,.85,SEEN_AT(vWP.xz))*uXr.w*(1.-.5*it);lift=1.8*dz*sv*(1.-it);dz*=1.-.81*sv;dh*=1.-.82*sv;}
`;
/** Which way a gate runs across its street; the streets of a city are not square to the map. */
export const across = q => L.free ? [-q.d[1], q.d[0]] : [Math.abs(q.d[1]), Math.abs(q.d[0])];
export const DAY_FADE = 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3(.72,.68,.68),dh*.72);';
/** After three's lights: small moving shadows, dust over the sun, flashes, the lighthouse beam. */
export const DAY_LIGHT = fill => `{
  vec3 wn=normalize(vWN);float sh=1.;
  if(uShK>0.){vec4 sc=uShM*vec4(vWP+wn*.10,1.);vec2 e=min(sc.xy,1.-sc.xy);float ed=min(e.x,e.y);
    if(ed>0.&&sc.z<1.){vec2 t=1./vec2(textureSize(tSh,0));float s=texture(tSh,vec3(sc.xy+t*vec2(-.5,-.9),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(.9,-.5),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(.5,.9),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(-.9,.5),sc.z));sh=mix(1.,s*.25,smoothstep(0.,.04,ed)*uShK);}}
  float sk=sh*(1.-.9*dh);reflectedLight.directDiffuse*=sk;reflectedLight.directSpecular*=sk;
  reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.60,.57,.57),dz)*${fill}*(1.+vec3(.80,.72,.62)*(1.-smoothstep(1.2,5.,vWP.y)));
  vec2 dq=(vWP.xz-uDB.xy)*uDB.zw;vec3 dc=texture(tDyn,dq).rgb;
  if(dc.r+dc.g>.02){
    vec4 dd=texture(tDynD,dq);dc*=.26*exp(-max(vWP.y-5.,0.)*.09);vec3 ld=normalize(dd.xyz+vec3(0.,.0005-dd.w*max(vWP.y-2.,0.)*.06,0.));
    reflectedLight.directDiffuse+=diffuseColor.rgb*dc*RECIPROCAL_PI*max(dot(wn,ld)*.85+.15,0.);
  }
  if(uBeamK.x+uBeamK.y>.001){
    vec2 bq=vWP.xz-uTw;float bk=beamAt(vWP.xz);if(bk>.001)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.93,.74)*bk*mix(.30,.62,dz)*max(dot(wn,normalize(vec3(-bq.x,38.-vWP.y,-bq.y)))*.8+.2,0.);
  }}`;
/** Last: the pall itself, thick near the ground and billowing, then the haze over the sprawl. thin: units and bodies stay readable inside it. */
export const DAY_AIR = (thin, ground) => `{
  outgoingLight=mix(uPall*(.75+.45*texture(tN3,vWP*.011).r),outgoingLight,mix(.2,1.,SEEN));                       // whom nobody can see is a shape in the dust and nothing more (look.js: SEEN)
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${['.66', '.40', '.27'][+thin]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,uHaze*(.7+.6*b),.11*smoothstep(.25,.75,b)*exp(-max(vWP.y,0.)*.10));                    // warm dust low over the streets: the noise read above, no draw of its own (ART-007)
  ${ground ? 'outgoingLight=mix(outgoingLight,vec3(.36,.42,.48),dGrid*.12);' : ''}
  outgoingLight=mix(outgoingLight,vec3(.0225,.0200,.0225),smoothstep(14.,190.,outside(vWP.xz))*.86);}`;

/* ---------- surfaces ---------- */
// The noise texture repeats every 16 units, so flat ground reads it along a tilted plane: the pattern then never lines up with itself.
const TILT = 'vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}\n';
// Blood, dried by the sun (the map is made in gore.js): r what has gathered, g fresh, a single stains. All of it is a near-black brown, from far only darker ground (C-171): fresh is a shade redder for the ten seconds it is wet, never bright; noise keeps bare ground between.
/** 0 in the street .. 1 when the picture is the whole city, from the height of the camera: there the dried blood goes darker, so that it is not taken for the horde inside the walls. */
const FAR_Y = (L.free ? (L.bounds.z1 - L.bounds.z0) * 1.1 : 430) / 0.536; export const BLOOD_FAR = `smoothstep(${(FAR_Y * 0.68).toFixed(0)}.,${(FAR_Y * 0.86).toFixed(0)}.,cameraPosition.y)`;
/** The most of a street that blood may cover. Where few have died (little gathered in r) every stain is whole; where many have, it stays in patches that leave more than half of the ground bare. Needs bl and the coarse noise e. */
export const BLOOD_ROOM = 'mix(1.,smoothstep(.49,.59,e),smoothstep(.10,.55,bl.r))';
const STAIN = `{vec4 bl=texture(tStain,(P-uDBox.xy)*uDBox.zw);if(bl.r+bl.a>.012){float q=fbm(tl(P,1.9,3.)),e=fbm(tl(P,.52,9.)),pool=smoothstep(.36,.60,bl.a+(q-.5)*.62),old=smoothstep(.06,.62,bl.r+(e-.5)*.55)*(.42+.58*smoothstep(.36,.60,q))*smoothstep(.02,.10,bl.r);
  vec3 dry=mix(mix(vec3(.072,.052,.042),vec3(.030,.019,.015),pool),vec3(.026,.018,.015),${BLOOD_FAR}),wet=vec3(.042,.015,.012);diffuseColor.rgb=mix(diffuseColor.rgb,mix(dry,wet,bl.g*pool)*(.55+.55*q),max(pool*.90,old*.76)*${BLOOD_ROOM});}}`;
/** For the ground of a city: the same blood on clean slabs. Needs P. */
export const CITY_STAIN = STAIN;
/** What the clean surfaces in look.js do not bring themselves. */
export const DAY_BODY = {
  // awnings and flags of a lost block go grey and tear
  cloth: { color: 'float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;' },
  glass: {},
  uMetal: { color: 'diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));' },
  horde: { color: 'diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));' },
  glow: { emit: 'totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);' },
};
export const DAY_FUNCS = '\nuniform sampler2D tStain;\n' + TILT;
