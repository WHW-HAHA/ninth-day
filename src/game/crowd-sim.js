// The crowd's individuals, simulated on the graphics card. Two passes a frame: one moves every body, one adds them up into a map of how
// crowded each spot is (which the next frame uses to keep bodies apart and to match the density field of the match).
// State is kept in unsigned integer textures because those can be drawn to on every WebGL2 device, iPads included.
import * as THREE from 'three';
import { GRID } from '../shared/layout.js';
const N = GRID.n, HALF = N * 2;                                         // cells of 4 m a side of the map, and half its side in metres

export const COLS = 256, TABLE = 4096, EVENTS = 24, HOLES = 16, FOLK = 8;

export const GAIT_GLSL = `
#define LEG .8
#define STANCE_W .56
#define STANCE_R .42
uniform vec2 uSpd;
// stride angle for this body at this speed (in a hurry the steps get longer, not only quicker), and metres per walk cycle: a planted foot must move back exactly as fast as the body moves forward
float gait(float seed,float run,float v){float a=mix(.32+.18*hh(seed+5.),.6+.14*hh(seed+5.),run);float q=v/mix(uSpd.x,uSpd.y,run);return (.1+(a-.1)*min(1.,q*1.25))*(1.+.45*clamp((q-1.6)*.8,0.,1.));}
float stride(float a,float run){return 2.*LEG*sin(a)/mix(STANCE_W,STANCE_R,run);}`;

// OVER: climbing over a barricade that holds. DEAD: thrown, tumbling while in the air. DROP: fell where it stood. FLAT: run over.
// s0: x, z, vx, vz.  s1: height, vertical speed, clock, and packed: mode 3, runner 1, phase (or direction of fall) 9, heading 9, seed 10 bits
export const STATE_GLSL = `
#define FREE 0
#define ALIVE 1
#define RISE 2
#define OVER 3
#define DEAD 4
#define DROP 5
#define FLAT 6
float hh(float x){return fract(sin(x*91.73+.37)*4375.85);}
struct Body{int mode;float run,ph,head,seed,y,vy,t,air;vec2 p,v;};
Body unpack(uvec4 a,uvec4 b){Body o;vec4 f=uintBitsToFloat(a);o.p=f.xy;o.v=f.zw;o.y=uintBitsToFloat(b.x);o.vy=uintBitsToFloat(b.y);o.t=uintBitsToFloat(b.z);uint k=b.w;
  o.mode=int(k&7u);o.run=float((k>>3)&1u);o.ph=float((k>>4)&511u)/512.;o.head=float((k>>13)&511u)/512.*6.2831853;o.seed=float(k>>22)/1024.;o.air=o.vy!=0.?o.y:0.;return o;}
Body body(highp usampler2D a,highp usampler2D b,int i){ivec2 q=ivec2(i%${COLS},i/${COLS});return unpack(texelFetch(a,q,0),texelFetch(b,q,0));}`;

const FULL = 'precision highp float;in float position;void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}';

