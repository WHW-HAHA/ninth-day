# 末街 · 技术规格

写给实现这个游戏的 agent。先读 `GDD.md`。这里定的是模块边界和接口；边界内怎么写由你定。

## 0. 工作规矩

- 项目在 `E:\last-street`。**所有文件、缓存、截图、下载都放 E 盘**，不要写到 C 盘。
- 不是 git 仓库，不要 `git init`。不要删改 `docs/style/`、`docs/district/`（已交付给用户的页面）和 `src/main.js`、`src/district.js`（旧样片，留作参考）。
- 依赖只有 three 0.187、esbuild；服务器可加 `ws`。别的依赖先在汇报里说明理由再加。
- 页面必须能双击（file://）打开：打包成 IIFE，不用 module worker、不用 fetch 本地文件。
- 打包：`node build.mjs`。截图用 Playwright：`createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test')`，启动参数 `--use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist`（见 `tools/district.mjs`）。
- 测量脚本单次不超过约 1 分钟；测帧耗时必须独占 GPU（不要并行开别的页面）。
- 只停你自己启动的进程。结束前关掉你起的服务器。
- 代码注释用英文，简短，写「为什么」。
- 汇报要如实：没测的写没测，失败的贴输出。

## 1. 总体结构

```
src/shared/   layout.js  地图数据（纯数据，无 three）   constants.js 数值表
src/sim/      纯逻辑，无 DOM、无 three。Node 和浏览器都能跑
src/game/     浏览器端：渲染、输入、界面、音效
src/net/      协议、服务器、客户端会话
server/       Node 入口（ws）和 Cloudflare Durable Object 入口
tools/        balance.mjs（无头跑整局）、bench、截图
docs/play/    成品页面 index.html + game.js
```

**核心决定：尸潮是密度场，不是个体。**

- 服务器（或离线时本机）只算「每格多少只」。格子 4 米，网格 160×160，原点 (-320,-320)。
- 客户端按密度场生成、移动、删除看得见的丧尸。不同玩家看到的个体不同，但密度、前锋位置、结果相同。
- 精英、Boss、玩家是真实体（总数 < 120），精确同步。
- 所以 30 人和 300 毫秒延迟都不怕：没有逐只同步，也没有锁步。

## 2. `src/shared/layout.js`

从 `src/district.js` 里把布局抽成纯数据，**渲染和逻辑共用这一份**：

- 路网 `RV`/`RH`、运河、两座桥、灯塔位置。
- 楼的矩形列表（用独立的种子随机数，与绘制无关；数量保持约 86）。
- **关口改动**：西边改成 z=-70 和 z=72 两个关口，西边中央大道 (x=-196, z=0) 改为堵死；`BLOCKED` 相应调整。关口重新编号 1–10，从西北顺时针。
- 27 个街坊（`zones`）：6×5 个块，中心 4 块（i=2,3; j=2,3）合并成灯塔广场。每个街坊有 `id, ring(0 外圈/1 中圈/2 核心), rect, relay:[x,z]`（配电箱在街角人行道上）。
- 中圈 8 个路口 `MID`。
- `walkable(x,z)`：街道、人行道、广场、公园、桥、关口外的引道可走；楼、运河、堵死处不可走。
- 网格烘焙：`grid.walk: Uint8Array`、`grid.zone: Uint8Array`（每格属于哪个街坊，255 为街区外）。

## 3. `src/sim/`

```js
const sim = createSim({ seed, players: 30, difficulty: 1 });
sim.join(slot, { name, kind })        // 真人接管某个空位；kind: 'anvil'|'rain'|'wick'|'owl'
sim.leave(slot)                        // 交还给电脑
sim.input(slot, cmd)                   // cmd: { mx, mz, ax, az, ability, ping, pick, kind }
sim.step()                             // 前进 0.1 秒
sim.state                              // 见下
sim.drainEvents()                      // 本步产生的事件数组
```

`state`（全部是可直接序列化的数字或 TypedArray）：

