// The ground under the crowd: where single bodies are close, the darkness between their feet; where they are too small to tell apart, the crowd itself,
// drawn straight from the density field and drifting the way it walks. One quad per occupied 4 m cell, lit like everything else on the street.
import * as THREE from 'three';
import { DAY, CAST } from './day.js';
import { SEEN } from './look.js';
import { GRID } from '../shared/layout.js';
const HALF = GRID.n * 2;

const put = (src, tag, code) => { if (!src.includes(tag)) throw new Error('crowd carpet: missing ' + tag); return src.replace(tag, code); };
// glow: at night the district view shows the crowd as a dull red pressure on the dark streets, the way a map would. Street view never glows.
const LOOK = DAY ? { near: 'vec3(.055,.034,.022)', far: 'vec3(.105,.018,.012)', head: 'vec3(.34,.085,.05)', top: '.93', glow: 'vec3(0.)' } : { near: 'vec3(.0008,.0008,.001)', far: 'vec3(.012,.012,.014)', head: 'vec3(.075,.068,.062)', top: '.95', glow: 'vec3(.27,.050,.030)' };

/** uniforms: those of the simulation plus f1, f2, uMap (0 street view .. 1 whole district), uT, uFill (how much the ground makes up for bodies not drawn). max: cells that can be drawn. */
export function createCarpet(base, uniforms, { max = 7000, cast = false } = {}) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 2, 1, 0, 3, 2]);
  const cells = new THREE.InstancedBufferAttribute(new Uint8Array(max * 4), 4); cells.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aCell', cells); g.instanceCount = 0;
  const mat = new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false });
  mat.onBeforeCompile = (sh, r) => {
    base.onBeforeCompile(sh, r); Object.assign(sh.uniforms, uniforms);
    let v = put(sh.vertexShader, '#include <common>', '#include <common>\nattribute vec4 aCell;varying vec2 vAt;');
    // lit as if at chest height, because that is where a crowd catches the light
    sh.vertexShader = put(v, '#include <project_vertex>', `transformed=vec3((aCell.x+position.x)*4.-${HALF}.,.235,(aCell.y+position.z)*4.-${HALF}.);vAt=transformed.xz;vWP=vec3(vAt.x,1.3,vAt.y);vWN=vec3(0.,1.,0.);\n#include <project_vertex>`);
    const f = put(sh.fragmentShader, '#include <common>', `#include <common>
      ${SEEN}#define SEEN SEEN_AT(vWP.xz)
      varying vec2 vAt;uniform sampler2D tDen,f1,f2;uniform vec4 uWin;uniform float uMap,uT,uFill;float gM;
      float h21(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float heads(vec2 p,float s,float d){vec2 g=p/s,c=floor(g),o=vec2(h21(c),h21(c+7.3))*.6+.2;return step(h21(c+3.1),d*1.25)*(1.-smoothstep(.18,.46,distance(g-c,o)));}`);
    sh.fragmentShader = put(put(f, '#include <color_fragment>', `
      vec2 cu=(vAt+${HALF}.)/${HALF * 2}.,cw=(vAt-uWin.xy)/uWin.z;float mass=textureLod(f2,cu,0.).g,crowd=textureLod(tDen,cw,0.).g;
      ${cast ? `crowd=max(crowd,textureLod(tDen,cw-vec2(${CAST[0].toFixed(3)},${CAST[1].toFixed(3)})*1.0/uWin.z,0.).g*.8);` : ''}
      float foot=1.-exp(-crowd*${DAY ? 1.3 : "2.4"}*uFill),body=smoothstep(.015,.42,mass),al=mix(foot*${DAY ? .78 : .96},body*${LOOK.top},uMap);${DAY ? 'al*=mix(.3,1.,SEEN);' : ''}if(al<.02)discard;
      vec3 tone=${LOOK.near};gM=0.;
      if(uMap>.01){vec2 fl=textureLod(f1,cu,0.).rg*2.-1.;fl/=max(length(fl),.05);float s=max(1.5,fwidth(vAt.x)*3.2),t=uT*.32,a=fract(t),b=fract(t+.5);                      // two layers take turns, so the drift never tears
        float m=mix(heads(vAt-fl*a*4.2,s,mass),heads(vAt-fl*b*4.2+17.,s,mass),abs(a*2.-1.));gM=(.45+m*1.1)*(.4+.9*mass);tone=mix(tone,mix(${LOOK.far},${LOOK.head},m),uMap);}
      diffuseColor=vec4(tone,al);`), '#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + (DAY ? '' : `reflectedLight.directDiffuse*=.8;totalEmissiveRadiance+=${LOOK.glow}*gM*uMap;`));
  };
  mat.customProgramCacheKey = () => 'carpet' + cast + base.customProgramCacheKey();
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = -1; mesh.receiveShadow = false; mesh.name = 'crowd-ground';
  return { mesh, max, cells: cells.array, set(n) { g.instanceCount = n; mesh.visible = n > 0; if (n) { cells.clearUpdateRanges(); cells.addUpdateRange(0, n * 4); cells.needsUpdate = true; } }, dispose() { g.dispose(); mat.dispose(); } };
}
