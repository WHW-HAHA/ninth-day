// 末街 · 素材登记表。每个素材一行；新增、改预算、改状态都在这里，每人只动自己那一行。
// kind：unit 己方单位 / foe 敌人 / building 建筑 / landmark 地标 / prop 物件 / fx 特效 / sound 声音 / ui 界面图
// from：'live' 会活动的模型（src/art/live.js 里登记生成函数，会烘焙）；'parts' 静态形状（make 往 Builder 里加，开局并进街区，不单独烘焙）；'note' 只留说明
// 状态和版本不写在这里：外观一变就要跟着变，由工具记在 assets/status.json（每个素材一行）
// site：在真实街区里看它时去哪里。'lighthouse' / 'hospital' / 'floors:N'（最接近 N 层的一栋）/ 'far' 看街区里现成的那一个；不写就摆在路灯下的路面上
// budget：单位和敌人按 ls-art-style / ls-unit-design 定；建筑、地标、物件的 skill 里没有单件预算，数字是 12-28 按当时的实际大小留一点余量定的，用来防止变大，不代表理想值
// look：白昼夜战都有不写；只有一种写 'day' 或 'night'。size：看近景时取多大范围（米）。mid：看的高度（米）
import { Builder, rng } from '../builder.js';
import { layout } from '../shared/layout.js';
import { lamp, tree } from '../city.js';
import { containers, fence, house, lighthouse, parkedCar } from './make/town.js';
import { KERB, THING, gateBags, palm, pennant, pyre, shrub, stall } from './make/town-day.js';
import { C } from './tokens.js';

const WIDTHS = [...new Set(layout.GATES.map(g => g.half * 2 + 8))], STATES = [0, 1, 2];
const part = fn => (P, day, seed = 5) => { const b = new Builder(fn.swap); fn(b, P, rng(seed), day); return b; }, low = fn => Object.assign(fn, { swap: { cyl: 'cyl6' } });
const home = (w, d, floors, o = {}) => part((b, P, R, day) => { house(b, P, R, w, d, floors, { ...o, col: o.hospital ? (day ? C.hospitalDay : C.hospitalNight) : o.col, day, R2: rng(41) }); });
const roofThing = k => part((b, P, R) => THING[k](b, R, 0, 0, 0, P.plaster[0])), kerb = k => part((b, P, R) => KERB[k](b, R));