- `tick, phase('muster'|'wave'|'lull'|'boss'|'dawn'|'lost'), wave, phaseT, phaseLen`
- `field.walkers, field.runners: Float32Array(160*160)` 每格只数
- `field.flow: Int8Array(160*160*2)` 每格流向（给客户端画丧尸朝向和移动用；路障破了、街坊变了才重算）
- `zones[i]: { light: 0..1, dark: bool, relayProgress }`
- `gates[i]: { hp, maxHp, broken, hot }`
- `tower: { hp, maxHp, beam: 角度 }`
- `players[slot]: { kind, x, z, y, ry, aim, hp, maxHp, down, respawnT, cd, heat, bot, name, gate, kills, upgrades }`
- `foes[]: { id, type('brute'|'spitter'|'boss'), x, z, ry, hp, maxHp, state }`
- `flares[]`（照明弹区域）、`stats`（总击杀等）

事件（客户端只用来播特效和界面，不影响逻辑）：`shot`（谁、从哪到哪、武器）、`blast`（x,z,r）、`kills`（x,z,r,n，用于让客户端的丧尸倒下）、`gateHit/gateBreak/gateRepaired`、`zoneDark/zoneLit`、`waveStart/waveEnd`、`callout`、`foeSpawn/foeDie`、`playerDown/playerUp`、`ping`、`offer`（强化二选一）、`dawn`、`lost`。

要点：

- **流动**：每格按到目标的距离场把一部分只数推给更近的邻格，受邻格容量限制（约 10 只/格），挤不过去就往次优邻格溢出。行尸 1.2 米/秒，奔袭者 3 米/秒；黑街坊里 ×1.25；灯塔光柱内 ×0.4；照明弹内 ×0.5。
- 目标：默认是灯塔；路障没破时路障格不可通过，尸潮堆在前面并按只数扣路障耐久。铁砧所在格容量为 0（堵路）。
- **杀伤**：武器对格子生效，`kill(x,z,r,最多 n 只)`。记到玩家头上。
- 玩家移动是纯函数 `moveUnit(unit, cmd, dt, layout)`，导出给客户端做本机预测。
- **电脑玩家**（`bots.js`）：会守关口、会修路障、会点灯、会支援告急关口、会撤退、终局去灯塔。有 `skill` 参数（0.5 普通 / 1 高手）。
- **导演**（`director.js`）：波次、主攻关口选择（每波换，照顾到每个关口）、精英、Boss 从最弱的一边进。
- 逻辑要便宜：`step()` 在 Node 里平均 < 1 毫秒。
- 数值全部集中在 `src/shared/constants.js`，起点见 GDD 和下表，由 `tools/balance.mjs` 调到 GDD 的平衡目标。

数值起点（每秒击杀按「持续交战」算）：铁砧约 7、连枷约 8、灯芯约 5、游隼约 5（含过热）。主攻关口来流约 15–20 只/秒，3 人勉强守住；全局平均约 70 只/秒。

`tools/balance.mjs`：无头跑 N 局（每局 < 2 秒），输出 GDD「平衡目标」里的每一项。

## 4. `src/game/`（浏览器端）

- 入口 `src/game/main.js` → `docs/play/game.js`，页面 `docs/play/index.html`。
- 画面沿用 `src/night.js`（材质、特效、后期）和 `src/lite.js`（烘焙光照体积）。城市几何从 `src/district.js` 改成按 `layout.js` 生成。
- **会话接口**：`session.state`（同 sim 的 state）、`session.events()`、`session.input(cmd)`、`session.me`（自己的 slot）。离线会话直接包一个本机 sim + 29 个电脑；联网会话由 `src/net` 提供，形状相同。渲染层不关心是哪一种。
- **丧尸渲染**（最关键）：
  - 维护一个粒子池（高 12000 / 中 6000 / 低 3000）。每个粒子属于一个格子，沿 `field.flow` 走，加抖动。
  - 每格对账：比密度多了就让多出来的倒下（附近有 `kills` 事件）或淡出；少了就从上游格补。要有滞后，不能闪。
  - 只画镜头附近的格子；远处用最简模型。
  - 走路动画放在顶点着色器里（四肢绕关节摆动，按实例相位），CPU 不逐只算。倒下也在着色器里做。
  - 低档时一只粒子代表多只，战况不变。