const MOVE = `precision highp float;precision highp int;precision highp usampler2D;precision highp sampler2D;
layout(location=0) out uvec4 o0;layout(location=1) out uvec4 o1;
uniform usampler2D s0,s1,tTable,tPick;uniform sampler2D f0,f1,f2,tDen,tWall;uniform int uA,uB,uB0,uOff,uEv;uniform uint uSeed;uniform float dt,uT,uHaste,uSnap,uLife,uMip,uCells,uPush;uniform vec4 uWin;uniform mat4 uVP;uniform vec4 uE0[${EVENTS}],uE1[${EVENTS}],uH0[${HOLES}],uH1[${HOLES}],uU[${FOLK}];uniform int uHn,uUn;
${STATE_GLSL}${GAIT_GLSL}
uint rs;float rnd(){rs=rs*747796405u+2891336453u;uint w=((rs>>((rs>>28)+4u))^rs)*277803737u;return float((w>>22)^w)*2.3283064e-10;}
vec2 fuv(vec2 p){return (p+${HALF}.)/${N * 4}.;}
float wall(vec2 p){return textureLod(tWall,fuv(p),0.).r*8.-2.;}                                          // metres to the nearest wall, negative inside
vec2 away(vec2 p){vec2 g=vec2(wall(p+vec2(.7,0.))-wall(p-vec2(.7,0.)),wall(p+vec2(0.,.7))-wall(p-vec2(0.,.7)));return g/max(length(g),1e-4);}
float den(vec2 p){return textureLod(tDen,(p-uWin.xy)/uWin.z,0.).g;}
vec2 count(vec2 p,float up){return textureLod(tDen,(p-uWin.xy)/uWin.z,uMip+up).rb*uCells;}                // bodies and runners per 4 m cell
float gap(vec2 p){return textureLod(f0,fuv(p),1.).r*64.-count(p,1.).x;}                                   // how many are missing here, smoothed over 8 m
vec2 flowAt(vec2 p){vec2 f=textureLod(f1,fuv(p),0.).rg*2.-1.;float l=length(f);return l<.03?vec2(0.):f/l;}
bool seen(vec2 p){vec4 c=uVP*vec4(p.x,.9,p.y,1.);vec2 q=abs(c.xy)/max(c.w,.001);return c.w>0.&&max(q.x,q.y)<1.06;}
bool inWin(vec2 p){vec2 q=(p-uWin.xy)/uWin.z;return all(greaterThan(q,vec2(.01)))&&all(lessThan(q,vec2(.99)));}
// Closed cells: 1 = solid. .5 = a barricade or a vehicle, whose middle the front row leans on.
bool shut(vec2 p,vec2 fl){vec2 c=(p+${HALF}.)*.25;float b=texelFetch(f2,ivec2(clamp(c,0.,${N - 1}.)),0).b;if(b<.25)return false;if(b>.75)return true;return dot(fract(c)-.5,fl)>uPush;}
bool gate(vec2 p){float b=texelFetch(f2,ivec2(clamp((p+${HALF}.)*.25,0.,${N - 1}.)),0).b;return b>.25&&b<.75;}
// Height of the feet on the way over, by metres from the inner edge of the barricade cell outwards: up the heap of bodies, over the wire (2 m), the sandbags and the car, down on our side.
float crest(float f){return f>2.?1.65*(1.-smoothstep(2.1,4.3,f)):f>.3?mix(1.2,1.65,smoothstep(.6,1.8,f)):0.;}
float wants(vec2 p){return texelFetch(f0,ivec2(clamp((p+${HALF}.)*.25,0.,${N - 1}.)),0).r;}
// The way to the nearest cell that has somebody in the rules, zero when there is none around.
vec2 home(vec2 p){vec2 o=(floor(p*.25)+.5)*4.,r=vec2(0.);float best=99.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=o+vec2(float(i),float(j))*4.;if(wants(c)<=0.)continue;vec2 k=clamp(p,c-1.2,c+1.2)-p;float l=length(k);if(l<best){best=l;r=k/max(l,.01);}}return r;}
void save(Body b){uint k=uint(b.mode)|(uint(b.run)<<3)|((uint(fract(b.ph)*512.+rnd())&511u)<<4)|((uint(fract(b.head/6.2831853)*512.+rnd())&511u)<<13)|(uint(b.seed*1024.)<<22);
  o0=floatBitsToUint(vec4(b.p,b.v));o1=uvec4(floatBitsToUint(b.y),floatBitsToUint(b.vy),floatBitsToUint(b.t),k);}
uvec4 A0,A1;void load(int i){if(i>=uB0){A0=uvec4(0u);A1=uvec4(0u);return;}ivec2 q=ivec2(i%${COLS},i/${COLS});A0=texelFetch(s0,q,0);A1=texelFetch(s1,q,0);}
float ground(vec2 p){return textureLod(tWall,fuv(p),0.).g*8.+textureLod(f2,fuv(p),0.).r*1.6;}
// how: 0 bullets and everything without a cause, 1 explosion, 2 the shell passing through, 3 run over (in the events also 4: bullets, front row first; 5: the shell's strip, everybody in it; 6: a cell that bullets have emptied; 7: nobody dies, these climb over the barricade). Only an explosion lifts anyone, and less and less towards its rim.
void die(inout Body b,vec2 from,vec2 dir,float r,float power,float how){
  vec2 q=b.p-from;float d=length(q)+.01,u=min(d/max(r,.1),1.),a=b.head+(rnd()<.7?3.1416:0.)+(rnd()-.5)*1.6;b.mode=DROP;b.t=-rnd()*.12;b.vy=0.;vec2 f=vec2(sin(a),cos(a)),own=b.v*.15;
  if(how<.5){if(dot(dir,dir)>.1&&rnd()<.75)f=dir+f*.45;b.v=own+dir*(.5+1.7*rnd());}                       // slides less than half a metre
  else if(how<1.5){b.t=-d*.012;f=q/d+dir;if(u<.62+.2*rnd()){float k=power*(1.-u);b.mode=DEAD;b.v=(q/d*(4.+4.*rnd())+dir*(3.+4.*rnd()))*(power*.25+k*.75);b.vy=1.2+k*(4.+4.*rnd());}else b.v=f/max(length(f),.1)*(2.+3.*rnd());}
  else if(how<2.5){b.t=0.;f=dir+f*.25;b.v=dir*(3.+4.*rnd());}
  else{b.t=0.;b.mode=FLAT;b.v=vec2(0.);if(dot(dir,dir)>.1)f=dir+f*.35;}                         // flat along the way the tracks went: gore.js smears that way
  if(wall(b.p+normalize(f+1e-4)*1.7)<.1){f=-f;}b.ph=atan(f.x,f.y)/6.2831853+1.;}
bool strip(vec2 p,vec4 e,vec2 d){vec2 r=p-e.xy;return abs(dot(r,d))<e.z&&abs(dot(r,vec2(-d.y,d.x)))<e.w;}   // e: middle, half length, half width
void main(){
  ivec2 q=ivec2(gl_FragCoord.xy);int i=q.y*${COLS}+q.x;o0=uvec4(0u);o1=uvec4(0u);if(i>=uB)return;rs=uint(i)*2654435769u^uSeed;rnd();
  // Keeping the list short without anyone vanishing: a body past the end moves into a free place further down. Both sides work out the same pairing.
  load(i);
  if(i<uA){if(uB>uA&&(A1.w&7u)==0u){int p=uA+(i+uOff)%uA;if(p<uB)load(p);}}
  else{if((A1.w&7u)==0u)return;int r=i-uA;if(r<uA){uvec4 k0=A0,k1=A1;load((r-uOff+uA)%uA);if((A1.w&7u)==0u)return;A0=k0;A1=k1;}}
  Body b=unpack(A0,A1);
  if(b.mode==FREE){                                                       // look for a cell that is short of bodies
    if(i>=uA)return;uint c=texelFetch(tTable,ivec2(int(rnd()*4095.99)&63,int(rnd()*63.99)),0).r;if(c==65535u)return;
    vec2 p=vec2(float(c%${N}u),float(c/${N}u))*4.-${HALF}.+vec2(rnd(),rnd())*4.;if(wall(p)<.4||!inWin(p)||shut(p,flowAt(p)))return;
    vec4 f=texelFetch(f0,ivec2(int(c%${N}u),int(c/${N}u)),0);float want=f.r*64.,miss=want-count(p,0.).x;bool vis=uSnap<.5&&seen(p);if(miss<.05)return;
    for(int k=0;k<uHn;k++)if(uH0[k].w>0.?strip(p,uH0[k],uH1[k].xy):distance(p,uH0[k].xy)<uH0[k].z)return;                              // where an explosion has just emptied the street nobody rises: it fills from its edge
    if(!vis){if(rnd()>.9*miss/max(want,.5))return;}else{float g=gap(p);if(g<.7+.15*want||rnd()>g/max(want,.5)*dt*1.2)return;}
    b.mode=vis?RISE:ALIVE;b.p=p;b.run=rnd()<f.g?1.:0.;b.seed=rnd();b.ph=rnd();b.t=0.;b.vy=0.;vec2 fl=flowAt(p);b.v=fl*mix(uSpd.x,uSpd.y,b.run)*uHaste*f.a*3.*(1.-f.b);b.head=atan(fl.x,fl.y)+(rnd()-.5)*.7;b.y=ground(p)-(vis?1.95:0.);save(b);return;
  }
  if(!inWin(b.p))return;
  if(b.mode>=DEAD){
    for(int k=0;k<uEv;k++)if(abs(uE1[k].w-1.)<.5&&b.t>.25&&distance(b.p,uE0[k].xy)<uE0[k].z*.9){float s=b.ph;die(b,uE0[k].xy,uE1[k].yz,uE0[k].z,uE1[k].x*.8,1.);b.ph=s;b.t=.43;}   // a blast throws the fallen too
    b.t+=dt;if(b.t>0.){
      vec2 n=b.p+b.v*dt;float w=wall(n);if(w<.25){n=b.p;b.v*=0.;}b.p=n;float g=ground(n);
      if(b.mode!=DEAD){b.v*=exp(-dt*7.);b.y=max(g,b.y-dt*(1.+9.*b.t));}
      else if(b.vy!=0.||b.y>g+.02){b.vy-=13.*dt;b.y+=b.vy*dt;if(b.y<=g&&b.vy<=0.){b.y=g;b.vy=0.;}}else b.v*=exp(-dt*7.);
      float life=(4.5+hh(b.seed+7.)*3.)*uLife;if(b.t>life){b.vy=0.;b.y=g-(b.t-life)*.3;if(b.t>life+1.6)return;}
    }save(b);return;
  }
  vec4 f=textureLod(f0,fuv(b.p),0.);float J=f.b,want4=texelFetch(f0,ivec2((b.p+${HALF}.)*.25),0).r*64.,h=b.seed,cnt=max(count(b.p,0.).x,1.),want8=max(textureLod(f0,fuv(b.p),1.).r*64.,0.);
  bool vis=uSnap<.5&&seen(b.p);
  if(b.mode==OVER){if(!vis)return;}
  else if(!vis){if(rnd()<(cnt-want4-.5)/cnt)return;}                           // out of sight the numbers are simply put right
  else{float over=-gap(b.p);if(over>1.+.25*want8&&cnt>want4&&rnd()<over/cnt*dt*mix(.45,.08,textureLod(f1,fuv(b.p),0.).b)){die(b,b.p,vec2(0.),1.,0.,0.);save(b);return;}}
  for(int k=0;k<uEv;k++){if(uE1[k].w>6.5){if(b.mode==ALIVE&&distance(b.p,uE0[k].xy)<uE0[k].z&&rnd()<uE0[k].w){b.mode=OVER;b.t=-rnd()*.9;b.v=uE1[k].yz*(1.15+.6*rnd());}continue;}
    if(uE1[k].w>5.5){vec2 c=abs(b.p-uE0[k].xy);if(max(c.x,c.y)<uE0[k].z){die(b,uE0[k].xy,uE1[k].yz,1.,0.,0.);save(b);return;}continue;}
    if(uE1[k].w>4.5){if(strip(b.p,uE0[k],uE1[k].yz)){die(b,uE0[k].xy,uE1[k].yz,uE0[k].z,1.,2.);save(b);return;}continue;}
    if(uE1[k].w>3.5){ivec2 own=ivec2(floor((b.p-uWin.xy)/uWin.w));bool hit=false;for(int r=0;r<2;r++){uvec4 t=texelFetch(tPick,ivec2(r,k),0);if(t.w>0u&&ivec2(t.xy)==own&&rnd()*float(t.z)<1.)hit=true;}if(hit){die(b,uE0[k].xy,uE1[k].yz,1.,0.,0.);save(b);return;}continue;}
    vec2 d=b.p-uE0[k].xy;float l=length(d);if(l<uE0[k].z&&rnd()<uE0[k].w){die(b,uE0[k].xy,uE1[k].yz,uE0[k].z,uE1[k].x,uE1[k].w);save(b);return;}}

  if(b.mode==OVER){                                                       // b.v is the way over. It ends where the barricade ends, also when that has just been broken
    b.t+=dt;vec2 d=normalize(b.v);bool on=gate(b.p);if(!on&&!gate(b.p+d*3.)||b.t>8.){b.mode=ALIVE;b.t=0.;}
    else{float f=on?2.-dot(fract((b.p+${HALF}.)*.25)-.5,d)*4.:4.3,up=crest(f),q=b.t<0.?0.:f>2.?.6:1.;vec2 n=b.p+b.v*uHaste*q*dt;if(wall(n)>.35)b.p=n;b.y+=clamp(max(ground(b.p),up)-b.y,-4.5*dt,2.*dt);
      float dh=atan(d.x,d.y)-b.head;dh-=6.2831853*floor(dh/6.2831853+.5);b.head+=clamp(dh,-4.*dt,4.*dt);b.ph=fract(b.ph+q*length(b.v)*uHaste*dt*.8);save(b);return;}}
  vec4 f4=textureLod(f1,fuv(b.p),0.);float truth=f4.b;bool lost=truth>.6&&want4<=0.&&textureLod(f2,fuv(b.p),0.).b<.25;                 // near people nobody stands where the rules have nobody
  vec2 fl=flowAt(b.p),way=vec2(0.);if(lost){way=home(b.p);if(dot(way,way)<.1&&rnd()<dt*2.5){die(b,b.p,vec2(0.),1.,0.,0.);save(b);return;}if(dot(way,way)>.1)fl=way;}
  int foe=-1;float fd=1e9;for(int k=0;k<uUn;k++){float l=distance(b.p,uU[k].xy);if(l<fd){fd=l;foe=k;}}if(foe>=0&&!lost&&f4.a>.5&&fd<12.){vec2 k=(uU[foe].xy-b.p)/max(fd,.01);if(dot(k,fl)>.2||dot(fl,fl)<.1)fl=k;}
  float edge=textureLod(f2,fuv(b.p),0.).a,top=mix(uSpd.x,uSpd.y,b.run)*uHaste,base=top*(.84+.32*hh(h+9.))*f.a*3.;
  // Hurry when there is room ahead, hang back when it is full: this is what makes the bodies follow the field, and what makes them pour through a breach.
  float along=(gap(b.p+fl*7.)-gap(b.p-fl*2.))/(want8+mix(3.,.7,truth)),v=base*max(1.-J,.1)*clamp(1.+1.3*along,.3,2.1);if(edge>.4)v=max(v,base*.5);if(lost)v=max(v,top*1.5);
  float T=uT*(.35+h*.5)+h*97.;vec2 sd=vec2(-fl.y,fl.x),a=fl*v+sd*sin(T)*.18*min(v,2.);
  vec2 g=vec2(gap(b.p+vec2(5.,0.))-gap(b.p-vec2(5.,0.)),gap(b.p+vec2(0.,5.))-gap(b.p-vec2(0.,5.)))/(want8+3.);g-=fl*dot(g,fl);float gl=length(g);a+=g/max(gl,1e-4)*min(gl*1.6,1.)*max(base,1.)*(1.-.6*J)*(f4.a>.5&&fd<14.?.45:1.);
  float e=max(.8,uWin.w);vec2 pg=vec2(den(b.p+vec2(e,0.))-den(b.p-vec2(e,0.)),den(b.p+vec2(0.,e))-den(b.p-vec2(0.,e)))/(2.*e);float w0=wall(b.p),keep=.42+hh(h+13.)*mix(1.1,.25,J);vec2 aw=w0<2.4?away(b.p):vec2(0.);pg-=aw*max(dot(pg,aw),0.);float pl=length(pg);a-=pg/max(pl,1e-4)*min(pl*.9,1.3)*(b.run>.5?1.6:1.);
  if(J>.5)a+=vec2(sin(T*1.7),cos(T*1.3))*.07;
  float al=length(a),cap=max(base,.8)*2.;if(al>cap)a*=cap/al;if(al<.12)a=vec2(0.);
  b.v+=(a-b.v)*min(1.,dt*4.5);
  vec2 n=b.p+b.v*dt;float w=wall(n);if(w<keep){vec2 k=away(n);n+=k*min(keep-w,dt*(w<.42?3.:.6));b.v-=k*min(dot(b.v,k),0.);}
  if(foe>=0&&fd<uU[foe].z+1.){vec2 k=n-uU[foe].xy;float l=length(k);if(l<uU[foe].z){k/=max(l,.01);n+=k*min(uU[foe].z-l,dt*3.);b.v-=k*min(dot(b.v,k),0.);}}         // at arm's length, not inside
  if(truth>.6&&want4>0.&&wants(n)<=0.&&textureLod(f2,fuv(n),0.).b<.25){if(wants(vec2(n.x,b.p.y))>0.)n.y=b.p.y;else if(wants(vec2(b.p.x,n.y))>0.)n.x=b.p.x;else n=b.p;}
  if(shut(n,fl)){
    if(shut(b.p,fl)){vec2 c=vec2(textureLod(f2,fuv(b.p+vec2(2.,0.)),0.).b-textureLod(f2,fuv(b.p-vec2(2.,0.)),0.).b,textureLod(f2,fuv(b.p+vec2(0.,2.)),0.).b-textureLod(f2,fuv(b.p-vec2(0.,2.)),0.).b);n=b.p-(length(c)>.05?normalize(c):fl)*dt*2.5;}   // a barricade was rebuilt on top of this one
    else if(!shut(vec2(n.x,b.p.y),fl))n.y=b.p.y;else if(!shut(vec2(b.p.x,n.y),fl))n.x=b.p.x;else n=b.p;}
  vec2 go=(n-b.p)/max(dt,1e-4);b.p=n;float sp=length(go);
  bool after=f4.a>.5&&foe>=0&&fd<14.&&!lost;float to=(sp>(J<.6?.3:.6)&&edge<.6&&!after)?atan(go.x,go.y):atan(fl.x,fl.y)+(sin(T*.8)*.45+(h-.5)*.5)*(after?.5:1.),dh=to-b.head;dh-=6.2831853*floor(dh/6.2831853+.5);float tr=(b.run>.5?6.:2.6)*dt;b.head+=clamp(dh*min(1.,dt*5.),-tr,tr);
  float fw=dot(go,vec2(sin(b.head),cos(b.head)));b.ph=fract(b.ph+fw*dt/stride(gait(h,b.run,length(b.v)),b.run)+1.);
  // At a barricade that holds, the crowd climbs onto itself.
  float r=hh(h+11.),climb=(smoothstep(.40,.46,r)*.55+smoothstep(.68,.74,r)*.5+smoothstep(.88,.93,r)*.5)*smoothstep(.3,.95,edge)*smoothstep(1.2,2.6,den(b.p)),gy=ground(b.p)+climb;
  if(b.mode==RISE){b.y+=dt*1.7;if(b.y>=gy){b.mode=ALIVE;b.y=gy;}}else b.y+=clamp(gy-b.y,-3.2*dt,.75*dt);
  save(b);
}`;

