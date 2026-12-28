// 上海 · 河口的素材包（四）：按一条布局数据摆一样东西；素材册里看的样板。
// 布局数据的一条：{ kind, x, z, a, w, d, floors, v, ... }。楼 = 中心 + 朝向角 + 面宽和进深 + 种类；a 是正面的朝向（正面法线 = (sin a, cos a)）。
import { Builder, rng } from '../../builder.js';
import { shanghaiPal, lilong, deco, flatiron, bund, godown, outerRow, slab } from './shanghai.js';
import { hospital, garden, shTower, trussBridge } from './shanghai-marks.js';
import { planeTree, streetLamp, globeLamp, holo, lilongGate, signSet } from './shanghai-street.js';

const MAKE = { lilong, deco, flatiron, bund, godown, hospital, outer: outerRow };
/**
 * 摆一样：楼、医院、花园、弄堂口、树、路灯、公告柱。S：招牌集合（可以不给）；out：{ lamps, trees } 往里加。
 * 楼返回 { pad, walls, anchors, top }（世界坐标，见 ls-scene-design「城市套件」）。
 */
export function shanghaiItem(b, P, R, it, S, out = {}) {
  b.push(it.x, it.y ?? 0, it.z, it.a ?? 0); let r = null;
  if (it.kind === 'garden') r = garden(b, P, R, it.w, it.d, it, out); else if (it.kind === 'gate') lilongGate(b, P, R, it.span ?? 4.5, it, S, out); else if (it.kind === 'tree') planeTree(b, P, R, 0, 0, it.s ?? 1); else if (it.kind === 'globe') globeLamp(b, P, 0, 0, 0, out, it.h ?? 3.4); else if (it.kind === 'lamp') streetLamp(b, P, out); else if (it.kind === 'holo') holo(b, P, R, S);
  else r = MAKE[it.kind](b, P, R, it.w, it.d, it.floors, { ...it, S, out });
  b.pop(); return r;
}
/** 素材册用：一样东西单独摆出来。fn(b, P, R, S)。 */
export const part = fn => (_, day, seed = 5) => { const b = new Builder(); fn(b, shanghaiPal(day), rng(seed), signSet()); return b; };
/** 街角样板：四种楼各一栋、一座尖角楼、一个弄堂口、两棵梧桐、两盏灯。 */
export const sample = part((b, P, R, S) => {
  for (const it of [{ kind: 'lilong', x: -34, z: 6, w: 26, d: 10, floors: 2, v: 0 }, { kind: 'lilong', x: -34, z: -8, w: 26, d: 10, floors: 2, v: 0 }, { kind: 'gate', x: -19.5, z: -1, a: Math.PI / 2, span: 4.2 }, { kind: 'deco', x: 0, z: 0, w: 24, d: 18, floors: 8, v: 0 }, { kind: 'bund', x: 34, z: 0, w: 28, d: 26, floors: 6, v: 0 }, { kind: 'godown', x: 0, z: -34, w: 30, d: 22, floors: 3, v: 0 }, { kind: 'flatiron', x: -34, z: -40, w: 26, d: 26, floors: 7 },
    { kind: 'tree', x: -14, z: 14 }, { kind: 'tree', x: 16, z: 14 }, { kind: 'lamp', x: -2, z: 13, a: 0 }, { kind: 'lamp', x: 24, z: 13, a: 0 }]) shanghaiItem(b, P, R, it, S);
  slab(b, 'ground', P.side, 0, -0.2, -12, 110, 0.2, 90);
});
export const demo = { tower: part((b, P) => shTower(b, P, { x: 0, z: 0, r: 13 })), truss: part((b, P) => trussBridge(b, P, { a: [0, -19], c: [0, 19], half: 7 })) };