- **街坊明暗**：一张 27 项的小纹理，墙面窗户、路灯、烘焙光都乘它；变化有 1 秒左右的闪烁过渡。
- 镜头跟随自己的单位，俯视略斜；滚轮缩放；按住 M 拉到全图。
- 自己的单位本机预测（用 `moveUnit`），别人的插值。
- 画质档：开局测帧耗时自动选，运行中连续掉帧就降一档（先降分辨率，再降丧尸数，再关泛光）。
- 天亮：赢了以后 10 秒内雾色、天光、曝光过渡到清晨，雨停。
- 界面按 `docs/design/hud.html` 的样子做（主会话提供）。中英文按浏览器语言。
- 音效用 WebAudio 合成（炮、枪、爆炸、雨声、警报），可静音。没人能替你听，写明「未经人耳验证」。
- `window.__ready`、`window.__bench(n)` 保留，方便截图和测耗时。URL 参数：`?tier=high|mid|low`、`?bots=1`（自己的位子也交给电脑，用于截图和演示）、`?seed=`、`?t=秒`（快进到某个时刻）。

## 5. `src/net/` 和 `server/`

- WebSocket，二进制。服务器 10 次/秒跑 sim，给每个客户端发：
  - 密度场增量（只发变了的格子，量化到 0–255，游程压缩）；
  - 实体（玩家、精英、Boss）量化坐标；
  - 街坊、关口、灯塔状态；事件。
- 客户端上行：输入，20 次/秒以内。
- 目标：每人下行 < 20 KB/秒。写一个脚本量出来。
- 一个房间 = 一局 = 30 个位子。进房即接管一个电脑位；满了开新房。断线 10 秒内可回到原位。
- 传输层做成适配器：`server/node.mjs`（`ws`，本机和自建主机用）和 `server/worker.js`（Cloudflare Durable Object，一房一个对象）。两者共用 `src/net/room.js`。
- 基本防作弊：输入限速、移动速度校验。杀伤全部由服务器算，客户端说了不算。
- `tools/netbench.mjs`：起本机服务器，连 30 个模拟客户端，加 200 毫秒延迟，报告流量和服务器每步耗时。

## 6. 验收

每个模块交付时附：做了什么、怎么验证的（命令和输出）、没做或没测的、已知问题。

## 7. 已交付模块的实际接口（2026-12-28，以代码为准）

**先读源码和它的测试页，这里只列容易踩的地方。**

### 逻辑 `src/sim/`（已完成，`node tools/sim-test.mjs` 14 项通过，`node tools/balance.mjs` 出平衡报告）
- `createSim({ seed, players, difficulty, botSkill = 0.5 })`；另有 `moveUnit`、`buildFlow` 导出。
- `cmd.ax, cmd.az` 是**相对自己单位的瞄准点（米）**，距离有意义（火箭、齐射、照明弹落点）。`cmd.pick` 是 1 或 2。`cmd.kind` 只在灯塔 32 米内或倒下时生效。
- `moveUnit` 不改入参，返回 `{x,z,y,ry,aim,aimR}`；角度一律 `atan2(dx,dz)`。
- `players[].gate` 是 0..9；`layout.GATES[i].id` 是 1..10。`players[].kills` 和 `kills.n` 是小数，显示时取整。
- 事件类型在字段 `t` 里。`shot` 有 `ft`（飞行秒数）和 `w`（cannon/mg/canister/rocket/salvo/rifle/flare/gun/strike/acid）。
- `field.flow` 只取决于哪些街坊是黑的：客户端可以 `buildFlow(layout, darkFlags).flow` 自己算，不用下载。`field.flowVersion` 变了才需要重算。
- 每格容量是 15.5（不是 10）。`Field.shut` 标出路障和车辆占的格子。
- `layout.fences`：空地与路障线相接处，**渲染必须画围栏**，否则玩家会撞空气墙。还有 `lots, helipad, park, BRIDGES, TOWER, zoneAt, cellOf` 等。
- 灯塔有两道相对的光柱，`tower.beam` 是弧度。
- `src/package.json` 是 `{ "type": "module" }`（让 Node 能直接 import `src/`）。
- 事件量约 155 条/秒（全场）。

