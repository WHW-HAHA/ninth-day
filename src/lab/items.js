// What waits for the user's verdict in the test ground. One line per thing that can be seen or felt; put new ones on top.
// id: change-log number (C-0xx); while it is still being made, the section of the GDD (C.xx). v: raise it after a rework, the old verdict then no longer counts. ready: false = still being made, shown grey. scene: what the "摆好场景" button sets.
export const ITEMS = [
  { id: 'C-071', v: 1, ready: true, title: '直升机的灯斜着照向前方', look: '换成直升机，移动鼠标：光柱从机头斜着打向瞄准的方向，落点照亮地面和丧尸，被楼挡住就停在楼顶', scene: { kind: 'owl', n: 600, spot: 'road' } },
  { id: 'C-070', v: 2, ready: true, title: '夜晚更黑（第二次），补给点的灯不刺眼', look: '用夜战看：屋顶和没灯的街面沉下去，路灯下才亮，暗处的丧尸还认得出；补给点没有白色灯柱，靠黄圈和牌子找得到', scene: { kind: 'wick', n: 600, spot: 'depot' } },
  { id: 'C-073', v: 1, ready: true, title: '直升机从两侧火箭巢发射', look: '鼠标指着尸群按空格：火箭从机身两侧一左一右交替飞出去，落在你指的地方，炸成一团，不再是一长排；指着楼后面时，打离那里最近、看得见的丧尸', scene: { kind: 'owl', n: 1500, spot: 'road', far: 60 } },
  { id: 'C-072', v: 1, ready: true, title: '手枪换成 1911 的真枪录音', look: '戴耳机听：先打光步枪子弹（全班只剩三成），打光后全班换手枪。应该是一声完整的枪响，有脆响、枪身和回声，不是薄薄的「啪」；比步枪短、轻', scene: { kind: 'wick', n: 900, spot: 'road', ammo: false, low: true } },
  { id: 'C-066', v: 1, ready: true, title: '加特林、车载机枪、机炮换成真枪录音', look: '戴耳机听：按空格，加特林是一颗颗子弹连成一片，不是嗡嗡声；换成坦克听车载机枪，比步枪沉；换成飞机听机炮，最沉。几种枪闭着眼也分得开', scene: { kind: 'wick', n: 900, spot: 'road', ammo: false, low: true } },
  { id: 'C-042', v: 1, ready: true, title: '爆炸有气势，留下弹坑', look: '火箭落地盖住整条街，火球变黑烟，散了以后地上有焦痕和弹坑', scene: { kind: 'rain', n: 1200, spot: 'road', far: 80 } },
  { id: 'C-044', v: 1, ready: true, title: '爆炸不刺眼，看得见自己', look: '齐射落在面前也不是一片白，自己的单位始终看得清', scene: { kind: 'rain', n: 1200, spot: 'road', far: 70 } },
  { id: 'C-061', v: 1, ready: true, title: '加特林平时背着', look: '普通攻击三个人都用步枪；按空格，机枪手把背上的加特林取下来再扫射，打完背回去', scene: { kind: 'wick', n: 1200, spot: 'road' } },
  { id: 'C.15-18', v: 1, ready: true, title: '指示线、枪线、曳光弹、连发节奏', look: '指示线细、枪线不抢眼，夜里每 10 发 1 发曳光弹，听起来是连发', scene: { kind: 'wick', n: 300, spot: 'road' } },
  { id: 'C.22', v: 1, ready: true, title: '用战功呼叫重装备', look: '按 1、2、3 或点面板旁的图片：步兵自己走到补给点，等 3 秒换车；弹药打光，班组下车变回步兵。战功不够时会写还差多少（「战功加满」「战功清零」在调场地里）', scene: { kind: 'wick', n: 300, spot: 'road', ammo: false, cd: false, merit: 650 } },
];
