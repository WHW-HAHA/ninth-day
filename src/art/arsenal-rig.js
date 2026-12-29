// 己方单位在素材台里怎么活起来：模型、部件和动作全部来自 src/game/models.js（和游戏同一份代码），这里只给坦克和火箭车加一段自己演的动作。
// sys 是空串的是第一版（已退役，不进模型包，由素材台现场生成）。
import * as X from '../game/models.js';
import { proto } from './baked.js';

const ease = x => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); }, bump = (x, a, b, c) => ease((x - a) / (b - a)) * (1 - ease((x - b) / (c - b)));
/** state：不写就是自己演一遍（转炮塔、开炮、走）；写成 'yaw=1.57;age=0.05;dip=1;roll=2;steer=0.4' 就摆成那一帧（出动作检查图用）。 */
const read = s => Object.fromEntries(String(s ?? '').split(';').filter(x => x.includes('=')).map(x => { const [k, v] = x.split('='); return [k, +v]; }));
export function arsenalRig(a, team, v = {}) {
  const G = X[a.like](team, a.sys), u = G.userData, P = u.parts; if (v.lite) u.lite ? u.lite(true) : u.body.geometry = proto(a.id, { team, lite: 1 }).g;
  const T0 = 0.6;                                                                 // 素材台不动时的钟点：这一刻摆正，出的图炮塔朝前
  if (a.like === 'anvil' || a.like === 'herd') u.pose = (t, state) => { const q = read(state), auto = !Object.keys(q).length; t -= T0; P.turret.rotation.y = auto ? Math.sin(t * 0.45) * Math.PI : q.yaw ?? 0; P.turret.position.copy(P.turret.userData.p0); u.fire(0, auto && t > 0 ? t % 3.2 : q.age ?? 9); u.fire(1, auto && t > 0 ? (t + 1.6) % 3.2 : q.age2 ?? 9); P.gun.rotation.x = 0.16 * (auto ? bump(t % 3.2, 0.6, 1.0, 1.5) : q.dip ?? 0); const m = auto ? t * 3 : q.roll ?? 0; u.roll(m, m); };
  if (a.like === 'rain') u.pose = (t, state) => { const q = read(state), auto = !Object.keys(q).length; t -= T0; P.launcher.rotation.y = auto ? Math.sin(t * 0.45) * Math.PI : q.yaw ?? 0; u.fire(auto && t > 0 ? t % 2.4 : q.age ?? 9); if (q.flat) P.box.rotation.x = -0.5 + 0.5 * q.flat; u.roll(auto ? t * 3 : q.roll ?? 0, auto ? 0.4 * Math.sin(t) : q.steer ?? 0); };
  if (a.like === 'mule') u.pose = (t, state) => { const q = read(state), auto = !Object.keys(q).length; t -= T0; P.turret.rotation.y = auto ? Math.sin(t * 0.45) * Math.PI : q.yaw ?? 0; u.fire(auto && t > 0 ? t % 0.2 : q.age ?? 9); u.roll(auto ? t * 4 : q.roll ?? 0, auto ? 0.4 * Math.sin(t) : q.steer ?? 0); };
  return G;
}
