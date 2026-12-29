// The light that is not ours (C-093, STYLE.md 0.4), as light on every surface of a city rather than as a picture laid over it: roofs, streets, crowd and units all stand in it. No draw of its own.
// uFall: x, z, radius, strength.
import * as THREE from 'three';

export const omenU = { uFall: { value: new THREE.Vector4(0, 0, 8, 0) } };
export const OMEN_PARS = 'uniform vec4 uFall;';
/** Its edge is like a ruled line. Straight down: a wall takes a tenth of what the roof takes. */
export const OMEN_LIGHT = day => `
  if(uFall.w>.001){float ok=0.;vec2 op=vWP.xz;
    if(uFall.w>.001){float fd=length(op-uFall.xy)-uFall.z,fw=max(fwidth(fd),.05);ok+=uFall.w*((1.-smoothstep(-fw,fw,fd))*1.5+exp(-max(fd,0.)*.085)*.10);}
    vec3 on=normalize(vWN);reflectedLight.directDiffuse+=(diffuseColor.rgb*.75+.085)*vec3(.74,.88,1.)*ok*${day ? '2.6' : '1.25'}*(.12+.88*max(on.y,0.));}`;