### 丧尸 `src/game/horde.js`（已完成，测试页 `docs/play/horde-test.html`，用法见 `src/game/horde-test.js`）
- `createHorde({ scene, materials: M, palette, tier, walk, blocked, groundY, speed, cap, seed })`，`horde.update(dt, { walkers, runners, flow, camera, events, time, height, shut, zoneDark, pace })`。
- **必须传 `shut`**，否则丧尸会穿过没破的路障。`cap` 传 15.5。`zoneDark` 是**每格**数组，不是每街坊。
- 丧尸补充太快时会有少数从地里冒出来：出生区域要放在雾里或镜头外。
- 实测（4070S，1080p）：高档 1.1 万只约 2.5 毫秒/帧，其中 `update` 的 CPU 约 2.1 毫秒；中档约 1.4；低档约 0.9。**瓶颈在 CPU**。
- `shut/blocked/groundY/zoneDark/pace` 写了但没在真实数据上跑过。

### 模型 `src/game/models.js`、`src/game/kit.js`（已完成，测试页 `docs/play/models.html`，用法见 `src/game/models-page.js`）
- `anvil/rain/wick/owl(team)`、`brute()`、`spitter()`、`boss()`、`barricade(width)`、`relay()`、`respawnMark()`，`TEAM = {me, mate, other}`。每帧调一次 `tickModels(t)`。
- 模型朝 +z，站在 y=0。活动部件在 `userData.parts`，钩子在 `userData`（`fire/roll/pose/spin/setAltitude/lean/setState/setLit/heat`）。
- 游隼：把 group 放到飞行高度，再 `setAltitude(离地高度)`，地上的光圈才落在地面。
- 路障三个状态首次请求时才建，加载时先各调一次。Boss 的炉火颜色全局共享（同时只有一个 Boss）。
- 光照体积：第一帧之前必须 `Object.assign(vol, lightVolume(...))`。
- `fire()`、`roll()` 钩子没实际跑过。

## §8 武器/弹药/补给接口 (v2)

2026-12-28。逻辑、协议、服务器已完成；客户端照这一节接入即可。规则来源是 `GDD.md` 附录 B，数值全部在 `src/shared/constants.js`，**界面请读常量，不要把下面的数字抄进代码**（平衡还会动）。本节与 §7 冲突时以本节为准：照明弹、`flares`、`salvo` 武器名、「射程 130 米封顶」都已不存在。

### 8.1 先做这几件，否则画面和逻辑对不上

1. **本机预测**：`moveUnit(unit, cmd, dt, layout)` 现在还读 `unit.gat`、`unit.reload`、`unit.stamina`、`unit.winded`，并返回 `stamina, winded, run`。预测用的 `me` 对象每次收到状态时，把 `gat`、`reload`、`kind` 从状态抄过去；`stamina`、`winded` 在换单位、倒下、重连时直接抄，平时让 `moveUnit` 自己走，和状态差超过 0.1 再抄。不抄的话，架加特林时本机会跑得比服务器快三倍。
2. **`cmd.run`** 为真 = 按住 Shift。`src/net` 已经会传。
3. **`shot` 里 `w:'cannon'` 多了 `from`**，坦克炮从「点到点」改成「一条线」（见 8.4）。
4. **`w:'rocket'` 每枚一条事件**，在真正发射的那一刻发出，`ft` 是真实飞行时间。客户端里按 `(ft - flight)/0.15` 推算「第几枚」的旧写法要删掉，否则火箭会晚出膛。
5. **`gatling`、`pistol`、`crush` 是新武器名**，`salvo`（作为 `shot.w`）和 `flare` 不再出现。
6. `state.flares` 永远是空数组，只是为了旧页面不报错；接完之后可以删掉读取它的代码（`main.js` 两处）和 `HORDE.flare`（常量已删）。

### 8.2 状态

`players[slot]` 新增（倒下时数值保留到重生，重生后全部补满）：