// Bullets stop in whoever stands nearest to the shooter, so only somebody with nobody in front of him may fall. This tiny pass (two pixels per event) finds them on the crowding map, which holds the head count of every spot: lanes run
// through it from the shooter outwards, the first one met in each lane is a candidate unless the lanes beside it meet somebody earlier, and of the candidates the cheapest fall: near the middle of the hit, in the first row,
// else wider, and only then further back. The bodies then only compare their own spot with the ones found. It is a pass of its own because inside MOVE it takes the Windows shader compiler many seconds.
// uE0: hit, metres looked at behind it, before it. uE1: how many (2 at most), direction, 4.
const PICK = `precision highp float;precision highp int;precision highp sampler2D;out uvec4 o;uniform sampler2D tDen;uniform vec4 uWin,uE0[${EVENTS}],uE1[${EVENTS}];uniform int uEv,uLan;uniform uint uSeed;
#define LANES 31
float hh(float x){return fract(sin(x*91.73+.37)*4375.85);}
int heads(ivec2 q){return int(texelFetch(tDen,q,0).r+.5);}
void main(){
  ivec2 f=ivec2(gl_FragCoord.xy);o=uvec4(0u);vec4 a=uE0[f.y],g=uE1[f.y];if(f.y>=uEv||abs(g.w-4.)>.5||float(f.x)>=g.x)return;
  float m=uWin.w,W=.8*m,D=.4*m,mid=float(uLan/2),d[LANES+4],cost[LANES];vec2 s=vec2(-g.z,g.y);int at[LANES+4];for(int j=0;j<uLan+4;j++){d[j]=99.;at[j]=-1;}
  for(int j=0;j<uLan;j++){vec2 l=a.xy+s*(float(j)-mid)*W-uWin.xy;for(float k=-a.w;k<a.z;k+=D){ivec2 c=ivec2(floor((l+g.yz*k)/m));if(heads(c)>0){d[j+2]=k;at[j+2]=c.x+c.y*4096;break;}}}
  int one=-1,two=-1;float c1=1e8,c2=1e8;for(int j=0;j<uLan;j++){float e=d[j+2],side=min(d[j+1],d[j+3]);if(m<.75)side=min(side,min(d[j],d[j+4]));if(e>90.||side<e-.1||at[j+2]==one||at[j+2]==two)continue;
    float c=abs(float(j)-mid)*W*.5+max(0.,e+1.5)+hh(float(j)*3.1+float(uSeed&1023u))*2.;if(c<c1){c2=c1;two=one;c1=c;one=at[j+2];}else if(c<c2){c2=c;two=at[j+2];}}
  int r=f.x==0?one:two;if(r>=0)o=uvec4(uint(r&4095),uint(r>>12),uint(heads(ivec2(r&4095,r>>12))),1u);
}`;

