// What waits for the user's verdict in the test ground. One line per thing that can be seen or felt; put new ones on top.
// id: change-log number (C-0xx); while it is still being made, the section of the GDD (C.xx). v: raise it after a rework, the old verdict then no longer counts. ready: false = still being made, shown grey. scene: what the "摆好场景" button sets.
export const ITEMS = [
  { id: 'C-073', v: 1, ready: true, title: '直升机从两侧火箭巢发射', look: '鼠标指着尸群按空格：火箭从机身两侧一左一右交替飞出去，落在你指的地方，炸成一团，不再是一长排；指着楼后面时，打离那里最近、看得见的丧尸', scene: { kind: 'owl', n: 1500, spot: 'road', far: 60 } },
  { id: 'C-072', v: 1, ready: true, title: '手枪换成 1911 的真枪录音', look: '戴耳机听：先打光步枪子弹（全班只剩三成），打光后全班换手枪。应该是一声完整的枪响，有脆响、枪身和回声，不是薄薄的「啪」；比步枪短、轻', scene: { kind: 'wick', n: 900, spot: 'road', ammo: false, low: true } },
];
