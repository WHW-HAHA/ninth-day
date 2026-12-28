// What waits for the user's verdict in the test ground. One line per thing that can be seen or felt; put new ones on top.
// id: change-log number (C-0xx); while it is still being made, the section of the GDD (C.xx). v: raise it after a rework, the old verdict then no longer counts. ready: false = still being made, shown grey. scene: what the "摆好场景" button sets.
export const ITEMS = [
  { id: 'C-073', v: 1, ready: true, title: '直升机从两侧火箭巢发射', look: '鼠标指着尸群按空格：火箭从机身两侧一左一右交替飞出去，落在你指的地方，炸成一团，不再是一长排；指着楼后面时，打离那里最近、看得见的丧尸', scene: { kind: 'owl', n: 1500, spot: 'road', far: 60 } },
  { id: 'C-072', v: 1, ready: true, title: '手枪换成 1911 的真枪录音', look: '戴耳机听：先打光步枪子弹（全班只剩三成），打光后全班换手枪。应该是一声完整的枪响，有脆响、枪身和回声，不是薄薄的「啪」；比步枪短、轻', scene: { kind: 'wick', n: 900, spot: 'road', ammo: false, low: true } },
  { id: 'C.28a', v: 1, ready: true, title: '没光的地方不会自动开火', look: '街灯全灭的小街。不动鼠标：只有被手电、无人机照到的丧尸，和贴到 10 米以内的，才会被自动打；黑暗里的不会。把鼠标指向黑处：照样往那边开火。走到亮着路灯的街上：灯下的都会被自动打。白昼：整条街都看得见，照常自动开火。（黑暗里的丧尸在画面上还没有完全隐去，那是下一步）', scene: { kind: 'wick', n: 900, spot: 'side', dark: true, far: 45 } },
  { id: 'C.26a', v: 1, ready: true, title: '四人小队和全队火力', look: '四个人各看背后：机枪手背加特林，火箭兵背发射筒，无人机手头上飞着无人机，医疗兵有白十字；平时四支步枪一起打。按空格：火箭先打一发，加特林接着扫，无人机绕圈打身边的，步枪不停', scene: { kind: 'wick', n: 1200, spot: 'road' } },
  { id: 'C.26b', v: 1, ready: true, title: '医疗兵加血', look: '点「受伤，剩一半血」：停下来没挨打，医疗兵就去伤员身边蹲下，冒小小的白色加号，血条慢慢回满，倒下的人一个个站起来；被围着打时血照样掉', scene: { kind: 'wick', n: 0, spot: 'road', wound: 0.5, god: false } },
  { id: 'C.26c', v: 1, ready: true, title: '无人机照亮暗处', look: '街灯全灭：无人机的光斜着落在小队前面十几米，走进来的丧尸看得清；转动鼠标它慢慢跟过去；放技能时光铺在小队四周。光不闪、不晃、不刺眼', scene: { kind: 'wick', n: 600, spot: 'side', dark: true } },
  { id: 'C.26d', v: 1, ready: true, title: '步枪上的手电', look: '夜里沿着鼠标方向照出约 40 米：丧尸照得清楚，照到楼就停，不穿墙；换弹匣的人那束光会熄一下；冲刺时照脚前的地。两种光叠在一起也不发白', scene: { kind: 'wick', n: 900, spot: 'side', dark: true, far: 30 } },
];
