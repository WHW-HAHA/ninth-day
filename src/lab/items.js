// What waits for the user's verdict in the test ground. One line per thing that can be seen or felt; put new ones on top.
// id: change-log number (C-0xx); while it is still being made, the section of the GDD (C.xx). v: raise it after a rework, the old verdict then no longer counts. ready: false = still being made, shown grey. scene: what the "摆好场景" button sets.
export const ITEMS = [
  { id: 'C-041', v: 1, ready: true, title: '小队脚下的圆圈调暗', look: '圆圈不抢眼，但还认得出哪队是自己的；白昼也看一眼', scene: { kind: 'wick', n: 200, spot: 'road', mates: ['wick', 'wick'] } },
  { id: 'C-039', v: 1, ready: true, title: '点提示自动前往', look: '点屏幕边的补给点指示，单位自己走过去；再点一次停下', scene: { kind: 'wick', n: 60, spot: 'road', ammo: false, low: true } },
  { id: 'C-035', v: 1, ready: true, title: '弹药量和补给提示', look: '打几梭子，弹药数在减；快空时变色，并指向补给点', scene: { kind: 'wick', n: 200, spot: 'road', ammo: false, low: true } },
  { id: 'C-032', v: 1, ready: true, title: '击杀跳动数字', look: '打死几只就跳几只，跳在它们倒下的地方', scene: { kind: 'wick', n: 300, spot: 'road' } },
  { id: 'C-036', v: 1, ready: true, title: '三人一组的步兵、新 Boss', look: '三个人看得出分工；Boss 够大、够吓人', scene: { kind: 'wick', n: 60, spot: 'road', foe: 'boss' } },
  { id: 'C.23a', v: 1, ready: false, title: '贴身的丧尸打得死', look: '让它们走到身边，最近的先倒，子弹不打空', scene: { kind: 'wick', n: 200, spot: 'road', from: 'round', far: 20 } },
  { id: 'C.19', v: 1, ready: false, title: '前排先倒', look: '对着密集尸群打，后面的不会比前面的先倒', scene: { kind: 'wick', n: 900, spot: 'road' } },
  { id: 'C.15-18', v: 1, ready: false, title: '指示线、枪线、曳光弹、连发节奏', look: '指示线细、枪线不抢眼，夜里每 10 发 1 发曳光弹，听起来是连发', scene: { kind: 'wick', n: 300, spot: 'road' } },
  { id: 'C.17', v: 1, ready: false, title: '加特林一颗颗出弹', look: '按空格扫射，子弹停在前排', scene: { kind: 'wick', n: 900, spot: 'road' } },
  { id: 'C.13', v: 1, ready: false, title: '坦克：弹道上全死、地上不留痕', look: '一炮穿过去，路线上不剩人，地面没有长痕迹', scene: { kind: 'anvil', n: 900, spot: 'road', far: 60 } },
  { id: 'C.21', v: 1, ready: false, title: '火箭车：单发、齐射、范围内全死', look: '看得出是火箭，不是火球；爆炸圈里不剩人', scene: { kind: 'rain', n: 1200, spot: 'road', far: 80 } },
  { id: 'C.20', v: 1, ready: false, title: '飞机：高过屋顶、不穿楼', look: '在最高的楼旁边飞，隔着楼打不到，子弹不穿墙', scene: { kind: 'owl', n: 600, spot: 'tall', from: 'round', far: 40 } },
  { id: 'C.23b', v: 1, ready: false, title: '丧尸追人、被围会死', look: '它们朝你转过来；站着不动会被咬死', scene: { kind: 'wick', n: 300, spot: 'road', god: false } },
  { id: 'C.24', v: 1, ready: false, title: '灯塔不再乱转，画面不累眼', look: '两道光停在危险方向，雨和闪光不刺眼', scene: { kind: 'wick', n: 300, spot: 'tower', from: 'round' } },
  { id: 'C.22', v: 1, ready: false, title: '用战功呼叫载具', look: '还没有按钮，规则交付后做', scene: null },
];