| 字段 | 单位 | 含义 | 界面要做的 |
|---|---|---|---|
| `ammo` | 发 | 主武器弹药。铁砧=炮弹；连枷=**当前发射巢里**的火箭；灯芯=全班步枪弹；游隼=机炮弹。联网时是整数，本地可能带小数，显示用 `Math.floor` | 底部单位条的弹药数字和弹药条 |
| `spare` | 个 | 铁砧=备用机枪弹链；连枷=备用发射巢；其余 0 | 连枷画成巢的小图标 |
| `belt` | 发 | 铁砧同轴机枪当前弹链，其余 0 | 小字或细条 |
| `charges` | 次 | 技能剩余次数：铁砧霰弹 4、灯芯弹鼓 3、游隼扫射 2。连枷恒 0（技能用的是巢里的火箭，看 `ammo`） | 技能按钮上的点数；为 0（连枷看 `ammo<1` 或 `reload>0`）时按钮变灰 |
| `reload` | 秒，倒数 | 铁砧：离下一发还有几秒（总长 `main.period`，升级 `loader` 会乘 `period`）。连枷：换巢还剩几秒（总长 `main.swap` × `period` 升级），**只有停稳时才减少**，补给点里快 3 倍。其余 0 | 装填进度环 = `1 - reload/总长`；连枷在移动时进度停住，提示「停车换巢」 |
| `beltT` | 秒，倒数 | 铁砧换弹链还剩几秒（总长 `side.change`） | 可选 |
| `changing` | 6 位掩码 | 灯芯：第 i 位为 1 = 第 i 个兵正在换弹匣（不开火） | 对应的兵做换弹动作、不冒枪火；弹药条旁可显示「6 人中几人在打」 |
| `gat` | 秒，倒数 | 灯芯：加特林还要打几秒，>0 即架设中（总长 `ability.time` × `time` 升级） | 见 8.4；技能环显示剩余时间 |
| `supply` | 0/1/2 | 0 没在补给，1 正在补，2 排队 | 1：单位条显示「补给中」并让弹药条上涨；2：「等待补给」 |
| `stamina` | 0..1 | 体力。联网时别人的精度 0.05，自己的是精确值 | 单位条上一条细线；满的时候隐藏 |
| `winded` | 布尔 | 体力用光过，回到 `RUN.again`（0.3）前不能跑 | 细线变红 |
| `run` | 布尔 | 此刻正在加速 | 奔跑动作、扬尘；此时和松开后 `RUN.holster` 秒内不开火、不能放技能 |

`state.depots[i]`（与 `layout.depots` 同序）：`{ on, serving, waiting }`。`on` = 现在能不能用；`serving` 0..3；`waiting` 排队数。联网时由客户端自己从街坊、灯塔和单位推出，不占流量。

`state.slots`：`{ anvil, rain, wick, owl }` = **真人还能选几个**（上限减去真人占用数；电脑占着的不算，因为会让给真人）。选单位界面直接显示；0 时变灰。自己正开着的那一种不受影响。

算剩余弹药比例请用 `loadOf(p)`（连枷把备用巢算在内，0..1），满没满用 `isFull(p)`，站在哪个补给点用 `depotAt(layout, p)`（-1 = 不在），某点能不能用用 `depotWorks(state, depot)`。都从 `src/sim/index.js` 导出。

### 8.3 `layout.depots`

`{ id, x, z, r, zone, air, always }`。`r` 是服务半径。`always` 为真的只看灯塔在不在，其余看 `zones[zone]` 亮不亮。`air` 为真的**只给游隼**，为假的只给地面单位。

| id | 位置 (x, z) | r | zone | air | always | 说明 |
|---|---|---|---|---|---|---|
| 0 | 28, 24 | 8 | 14 | 否 | 是 | 灯塔广场总站 |
| 1 | -10.7, -92 | 8 | 8 | 否 | 否 | 北，离北侧三个关口 93–122 米 |
| 2 | 92, 10.7 | 8 | 19 | 否 | 否 | 东，离东侧三个关口 93–122 米 |
| 3 | 10.7, 91 | 8 | 24 | 否 | 否 | 南，离南侧两个关口 80–90 米（在外圈街坊里，更容易丢） |
| 4 | -104, -10.7 | 8 | 13 | 否 | 否 | 西，离西侧两个关口 100–115 米 |
| 5 | -24, -26 | 10 | 14 | 是 | 是 | 游隼：广场停机坪 |
| 6 | -86, -94 | 10 | 7 | 是 | 否 | 游隼：医院直升机坪 |