const SPLAT_V = `precision highp float;precision highp int;precision highp usampler2D;in float position;uniform usampler2D s0,s1;uniform vec4 uWin;uniform float uSize,uTex;out vec2 vC;out vec3 vK;
${STATE_GLSL}
void main(){Body b=body(s0,s1,gl_VertexID);vec2 q=(b.p-uWin.xy)/uWin.z;vC=q*uTex;vK=vec3(1.,b.run,0.);gl_PointSize=uSize;gl_Position=(b.mode>FREE&&b.mode<DEAD)?vec4(q*2.-1.,0.,1.):vec4(3.,3.,3.,1.);}`;
const SPLAT_F = `precision highp float;in vec2 vC;in vec3 vK;uniform vec4 uWin;uniform float uSig;out vec4 o;
void main(){vec2 d=(gl_FragCoord.xy-vC)*uWin.w;float r=dot(d,d)/(uSig*uSig);bool own=all(equal(floor(gl_FragCoord.xy),floor(vC)));o=vec4(own?1.:0.,r<5.?exp(-.5*r)/(6.2831853*uSig*uSig*.918):0.,own?vK.y:0.,0.);}`;

/**
 * size: most bodies. den: texels along one side of the crowding map. fields: { f0, f1, f2, tWall, tTable } as uniforms.
 * step() moves everyone by dt and leaves uniforms.s0/s1/tDen pointing at the result.
 */
