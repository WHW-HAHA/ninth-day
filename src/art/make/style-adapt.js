// 共用风格套件的适配（C-084）：把城市套件每栋楼返回的 { pad, walls, anchors }（上海 shanghai.js、东京 tokyo.js，字段见 ls-scene-design「城市套件」）转成 style-marks.js / style-cables.js 的输入。很薄，不生成三角形。
import { flat, onWall, LAYER } from './style-marks.js';

/** 屋顶号。pad：{ x, y, z, w, d, a, n, pitch }（没有就是 null）。字顺着屋面的长边写，永远不倒着（镜头朝北）。净空不够（默认 12×8）或是坡顶时不写，返回 false。o：{ min: [长, 短], h（字高，不给就按净空算）, wear, fill（占净空的比例，默认 0.7） }。 */
export function roofNumber(marks, pad, str, o = {}) {
  const [mw, md] = o.min ?? [12, 8]; if (!pad || pad.pitch) return false; const long = Math.max(pad.w, pad.d), short = Math.min(pad.w, pad.d); if (long < mw || short < md) return false;
  let hd = -(pad.a ?? 0) + (pad.w >= pad.d ? 0 : Math.PI / 2); if (Math.cos(hd) < 0) hd += Math.PI;                                                  // 长边方向；字头朝屏幕上方那一半
  const fill = o.fill ?? 0.7, h = o.h ?? Math.min(short * fill, long * fill / Math.max(1, str.length * 0.56), 16);
  marks.text(str, [pad.x, pad.y + 0.04, pad.z], { ...flat(hd), h, num: 1, track: 0.02, layer: LAYER.roof, wear: o.wear ?? 0.45 }); return true;
}
/** 山墙大字。wall：{ x, y, z, nx, nz, w, h }（中心、朝外的法线、宽、高）。背对镜头的墙（法线朝北，nz < -0.2）不写，返回 false。o：{ h, wear, num（数字和拉丁用窄体：1）, fill（默认 0.72） }。 */
export function wallMark(marks, wall, str, o = {}) {
  if (!wall || wall.nz < -0.2) return false; const fill = o.fill ?? 0.72, h = o.h ?? Math.min(wall.h * fill, wall.w * fill / Math.max(1, str.length * (o.num ? 0.56 : 1)), 12); if (h < 2.5) return false;
  marks.text(str, [wall.x + wall.nx * 0.06, wall.y, wall.z + wall.nz * 0.06], { ...onWall(wall.nx, wall.nz), h, num: o.num ? 1 : 0, layer: LAYER.wall, wear: o.wear ?? 0.35 }); return true;
}
/** 电缆挂点。items：城市套件返回值的数组（每项有 anchors，[x, y, z] 或 { x, y, z } 都行）。返回 planCables 要的 [{ x, y, z }]，离得太近（默认 1.5 米内）的并成一个。 */
export function cableAnchors(items, near = 1.5) {
  const out = []; for (const it of items) for (const a of it?.anchors ?? []) { const p = Array.isArray(a) ? { x: a[0], y: a[1], z: a[2] } : { x: a.x, y: a.y, z: a.z }; if (!out.some(q => Math.hypot(q.x - p.x, q.z - p.z) < near && Math.abs(q.y - p.y) < 3)) out.push(p); } return out;
}
/** 每个街坊最大的那块屋面：items [{ pad, zone }] → Map(zone → pad)。屋顶号每个街坊只写一次（C-084 返工的规则）。 */
export function biggestPads(items) { const m = new Map(); for (const it of items) { const p = it?.pad; if (!p || p.pitch) continue; const o = m.get(it.zone); if (!o || p.w * p.d > o.w * o.d) m.set(it.zone, p); } return m; }