export const CATALOG = [
  /* ---------- 己方单位 ---------- */
  { id: 'unit.anvil', kind: 'unit', name: '铁砧', en: 'Anvil', from: 'live', file: 'anvil', team: true, params: true, budget: { tris: 1500, bytes: 40000 }, size: 8, mid: 1.2, rules: 'ls-unit-design' },
  { id: 'unit.rain', kind: 'unit', name: '连枷', en: 'Flail', from: 'live', file: 'rain', team: true, params: true, budget: { tris: 1500, bytes: 40000 }, size: 9, mid: 1.2, rules: 'ls-unit-design' },
  { id: 'unit.wick', kind: 'unit', name: '灯芯', en: 'Wick', from: 'live', file: 'wick', team: true, params: true, variants: [{}, { lite: 1 }], names: v => (v.lite ? '远处和弱设备用的简版' : '近处'), budget: { tris: 1360, bytes: 60000 }, size: 8, mid: 1.6, rules: 'ls-unit-design', note: '四人一组：机枪手（背加特林和圆弹鼓，全组最宽）、火箭手（背着比人还长的发射筒）、无人机操作员（电台和天线旗，头上飞着无人机）、医疗兵（白十字）。预算是四个人 1200 加无人机 160' },
  { id: 'unit.drone', kind: 'prop', name: '小队的无人机', en: 'Drone', from: 'live', file: 'drone', team: true, params: true, budget: { tris: 160, bytes: 12000 }, size: 3.4, mid: 0.2, rules: 'ls-unit-design', note: '游戏里它是 unit.wick 的一部分（少一次绘制），这里单独登记是为了看样子和调参数；改完执行 node tools/bake.mjs unit.wick' },
  { id: 'unit.owl', kind: 'unit', name: '游隼', en: 'Falcon', from: 'live', file: 'owl', team: true, params: true, budget: { tris: 1500, bytes: 40000 }, size: 10, mid: 0, fly: 12, rules: 'ls-unit-design' },
  /* ---------- 敌人 ---------- */
  { id: 'foe.walker', kind: 'foe', name: '行尸、奔袭者', from: 'note', budget: { tris: 120 }, rules: 'ls-unit-design', note: '尸群由 src/game/walker.js 和 horde.js 现场生成、实例化绘制，不烘焙；这里只留一行' },
  { id: 'foe.brute', kind: 'foe', name: '巨汉', en: 'Brute', from: 'live', file: 'brute', budget: { tris: 600, bytes: 20000 }, size: 4, mid: 1.4, rules: 'ls-unit-design' },
  { id: 'foe.spitter', kind: 'foe', name: '喷吐者', en: 'Spitter', from: 'live', file: 'spitter', budget: { tris: 500, bytes: 20000 }, size: 4, mid: 1.3, rules: 'ls-unit-design' },
  { id: 'foe.boss', kind: 'foe', name: '噬灯者', en: 'The Lamp Eater', from: 'live', file: 'boss', params: true, budget: { tris: 6000, bytes: 90000 }, size: 30, mid: 9, rules: 'ls-unit-design', note: '肩高约 14 米、长约 25 米；胸口到喉咙是炉火，背上的灯杆分三批掉（setStage）' },
  /* ---------- 路障和配电箱 ---------- */
  { id: 'prop.barricade', kind: 'prop', name: '关口路障', from: 'live', file: 'barricade', variants: WIDTHS.flatMap(w => STATES.map(st => ({ w, st }))), names: v => `${v.w} 米 · ${['完好', '受损', '破口'][v.st]}`, budget: { tris: 5500, bytes: 215000 }, size: 17, mid: 1.6, turn: 0, rules: 'ls-scene-design', note: '每个路宽三种状态；三角形预算按最大的一个算，大小是六个加起来（占整个模型包的大半，以后重做时应当瘦下来）' },
  { id: 'prop.relay', kind: 'prop', name: '配电箱', from: 'live', file: 'relay', budget: { tris: 500, bytes: 15000 }, size: 6.5, mid: 2.6, turn: 0.4, rules: 'ls-scene-design' },
  { id: 'landmark.respawn', kind: 'landmark', name: '重生点光圈', from: 'live', file: 'respawn', variants: [{ r: 15.5, y: 0.2 }], budget: { tris: 700, bytes: 15000 }, size: 38, mid: 0, site: 'lighthouse', rules: 'ls-scene-design' },
  /* ---------- 地标 ---------- */
  { id: 'landmark.lighthouse', kind: 'landmark', name: '灯塔', from: 'parts', make: part((b, P) => lighthouse(b, P, { x: 0, z: 0, r: 13 })), budget: { tris: 1800 }, size: 48, mid: 20, site: 'lighthouse', rules: 'ls-scene-design' },
  { id: 'landmark.hospital', kind: 'landmark', name: '医院主楼', from: 'parts', make: home(36, 24, 5, { hospital: true }), budget: { tris: 4000 }, size: 44, mid: 7, site: 'hospital', rules: 'ls-scene-design', note: '现在只是一栋颜色不同的楼，特征待做' },
  /* ---------- 建筑 ---------- */
  { id: 'building.low', kind: 'building', name: '矮楼', from: 'parts', make: home(18, 15, 3), budget: { tris: 2500 }, size: 28, mid: 5, site: 'floors:3', rules: 'ls-scene-design', note: '街区里的楼都是同一个生成函数，差别只在占地、层数和随机数；八种楼型待做' },
  { id: 'building.mid', kind: 'building', name: '六层楼', from: 'parts', make: home(24, 18, 6), budget: { tris: 3500 }, size: 40, mid: 9, site: 'floors:6', rules: 'ls-scene-design' },
  { id: 'building.tower', kind: 'building', name: '高楼（带设备层和航空灯）', from: 'parts', make: home(21, 21, 10), budget: { tris: 4500 }, size: 64, mid: 16, site: 'floors:10', rules: 'ls-scene-design' },
  { id: 'building.far', kind: 'building', name: '街区外的方块', from: 'parts', make: home(21, 15, 4, { plain: true, roof: C.roofFarA }), budget: { tris: 400 }, size: 32, mid: 6, site: 'far', rules: 'ls-scene-design', note: '评审认为像格子，待重做' },
  /* ---------- 街道物件（昼夜都有） ---------- */
  { id: 'prop.lamp', kind: 'prop', name: '路灯', from: 'parts', make: part((b, P) => lamp(b, P, 0, 0, 0, true, [])), budget: { tris: 150 }, size: 10, mid: 3.8, rules: 'ls-scene-design' },
  { id: 'prop.car', kind: 'prop', name: '停着的车', from: 'parts', make: part(low(b => parkedCar(b))), budget: { tris: 300 }, size: 6, mid: 0.8, rules: 'ls-scene-design', note: '实例化绘制，车身颜色由每辆车给' },
  { id: 'prop.containers', kind: 'prop', name: '封路的集装箱', from: 'parts', make: part((b, P, R) => containers(b, R, 0, 0, 0)), budget: { tris: 150 }, size: 22, mid: 2.5, rules: 'ls-scene-design' },
  { id: 'prop.fence', kind: 'prop', name: '铁皮围栏', from: 'parts', make: part((b, P, R) => fence(b, P, R, -9, 0, 9, 0)), budget: { tris: 250 }, size: 19, mid: 1.3, rules: 'ls-scene-design' },
  { id: 'prop.tree', kind: 'prop', name: '树', look: 'night', from: 'parts', make: part((b, P, R) => tree(b, P, R, 0, 0, 1.2)), budget: { tris: 800 }, size: 8, mid: 2.6, rules: 'ls-scene-design' },
  /* ---------- 白昼小镇 ---------- */
  { id: 'prop.stall', kind: 'prop', name: '摊位', look: 'day', from: 'parts', make: part((b, P) => stall(b, rng(99))), budget: { tris: 480 }, size: 4.5, mid: 1.2, rules: 'ls-scene-design', note: '实例化绘制，条纹颜色由每个摊位给；车辆能压扁' },
  { id: 'prop.palm', kind: 'prop', name: '棕榈', look: 'day', from: 'parts', make: part((b, P, R) => palm(b, R, 0, 0, 1)), budget: { tris: 450 }, size: 13, mid: 4.5, rules: 'ls-scene-design' },
  { id: 'prop.shrub', kind: 'prop', name: '灌木', look: 'day', from: 'parts', make: part((b, P, R) => shrub(b, R, 0, 0, 1.3)), budget: { tris: 400 }, size: 4, mid: 0.6, rules: 'ls-scene-design' },
  { id: 'prop.gatebags', kind: 'prop', name: '关口沙袋墙', look: 'day', from: 'parts', make: part((b, P, R) => gateBags(b, R)), budget: { tris: 1400 }, size: 5.5, mid: 0.5, rules: 'ls-scene-design' },
  { id: 'prop.pennant', kind: 'prop', name: '街坊旗', look: 'day', from: 'parts', make: part(b => pennant(b, 0, 0)), budget: { tris: 80 }, size: 9, mid: 3.8, rules: 'ls-scene-design' },
  { id: 'prop.pyre', kind: 'prop', name: '烧毁的残骸', look: 'day', from: 'parts', make: part((b, P, R) => pyre(b, R)), budget: { tris: 150 }, size: 8, mid: 0.6, rules: 'ls-scene-design' },
  ...[['crates', '街边木箱', 100], ['drums', '街边油桶', 200], ['bags', '街边沙袋', 520], ['rubble', '街边碎砖', 60]].map(([k, name, tris]) => ({ id: 'prop.kerb-' + k, kind: 'prop', name, look: 'day', from: 'parts', make: kerb(k), budget: { tris }, size: 4.5, mid: 0.4, rules: 'ls-scene-design' })),
  ...[['tank', '屋顶水箱', 350], ['ac', '屋顶空调', 260], ['hut', '屋顶楼梯间', 160], ['solar', '屋顶太阳能板', 80], ['dish', '屋顶卫星锅', 100], ['wash', '屋顶晾衣绳', 150], ['shade', '屋顶遮阳棚', 180], ['junk', '屋顶杂物', 80], ['mat', '屋顶地毯', 12], ['mast', '屋顶天线', 80]].map(([k, name, tris]) => ({ id: 'prop.roof-' + k, kind: 'prop', name, look: 'day', from: 'parts', make: roofThing(k), budget: { tris }, size: 5, mid: 1, rules: 'ls-scene-design' })),
];
export const KINDS = { unit: '己方单位', foe: '敌人', landmark: '地标', building: '建筑', prop: '物件', fx: '特效', sound: '声音', ui: '界面图' };
/** 一局里首次下载的模型包总量上限（压缩后，字节），见 ls-art-style 的「预算」。 */
export const PACK_BUDGET = 700000;
/** ls-unit-design 里要避开的名字（含同音、近义的由人判断，这里只查一字不差和包含）。 */
export const AVOID = ['壁垒', '夜枭', '骤雨', '破译站', '荆棘', '长钉', '怒涛', '蚀月', '泰坦', '第九街区', '午夜'];
export const byId = id => CATALOG.find(a => a.id === id);
export const variantsOf = a => a.variants ?? [{}];