export function createCrowdSim(renderer, { size, den, fields, speed }) {
  const H = Math.ceil(size / COLS), rtState = () => { const t = new THREE.WebGLRenderTarget(COLS, H, { count: 2, format: THREE.RGBAIntegerFormat, type: THREE.UnsignedIntType, internalFormat: 'RGBA32UI', minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false, depthBuffer: false, stencilBuffer: false }); return t; };
  let cur = rtState(), old = rtState(); const map = new THREE.WebGLRenderTarget(den, den, { format: THREE.RGBAFormat, type: THREE.HalfFloatType, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, stencilBuffer: false });
  const uSpd = { value: new THREE.Vector2(speed.walker, speed.runner) }, uWin = { value: new THREE.Vector4(-HALF, -HALF, N * 4, N * 4 / den) }, out = { s0: { value: null }, s1: { value: null }, tDen: { value: map.texture }, uWin, uSpd };
  const vec = n => Array.from({ length: n }, () => new THREE.Vector4()), mv = { ...fields, uSpd, tDen: { value: map.texture }, s0: { value: null }, s1: { value: null }, uA: { value: 0 }, uB: { value: 0 }, uB0: { value: 0 }, uOff: { value: 0 }, uEv: { value: 0 }, uSeed: { value: 1 }, dt: { value: 0 }, uT: { value: 0 }, uHaste: { value: 1 }, uSnap: { value: 1 }, uLife: { value: 1 }, uMip: { value: 0 }, uCells: { value: 1 }, uPush: { value: 0.02 }, uWin: { value: uWin.value.clone() }, uVP: { value: new THREE.Matrix4() }, uE0: { value: vec(EVENTS) }, uE1: { value: vec(EVENTS) }, uH0: { value: vec(HOLES) }, uH1: { value: vec(HOLES) }, uU: { value: vec(FOLK) }, uUn: { value: 0 }, uHn: { value: 0 }, tPick: { value: null } };
  const one = new THREE.BufferGeometry(); one.setAttribute('position', new THREE.BufferAttribute(new Uint8Array(3), 1)); const dots = new THREE.BufferGeometry(); dots.setAttribute('position', new THREE.BufferAttribute(new Uint8Array(COLS * H), 1));
  const raw = o => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, ...o });
  const move = new THREE.Mesh(one, raw({ uniforms: mv, vertexShader: FULL, fragmentShader: MOVE, blending: THREE.NoBlending })), su = { s0: out.s0, s1: out.s1, uWin, uSize: { value: 5 }, uSig: { value: 0.7 }, uTex: { value: den } };
  const splat = new THREE.Points(dots, raw({ uniforms: su, vertexShader: SPLAT_V, fragmentShader: SPLAT_F, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor }));
  const spots = new THREE.WebGLRenderTarget(2, EVENTS, { format: THREE.RGBAIntegerFormat, type: THREE.UnsignedIntType, internalFormat: 'RGBA32UI', minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false, depthBuffer: false, stencilBuffer: false }); mv.tPick.value = spots.texture;
  const pick = new THREE.Mesh(one, raw({ uniforms: { tDen: mv.tDen, uWin: mv.uWin, uE0: mv.uE0, uE1: mv.uE1, uEv: mv.uEv, uSeed: mv.uSeed, uLan: { value: den > 320 ? 31 : 21 } }, vertexShader: FULL, fragmentShader: PICK, blending: THREE.NoBlending })), s0 = new THREE.Scene(); pick.frustumCulled = false; s0.add(pick); s0.matrixWorldAutoUpdate = false; let picked = true;
  const s1 = new THREE.Scene(), s2 = new THREE.Scene(), cam = new THREE.Camera(); move.frustumCulled = splat.frustumCulled = false; s1.add(move); s2.add(splat); s1.matrixWorldAutoUpdate = s2.matrixWorldAutoUpdate = false; const black = new THREE.Color(0), keep = new THREE.Color(); let live = 0;
  one.boundingSphere = dots.boundingSphere = new THREE.Sphere(); for (const t of [cur, old, map, spots]) renderer.initRenderTarget(t);
  const publish = () => { out.s0.value = cur.textures[0]; out.s1.value = cur.textures[1]; }; publish();
  return {
    uniforms: out, move: mv,
    /** win: [x, z, side] of the square the crowding map covers. a: places to use. b: places that may still be taken. ev: number of events filled in. */
    step(dt, time, win, a, b, ev, snap) {
      const target = renderer.getRenderTarget(), auto = renderer.autoClear, shadow = renderer.shadowMap.needsUpdate, alpha = renderer.getClearAlpha(); renderer.getClearColor(keep); renderer.shadowMap.needsUpdate = false;
      const w = mv.uWin.value.copy(uWin.value); mv.uMip.value = Math.log2(4 / w.w); mv.uCells.value = (4 / w.w) ** 2;                       // the map still shows the last frame
      const t = old; old = cur; cur = t; mv.s0.value = old.textures[0]; mv.s1.value = old.textures[1]; mv.uA.value = a; mv.uB.value = b; mv.uB0.value = live; mv.uOff.value = (Math.random() * a) | 0; mv.uSeed.value = (Math.random() * 4294967295) >>> 0; mv.dt.value = dt; mv.uT.value = time; mv.uEv.value = ev; mv.uSnap.value = snap ? 1 : 0; live = b;
      renderer.autoClear = false; let bullets = picked; for (let k = 0; k < ev; k++) if (mv.uE1.value[k].w === 4) bullets = true; if (bullets) { renderer.setRenderTarget(spots); renderer.render(s0, cam); picked = false; }      // only when somebody shoots, and once at the start so that it is compiled
      renderer.setRenderTarget(cur); renderer.render(s1, cam); publish();
      uWin.value.set(win[0], win[1], win[2], win[2] / den); su.uSig.value = Math.max(0.62, uWin.value.w * 0.7); su.uSize.value = Math.ceil(su.uSig.value * 2.24 / uWin.value.w) * 2 + 1; dots.setDrawRange(0, Math.max(1, b));
      renderer.setClearColor(black, 0); renderer.setRenderTarget(map); renderer.clear(true, false, false); renderer.render(s2, cam);
      renderer.setRenderTarget(target); renderer.setClearColor(keep, alpha); renderer.autoClear = auto; renderer.shadowMap.needsUpdate = shadow;
    },
    /** Tests only: waits for the graphics card. */
    read() {
      const n = COLS * H * 4, a = new Uint32Array(n), b = new Uint32Array(n), f = new Float32Array(a.buffer), y = new Float32Array(b.buffer), l = []; renderer.readRenderTargetPixels(cur, 0, 0, COLS, H, a, undefined, 0); renderer.readRenderTargetPixels(cur, 0, 0, COLS, H, b, undefined, 1);
      for (let i = 0; i < live; i++) { const o = i * 4, k = b[o + 3]; if (k & 7) l.push({ i, mode: k & 7, run: (k >> 3) & 1, seed: k >>> 22, x: f[o], z: f[o + 1], vx: f[o + 2], vz: f[o + 3], y: y[o], vy: y[o + 1], t: y[o + 2] }); } return l;
    },
    dispose() { cur.dispose(); old.dispose(); map.dispose(); spots.dispose(); one.dispose(); dots.dispose(); move.material.dispose(); pick.material.dispose(); splat.material.dispose(); },
  };
}
