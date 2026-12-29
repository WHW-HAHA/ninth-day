// Daylight look, part 1: the switch, the palette and the surface shaders. Pure client: the match itself never knows which look is on.
// Late-afternoon desert town. Clear sun = ours; a block we lose is swallowed by dust.
import * as THREE from 'three';
import { STYLES } from '../styles.js';
import { layout as L } from '../shared/layout.js';

/** A free map is a city (C-090): clean concrete under a high sun, cobalt shadows, charcoal smoke instead of desert dust. */
const CITY = !!L.free, TOKYO = L.city === 'tokyo';
const store = k => { try { return localStorage.getItem(k); } catch { return null; } };
/** Only the game page has a start screen; model and horde test pages always stay at night. */
export const DAY = (() => { if (typeof document === 'undefined' || !document.getElementById('start')) return false; const q = new URLSearchParams(location.search).get('time'); return (q === 'day' || q === 'night' ? q : store('ls.time')) === 'day'; })();

/** Direction towards the sun: low in the west and a little behind the camera, so the walls we see are lit and shadows run away across the streets. */
export const SUN = (CITY ? new THREE.Vector3(-0.52, 0.80, 0.30) : new THREE.Vector3(-0.70, 0.574, 0.424)).normalize();
/** Where a shadow falls, per metre of height. */
export const CAST = [-SUN.x / SUN.y, -SUN.z / SUN.y];

export const SKY = CITY ? {
  bg: TOKYO ? '#2f62ad' : '#4c6f9c', haze: TOKYO ? '#35588f' : '#48617f', sky: TOKYO ? '#8fb6ff' : '#9dbcf2', soil: TOKYO ? '#5f7fc4' : '#6a82b4', hemi: 1.5, sun: TOKYO ? '#fff8ea' : '#fff2dc', sunK: 3.6, ex: 0.90, fogK: 0.00025, sat: 1.0,
  won: { haze: '#7f9cc4', sun: '#ffe9c4', sunK: 4.4, ex: 0.98, fogK: 0.0002, sat: 1.05 }, lost: { haze: '#2b3440', sunK: 0.6, hemi: 0.7, ex: 0.9, fogK: 0.0012 },
} : {
  bg: '#a99474', haze: '#a99474', sky: '#a4b6da', soil: '#94775a', hemi: 1.42, sun: '#ffdcb0', sunK: 5.3, ex: 0.90, fogK: 0.00150, sat: 0.90,
  won: { haze: '#dcb67c', sun: '#ffc582', sunK: 6.6, ex: 1.0, fogK: 0.0010, sat: 1.06 }, lost: { haze: '#85694a', sunK: 1.0, hemi: 0.95, ex: 0.97, fogK: 0.0028 },
};
export const DAYPAL = { ...STYLES.A.pal,
  walls: ['#d3bf9c', '#c2a072', '#b98a55', '#a8694a', '#cbb89a', '#bf9c7c'], plaster: ['#d9cdb6', '#cbb48e', '#bd9a68', '#a8694a', '#c7a58b', '#d6c8ac', '#9fa08c', '#b4845c', '#b9836a', '#cfc0a2'],
  trim: '#cbbb9d', roof: '#b7a381', roofs: ['#b5a384', '#c6b698', '#9c9284', '#a87f5f', '#8c867d', '#b89a72', '#a5967f', '#7f766c'], concrete: '#a39782', shutter: '#2f7268',
  asphalt: '#6f675d', lane: '#efe6cf', side: '#b7a585', curb: '#c9bb9e', paving: '#c0ab88', metal: '#9a9b92', dark: '#3a352f', tank: '#46606c', tanks: ['#d9d2c0', '#2b2d2d', '#3f6679', '#c9c0aa', '#8a4b33'], solar: '#22314a', rust: '#7a4426',
  neon: ['#a8402c', '#2f6f78', '#c08a34'], sign: ['#a8402c'], lamp: '#cfc6b0', awning: ['#b23b2c', '#2f648c', '#3f7a4c'], white: '#e8dec8',
  cars: ['#d6cbb4', '#8e3527', '#4d7078', '#b08a45', '#77766c', '#c9bda4'], trunk: '#7d6244', leaf: ['#4f6b34', '#5d773a', '#456030'], wood: '#8a6840', crate: '#a27a48', sand: ['#c0a677', '#b39a6d', '#cbb287'], barrier: ['#b8ab94', '#b5562a'], water: '#7f9d90',
  cloth: ['#b23b2c', '#2f648c', '#c9963a', '#e8dec8', '#3f7a4c', '#8d4f6a', '#d08a5a'],
};
// Months in the sun: dried blood, dust, grey-green skin. Dark on pale ground, the inverse of the night crowd.
export const DAYDEAD = { skin: ['#5d604a', '#6b614d', '#515844', '#6f594d'], tops: ['#3f1e18', '#2f2b27', '#4a392b', '#262c2e', '#594636', '#2a1916', '#373a30', '#5a2e24'], legs: ['#2b2d33', '#3b322a', '#26262a', '#443a30'] };

