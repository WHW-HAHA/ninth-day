// 末街 · 颜色表：全游戏颜色、光色、界面色的唯一来源。改一处，全处生效（模型要重新烘焙：node tools/bake.mjs）。
// 名字: [色号, 用途]。生成函数和参数文件里只写名字，不写色号；art-check 会查。
export const GROUPS = {
  role: { name: '职责色（谁也不许挪用，见 ls-art-style）', of: {
    me: ['#ff7a1a', '自己'], mate: ['#19c3e6', '同关口的队友'], other: ['#d9dde0', '其他队友'], acid: ['#6cff10', '喷吐者的光。全游戏只有它是绿的'], acidCore: ['#78ff12', '喷吐者囊体里面的光'], furnace: ['#ff5a14', 'Boss 胸口的炉火'],
  } },
  light: { name: '灯和火', of: {
    headlight: ['#ffe2b0', '车灯、探照灯灯面'], lantern: ['#ff9836', '灯芯背上的提灯'], tailRed: ['#ff2a16', '尾灯'], warnAmber: ['#ffa11f', '警示灯'], searchlight: ['#fff0d0', '游隼机腹探照灯'], droneLamp: ['#ffe9c8', '小队无人机的照明灯'], navRed: ['#ff2414', '左翼尖航灯'], navWhite: ['#eaf2ff', '右翼尖航灯'],
    flood: ['#e4eeff', '路障泛光灯'], relayLit: ['#ff8f24', '配电箱：亮着'], relayOut: ['#ff2a14', '配电箱：断电'], markAmber: ['#ffc070', '重生点的光圈'], beacon: ['#fff2d0', '灯塔灯室'], mastRed: ['#ff3020', '高楼顶的航空障碍灯'],
  } },
  vehicle: { name: '车体和装备', of: {
    hullOlive: ['#4c5446', '车体主色'], hullOliveDark: ['#3c433a', '车体暗一档的面、军服'], hullDeep: ['#262b28', '车体最暗处、裤子'], gunmetal: ['#2b3033', '枪炮、支架'], steel: ['#596063', '裸钢、履带'], pitch: ['#0d0f10', '孔洞、格栅底'], rubber: ['#121314', '轮胎、履带胶面'], canvas: ['#5b5342', '帆布、背包'], glassDark: ['#0c1419', '车窗'], humanSkin: ['#a07a60', '士兵的脸'], rotorBlur: ['#5c6b78', '旋翼虚影'], helmetPale: ['#8a9180', '步兵头盔：比军服亮，从上面先看到头'], gunPale: ['#a8b0b2', '步兵枪管：夜里也看得出一条线'], gunGrey: ['#737b7e', '步兵枪身'], brass: ['#8a6a34', '弹链、火箭弹头'], medicWhite: ['#c3c8c0', '医疗兵的白十字（不用红十字）'],
  } },
  foe: { name: '敌人', of: {
    bruteSkin: ['#a19e93', '巨汉：皮肤'], bruteCloth: ['#2c3038', '巨汉：破裤子'], bruteFist: ['#6f5a54', '巨汉：拳头'], bruteBack: ['#6f6964', '巨汉：背脊'], bruteEye: ['#ff9a3c', '巨汉：眼'], bruteTooth: ['#b5a88c', '巨汉：獠牙'], maw: ['#140b0c', '嘴里'],
    spitSkin: ['#6e5f62', '喷吐者：皮肤'], spitSac: ['#2f3018', '喷吐者：囊壁'], spitClaw: ['#3a3032', '喷吐者：爪和脚'], spitEye: ['#ffb45a', '喷吐者：眼'],
    bossHide: ['#18171a', 'Boss：皮'], bossHideTop: ['#232225', 'Boss：朝上的皮，亮一档'], bossRib: ['#17100f', 'Boss：胸口的肋条'], bossTooth: ['#6d6152', 'Boss：牙'], bossPole: ['#5a6267', 'Boss：背上的灯杆'], bossPoleRust: ['#6a5040', 'Boss：锈了的灯杆'], bossLampHead: ['#4b5358', 'Boss：灭了的灯头'], bossCable: ['#101214', 'Boss：断电线'], bossSlab: ['#34353a', 'Boss：长进背里的路面'], bossSlabPale: ['#4b4a48', 'Boss：长进背里的路缘石'], bossLane: ['#8f8c80', 'Boss：路面碎块上残留的车道线'],
  } },
  prop: { name: '路障、配电箱、街上物件', of: {
    sandA: ['#6a5f49', '沙袋一'], sandB: ['#5b5140', '沙袋二'], sandC: ['#72664e', '沙袋三'], jersey: ['#6e6e69', '水泥隔离墩'], hazard: ['#a34a20', '隔离墩橙条'], hazardPale: ['#8d8a80', '隔离墩白条'], wreckDark: ['#30353a', '废车下半'], wreck: ['#4d5a62', '废车车身'], wreckRust: ['#5a3322', '废车引擎盖锈'], wreckTail: ['#4a1410', '废车灭了的尾灯'],
    crossRust: ['#54483f', '钢架拒马'], wire: ['#8b9498', '铁丝网'], drumRust: ['#5a3a2a', '油桶'], drumRustLight: ['#6b4530', '油桶亮一档'], drumLid: ['#2a2422', '油桶盖'], mastFoot: ['#5c5b57', '灯架底座'], debrisA: ['#5f5e5a', '碎块一'], debrisB: ['#4a4844', '碎块二'], debrisC: ['#3a3431', '碎块三'],
    boxGrey: ['#5d6260', '配电箱箱体'], boxGreyDark: ['#4a4f4e', '配电箱暗面'], boxPlinth: ['#66645f', '配电箱底座'], boxDoor: ['#6b706d', '配电箱门'], boxSign: ['#a5742a', '配电箱警示牌'],
    crateRed: ['#7a3326', '集装箱红'], crateTeal: ['#2f5a66', '集装箱青'], crateOchre: ['#8a6a2c', '集装箱黄'], crateGrey: ['#54585a', '集装箱灰'], fenceA: ['#5a6468', '铁皮围栏一'], fenceB: ['#4b5357', '铁皮围栏二'], fenceC: ['#6a5a48', '铁皮围栏三'], fenceD: ['#54606a', '铁皮围栏四'], carGlass: ['#10161c', '停着的车：车窗'], carUnder: ['#1d1f21', '停着的车：底盘'], carTyre: ['#141416', '停着的车：轮胎'], carLamp: ['#b8b2a6', '停着的车：灭了的前灯'], carTail: ['#7a1510', '停着的车：尾灯'], white: ['#ffffff', '留给实例颜色的白'],
  } },
  landmark: { name: '地标', of: { towerRed: ['#a34632', '灯塔红条、塔顶'], towerPale: ['#b9b2a2', '灯塔白条'], towerHouse: ['#8a8170', '灯塔下的石屋'], hospitalNight: ['#9a978c', '医院外墙（夜）'], hospitalDay: ['#d9d0bc', '医院外墙（昼）'] } },
  roof: { name: '街区外的屋顶（夜）', of: { roofFarA: ['#1c2024', ''], roofFarB: ['#23262a', ''], roofFarC: ['#171b1f', ''], roofFarD: ['#282725', ''] } },
  ui: { name: '界面（写进页面的 CSS 变量）', of: { uiAmber: ['#ffb25a', '界面主色，守住的'], uiCyan: ['#39cdea', '队友'], uiMe: ['#ff8a2e', '自己'], uiRed: ['#ff5a48', '危险'], uiInk: ['#eef2f5', '正文'], uiDim: ['#aab6c2', '次要文字'] } },
  portal: { name: '门户页（写进 portal.css 的变量，见 EXPANSION.md §10）', of: { ink: ['#040608', '底'], panel: ['#0a0e12', '面板'], line: ['#2b323a', '细线'], bone: ['#e9e2d0', '正文和大数字'], dim: ['#8b9198', '次要文字'], lamp: ['#ffb25a', '我们的：亮着的城、补给线、可以点的东西'], alarm: ['#ff4a26', '攻势、告急'], fallen: ['#7c1d14', '沦陷'], cold: ['#cfe6ff', '天算：方碑和它的网。全页只有它是冷色'] } },
};
const flat = Object.fromEntries(Object.values(GROUPS).flatMap(g => Object.entries(g.of).map(([k, [hex]]) => [k, hex])));
/** 按名字取颜色：C.hullOlive。写错名字立刻报错，不会悄悄变黑。 */
export const C = new Proxy(flat, { get(o, k) { if (typeof k === 'string' && !(k in o) && k !== 'then' && k !== 'toJSON') throw new Error(`颜色表里没有「${k}」`); return o[k]; } });
export const TEAM = { me: C.me, mate: C.mate, other: C.other };
/** 参数文件 → 生成函数用的一层对象：{ hull: '#4c5446', turretScale: 1 }。patch：素材台拖动时临时盖上去的值。 */
export function resolve(file, patch = {}) { const o = {}; for (const [k, q] of Object.entries(file?.params ?? {})) o[k] = 'color' in q ? C[patch[k] ?? q.color] : patch[k] ?? q.v; return o; }
