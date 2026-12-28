import { Kit } from '../kit.js';
import { resolve } from '../tokens.js';
import file from '../../../assets/params/unit.drone.json';

/* ================= the drone operator's quadcopter: a pale cross with four round blurs, a strip of team colour and one warm lamp ================= */
/** Puts one on the current bone of k, nose towards +z, its middle at x, y, z. lite: seen from far away. It is part of the squad's mesh, so it costs no draw call of its own. */
export function addDrone(k, p, team, x, y, z, lite) {
  const s = p.span / 2, a = s * .72, h = p.body; k.push(x, y, z);
  k.plan('paint', [p.hull, p.hull], [[-.2, .42], [.2, .42], [.27, .1], [.2, -.46], [-.2, -.46], [-.27, .1]].map(([u, v]) => [u * h, v * h]), lite ? [[-.1 * h, 0], [.14 * h, .05]] : [[-.12 * h, .04], [.04 * h, 0], [.16 * h, .07]]);
  k.cbox('paint', team, 0, .15 * h, -.1 * h, .16 * h, .04, .5 * h, 0);                                                    // the one team mark, on top where the camera is
  for (const [u, v] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { k.tube('metal', p.arm, [u * .16 * h, .05, v * .2 * h], [u * a, .08, v * a], .055, .04, 3); if (!lite) k.push(u * a, .02, v * a).lathe('dark', [p.dark, p.dark], [[.09, 0], [.08, .16], [0, .18]], 4).pop(); k.decal(4, p.blur, p.blurK, u * a, .2, v * a, p.rotor, p.rotor); }
  k.cbox('dark', p.dark, 0, -.26 * h, .2 * h, .2 * h, .16 * h, .22 * h, 0); if (!lite) k.tube('metal', p.dark, [.1, -.16 * h, .2 * h], [.1, -.16 * h, .82 * h], .035, .03, 3);   // camera ball and the thin gun
  k.cbox('glowS', p.lamp, 0, -.2 * h, .33 * h, .15, .11, .06, 0); k.halo(p.lamp, p.lampHalo, 0, -.14 * h, .4 * h, p.lampSize, .0016);
  return k.pop();
}
export const DRONE = resolve(file);
/** By itself, for the asset desk. */
export default function makeDrone(p, { team, lite }) { const k = new Kit(); k.bone('drone', 'root', 0, 0, 0); addDrone(k, p, team, 0, 0, 0, lite); return k.occlude(.13, .6).done('hard', { at: {} }); }