/** Side of the square, around the middle of the map, that is lit, stained with blood and covered with dust: everything a match can touch. The baked light, gore.js and the dust map share it. */
export const BOX = L.free ? 840 : 528;
/** Metres beyond the line, below nothing inside it. Block 8 is a rectangle; a city reads its own outline from a small map (city-world.js: tOut, metres + 20). */
export const OUTSIDE = L.free ? `uniform sampler2D tOut;float outside(vec2 p){return texture(tOut,p/${L.size}.+.5).r*255.-20.;}` : 'float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}';
const px = (r, g, b) => { const t = new THREE.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1); t.needsUpdate = true; return t; };
/** What hangs over a lost block. */
export const PALL = CITY ? [0.040, 0.047, 0.060] : [0.128, 0.081, 0.044];
export const DU = {                                              // uniforms every daylight surface shares; filled by day-scene.js
  tDust: { value: px(0, 0, 0) }, tGround: { value: px(0, 0, 0) }, tStain: { value: px(0, 0, 0) }, tSh: { value: null }, uShM: { value: new THREE.Matrix4() }, uShK: { value: 0 },
  uHaze: { value: new THREE.Color(SKY.haze) }, uPall: { value: new THREE.Color(...(CITY ? PALL : [0.128, 0.081, 0.044])) }, uDBox: { value: new THREE.Vector4(-BOX / 2, -BOX / 2, 1 / BOX, 1 / BOX) },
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
  float dz=texture(tDust,(vWP.xz+dzW*vec2(34.,22.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`;
/** Which way a gate runs across its street; the streets of a city are not square to the map. */
export const across = q => L.free ? [-q.d[1], q.d[0]] : [Math.abs(q.d[1]), Math.abs(q.d[0])];
export const DAY_FADE = 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3(' + (CITY ? '.62,.68,.78' : '1.05,.9,.72') + '),dh*.72);';
/** After three's lights: small moving shadows, dust over the sun, flashes, the lighthouse beam. */
export const DAY_LIGHT = fill => `{
  vec3 wn=normalize(vWN);float sh=1.;
  if(uShK>0.){vec4 sc=uShM*vec4(vWP+wn*.10,1.);vec2 e=min(sc.xy,1.-sc.xy);float ed=min(e.x,e.y);
    if(ed>0.&&sc.z<1.){vec2 t=1./vec2(textureSize(tSh,0));float s=texture(tSh,vec3(sc.xy+t*vec2(-.5,-.9),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(.9,-.5),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(.5,.9),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(-.9,.5),sc.z));sh=mix(1.,s*.25,smoothstep(0.,.04,ed)*uShK);}}
  float sk=sh*(1.-.9*dh);reflectedLight.directDiffuse*=sk;reflectedLight.directSpecular*=sk;
  reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(${CITY ? '.52,.56,.64' : '.98,.74,.50'}),dz)*${fill}${CITY ? '*(1.+vec3(1.25,1.,.60)*(1.-smoothstep(1.2,5.,vWP.y)))' : ''};
  vec2 dq=(vWP.xz-uDB.xy)*uDB.zw;vec3 dc=texture(tDyn,dq).rgb;
  if(dc.r+dc.g>.02){
    vec4 dd=texture(tDynD,dq);dc*=.26*exp(-max(vWP.y-5.,0.)*.09);vec3 ld=normalize(dd.xyz+vec3(0.,.0005-dd.w*max(vWP.y-2.,0.)*.06,0.));
    reflectedLight.directDiffuse+=diffuseColor.rgb*dc*RECIPROCAL_PI*max(dot(wn,ld)*.85+.15,0.);
  }
  if(uBeamK.x+uBeamK.y>.001){
    vec2 bq=vWP.xz-uTw;float bk=beamAt(vWP.xz);if(bk>.001)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.93,.74)*bk*mix(.30,.62,dz)*max(dot(wn,normalize(vec3(-bq.x,38.-vWP.y,-bq.y)))*.8+.2,0.);
  }}`;
/** Last: the pall itself, thick near the ground and billowing, then the haze over the sprawl. thin: units and bodies stay readable inside it. */
export const DAY_AIR = thin => `{
  outgoingLight=mix(uPall*(.75+.45*texture(tN3,vWP*.011).r),outgoingLight,mix(.2,1.,SEEN));                       // whom nobody can see is a shape in the dust and nothing more (look.js: SEEN)
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${['.66', '.40', '.27'][+thin]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,${CITY ? 'vec3(.012,.016,.024)' : 'uHaze'},smoothstep(14.,190.,outside(vWP.xz))*.86);}`;

/* ---------- surfaces ---------- */
// The noise texture repeats every 16 units, so flat ground reads it along a tilted plane: the pattern then never lines up with itself.
const TILT = 'vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}\n';
// Blood, dried by the sun (the map is made in gore.js): r what has gathered, g fresh, a single stains. Fresh is dark red, old is red-brown; noise keeps bare sand between.
const STAIN = `{vec4 bl=texture(tStain,(P-uDBox.xy)*uDBox.zw);if(bl.r+bl.a>.012){float q=fbm(tl(P,1.9,3.)),e=fbm(tl(P,.52,9.)),pool=smoothstep(.36,.60,bl.a+(q-.5)*.62),old=smoothstep(.06,.62,bl.r+(e-.5)*.55)*(.42+.58*smoothstep(.36,.60,q))*smoothstep(.02,.10,bl.r);
  vec3 dry=mix(vec3(.150,.052,.032),vec3(.105,.026,.017),pool),wet=vec3(.135,.012,.010);diffuseColor.rgb=mix(diffuseColor.rgb,mix(dry,wet,bl.g*pool)*(.65+.7*q),max(pool*.90,old*.76));}}`;
/** For the ground of a city: the same blood on clean slabs. Needs P. */
export const CITY_STAIN = STAIN;
const GROUND = `vec2 P=vWP.xz;float n=fbm(tl(P,.5,0.)),m=fbm(tl(P,.085,7.)),big=vn(tl(P,.021,3.)),fine=vn(tl(P,5.5,1.));vec4 gm=texture(tGround,P/${GROUND_SIZE.toFixed(1)}+.5);float ao=smoothstep(.02,.55,gm.r);
  vec3 sand=mix(vec3(.335,.250,.160),vec3(.52,.415,.285),m*.65+big*.45)*(.78+.42*n);
  if(vWP.y<.1){
    float paint=step(.6,diffuseColor.r),road=smoothstep(.3,.62,gm.g+(n-.5)*.55);
    vec3 as=mix(vec3(.165,.150,.138),vec3(.265,.240,.212),n*.7+big*.4)*(.86+.28*fine);
    float patchy=smoothstep(.60,.63,vn(tl(P,.19,21.)));as*=1.-.26*patchy;
    float ck=abs(fbm(tl(P,.31,5.))-.5);as*=1.-.42*(1.-smoothstep(.0,.009,ck))*smoothstep(.50,.62,vn(tl(P,.27,51.)));
    as=mix(as,vec3(.36,.345,.30)*(.8+.4*fine),paint*smoothstep(.36,.60,n+.16*m)*.85);
    float drift=smoothstep(.50,.80,gm.b*.55+m*.62+(n-.5)*.5);as=mix(as,sand*.92,drift*.78);
    diffuseColor.rgb=mix(sand,as,road);
  }else{
    vec2 g=P/1.6,c=floor(g),f=abs(fract(g)-.5),w=fwidth(g);float j=smoothstep(.5-.035-w.x,.5-.02,f.x)+smoothstep(.5-.035-w.y,.5-.02,f.y);j=min(j,1.)*(1.-smoothstep(.25,.6,max(w.x,w.y)));
    vec3 sl=diffuseColor.rgb*(.72+.36*h31(vec3(c,3.)))*(.66+.62*n)*(.80+.36*big);sl=mix(sl,sl*.60,j*smoothstep(.30,.62,n+.25*big)*.8);
    float gone=step(.93,h31(vec3(c,9.)));sl=mix(sl,sand*.7,gone*.75);
    sl=mix(sl,sand,smoothstep(.40,.62,m*.62+n*.42)*.85);sl*=1.-.34*smoothstep(.58,.72,fbm(tl(P,.24,31.)));
    diffuseColor.rgb=sl;
  }
  diffuseColor.rgb*=1.-.52*ao;${STAIN}`;
// Sun-bleached plaster: broad fading, rain streaks, a dirty foot, and holes that show mud brick.
const PLASTER = `float side=step(.5,1.-abs(normalize(vWN).y));float n=fbm(vWP*.83),m=fbm(vWP*.17+3.);
  if(side>.5){
    float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.80,1.14,n)*mix(.86,1.12,m)*(smoothstep(.22,.55,st)*.30+.72);
    float ft=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.50,.40),ft*.8);
    float pf=fbm(vWP*.41+11.)+.05*fbm(vWP*2.7);float pl=smoothstep(.695,.705,pf),rim=smoothstep(.675,.695,pf)*(1.-pl);
    vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.4,vWP.y*5.5);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);float br=step(bf.x,.45)*step(bf.y,.40);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.25*rim),vec3(.30,.185,.120)*(.65+.6*h31(vec3(floor(bu),1.)))*(.55+.45*br),pl);
  }`;
const WALL = PLASTER + `else{
    vec2 P=vWP.xz;float a=fbm(tl(P,.36,2.)),b=fbm(tl(P,.11,9.)),c=vn(tl(P,3.6,4.));
    diffuseColor.rgb*=mix(.66,1.20,a)*(.86+.24*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.34,.23),smoothstep(.50,.66,b)*.45);
    vec2 g=P/2.45,cc=floor(g),ff=abs(fract(g)-.5),w=fwidth(g);diffuseColor.rgb*=.90+.17*h31(vec3(cc,7.));diffuseColor.rgb*=1.-.30*max(smoothstep(.478-w.x,.49,ff.x),smoothstep(.478-w.y,.49,ff.y))*smoothstep(.36,.6,a)*(1.-smoothstep(.12,.4,max(w.x,w.y)));
    diffuseColor.rgb*=1.-.42*smoothstep(.56,.70,fbm(tl(P,.27,41.)));
  }`;
// Windows, shutters, roller doors and signs drawn on the 3 m x 3.2 m grid the night facades use, so nothing moves between the looks.
const FACADE = PLASTER + `
  if(side>.5){
    bool xw=abs(vWN.x)>.5;float U=xw?vWP.z:vWP.x,pn=floor((xw?vWP.x:vWP.z)*.5+.3);vec2 cell=vec2(floor(U/3.),floor(vWP.y/3.2)),f=vec2(fract(U/3.)*3.-1.5,fract(vWP.y/3.2)*3.2),aa=max(vec2(fwidth(U),fwidth(vWP.y)),vec2(.004));
    float s1=h31(vec3(cell,pn+(xw?37.:0.))),s2=h31(vec3(cell.yx+5.,pn+3.)),s3=h31(vec3(cell+17.,pn+9.)),fh=h31(vec3(pn,floor(U/24.),xw?2.:7.)),lee=xw?1.:-1.;
    #define RECT(cx,cy,hx,hy) (clamp((hx-abs(f.x-(cx)))/aa.x+.5,0.,1.)*clamp((hy-abs(f.y-(cy)))/aa.y+.5,0.,1.))
    vec3 paint=fh<.34?vec3(.055,.215,.195):fh<.56?vec3(.10,.225,.12):fh<.74?vec3(.11,.215,.29):fh<.88?vec3(.24,.125,.065):vec3(.30,.245,.16);paint*=.72+.62*fbm(vWP*1.9+5.);
    if(cell.y>.5){
      float has=step(.13,s3),shd=RECT(-.10*lee,1.72,.74,1.00)*has;                                  // soft shade round the opening
      vec3 lime=diffuseColor.rgb*1.12+.03;diffuseColor.rgb=mix(diffuseColor.rgb,lime,RECT(0.,1.84,.82,1.04)*has*.8);
      float gl=RECT(0.,1.84,.60,.84)*has,shut=step(.62,s1),open=step(s1,.44);
      vec3 g=mix(vec3(.030,.034,.036),vec3(.115,.135,.150),smoothstep(-.2,1.6,f.y-1.+f.x*.5)*step(.4,s2));g=mix(g,vec3(.33,.27,.20),step(.80,s2)*step(0.,f.x*lee)*.8);
      float mu=max(RECT(0.,1.84,.028,.84),RECT(0.,2.10,.60,.028));g=mix(g,paint*1.15,mu);
      float lou=.62+.38*smoothstep(.22,.5,abs(fract(f.y*7.)-.5));vec3 sl=paint*lou*(1.-.45*RECT(0.,1.84,.03,.84));
      vec3 w=mix(g,sl,shut);w*=1.-.55*(1.-smoothstep(.05,.34,2.68-f.y))*(1.-shut)-.35*(1.-smoothstep(.02,.24,.60+f.x*lee))*(1.-shut);
      diffuseColor.rgb=mix(diffuseColor.rgb,w,gl);
      float pr=(RECT(-.94,1.84,.30,.86)+RECT(.94,1.84,.30,.86))*open*has,ps=(RECT(-.94-.09*lee,1.74,.33,.88)+RECT(.94-.09*lee,1.74,.33,.88))*open*has;
      diffuseColor.rgb*=1.-.40*max(ps-pr,0.);diffuseColor.rgb=mix(diffuseColor.rgb,paint*lou*1.12,pr);
      diffuseColor.rgb*=1.-.42*RECT(0.,.74,.80,.10)*has;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.44,.34),RECT(0.,.90,.86,.07)*has);
      diffuseColor.rgb*=1.-.30*has*(1.-smoothstep(.0,.55,abs(f.x)-.1+.3*n))*smoothstep(.7,.1,f.y)*step(.35,s2);      // drips under the sill
    }else{
      float ar=RECT(0.,1.28,1.16,1.18),kind=s1,bar=.66+.34*smoothstep(.12,.42,abs(fract(vWP.y*3.4)-.5));
      vec3 roll=mix(paint,mix(vec3(.30,.27,.22),vec3(.34,.15,.08),step(.5,s2)),step(.45,s3))*bar*(.75+.5*fbm(vWP*1.4+2.)),d=kind<.52?roll:kind<.80?vec3(.030,.026,.022)+vec3(.13,.09,.055)*smoothstep(1.2,.1,f.y):paint*(.6+.4*step(.05,abs(fract(f.x*2.4)-.5)));
      float nar=step(.80,kind),dw=mix(ar,RECT(0.,1.14,.62,1.06),nar);d*=1.-.5*(1.-smoothstep(.04,.40,2.42-f.y));
      diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.25*(RECT(-.07*lee,1.24,1.26,1.26)-ar)*(1.-nar)),d,dw);
      vec3 sg=s2<.3?vec3(.36,.075,.045):s2<.55?vec3(.05,.19,.23):s2<.8?vec3(.42,.27,.07):vec3(.46,.40,.30);float sb=RECT(0.,2.84,1.30,.22)*step(.35,s3);sg*=.7+.6*fbm(vWP*2.3+8.);
      sg=mix(sg,vec3(.62,.55,.42),step(.42,h31(vec3(floor(vec2(f.x*5.,f.y*6.)),s2*40.)))*RECT(0.,2.84,1.0,.10)*.75);diffuseColor.rgb=mix(diffuseColor.rgb,sg,sb);
    }
    diffuseColor.rgb*=1.-.22*RECT(0.,3.10,3.,.10);
  }`;
const DUSTY = 'float up=smoothstep(.35,.9,normalize(vWN).y);';
/** Same keys as the night set in look.js. */
export const DAY_BODY = {
  wall: { color: WALL }, facade: { color: FACADE }, ground: { color: GROUND },
  metal: { color: DUSTY + 'float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.72,1.18,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.60,.72,fbm(vWP*2.6+4.))*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.35,.22),up*smoothstep(.40,.66,fbm(vWP*.7+9.))*.42);', rough: 'roughnessFactor*=.8+.5*fbm(vWP*1.3);' },
  soft: { color: 'diffuseColor.rgb*=mix(.70,1.22,fbm(vWP*3.));' },
  leaf: { color: 'diffuseColor.rgb*=mix(.55,1.35,fbm(vWP*2.4));' },
  tower: { color: 'diffuseColor.rgb*=mix(.80,1.08,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));float tp=smoothstep(.61,.63,fbm(vWP*.8+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),tp*.6);' },
  // awnings and flags of a lost block go grey and tear
  cloth: { color: 'float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;' },
  glass: {}, water: { color: 'diffuseColor.rgb*=.7+.6*fbm(vWP*vec3(.35,1.,1.1)+vec3(uClk*.05,0.,uClk*.02));' },
  uMetal: { color: 'diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));' },
  horde: { color: 'diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));' },
  glow: { emit: 'totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);' },
};
export const DAY_FUNCS = '\nuniform sampler2D tGround,tStain;\n' + TILT;