要画的：地面点是蓝白色箱堆加一盏灯（约 2.5 米见方，摆在 `x,z`，都在人行道或广场空地上；**没有碰撞**，单位可以压过去）；`air` 点画停机标记。`on` 为假时灯灭、箱堆变暗、小地图图标变暗。单位在 `r` 内时画一圈服务范围。弹药 `loadOf < 0.2` 变红；`loadOf` 为 0 时，屏幕边缘提示最近的、`on` 且 `air` 与自己相符的点的方向和距离。

规则（写进提示文字）：停在圈内、速度低于 1 米/秒，约 6 秒从空到满，按比例补，随时可走；每秒修 3% 耐久；同时最多 3 个，多的排队；换位置或开动会丢掉排队的位子。**补满以后要离开 12 米，或把弹药打到一半以下，才会再补**——防止停在箱子上无限开火。补给时照常自动开火。

### 8.4 事件

| 事件 | 字段 | 客户端要做的 |
|---|---|---|
| `shot`，`w:'cannon'` | `slot,x,z,y,tx,tz,ft:0,from` | 炮弹从炮口飞到 `tx,tz`（弹道末端，炸点）。`from` = 从单位中心沿这条线到**第一个接触点**的米数：这之前是干净的弹道，之后到末端是穿透段（最长 `main.pierce`，左右各 `main.half`），画成贴地的冲击线，尸体向两边倒。同一步还有 1 条 `blast`（`w:'cannon'`，半径 6）和最多 4 条沿穿透段分布的 `kills`，再加末端 1 条 |
| `shot`，`w:'rocket'` | `slot,x,z,y,tx,tz,ft` | 一枚火箭，立刻离架，`ft` 秒后落在 `tx,tz`（已含散布）。抛物线，顶点要高过楼顶。落地时有 `blast`（`w:'rocket'`，半径 12，升级后更大）。普通一轮 4 枚、间隔 0.2 秒；技能间隔 0.1 秒 |
| `salvo`（新） | `slot,tx,tz,r,n,ft` | 齐射开始：`tx,tz` 是中心，`r` 是包住散布和爆炸的圈，`n` 枚，第一枚约 `ft` 秒后到。画落点警示圈；**每枚火箭另有自己的 `shot`，不要重复画** |
| `gatling`（新） | `slot,on` | 开始/停止（放完、倒下、换单位、终局都会发停止）。中间没有逐发事件：只要 `players[slot].gat > 0`，就从那个兵的位置沿 `aim` ±`ability.half` 来回扫曳光弹，长 `ability.range`，被楼挡住处截断；命中看 `kills`（`w:'gatling'`）。中途加入的人看 `gat` 就能接上 |
| `shot`，`w:'pistol'` | 同 `rifle` | 步枪打光后的手枪，更稀更暗 |
| `shot`，`w:'canister'` | 同前 | 锥形，长 `ability.range`（50），半角 `ability.half` |
| `shot`，`w:'strike'` | 同前 | 8 枚，落点沿瞄准方向从 8 米到 `ability.len`，第 k 枚在 `0.35 + 0.1k` 秒 |
| `kills`，`w:'crush'` | 同前 | 坦克碾压，没有 `shot` |
| `kind`（新） | `slot,kind,was,by` | 某单位换了种类。`by !== slot` 且 `slot` 是电脑 = 电脑把名额让给了 `by`；可以提示「电脑队友让出了铁砧」。换模型看 `players[].kind` 即可 |
| `refused`（新） | `slot,kind,why` | 只对自己的 `slot` 显示。`why:'full'` = 名额都被真人占着；`why:'place'` = 不在能用的补给点、不在灯塔旁、也没倒下。加入时选的种类满了也会收到，此时保留那个位子原来的单位 |

其余事件不变。`WEAPONS` 现为 `cannon mg canister rocket rifle pistol gatling gun strike crush acid stomp`。

### 8.5 指令 `cmd`

