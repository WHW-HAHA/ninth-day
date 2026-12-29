// The two lights that are not ours (C-093, STYLE.md 0.4), as light on every surface of a city rather than as a picture laid over it: roofs, streets, crowd and units all stand in it. No draw of its own.
// uGaze: x, z of the way it goes, where its front is, strength. uFall: x, z, radius, strength.
import * as THREE from 'three';

export const omenU = { uGaze: { value: new THREE.Vector4(1, 0, 0, 0) }, uFall: { value: new THREE.Vector4(0, 0, 8, 0) } };
/** Metres from the front of the Gaze to its back. */
export const BAND = 15;
export const OMEN_PARS = 'uniform vec4 uGaze,uFall;';
/** Both have edges like a ruled line. Straight down: a wall takes a tenth of what the roof takes. */
export const OMEN_LIGHT = day => `
  if(uGaze.w+uFall.w>.001){float ok=0.;vec2 op=vWP.xz;float gd=uGaze.z-dot(op,uGaze.xy)+vWP.y*.0;if(uGaze.w>.001&&gd>-3.&&gd<${BAND + 3}.){float fw=max(fwidth(gd),.05);ok+=uGaze.w*(smoothstep(-fw,fw,gd)*(1.-smoothstep(${BAND}.-fw,${BAND}.+fw,gd))*.62+1.5*(1.-smoothstep(.25,.25+fw,abs(gd-.3)))+.7*(1.-smoothstep(.15,.15+fw,abs(gd-${BAND}.+.2))));}
    if(uFall.w>.001){float fd=length(op-uFall.xy)-uFall.z,fw=max(fwidth(fd),.05);ok+=uFall.w*((1.-smoothstep(-fw,fw,fd))*1.5+exp(-max(fd,0.)*.085)*.10);}
    vec3 on=normalize(vWN);reflectedLight.directDiffuse+=(diffuseColor.rgb*.75+.085)*vec3(.74,.88,1.)*ok*${day ? '2.6' : '1.25'}*(.12+.88*max(on.y,0.));}`;
