// 军械体系的车辆（铁砧、连枷的中 / 美 / 俄三版）在素材台里怎么活起来。部件名和 src/game/models.js 的 anvil()、rain() 完全一样，
// 所以接进游戏时那两个函数只要把编号换成这里的编号（见 docs/CHANGELOG.md C-085「怎么接进游戏」）。这个文件只给素材台和出图用。
import * as THREE from 'three';
import { stamp } from '../game/kit.js';
import { proto, standIn } from './baked.js';
import * as X from '../game/models.js';

const ease = x => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); }, bump = (x, a, b, c) => ease((x - a) / (b - a)) * (1 - ease((x - b) / (c - b)));
const point = (p, on) => { const o = new THREE.Object3D(); o.position.set(...p); on.add(o); return o; };
/** state：不写就是自己演一遍（转炮塔、开炮、走）；写成 'yaw=1.57;age=0.05;dip=1;roll=2;steer=0.4' 就摆成那一帧（出动作检查图用）。 */
const read = s => Object.fromEntries(String(s ?? '').split(';').filter(x => x.includes('=')).map(x => { const [k, v] = x.split('='); return [k, +v]; }));
export function arsenalRig(a, team, v = {}) {
  if (a.like === 'owl' || a.like === 'wick') {      // C-086：游隼、灯芯的部件名和挂点同现役，直接用 models.js 的动作代码，只把模型顶替掉
    const G = standIn('unit.' + a.like, a.id, () => X[a.like](team)), u = G.userData; if (v.lite) { if (u.lite) u.lite(true); else u.body.geometry = proto(a.id, { team, lite: 1 }).g; } return G;
  }
  const G = stamp(proto(a.id, { ...v, team })), u = G.userData, P = u.parts;
  const T0 = 0.6;                                                                 // 素材台不动时的钟点：这一刻摆正，出的图炮塔朝前
  if (a.like === 'anvil') {
    u.muzzles = [P.barrelL, P.barrelR].map(b => point(u.at.muzzle, b)); u.links = ['linkFL', 'linkRL', 'linkFR', 'linkRR'].map(n => P[n]);
    u.fire = (side, age) => { const b = side ? P.barrelR : P.barrelL; b.position.z = b.userData.p0.z - 0.65 * bump(age, 0, 0.05, 0.5); P.turret.position.z = P.turret.userData.p0.z - 0.05 * bump(age, 0, 0.05, 0.3); };
    u.pose = (t, state) => { const q = read(state), auto = !Object.keys(q).length; t -= T0; P.turret.rotation.y = auto ? Math.sin(t * 0.45) * Math.PI : q.yaw ?? 0; P.turret.position.copy(P.turret.userData.p0); u.fire(0, auto && t > 0 ? t % 3.2 : q.age ?? 9); u.fire(1, auto && t > 0 ? (t + 1.6) % 3.2 : q.age2 ?? 9);
      P.gun.rotation.x = 0.16 * (auto ? bump(t % 3.2, 0.6, 1.0, 1.5) : q.dip ?? 0); for (const l of u.links) l.rotation.x = (auto ? t * 3 : q.roll ?? 0) / 0.66; };
  } else {
    u.wheels = Object.keys(P).filter(n => n.startsWith('wheel')).map(n => P[n]); u.roll = (metres, steer = 0) => u.wheels.forEach((w, i) => w.rotation.set(metres / 0.63, i < 2 ? steer : 0, 0, 'YXZ'));
    u.fire = age => { P.box.rotation.x = -0.5 - 0.05 * bump(age, 0, 0.06, 0.4); }; u.muzzle = point(u.at.muzzle, P.box); u.breech = point(u.at.breech, P.box);
    u.pose = (t, state) => { const q = read(state), auto = !Object.keys(q).length; t -= T0; P.launcher.rotation.y = auto ? Math.sin(t * 0.45) * Math.PI : q.yaw ?? 0; u.fire(auto && t > 0 ? t % 2.4 : q.age ?? 9); if (q.flat) P.box.rotation.x = -0.5 + 0.5 * q.flat; u.roll(auto ? t * 3 : q.roll ?? 0, auto ? 0.4 * Math.sin(t) : q.steer ?? 0); };
  }
  return G;
}