- 新增 `run`（布尔）。
- `ax, az` 现在有效到 360 米（以前 130）。**火箭打地图上的绝对目标**：`ax = 目标x - 自己x, az = 目标z - 自己z`，每帧更新即可；全图上点目标开火不需要别的字段。瞄准距离小于 `main.min` 会被推到 60 米，大于 `main.range` 会被压到 350 米。火箭在瞄准点 14 米内自动找最密的一格；有精英就对准精英。
- `kind`：在任何能用的补给点圈内、灯塔 32 米内（`RESPAWN.swapR`）或倒下时有效。保留耐久和弹药的比例，技能冷却从一半开始。同一步多人抢，**先到服务器的先得**。
- 换单位只对 `state.slots[kind] > 0` 的发送；发错也没关系，会收到 `refused`。

### 8.6 瞄准线和射程

- 铁砧：从单位沿 `aim` 画细线，遇到楼（`layout.grid.solid[layout.cellOf(x,z)]`，每 2 米取一点）截断，最长 `main.range`。路上攒不够 `main.least` 只丧尸时炮不响（机枪会处理），这是有意省弹。炮会在 ±4° 内自动找目标，所以实际弹道可能略偏于预览线。
- 连枷：画两个圈，`main.min`（内圈，打不了）和 `main.range`；落点圈半径 = `main.spread + main.scatter × 距离 + main.r`。飞行时间 = `main.flight + 距离 / main.velocity`。
- 灯芯 `main.range`；加特林扇面 `ability.range`、`±ability.half`；游隼 `main.range`；霰弹 `ability.range`、`±ability.half`；手枪 `sidearm.range`。
- 坦克以外的直射武器同样被楼挡；火箭和游隼不挡。

### 8.7 常量

写文档时的数值（只供排版参考，以 `UNITS[kind]` 为准）：

| 单位 | 载弹 `load` | 主武器 `main` | 副武器 | 技能 `ability` |
|---|---|---|---|---|
| 铁砧 | 炮弹 24、弹链 100 + 备用 5、霰弹 4 | `cannon`：每 4 秒一发，220 米，穿透 60 × 3 米，炸点半径 6 | `side` 机枪 24 米，换链 4 秒；`crush` 碾压，速度 > 2 米/秒，不用弹 | `canister`：50 米，±0.36 弧度，冷却 18 秒 |
| 连枷 | 发射巢 12 + 备用巢 2 | `rocket`：每 9 秒 4 枚，60–350 米，半径 12，飞行 1.2 秒 + 距离/110；换巢 20 秒 | 无 | 打光当前巢，间隔 0.1 秒，散布 ×1.15，冷却 40 秒 |
| 灯芯 | 步枪弹 1920（6 人 × 10 个弹匣 × 32）、弹鼓 3 | `rifle`：70 米；每人打 8 秒换弹 2.5 秒，互相错开 1 秒 | `sidearm` 手枪 45 米，约步枪的 20% | `gatling`：6 秒，70 米，±0.21 弧度，移速 ×0.3，冷却 22 秒；期间步枪停火 |
| 游隼 | 机炮 300、扫射 2 | `gun`：120 米，过热规则不变 | 无（打光就不开火） | `strike`：8 枚，沿 60 米，冷却 20 秒 |

- `CAPS`：每种单位每局上限。`KIT`：10 行，每个关口一行，默认编成（`KIT[g][k]`，`g` 为 0..9）。
- `RUN`：`last` 满体力跑几秒，`refill` 几秒回满，`again` 用光后回到多少才能再跑，`turn` 加速时转向系数，`holster` 松开后几秒恢复开火。`UNITS[k].run` 是加速倍数。架加特林、换巢中的连枷不能跑。
- `SUPPLY`：`speed` 低于这个速度才补，`time` 从空到满，`bays` 同时几个，`mend` 每秒修多少，`leave`/`again` 见 8.3。
- 升级：灯芯 `bright` → `drum`（`time` ×1.4、`an` ×1.25）。新的数值名 `scatter`（连枷 `scout`：散布减半），界面要加一条翻译；`an` 现在也用于加特林。

### 8.8 协议

版本号随数值和地图变，改了 `src/shared` 之后必须 `node build.mjs` 并重启服务器，否则页面会收到版本不符。快照里「自己的单位」多了一个精确的 `stamina`。瞄准分量改成 1/90 米一档，范围 ±364。
