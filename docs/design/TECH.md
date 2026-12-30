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

> 这一节是第八街区。上海、东京和「怎么选地图」见第 10 节。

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
sim.join(slot, { name })              // 真人接管某个空位，单位和战功照旧；不能带单位进来，重装备要用战功呼叫（8.9）
sim.leave(slot)                        // 交还给电脑
sim.input(slot, cmd)                   // cmd: { mx, mz, ax, az, manual, run, wide, day, ability, ping, pick, kind }；不传 manual = 自动开火（8.5）；kind = 呼叫重装备（8.9）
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
- `field.haste`：全场丧尸此刻的走速倍数（`WAVES.pace`，按波次 1 → 1.3），画面里的步速要乘它；`field.drift, driftVersion, hunted` 见 8.10
- `tower: { hp, maxHp, beams: [{ a 角度, k 亮度, on 停稳 }, …两道] }`（8.11；`beam` 等于 `beams[0].a`，只给没改完的页面用）
- `players[slot]: { kind, arsenal, x, z, y, ry, aim, hp, maxHp, down, respawnT, cd, heat, bot, name, gate, kills, score, merit, call, callT, upgrades }`
- `foes[]: { id, type('brute'|'spitter'|'boss'), x, z, ry, hp, maxHp, state }`
- `flares[]`（照明弹区域）、`stats`（总击杀等）

事件（客户端只用来播特效和界面，不影响逻辑）：`shot`（谁、从哪到哪、武器）、`blast`（x,z,r）、`kills`（x,z,r,n，用于让客户端的丧尸倒下）、`gateHit/gateBreak/gateRepaired`、`zoneDark/zoneLit`、`waveStart/waveEnd`、`callout`、`foeSpawn/foeDie`、`playerDown/playerUp`、`ping`、`offer`（强化二选一）、`dawn`、`lost`。

要点：

- **流动**：每格按到目标的距离场把一部分只数推给更近的邻格，受邻格容量限制（15.5 只/格），挤不过去就往次优邻格溢出。行尸 1.2 米/秒，奔袭者 3 米/秒，再乘 `field.haste`；黑街坊里 ×1.25；停稳的灯塔光柱内 ×`HORDE.beam`（0.7）。
- 目标：默认是灯塔；路障没破时路障格不可通过，尸潮堆在前面并按只数扣路障耐久；挤满 6 秒后少量翻进来（8.12）。附近有地面单位时一部分会追人（8.10）。铁砧所在格容量为 0（堵路）。
- **杀伤**：子弹 `S.front` / `S.kill`（最多 n 只）；爆炸、炮弹穿透段、霰弹 `S.wipe`（范围内全死，8.4.1）。记到玩家头上。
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
- 画质档：开局测帧耗时自动选，运行中连续掉帧就降一档。iPad、平板、手机固定从 `pad` 档开始。各档内容和降档顺序见 `ls-art-style` 的「预算」。
- 天亮：赢了以后 10 秒内雾色、天光、曝光过渡到清晨，雨停。
- 界面按 `docs/design/hud.html` 的样子做（主会话提供）。中英文按浏览器语言。
- 音效用 WebAudio 合成（炮、枪、爆炸、雨声、警报），可静音。没人能替你听，写明「未经人耳验证」。
- `window.__ready`、`window.__bench(n)` 保留，方便截图和测耗时。URL 参数：`?tier=high|mid|pad|low`、`?perf=1`（性能读数和复制按钮）、`?touch=1`、`?bots=1`（自己的位子也交给电脑，用于截图和演示）、`?seed=`、`?t=秒`（快进到某个时刻）。

### 4.1 显卡上下文丢了怎么办（C-122，`src/game/gl-lost.js`）

浏览器会收走页面的显卡：iPad 切到别的程序、内存紧张、驱动重启、显卡进程崩溃。**默认原地接回，不重新载入，这一局不丢**；只有显卡一直不还才重新载入。

- **为什么能原地接回**：three.js 自己会重建着色器、贴图、渲染目标和内存里还有原件的缓冲。回不来的只有两类：
  1. 上传后就丢掉原件的城市网格（`strips.js`、`city-world.js` 的 `onUpload`）。以前恢复后每帧报错就是因为它。现在 `createGlLost()` 接管 `BufferAttribute.onUpload`：原件交给一个后台线程压缩保存，接回时解开。新写的「上传后释放」照样用 `onUpload(function () { this.array = null; })`，不用另外登记。主线程不留原件；压缩包第八街区 0.4 MB、上海 1.1 MB、东京 1.0 MB（原来 2.2、8.8、7.7 MB）。倒下的路灯、树是直接写进缓冲的，用 `addUpdateRange` 记下的区间合并回去。
  2. 只存在显卡上的状态：尸潮的位置（`newHorde()` 按规则里的密度重撒）、地上的血（按击杀数在关口前重画，和中途进场的人看到的一样，不是原来那几滩，街里的血不重画）、活动光的小图、投影贴图。都在 `main.js` 的 `back()` 里。**以后加了新的「只在显卡上累积」的东西，要在 `back()` 里补一句。**
- **丢失期间**：循环停住（`lost.hold()`），单机的规则和声音都停；联机战斗照走，先发一条空指令，免得单位一直朝原方向走；回来后离开期间的枪声、爆炸不补放。
- **说明页** `#gl`：正在接回（一句话加进度条）→ 自动消失。一分钟内第二次：降一档画质，停在页上等玩家按「接着打」。8 秒没还（只算页面在前台的时间）：说明加按钮，按了才重新载入，绝不自动载入；这时才还回来，也照样原地接回。浏览器一开始就不给显卡，也是这一页。文字在 `text.js` 的 `gl`。
- **联机重新载入**：`pagehide` 时 `net/client.js` 把座位存下来，页面带 `go=1` 直接回座；载入时间算在座位保留的 120 秒里（见 5.1）。
- 检查：`node tools/heavy.mjs node tools/gl-lost-check.mjs [night|day|pad|menu|net]`，`WEBKIT=1` 换 Safari 内核。调试看 `__gl.info()`。

## 5. `src/net/` 和 `server/`

- WebSocket，二进制。服务器 10 次/秒跑 sim，给每个客户端发：
  - 密度场增量（只发变了的格子，量化到 0–255，游程压缩）；
  - 实体（玩家、精英、Boss）量化坐标；
  - 街坊、关口、灯塔状态；事件。
- 客户端上行：输入，20 次/秒以内。
- 目标：每人下行 < 20 KB/秒。写一个脚本量出来。
- 一个房间 = 一局 = 30 个位子。进房即接管一个电脑位；满了开新房。房间按城市分（C-106，分房顺序见 5.1）；一间房出异常只重开这一间，一分钟内连着第 4 次才关房。昼夜按局定，全房相同（`Room` 的 `day`，改下一局用 `nextDay`）。断线当时电脑代打，120 秒内可回到原位（见 5.1）。
- 传输层做成适配器：`server/node.mjs`（`ws`，本机和自建主机用）和 `server/worker.js`（Cloudflare Durable Object，一房一个对象）。两者共用 `src/net/room.js`。
- 基本防作弊：输入限速、移动速度校验。杀伤全部由服务器算，客户端说了不算。
- `tools/netbench.mjs`：起本机服务器，连 30 个模拟客户端，加 200 毫秒延迟，报告流量和服务器每步耗时。

### 5.0 页面怎么联网、怎么关掉（C-168）

- 客户端打在 `game.js` 里（`session.js` 引用 `net/client.js`），规则和地图只有一份（上海、东京的数据又从它里面拿了出来，见 10.1）。`docs/play/net.js` 是同一份客户端单独打的包，只给 `tools/net-test.mjs` 用，页面不下，正式版里也没有。
- **关掉联网**：在 `game.js` 之前写 `window.LastStreetNet = null`。`client.js` 只在这个名字还没人定过时才填上自己，所以 `null` 不会被盖掉。测试空间（`lab.js`）和 `tools/serve.mjs`（往页面里插这一句）都靠它。双击打开（`file://`）不看这个，本来就不联网。
- **联网代码算两端必须一样的东西，只读 `base`**（`(L.base ?? L).grid`，TECH-100）：页面让楼直接塌在 `layoutOf()` 给的那张共用地图上，读它就会算进塌楼以后的地面，被服务器当成「版本不同」拒绝。服务器上没有 `base`，照旧读 `L`。
- 检查：`node tools/heavy.mjs node tools/alone-check.mjs [file|serve|city|online]`；`online` 里有「单机塌过楼再联网」和「在开始页停几分钟再联网」。

### 5.1 人在不在、切后台、出错（C-106、C-123，以 `src/net/room.js`、`client.js` 为准）

- **怎样算有人**（GD-029）：由页面上报。`session.touch()` 在页面上任何指针、触摸、按键、滚轮事件时调（结算页、地图、拖镜头都算；`event.repeat` 不调），里面限成每秒一次，发 `CLIENT.touch`（1 字节）。电脑正在代打时只有按下、点、推才算，鼠标移过不算；这时页面不发指令，接回那一下只接回、保留走路的意思，不开火、不放技能（C-124，`src/game/takeover.js`）。命令本身有变化（按键、点按、摇杆）也算；鼠标指的地方变了不算。移动键一直按着，从最后一次别的动作起最多算 90 秒（`HOLD`）。
- **45 秒没人**（`IDLE`；集结时 20 秒，`MUSTER.idle`，从开局或入座算起，C-162；所有小队都从中间出发，换人接手不挪位置，C-196）：座位交给电脑开，名字、单位、战功留着；这时只认新的动作，一直按着的旧键不算。
- **页面看不见时**（`document.hidden`）：客户端当场发一次空命令，以后重发的也是空命令（重发不能停，它兼做收到快照的回执，停了 10 秒会被当成断线）。这段时间 `session.input()` 不起作用。电脑已经在开时什么都不改，免得被当成人回来了。上一条能把「一直按着」算有人，靠的就是这一条，两条不能只留一条。
- **切回来时的事件**：看不见的时候、以及断档 1 秒以上之后的第一张整图，事件只留 `client.js` 的 `lasting()` 列的那些，每种只留最后一个：新一局、胜负、断线重连、每个关口和防线、谁还在扫射、自己的呼叫和修筑、一条警报。画面要靠某种新事件记住状态时，把它加进那张表。
- **断线事件**：`{ t: 'net', status, why }`，`why` 是 `BYE` 里的数。`7`（`idle`）= 离开太久，座位已经让出，页面不会自动重连。
- **断线**：当时就由电脑代打，座位和战功留 120 秒（`GRACE`）。页面这边 120 秒内一直重连，重新载入页面 115 秒内也回原座位。
- **让座**（TECH-017、GD-029）：30 个座位都有人时，120 秒（`YIELD`）没动静的座位里，最久的那个让给新来的人，断线的和挂机的一样算。挂机满 10 分钟（`EVICT`）直接请出去；没人了房间就停。
- **被请出去的人**：留存的战功按令牌记在房间里（`room.kept`），这一局内回到这个房间任何座位就还给他；载具和电脑挣的战功归下一个坐这里的人。页面收到 `BYE.idle` 会记住房间和令牌，下次 `connect()` 自己用上。
- **分房顺序**（`pickRoom`）：原来的房间 → 有空位的（有人的优先，再看人多）→ 能让座的满房 → 开新房。朋友所在的房间等有了组队再加。
- **日志**：`room broke down`、`command refused`、`slow step`（一步超过 200 毫秒，分规则和发送两个数，每房每分钟最多一行）格式相同，都带房号、城市、种子、步数。
- **`/stats`**：哪间房报不出数，那一行是 `{ id, error: true }`，其余照常。
- **Worker 版**：大厅按地址限次数，每个地址 60 秒 20 次，超过回 `BYE.busy`；记数只在内存里，大厅休眠后清零。
- **协议号** `last-street/17`（C-318，玩家表多一列 `stance`；C-312 起是 16，多了补给架一张表 `racks`；C-157 起是 15，关口标志列加了 `next` 一位）。校验里除了常量和可走的格子，还有尸海能站的方格（TECH-042）。
- **预热**：`server/node.mjs` 启动时三座城各铺一遍（街道、房屋、尸海地图），第一个人进某座城时别的房间不用等。Worker 版不预热：一间房一个对象，进来才知道是哪座城，慢也只慢它自己。
- **同步表**：每行的改动用 32 位掩码，一张表最多 32 列，超过时构造就报错。玩家表 32 列已经满了（第 32 列是 C-318 的 `stance`）：再要给单位加状态，先把已有的几列并成一列。单位最多 8 种（玩家表里只有 3 位），超过时协议文件一加载就报错。

## 6. 验收

每个模块交付时附：做了什么、怎么验证的（命令和输出）、没做或没测的、已知问题。

## 7. 已交付模块的实际接口（2026-12-28，以代码为准）

**先读源码和它的测试页，这里只列容易踩的地方。**

### 逻辑 `src/sim/`（已完成，`node tools/sim-test.mjs` 59 项、`node tools/net-test.mjs` 15 项通过，`node tools/balance.mjs` 出平衡报告）
- `createSim({ seed, players, difficulty, botSkill = 0.5, city, ruins, sea, teach = false })`；另有 `moveUnit`、`buildFlow` 导出。
- **教学**：`teach: true` 只在 `block8` 生效，别的图自动忽略；`difficulty` 固定成 `TEACH.difficulty`，`ruins` 固定成 `false`。逻辑都在 `src/sim/teach.js`，别处只有 `S.teach?.` 的挂钩；关着时 `S.teach` 是 `null`，结果逐位一致。进度在 `state.teach`（没开时没有这个字段），不进联网的状态包，联网房间不传 `teach`。被拒的命令照常发 `refused` / `denied`，`why: 'teach'`；跳闸的 `zoneDark` 带 `trip: true`。测试 `node tools/teach-test.mjs`（`SEEDS=10` 多跑种子，`ONLY=词` 只跑几条）。
- `cmd.ax, cmd.az` 是**相对自己单位的瞄准点（米）**，距离有意义（火箭、齐射、照明弹落点）。`cmd.pick` 是 1 或 2。`cmd.kind` 是呼叫重装备（8.9）。
- `moveUnit` 不改入参，返回 `{x,z,y,ry,aim,aimR}`；角度一律 `atan2(dx,dz)`。
- `players[].gate` 是 0..9；`layout.GATES[i].id` 是 1..10。`players[].kills` 和 `kills.n` 是小数，显示时取整。
- 事件类型在字段 `t` 里。`shot` 有 `ft`（飞行秒数）和 `w`（cannon/mg/canister/rocket/salvo/rifle/flare/gun/strike/acid）。
- `field.flow` 只取决于哪些街坊是黑的：客户端可以 `buildFlow(layout, darkFlags).flow` 自己算，不用下载。`field.flowVersion` 变了才需要重算。
- 每格容量是 15.5（不是 10）。`Field.shut` 标出路障和车辆占的格子。
- `layout.fences`：空地与路障线相接处，**渲染必须画围栏**，否则玩家会撞空气墙。还有 `lots, helipad, park, BRIDGES, TOWER, zoneAt, cellOf` 等。
- 灯塔有两道各自独立的光柱（8.11）。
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
| `ammo` | 发 | 主武器弹药。铁砧=炮弹；连枷=**当前发射巢里**的火箭；灯芯=全班步枪弹；游隼=机炮弹。**重装备只有这一车**：铁砧 16 发、连枷 8 枚（没有备用巢）、游隼 300 发，打光就换回灯芯（8.9）。联网时是整数，本地可能带小数，显示用 `Math.floor` | 底部单位条的弹药数字和弹药条 |
| `spare` | 个 | 铁砧=备用机枪弹链；其余 0（连枷已没有备用巢） | 可选 |
| `belt` | 发 | 铁砧同轴机枪当前弹链，其余 0 | 小字或细条 |
| `charges` | 次 | 技能剩余次数：铁砧霰弹 3、灯芯弹鼓 3、游隼扫射 3。连枷恒 0（技能用的是巢里的火箭，看 `ammo`） | 技能按钮上的点数；为 0（连枷看 `ammo<1` 或 `reload>0`）时按钮变灰 |
| `reload` | 秒，倒数 | 铁砧：离下一发还有几秒（总长 `main.period`，升级 `loader` 会乘 `period`）。连枷：离下一枚还有几秒（总长 `main.period`，8 秒）。其余 0 | 装填进度环 = `1 - reload/总长` |
| `beltT` | 秒，倒数 | 铁砧换弹链还剩几秒（总长 `side.change`） | 可选 |
| `changing` | 3 位掩码（`main.men` 位） | 灯芯：第 i 位为 1 = 第 i 个兵正在换弹匣（不开火）。错开后同一时刻最多一人在换 | 对应的兵做换弹动作、不冒枪火；弹药条旁可显示「3 人中几人在打」。人数读 `main.men`，不要写死 |
| `aimed` | 布尔 | 真 = 指向攻击或按住 Ctrl（满射速），假 = 自动攻击（2/3 射速）。电脑队友恒为真。协议里占 `flags` 的 128，不加字节 | 界面可以用来提示「自动」 |
| `gat` | 秒，倒数 | 灯芯：加特林还要打几秒，>0 即架设中（总长 `ability.time` × `time` 升级） | 见 8.4；技能环显示剩余时间 |
| `supply` | 0/1/2 | 0 没在补给，1 正在补，2 排队 | 1：单位条显示「补给中」并让弹药条上涨；2：「等待补给」 |
| `stamina` | 0..1 | 体力。联网时别人的精度 0.05，自己的是精确值 | 单位条上一条细线；满的时候隐藏 |
| `winded` | 布尔 | 体力用光过，回到 `RUN.again`（0.3）前不能跑 | 细线变红 |
| `merit` | 战功 | 可以花的战功，和 `MERIT.price` 同一单位。联网时每秒更新一次、取整 | 显示 ×`CROWD_X`（3），价格也 ×3；够买时提示 |
| `call` | 字符串 | `''` 没有；`'owl' / 'anvil' / 'rain'` 正在补给点等这台车；`'wick'` 正在下车（1–2 秒，不能开火和移动，游隼此时滑向落地点） | 倒计时环，总长 `MERIT.board`（3 秒）或 `MERIT.bail`（2 秒）；**本机预测要把 `call` 抄给 `moveUnit`** |
| `callT` | 秒，倒数 | 上一行还剩几秒 | 同上 |
| `run` | 布尔 | 此刻正在加速 | 奔跑动作、扬尘；此时和松开后 `RUN.holster` 秒内不开火、不能放技能 |

`state.depots[i]`（与 `layout.depots` 同序）：`{ on, serving, waiting, open, at, up }`。`on` = 现在能不能用；`serving` 0..3；`waiting` 排队数。这三样联网时由客户端自己从街坊、灯塔和单位推出，不占流量。`open`、`at`、`up` 是地面补给点的架子（C-312，`stepRacks`，数值 `SUPPLY.rack`）：`open` 要开还是要合，`at` 是到顶（或合上）的那一步，只有这两样要发，动一次发一次（表 `racks`，静止时每帧 1 字节）；`up` 是升起的比例 0..1，两边用 `rackUp(o, tick)` 各自算。**`up` 到 1 之前 `players[].supply` 恒为 0**，弹药和耐久都不涨。停机坪 `up` 恒为 1。

`state.slots`：`{ anvil, rain, wick, owl }` = **真人还能呼叫几台**（上限减去真人占用数；电脑占着的不算，因为会让给真人）。按钮显示它，0 时变灰。能不能叫、为什么不能，直接用 `callable(state, layout, p, kind)`（8.9），不要自己拼条件。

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

规则（写进提示文字）：地面点先等架子升到顶（进圈后 0.7 秒，C-312）；停在圈内、速度低于 1 米/秒，约 6 秒从空到满，按比例补，随时可走；每秒修 3% 耐久；同时最多 3 个，多的排队；换位置或开动会丢掉排队的位子。**补满以后要离开 12 米，或把弹药打到一半以下，才会再补**——防止停在箱子上无限开火。补给时照常自动开火。**只有灯芯能补弹；重装备在这里只修血**（12-28，GDD C.22）。补给点同时是呼叫重装备的地方。

### 8.4 事件

| 事件 | 字段 | 客户端要做的 |
|---|---|---|
| `shot`，`w:'cannon'` | `slot,x,z,y,tx,tz,ft:0,from` | 炮弹从炮口飞到 `tx,tz`（弹道末端，炸点）。`from` = 从单位中心沿这条线到**第一个接触点**的米数：这之前是干净的弹道，之后到末端是穿透段（最长 `main.pierce`，左右各 `main.half`），画成贴地的冲击线，尸体向两边倒。同一步还有 1 条 `blast`（`w:'cannon'`，半径 6）和最多 4 条沿穿透段分布的 `kills`，再加末端 1 条。穿透段和末端圈里的普通丧尸**全死** |
| `shot`，`w:'rocket'` | `slot,x,z,y,tx,tz,ft` | 一枚火箭，立刻离架，`ft` 秒后落在 `tx,tz`（已含散布）。抛物线，顶点要高过楼顶。落地时有 `blast`（`w:'rocket'`，半径 12，升级后更大）。**普通攻击一次一枚，8 秒一枚**；技能一枚接一枚，间隔 0.1 秒 |
| `salvo`（新） | `slot,tx,tz,r,n,ft` | 齐射开始：`tx,tz` 是中心，`r` 是包住散布和爆炸的圈，`n` 枚，第一枚约 `ft` 秒后到。画落点警示圈；**每枚火箭另有自己的 `shot`，不要重复画** |
| `gatling`（新） | `slot,on` | 开始/停止（放完、倒下、换单位、终局都会发停止）。弹流的方向和长度看下一行的 `shot`；命中看 `kills`（`w:'gatling'`）。中途加入的人看 `gat` 就能接上 |
| `shot`，`w:'gatling'`（新） | `slot,x,z,y,tx,tz,ft:0` | 架着加特林时每 0.2 秒一条，没打到人也有。`tx,tz` 是这一束子弹停下的地方：第一只活着的丧尸、墙，或射程末端。**方向和长度都从这里来，不要自己算**；两条之间插值。约 6 字节一条 |
| `shot`，`w:'rifle' / 'pistol' / 'mg'` | 同前 | `tx,tz` = 子弹真正停下的地方：尸群最前一格**靠近射手的那条边**，或精英的中心。线画到这里为止。步枪一轮（0.5 秒）里三个人先后开火，前一个打倒了，后一个就打得更远，所以同一步同一个 `slot` 可能有 1–3 条，声音按一轮算 |
| `kills`，子弹类 | 同前 | 圆心在停止点后 1.5 米，半径约 3；不会有更靠后的人死于子弹 |
| `shot`，`w:'gun'` | 同前 | 游隼从上往下打它指的那一点，只有一个落点，不沿线往后排 |
| `shot`，`w:'pistol'` | 同 `rifle` | 步枪打光后的手枪，更稀更暗 |
| `shot`，`w:'canister'` | 同前 | 锥形，长 `ability.range`（50），半角 `ability.half`。`tx,tz` 是锥形末端，不是停止点：弹丸分 `rays` 束，每束打到最前 `rows`（2）排，**那几格里的人全死**。`kills`（`w:'canister'`）每个被清空的 4 米格一条，`r` 2.5 |
| `shot`，`w:'strike'` | 同前 | 8 枚，落点沿瞄准方向从 8 米到 `ability.len`，第 k 枚在 `0.35 + 0.1k` 秒。**从正上方落下：落点在楼上的，在屋顶炸开，只有 `blast`、没有 `kills`**，画面要把它画在那栋楼的顶上 |
| `kills`，`w:'cannon'` | 同前 | 穿透段和末端爆炸用同一个武器名，**靠位置分**：同一步、同一个 `slot` 的 `shot`（`w:'cannon'`）的 `tx,tz` 就是末端，`kills` 的 `x,z` 和它重合（误差 < 0.3 米；联网时两者用同一套取整，仍然重合）= 末端爆炸，抛飞；不重合 = 穿透段，原地撞倒。`horde.js` 的 `brief()` 已经这样做，所以没有另加字段 |
| `kills`，`w:'crush'` | 同前 | 坦克碾压，没有 `shot` |
| `call`（新） | `slot,kind` | 开始呼叫，战功已扣，`MERIT.board` 秒后到。`kind:'wick'` 不发这个事件 |
| `callOff`（新） | `slot,kind,why` | 呼叫取消，战功退回。`why`：`'place'` 离开了补给点或那点停用了、`'down'` 倒下、`'seat'` 名额被真人占走 |
| `kind` | `slot,kind,was,by` | 换了单位：`kind` 是重装备 = 车到了；`kind:'wick'` = 已经变回步兵。换模型看 `players[].kind` 即可 |
| `bail`（新） | `slot,was,why` | 开始下车。`why`：`'dry'` 弹药打光、`'seat'` 名额让给真人、`'left'` 自己要下（`cmd.kind:'wick'`） |
| `climb`（新，C.25） | `gate,x,z,n` | 这一秒有 `n` 只（画面 ×3）踩着尸堆翻过还没破的路障，落在 `x,z`（紧挨路障里侧的一格，每秒换一处）。规则里他们已经在里面了；画面从路障外侧那一排爬上去、翻下来。每个关口最多每秒一条，走 json 事件，联网可靠送达 |
| `refused` | `slot,kind,why` | 只对自己的 `slot` 显示。`why` 与 `callable()` 相同：`'merit'` 战功不够、`'full'` 名额都被真人占着、`'place'` 不在能用的补给点、`'heavy'` 已经在开重装备、`'busy'` 正在等车或下车、`'down'` 倒下了 |

### 8.4.1 范围内全死（GDD C.21，`field.wipe`）

- 火箭、炮弹末端、炮弹穿透段、游隼空袭、霰弹打到的那几排：**范围内的普通丧尸全部死亡，没有人数上限，也不受 `HORDE.share` 限制**。`share` 只管子弹。精英和 Boss 仍按血量。
- 边缘怎么算：地面按 1 平方米一小块，块的中心在范围里就算在里面。整格在里面 → 清空；压在边上的格子，只留下站在外面的那一部分。所以规则层在半径外不会杀人，画面也不许在半径外倒人。
- 同一炮的几段重叠时，一块地只算一次，归第一段。

其余事件不变。`WEAPONS` 现为 `cannon mg canister rocket rifle pistol gatling gun strike crush acid stomp`。

### 8.5 指令 `cmd`

- 新增 `run`（布尔）。
- **新增 `manual`（布尔，12-28 晚），默认自动开火**：
  - 不传或为假：先看 `ax, az`。不为零、并且那个方向 ±6°（`AUTO.cone`；触屏传 `cmd.wide` 时 ±12°，`AUTO.wide`）内有射程内打得到的活敌人 → **指向攻击**，打离鼠标方向最近的那个，满射速。连枷看落点 15 米内有没有够一枚火箭打的敌人；铁砧那条线上不够 `main.least` 只（又没有精英）时不算，免得浪费炮弹。
  - 指的方向没有敌人，或 `ax = az = 0`（没有瞄准）→ **自动攻击**：和电脑队友同一套选目标（`bots.js` 的 `target`，参数在 `AUTO`），**灯芯 15 米内（`AUTO.first`）只打最近的、打得到的那一个，不管人多不多**；再远才看人数，30 米内的优先，目标还好就不换；连枷自动时最远只打 `AUTO.reach`（180 米）。射速是 `AUTO.pace`（2/3，间隔 ×1.5）：炮弹装填、火箭、步枪、机枪、机炮都一样；游隼每发多算 1.5 倍热量，所以持续射击也是 2/3。换弹匣、换巢、加特林不变慢。周围什么都没有时枪口跟着 `ax, az`。
  - 指向别处、而 8 米内（`AUTO.guard`）有丧尸贴上来时，三支枪里有一支去打它（那一步里这个 `slot` 的第一条 `shot`），另两支照打指的方向。只在指向攻击时有；换弹剩一人时不分。
  - `manual` 为真 = 强制打 `ax, az` 指的地方，没有敌人也一样，满射速。
  - 两种情况都是逻辑自己写 `aim`、`aimR`，按 `aimTurn` 转过去；`mx, mz, run` 不受影响。
  - 技能：`ax, az` 不为零就立刻朝那里放（`aim` 当步直接转到，不等炮塔），架着加特林时也一直跟着 `ax, az`；为零时朝炮塔此刻的方向，也就是自动目标。
  - 协议里占输入标志位的 8，不加字节；`src/net` 已经会传。`wide`（布尔）占 16：触屏页面传真，电脑不传。`day`（布尔）占 64：这个玩家选了白昼画面，自动选目标时除了失守的街坊都看得见（GDD C.28）；不传 = 不改，开局是夜里。
- **看得见的格子**（`src/shared/sight.js`，GDD C.28）：`new Sight(L)`，每步 `update(state)`，`seen[c]` 是 1 就有光，白昼再加上 `sky[c]`；`foe(f, day)` 判断一只精英。规则层里是 `S.sight`、`S.sees(p, c)`、`S.spots(p, f)`。只读状态里已有的字段，所以不进协议，客户端自己算，结果和服务器一样。
  - 页面这一侧是 `src/game/sight-view.js`：每 0.05 秒按正在画的单位重算一次（只算镜头附近），做成一张 160×160 的单通道贴图给尸群的着色器用，内容变了才上传，平均每帧 0.02–0.04 毫秒。瞄准线（`aim.js`）问的也是这张地图。`?seen=1` 把格子盖在地面上。
  - 核对工具：`tools/sight-check.mjs`（每种光源画的和规则差几米）、`sight-aim.mjs`（瞄准线和规则选的目标是不是同一个）、`sight-shots.mjs`（截图）、`sight-start.mjs`（两个版本的启动耗时）。
- **客户端要做的**（逻辑这边不改 `src/game`）：
  1. `input.js`（已做，按 GDD C.16）：每帧写 `ax, az`＝玩家指的点减去单位位置，全图时也一样；触屏右摇杆松开写 0, 0，表示没有瞄准。`cmd.manual` 只有电脑按住 Ctrl 才为真，触屏永远为假。
  2. `actors.predict`（本机预测，已做，在 `src/game/barrel.js`；鼠标移动时仍立刻跟鼠标）：`manual` 为假时，预测里 `moveUnit` 算出的 `aim`、`aimR` 不要用，改用状态里自己那一行的 `aim`、`aimR`（联网时自己的 `aim` 是精确值），两次状态之间按最短角插值；为真时照旧用本机预测。不做这一步，屏幕上的炮塔指着鼠标、子弹却从别的方向出去。从手动切回自动时，从当前画面上的角度慢慢转过去，不要跳。
  3. `main.js` 里镜头偏移（已做）：方向和长度都只用 `cmd.ax, cmd.az`，不用 `u.aim`，所以不会跟着自动目标晃；没有瞄准时不偏移。
  4. `aim.js` 的弹道预览线、落点圈：自动时用状态里的 `aim`、`aimR` 画，建议淡一些；手动时照旧。
- `ax, az` 现在有效到 360 米（以前 130）。**火箭打地图上的绝对目标**：`ax = 目标x - 自己x, az = 目标z - 自己z`，每帧更新即可；全图上点目标开火不需要别的字段。瞄准距离小于 `main.min` 会被推到 60 米，大于 `main.range` 会被压到 350 米。火箭在瞄准点 14 米内自动找最密的一格；有精英就对准精英。
- `kind`：呼叫重装备或下车，见 8.9。
- 联网进房间时 `hello` 里的 `kind` 已不起作用：人人从灯芯开始。

### 8.5.1 子弹停在哪里（`src/sim/weapons.js`）

- `stop(S, x, z, 方向, 射程)`：逐格走，不漏格，返回第一格「站着人」的近边。一格超过 `BULLET.blocks`（0.06 只）就算站着人：画面上看得见的就挡得住、也打得死。一轮子弹打空一格薄的，剩下的弹继续往后（`weapons.js` 的 `burst`），不会浪费在几个残兵上。所有子弹类武器都用它；`sight` 只给坦克炮用。
- `S.front(h, 半宽, n, slot, w)`：只杀停住子弹的那一排，深 `BULLET.depth`（3 米）。尸群是 4 米一格的密度，所以「一排」最细就是一格。
- `reaches`：这一枪能不能真打到那一格（选目标用）；`open`：能不能打到某个精英（巨汉和 Boss 高过人群，喷吐者会被挡住）。
- `firstHit(S, p, 射程)`、`foeInCone`：`src/lab` 和画面测试可以直接问「这一枪会停在哪」。
- **Boss 走大路**：`field.js` 的 `roadField`，每个进程只算一次；离楼墙不到 7 米的格子代价 ×10，不是禁行，所以不会卡死。客户端没有预测 Boss 的路，不用改。

### 8.6 瞄准线和射程

- 铁砧：从单位沿 `aim` 画细线，遇到楼（`layout.grid.solid[layout.cellOf(x,z)]`，每 2 米取一点）截断，最长 `main.range`。路上攒不够 `main.least` 只丧尸时炮不响（机枪会处理），这是有意省弹。炮会在 ±4° 内自动找目标，所以实际弹道可能略偏于预览线。
- 连枷：手动时画两个圈，`main.min`（内圈，打不了）和 `main.range`；落点圈半径 = `main.spread + main.scatter × 距离 + main.r`。飞行时间 = `main.flight + 距离 / main.velocity`。
- 灯芯 `main.range`；加特林扇面 `ability.range`、`±ability.half`；游隼 `main.range`；霰弹 `ability.range`、`±ability.half`；手枪 `sidearm.range`。
- 坦克以外的直射武器同样被楼挡；火箭不挡。**游隼（GDD C.20）**：飞在 34 米（`UNITS.owl.y`），全图最高的楼 28.8 米；机炮看得见才打，视线按高度算（从 34 米到街面，楼的真实高度和灯塔都会挡）。指的地方被楼挡住 = 打不到，不开火、不耗弹、不加热。灯塔 12 米内不能进，会绕开。

### 8.7 常量

写文档时的数值（只供排版参考，以 `UNITS[kind]` 为准）：

| 单位 | 载弹 `load` | 主武器 `main` | 副武器 | 技能 `ability` |
|---|---|---|---|---|
| 铁砧 | 炮弹 16、弹链 100 + 备用 5、霰弹 3 | `cannon`：每 5 秒一发，220 米，穿透 60 × 3 米全死，炸点半径 6 全死，对精英 480 | `side` 机枪 24 米，换链 4 秒；`crush` 碾压，速度 > 2 米/秒，不用弹 | `canister`：50 米，±0.36 弧度，前两排全死，冷却 18 秒 |
| 连枷 | 火箭 8，没有备用 | `rocket`：每 8 秒 1 枚，60–350 米（自动开火最远 180 米），半径 12 全死，飞行 1.2 秒 + 距离/110 | 无 | 把剩下的全部打出去，间隔 0.1 秒，散布 ×2（`wide`），冷却 40 秒 |
| 灯芯 | 步枪弹 960（3 人 × 10 个弹匣 × 32）、弹鼓 3 | `rifle`：70 米，左右各 3 米；每人打 8 秒换弹 2.5 秒，互相错开 3.5 秒；`n` 是全班合计 | `sidearm` 手枪 45 米，约步枪的 20% | `gatling`：6 秒，70 米，±0.21 弧度，移速 ×0.3，冷却 22 秒；期间步枪停火 |
| 游隼 | 机炮 300、扫射 3 | `gun`：120 米，过热规则不变 | 无 | `strike`：8 枚，沿 60 米，范围内全死，冷却 20 秒 |

- `CAPS`：每种单位每局上限。`KIT`：10 行，每个关口一行，**电脑队友攒战功想买哪一种**（`KIT[g][k]`，`g` 为 0..9），不再是开局编成。
- `MERIT`：`price` 呼叫价格（真实只数，界面 ×3）、`board` 等车秒数、`bail` 下车秒数、`guard` 换回步兵后几秒不受伤。
- `HORDE.bite`、`biteMax`、`UNITS.anvil.hide`：被围时每秒受伤；坦克只受四成。`HORDE.climb`：翻路障。`HORDE.hunt`：追人。`FOES.brute.hide` + `BULLET.light`：步枪、手枪、加特林、机枪对巨汉只有三成伤害。`WAVES.pace`：每波走速倍数。`BEAM`：灯塔光柱。
- `RUN`：`last` 满体力跑几秒，`refill` 几秒回满，`again` 用光后回到多少才能再跑，`turn` 加速时转向系数，`holster` 松开后几秒恢复开火。`UNITS[k].run` 是加速倍数。架加特林时不能跑。
- `AUTO`：真人单位选目标的参数（指向的夹角、自动时的射速、隔几步看一次、误差、近处加权、保持目标、火箭自动射程）。`BULLET`：子弹被多稀的人群挡住、能杀多深。
- `SUPPLY`：`speed` 低于这个速度才补，`time` 从空到满，`bays` 同时几个，`mend` 每秒修多少，`leave`/`again` 见 8.3。
- 升级：灯芯 `bright` → `drum`（`time` ×1.4、`an` ×1.25）。新的数值名 `scatter`（连枷 `scout`：散布减半），界面要加一条翻译；`an` 现在也用于加特林。
- **12-28 晚升级含义变了，`text.js` 要改说明（id 和名字不变）**：连枷 `cluster` = 爆炸半径 ×1.2、对精英 ×1.2（原来还加杀伤人数）；连枷 `scout` = 散布减半、对精英 ×1.3（原来缩短冷却；一车只有一次齐射，冷却没有意义）；铁砧 `twin` 的 `an` 只加对精英的伤害（原来加霰弹杀伤人数）。

### 8.8 协议

版本号随数值和地图变，改了 `src/shared` 之后必须 `node build.mjs` 并重启服务器，否则页面会收到版本不符。现在是 `last-street/17`（见 5.1）。`welcome` 和 `match` 两条消息末尾各有 1 个字节的昼夜，页面现在还没读。快照里「自己的单位」多了一个精确的 `stamina`。瞄准分量改成 1/90 米一档，范围 ±364。

**一帧多少**：整局平均约 550 字节（含事件，每秒 10 帧）；战功每秒发一次，`call`、`callT` 只在呼叫时发，`haste` 每波变一次，光柱只在转动时发。追人的方向不下发，客户端自己算（8.10），抽查中 99% 以上的丧尸方向和服务器一致。

### 8.9 战功和呼叫重装备（GDD C.22）

- 30 个人都从灯芯开始；没有任何菜单、换人、重生、进房间的途径能白拿重装备。
- **战功**：步兵身份的击杀 1 只 1 点，对精英的伤害按 `SCORE.foe`；修路障、点灯不管开什么都算。开着重装备的击杀只加 `score`。倒下不扣。新的一局清零。中途进来的人接手那个座位的战功；服务器优先给还在步行的座位。
- **呼叫**：`cmd.kind = 'owl' | 'anvil' | 'rain'`（按一下即可，会锁存），人在灯塔 36 米内或任何亮着的补给点圈内（停机坪也算），等车时不能离开。立刻扣战功并发 `call`，`MERIT.board` 秒后发 `kind`，满血满弹。离开、倒下、那点停用 → `callOff` 并退款。名额被电脑占着时，电脑让出（它收到 `bail`，`why:'seat'`）。
- **能不能叫**：`callable(state, layout, p, kind)`（`src/sim/index.js`）返回 `''` 可以，或原因 `'down' | 'busy' | 'heavy' | 'merit' | 'full' | 'place'`。按钮的灰不灰和文字都用它；站的地方行不行单看 `callPlace(state, layout, p)`。
- **打光**：主武器和技能都打光 → `bail`，`MERIT.bail` 秒后原地变回满弹的灯芯，`MERIT.guard` 秒内不受伤；地面不够站时放到最近的街上，游隼先滑到能落脚的地方（`landing`）。铁砧的机枪弹不算，只剩机枪也会下车。`cmd.kind = 'wick'` = 提前下车，不退款。车毁 = 倒下，按灯芯重生。
- 强化按单位种类记：第一次坐进某种车、而这轮强化还没选过时才问。

### 8.10 丧尸追人（GDD C.23，`field.js` 的 `Hunt`）

- 从所有地面单位一起向外搜，只走能走的地面，不穿没破的路障。12 米内全部追，行尸到 28 米、奔跑者到 40 米逐渐降到四成；一个人最多引来约 100 只，最近的优先。游隼不吸引任何人，倒下的人也不。
- `state.field.drift`（Int8，和 `flow` 同一格式）：那一格的人实际往哪走，没人被吸引的格子等于 `flow`；`hunted` 是被吸引的格子列表；`driftVersion` 变了才需要重读。每 5 步更新一次。**画丧尸朝向和移动用 `drift`，不用 `flow`。**
- 联网时不下发，客户端用同一个类自己算（`src/net/client.js`）。

### 8.11 灯塔的两道光（GDD C.24，`src/sim/beams.js`）

- `tower.beams[i] = { a, k, on }`：`a` 弧度（`atan2(dx,dz)`），`k` 亮度 0..1（转动时 0.4、休整时 0.5、停稳 1），`on` 停稳了、正在减速丧尸。半宽 `HORDE.beamHalf`，长 `HORDE.beamRange`。`beamAt(L, beams, x, z)` 告诉你某处被哪道光照着。
- 每道光至少停 10 秒，每秒最多转 20 度，缓起缓停，两道至少隔 25 度。指向人最多的关口方向，破了的、精英多的加权（`BEAM`）。
- `tower.beam`、`HORDE.beamPeriod`、`HORDE.beamLinger` 是旧转灯的，页面不再读以后可以删。

### 8.12 尸潮变强（GDD C.25）

- **翻路障**：路障外紧挨的一排平均每格 ≥ `climb.pack`（7）只、持续 `climb.after`（6）秒后，每秒最多 `climb.rate`（6）只翻进来，事件 `climb`；那一排低于 `climb.thin`（5）就停，重新计时。路障照样在，破了就不再有这回事。
- **走速**：`state.field.haste` = `WAVES.pace[本波]`，联网已下发（每波变一次）。画面步速 = 基础步速 × 街区暗/光柱系数 × `haste`。
- **咬人**：`HORDE.bite` 每只每秒，封顶 `biteMax`；坦克 ×0.4。
- **巨汉**：轻武器三成伤害，在 `S.hitFoe(f, dmg, slot, w)` 里按 `w` 判断；新武器要加进或不加进 `BULLET.light`，自己决定。
- 平衡报告：`node tools/balance.mjs … --foot` = 全场谁也不叫重装备。

### 8.13 客户端还要改的（逻辑这边不改 `src/game`）

> 1–5 已在 C-065 做完（`src/game/callin.js`、`session.js`、`ammo.js`、`text.js`、`input.js`）。还差：没有提前下车的按钮；游隼打光后不画降落，直接换成三个人。

1. **不再给白拿的重装备**：开始页选单位、开局集结、灯塔换单位、阵亡换单位（`hud.js` 的 `#swap`、`session.js` 里 `seat(kind)` 和用 `KIT` 选座位的地方）都改成「呼叫」。`hello.kind`、`join` 的 `kind` 已被忽略。
2. 呼叫按钮：价格 `MERIT.price` × 3、战功 `merit` × 3、`callable()` 的原因、`state.slots`；发 `cmd.kind`。提前下车发 `kind:'wick'`。
3. 事件 `call / callOff / kind / bail / refused / climb`；`moveUnit` 预测对象抄 `call`；游隼 `call === 'wick'` 时画它降下来、放下三个人。
4. 弹药显示：连枷 8 枚没有备用；铁砧 16；空袭 3；霰弹 3。升级说明三处（8.7 末）。
5. 触屏传 `cmd.wide = true`；电脑按住 Ctrl 传 `manual`。
6. 光柱读 `beams`；丧尸朝向读 `drift`；步速乘 `haste`；空袭落在楼上时爆炸画在屋顶高度。

### 8.14 楼塌怎么同步（GDD C.27，C-083）

| 文件 | 内容 |
|---|---|
| `src/ruin/rules.js` | `planOf(布局)` 把每栋楼切成约 6 米见方的开间（斜着的楼按自己的方向切）；`Ruin` 是一局里的毁坏：`hit(武器, x, y, z, 谁, dx, dz)`、`step(tick)`、`left[开间]` 剩几层、`high[格]` 瓦砾高度（分米） |
| `src/sim/ruin.js` | 接进对局：`Ground`（一局自己的地图）、`createRuin(S)`（谁能打坏、砸到谁、踩低、上限）、`follower` / `follow`（跟着看的那一端） |
| `src/game/ruin.js`、`ruin-walls.js`、`ruin-nav.js` | 页面一侧：把事件交给画面、声音、震动、物件、小地图、右键寻路、尸群的墙。不做任何决定，删掉它对局照样一样 |
| `src/ruin/view.js`、`cut.js`、`skins.js`、`solid.js`、`shapes.js`、`matter.js`、`ash.js` | 碎块、断口、瓦砾、余烬和烟的画面和刚体；只在本机算，各端可以不一样 |

- **地图不再是全局的**：服务器一个进程有很多局，所以对局里一律用 `S.L`（`new Ground(布局).V`），不要直接读 `shared/layout.js` 的 `layout.grid`。`S.L.base` 是没塌之前的样子；`grid.solid` 里 1 是墙，2 是高过胸口的瓦砾（挡子弹和灯，但站在上面的人看得见、打得着）。页面一次只有一局，`new Ground(L, true)` 直接改页面那份。
- **服务器每帧发一小段字节**（`ruin.takeNews()`，夹在事件和正文之间）：哪个开间在哪一步要塌到第几层、朝哪边、谁打的；哪几格瓦砾被踩低了多少；墙上新开的洞。两端用同一份 `step()` 各自算出落点和高度，**不发碎块，也不发每一格落了多少**。平均每帧 2 字节，最多 33 字节；没有事发生时 1 个字节（长度 0）。
- **中途加入、丢帧、切回页面**：完整状态里带一份 `ruin.snapshot()`（塌过的开间、耐久、瓦砾高度、还在空中的），画面直接摆成现状，不重放。
- **核对**：每隔几秒的校验值里异或了 `ruinSum()`，对不上就重新要一份完整状态。
- **页面怎么画才不卡（C-111，`src/game/ruin.js`）**：规则走步的那一帧，页面只收消息；画面和页面地图的活按每帧约 2.5 毫秒分到后面几帧做（积压超过 0.3 秒就加倍），先做看得见、听得见的。每帧跑的代码里不读 `innerWidth` 之类会触发排版的值。大贴图只传变了的块。
- **确定性**：只用整数和加减乘除开方，方向用写死的 16 个（各家浏览器的 sin、cos 末位不同）；一步之内的顺序固定（先换地图，再算塌，再砸人，再踩低）；尸群换路只在 20 的倍数步，页面在同一步换。
- **地图多大都行**：格数从 `L.grid.n` 取（第八街区 160，上海、东京 240），不写死坐标。
- **开关**：`createSim({ ruins: false })` 时楼不受伤，其余照旧；没有楼被打中时，开和关的结果逐位一致。
- 协议号升到 `last-street/7`；击杀事件的武器多了 `rubble`。
- **落在街上的爆炸（C-100）**：`Ruin.hit()` 多一个参数 `blast`（米）。大于武器自己的 `r` 时走 `burst()`：每栋楼找离爆心最近、还立着的开间，在 `blast` 以内、中间没隔着别的楼，就在那段墙上按距离打折算一次伤害。不传时和原来逐位一致。`S.ruin.shell(…, r)`、`S.ruin.blast({ …, r })` 把爆炸半径带进来。
- **谁能弄塌多少**在 `src/sim/ruin.js` 的 `ruin.may`，数字在 `RULES`（`bots`、`bossShare`、`houses`、`corner`、`open`、`big`）。`books.corners` 是只掉了角的楼，`books.houses` 是按整栋记的楼；「动过几栋」要两个合起来数。`RULES.boss` 是 Boss 踩瓦砾的速度，别和 `bossShare` 混。
- `S.ruin.shoulder(f, r)`：Boss、攻城兽走过时靠一下楼，`foes.js` 和 `beasts.js` 各调一行。

### 8.15 联邦装备（C-091）

- **`players[].arsenal`**：`'cn'`、`'us'`、`'ru'`，画哪一套模型。键名是旧的：`cn` = 亚洲联邦，`us` = 美洲联邦，`ru` = 欧洲联邦（`WORLD.md` 第 0 节）。现在只管外观，规则层还没有一处读它；联邦的规则差别（`EXPANSION.md` 5.3）还没做。编号和缺省在 `src/shared/constants.js`（`ARSENALS`、`arsenalOf`，不认识的一律当 `cn`）。
- **谁是哪一套**：网址带 `arsenal=`（门户给的），`sim.join(slot, { name, arsenal })` 记到座位上；电脑玩家是 `slot % 3`，所以每个关口三队正好各一套。真人离开后座位变回电脑的那一套；换一局跟着人走。
- **网络**：协议号 `last-street/8`。不加字节：状态里和 `kind` 挤同一列（`kind | arsenal << 2`，很少变，平时不发）；进房间的 `hello` 里放在标志字节的第 1、2 位（第 0 位仍是「带了令牌」）。最多放得下四套。
- **画面**：`models.js` 的四个函数多一个参数 `sys`；同一个兵种、队伍色、联邦、远近只做一次，之后复制。

### 8.16 三种兽（C-092，规则见 GDD C.32）

- **规则**在 `src/sim/beasts.js`，只有 `CITY[城].beasts` 有内容的地图才建（`S.beasts`），第八街区一步都不走，随机数也不多取。`S.beasts.pack(关口, 几只)`、`.herd(关口, 几头)` 放一群；攻城兽由 `startBoss` 放，类型是 `siege`，凡是问「是不是最后那一只」的都用 `chief(type)`，不要写 `type === 'boss'`。
- 三种都在 `state.foes` 里，多了状态 `stand run pounce`（犬）、`paw charge halt`（冲阵兽）、`ram hit rage charge`（攻城兽）。犬是 `soft`：像尸群一样，爆炸、霰弹、碾压碰到就死。
- **找路**：犬每群一张自己的距离图（`scent`，全城最多每 5 步算一张，约 2 毫秒，平摊每步 0.07 毫秒）；冲阵兽用 `beastField`，攻城兽用 `roadField`，都已经把巷排除在外。
- **事件**：`charge`（`x, z, a, r, w, ft`：从哪、朝哪、多远、半宽、几秒后）；兽的 `foeDie` 多一个 `w`（被什么打死的），画面靠它决定是倒还是飞。喊话 `siege`、`siegeRage`、`siegePlaza`。
- **网络**：协议号 `last-street/9`。犬的位置隔一步发一次，画面按 0.24 秒以内的间隔补；其余每步都发。`foeDie` 带 `w` 的走单独的短编码（事件号 9）。
- **画面**在 `src/game/beasts.js`：所有犬一次画完、所有冲阵兽一次画完、攻城兽一头，各带一层影子，一共 6 次绘制。它从 `actors.js` 手里把兽拿走（`split()`），别处要找兽就看 `actors.beasts.foes`；`arms.js` 经 `actors.foes.beasts` 找到它们，曳光才会打在身上。

### 8.17 战机和舰炮（C-094，规则见 GDD C.30）

- **叫法**：代码里这一类叫 `support`（`strike` 已经是游隼的火箭巢）。种类 `jets`、`guns`；打出来的武器名 `bomb`、`shell`。数值全在 `SUPPORT`，规则在 `src/sim/support.js`（`S.support`）。
- **状态** `state.support[种类] = { ready, at, end, x, z, dir, slot, arsenal }`：`ready` 能再叫的那一步，`at` 第一颗落地的那一步（0 = 没有在路上），`end` 最后一颗。画面的橙黑细线和倒计时只看它，中途进来的人也看得到。
- **指令** `cmd.support = { kind, x, z, dir }`，按一下。一人一步只算最后一个。被拒时发 `refused { slot, kind, why }`。能不能叫问 `supportReady(state, p, kind)`，这里行不行问 `supportPlace(L, kind, x, z, dir)`，离落弹范围多远问 `supportGap`；页面和服务器用同一份。
- **事件**：`support { kind, slot, arsenal, x, z, dir }`（叫成了）；每颗炮弹落地前 1.3 秒一个 `shot { w: 'shell', tx, tz, ft }`；每颗落地一个 `blast { w: 'bomb' | 'shell' }`；人和兽照旧走 `wipe`、`hitFoe`，楼照旧走 `S.ruin.blast`（战机当 `strike` 算，舰炮当两枚火箭算）。
- **没人叫时**：不取随机数、不动任何别的状态。第八街区、上海、东京四个种子整局 9000 步和 C-094 之前逐位一致；`sim-test` 里钉了一个参照值。
- **网络**：协议号当时是 `last-street/10`。`cmd` 的标志位 128 = 带一次呼叫，多 7 字节；快照头多 14 个整数列，两次呼叫之间不变，不占字节。
- **画面**：`src/game/support-view.js`（橙黑细线、倒计时、信号弹、弹道、大爆炸、小地图）、`jets.js`（三个联邦的战机，两架一次画完，影子是一整片，跟着下面的屋顶和街面平滑地升降，两架也是一次；贴着每个屋檐铺会碎成认不出的几块）、`support-aim.js`（两张卡、选地点）。橙黑细线用 `guides.js` 的 `LINE`、`RING`、`DISC`，和别的瞄准线同一次绘制。
- **上帝视角（C-100）**：`src/game/director.js` 是纯计算（不碰页面和 three），`createWatch(L)` 吃对局事件和状态，吐出镜头该在哪；`src/game/watch-ui.js` 管镜头交接、座位、暗场、文字和入口。`main.js` 只在镜头那一行问 `god.frame()`，返回真就不再跟单位；听音位置、透视中心改用 `rig.focus`。`cam.watching` 为真时左键单击不停火、单指拖动画面。检查：`node tools/director-check.mjs`（`--quick` 每城一局）。
- **双指缩放**在 `src/game/pinch.js`，范围和滚轮同用 `rig.zmin / zmax`。
- **选地点时的指针**归 `input.grab`：有人设了它，左键和手指就不再开火、不再拖镜头；右键、Esc 调 `grab.stop()`。
- **平衡工具**：`tools/balance.mjs … --quiet` 关掉电脑队友的支援，`--foot` 一样都不许叫。

### 8.18 淡玻璃（C-212、C-221、C-308，只在画面这边）

**淡玻璃（`src/game/glass-pass.js`）。** 三件分开：`createHider(list, { L })` 判断谁挡住谁：挡住小队的数值在 `HIDE`，盖住小队前方街面的在 `STREET`（每 0.12 秒看一遍小队站着能看见的街格，盖住的够多才变；`hider.street = false` 关掉这一条），`createFade()` 管淡入淡出，`createGlass()` 画玻璃；`createSeeThrough()` 把它们接起来，`.on` 是开关，页面上是 `window.__see()`。载入时 `gather()` 给城市合批的每个顶点写楼号 `aH`，并留一份每栋楼的三角形；能挡视线的东西（楼、墙、关口门楼、空中连廊、中枢）都在 `obstacles()`，没登记的永远不会变；关口的尺寸 `gateSize()` 和 `city-world.js` 共用。`uPane` 是现在变成玻璃的楼号（最多 `PANES` 栋，现在 3，模板缓冲放得下 4），`uPaneK` 是各自变淡多少，顶点着色器把它们挪出画面，`M.pane` 再把它们各画一次。玻璃靠模板缓冲每个像素只画一遍，所以渲染目标要开 `stencilBuffer`，三角形的前后顺序由 `slices.js` 分帧排（`createSlices({ make, done }).frame(key, 毫秒)`，`make` 给一个生成器，每小步 `yield` 一次）；没排好时按远近画，排好后用 `MIX` 秒叠过去。每栋玻璃占模板的两位。渲染目标关了 `resolveDepthBuffer`：以后若有后处理要读深度，得重新打开。新的楼面材质要走 `surface()` 并登记进 `KIND`，否则那部分不会变淡。同一个面的两个三角形必须归同一栋楼，不然会拉出尖刺；改楼的几何后跑 `node tools/glass-check.mjs`。

### 8.19 固定影子分帧重画（C-226，只在画面这边）

固定影子由 `stage.fixed`（`src/game/fixed-shadows.js`）分帧重画。东西动了叫 `stage.fixed.ask()`，不要直接设 `renderer.shadowMap.needsUpdate`；后者表示当帧整张画完，只用于镜头跳转、换太阳、显卡丢失。每帧约 9,000 三角形、4 次绘制，最多摊约 7 帧，单个大件不再拆。画面一直用旧图和旧矩阵，新图画全才换。由几次绘制拼成的东西（楼）变了用 `sunny.moved(true)`，正在画的那张会重来，最多两次；车和箱子用 `moved()`。`shadow-area.js` 在边缘用完前 12 米开始画，来不及就当帧整张画。

### 8.20 三个联邦的技能（C-318、C-322，`src/sim/skills.js`、`brace.js`、`skill-log.js`）

- **数字**只在 `src/shared/skill-data.js`，已是最终值，不再乘 `federations.js` 的倍数。一条有 `id` 才算规则层做好了；没有的仍用 `constants.js` 的旧技能。`SKILL.live` 是总开关；`SKILL.trial.ru = false` 只把欧洲换回旧技能（用户 12-30：欧洲的先测）。两个都在开局前设，两端要一致（进协议校验）。
- **加一个技能**：表里填数字和 `id`；`skills.js` 里 `GO`（放）、`RUN`（要持续的）、`LAND`（落地不只是炸）、`WANT`（电脑什么时候放）；事件名加进 `protocol.js` 的 `WEAPONS` 末尾；`tools/skills-test.mjs` 加一项。
- **画面读**：`skillOf(kind, arsenal)`；`players[].stance`（`STANCE`：0 没架、1 正在架、2 架着、3 正在收、4 持续中的技能）和 `stanceT`（这一段还剩几秒）；`braced(p)` 给架车进度 0 到 1。子母弹每枚只发一条 `shot`，6 颗小弹落在哪由 `bomblets(e.tx, e.tz)` 算，两端一样。
- **火箭车用半箱**（用户 12-30）：表里 `pod` 是占满箱的几成。`podCost(p, A)` 是这次要花几枚（单数满箱的零头归第二次，两次正好放完）；`skillLoaded(p)` 说现在够不够放，页面用它决定按钮灰不灰、按下去响不响「没弹」，`null` 表示这个单位还是旧技能。
- **第二批的事件**（`until` 都是结束的 tick，`time` 不另发）：
  - `shot`、`blast`、`kills` 的新 `w`：`carpet`（只发一条 `shot`，14 枚的离架时间和落点由 `carpetPlan(L, e.x, e.z, e.tx, e.tz)` 算，格式同 `strikePlan`）、`hunter`（两条 `shot`，`ft` 里含先后）、`airburst`（每发一条）、`plunge`（一条，`ft` 含爬升 1 秒）。
  - `flare { slot, x, z, r, until }`：一片街亮了。规则写进 `state.flares`，联网时 `heed()`（`protocol.js`）照事件写进页面的 `state.flares`；`Sight.update` 自己会算进视野，迷雾和自动瞄准不用另改。中途进来的人看不到已经亮着的那一发，最多 15 秒。
  - `freefire { slot, x, z, r, until }`：这个圈里开火不耗弹药。`armed { slot, by, until }`：`slot` 拿到了穿甲弹。`stun { id, x, z, until }`：这个大家伙站住了。
  - `rescue { slot, x, z, r, until, who: [slot] }`：`who` 少挨一半；站起来的每队另有一条 `playerUp { slot, x, z, by }`（`by` 只有被救的才有，位置不在中枢）。
  - 边走边补没有事件：看吉普的 `stance === 4`，`stanceT` 是还剩几秒，圈是表里的 `r`。
- **每步一次的活**放 `S.skills.tick()`；包住 `S.hitFoe`、`S.hurt`、`S.ev` 的三处在 `skills.js`「what lasts after the key」，没有技能在生效时原样放行。
- **统计**：`sim.debug.skills.log.list` 每次放技能一条，`.report()` 按技能合计，`isIdle(e)` 是空放。只记数，不进网络包，不影响结果。

## 9. 门户（C-076、C-082，`src/portal/`）

世界和规则在 `EXPANSION.md` §3、§9、§10，文案在 `WORLD.md`，样子和文案的规则在 `.claude/skills/ls-portal/SKILL.md`。页面是 `docs/play/portal.html` + `portal.js` + `portal.css`，双击可开，不发任何网络请求。

| 文件 | 内容 |
|---|---|
| `main.js` | 五屏、城市卡、训练入口、说明卡、去游戏的地址（`play()`）、数字刷新（每秒一次，词变了才写）、四种布局的尺寸、测试钩子 |
| `globe.js` | 地球。8 次绘制，自己的投影（没有相机和深度），从后往前画；拖动、缩放、回到默认姿态也在这里。大小都是设计图上的像素（半径 326）。没有 WebGL 或显卡上下文丢了，`lost` 为真，页面显示 `.nogl`，选城照常可用 |
| `war.js` | 演示战局，`state(nowMs)` |
| `text.js` | 全部中英文；`serif()` 列出用宋体显示的字 |
| `portal.css` | 样式。长度写 `24u` = 设计图 1600×900 上的 24 像素，随窗口缩放；颜色变量由 `tokens.js` 的 `portal` 组生成 |
| `fonts.css`、`fonts.json` | 由 `tools/portal-font.py` 生成，不手改 |
| `land.js` | 陆地数据 |

**命令**：`node tools/portal-build.mjs` 只打包门户；`portal-check.mjs` 走一遍操作，查缺字、出界、重叠、对比度（全跑约四分钟；可以分段：`node tools/portal-check.mjs words,desk`，段名 `words desk hand record works hd pad phone safari side window cars rest`，不写就全跑，图在 `.tmp/portal-check/<时间>/`）；`portal-shots.mjs`（`VER=v2`）出图；`portal-bench.mjs` 量体积、帧、内存；`portal-webkit.mjs` 用 Safari 内核打开。

**改了文案**：先 `python tools/portal-font.py`（重做字体子集，要 `.tmp/py` 里的 fontTools 和 `.tmp/fonts` 里的 Barlow，见 `src/portal/FONTS.md`），再打包。漏跑时 `portal-check` 会报缺哪个字。新加的宋体文字要加进 `serif()`。

**`war.state(nowMs)`**：页面只认这一个函数，接真后端时换掉 `war.js`，形状不变。同一时刻的结果必须一样。

```
{ demo, now, day, date,                       // day 是第几夜（src/shared/night.js）；date 只给地球算太阳在哪，不显示
  lit, contested, alive,                      // 还亮几座、没守住的战区数、六座城的人口
  cities: [{ id, no, silence, stock: { anvil, owl, rain, herd, mule }, supply, people,
             state: 'held' | 'pressed' | 'fallen', fronts: [{ hold, state: 'held' | 'fought' | 'lost' } × 3],
             open, low: { kind, gap } | null }],   // 顺序固定：上海、东京、纽约、巴黎、伦敦、莫斯科
  offensive: { city, start, end, next },
  foundry: { city, km },                      // 行进工厂，页面还没用；supply（后勤）也没用
  reports: [{ id, at, city, kind, bad, …数字 } × 6],               // 最新的在前；怎么说由 text.js 的 report[kind] 决定
  midnight, relit: { n, today, at, city, front } }                 // 今天零点；夺回的街区
```

没有任何在线人数：那只能是真数，等后端有了再加字段。攻势每 8 小时一场，隔一场轮到一座能进的城（`open`），上海、东京合计占一半时间。

城市的坐标、战区方位、主厂、能不能进（`open`）在 `war.js` 的 `CITIES`；战区的名字在 `text.js` 的 `fronts`，关卡的名字和说明在 `level`。

**存在浏览器里的**：`ls.name`（和游戏共用）、`ls.arsenal`（选的联邦：`cn` 亚洲 / `us` 美洲 / `ru` 欧洲）、`ls.intro`（不再放开场：点过「去第八街区」或「看六城战局」任一个就写上，GD-026）、`ls.lang`、`ls.trained`（点过训练入口）、`ls.seen`（见过的敌人，见下）、`ls.forge`（工厂的进度，`src/forge/desk.js`）。浏览器不让存时（隐私窗口、有的浏览器直接打开文件），`main.js` 的 `keep()` 记在页面里，同时放进这个窗口的 `history.state.ls`：刷新、从对局返回都还在，关掉窗口就没了，登记页会写明。`?lang=en` 可以指定语言。

**`ls.seen`**（`src/portal/dossier/seen.js`，档案收录用；门户只读，对局还没写它）：

```
{"v":1,"foes":{"walker":2,"dog.shanghai":1}}
```

- `v`：格式版本。意思变了才换号，加新敌人不换。
- `foes`：每种见过的敌人一个数。`1` = 被自己小队的灯照到过（给轮廓、名字、一句话）；`2` = 自己参与打死过（全给）。没有这一项 = 没见过。数字只升不降。
- id：`walker brute spitter boss`，兽按城分：`dog.shanghai dog.tokyo charger.shanghai charger.tokyo siege.shanghai siege.tokyo`。
- 整条记录没有或读不出来：全部打开。
- 写的时候用 `seen.js` 的 `note()`：不认识的内容保留。
- 试页面：`portal.html?seen=none | 1 | 2 | walker:2,dog.shanghai:1`，不动浏览器里的记录。

**工厂页地址**：`forge.html?city=shanghai|tokyo|newyork|paris|london|moscow`（门户城市卡拼的；不写或不认识就是上海）。语言和昵称从浏览器里读。城改名写在 `rules.js` 的 `RENAMED`：旧地址和旧存档里的 `petersburg` 都当 `moscow` 读。

**进游戏的地址**（同一个目录，全部由 `main.js` 的 `play(city)` 拼）：

```
index.html?from=portal&city=shanghai|tokyo|block8&arsenal=cn|us|ru&lang=zh|en&name=<昵称>
```

参数顺序固定，用 `URLSearchParams` 编码：空格写成 `+`，中文是百分号编码，游戏要用 `new URLSearchParams(location.search).get('name')` 读，不要自己拆。`name` 最长 12 个字，什么字符都可能有，显示前要当纯文本处理；没登记过名字时没有这一项。`block8` 是训练，不计入战局。

**测试钩子**：`__ready`（地球画出第一帧）；`__portal.hold(on)` 停住时钟和动画，`setTime(ms)`、`select(id | null)`、`order()`（新人的「先去训练」）、`go('intro' | 'login' | 'globe' | 'arsenal' | 'archive')`、`lang('zh' | 'en')`、`info()`。停住时每次调用都直接跳到最终姿态再画一帧，截图每次一样。

## 10. 城市和地图（C-078，`src/shared/city/`、`src/sim/lines.js`）

三张图共用一套规则：`block8`（第八街区，训练，640 米）、`shanghai.1`（上海 · 河口，960 米）、`tokyo.1`（东京 · 高架下，960 米）。编号是「城市.第几张」，只写城市名就是第一张。房子、地标、颜色属于城市（`layout.city`），摆在哪里属于地图（`layout.id`）。

### 10.1 怎么选

**页面**：放一个最小的模块，在所有别的 `import` 之前引入，因为很多模块一加载就按地图算东西：

```js
// src/game/city.js，main.js 的第一行 import './city.js'
import { useCity } from '../shared/layout.js';
useCity(new URLSearchParams(location.search).get('city'));      // 不认识的一律是 block8
```

联网时把同一个 id 交给会话：`connect({ …, city: layout.id })`。换城市要重新加载页面。

**这座城自己的文件**（C-168、C-178）：`docs/play/index.html` 里 `game.js` 前面那一小段脚本按 `?city=` 写出标签。

- **城市名单只有一处**：`layout.js` 的 `CITIES`。页面里的 `MAPS` 由 `build.mjs` 从它写进去，不手改；`block8` 不在里面，什么都不多要。认法和 `mapId()` 一样：`tokyo`、`tokyo.1` 是东京，`tokyo.9` 是第八街区。标签里的名字取自名单，不取地址里的字。
- **`DATA`、`HERD`**：城市数据和兽包的文件名，`*` 代表城名。`DATA` 是 `'assets/city-*.js'`；`HERD` 还是空的（文件还没有），不写标签，拆兽包的人填 `'assets/models-*.js'`。
- **数据用 `document.write`**：只有这样后面的 `game.js` 才会等它，双击打开也行。兽包是 `async data-pack="models"`，不挡。
- **数据怎么拿出来**（`tools/city-pack.mjs`）：只在打包 `game.js` 和 `lab.js` 时，把 `src/shared/city/<城>.js` 换成「从 `window.LSCITY.<城>.data()` 取」；源文件一行不改，规则、服务器、工具、素材台和各种试验页照旧直接引用。`data()` 每次给一份新的，因为测试空间一页里有 `lab.js`、`game.js` 两个包，不能共用一份会被改的数据。门户和工厂不用地图数据。
- **同一次打包**：城市文件和两个包里写着同一个指纹（由数据内容算出）。`game.js`、`lab.js` 最前面先核对，文件没到、下坏了、或指纹对不上，就调 `__noCity()`，整个包不执行。发布时 `release.mjs` 从提交重新打城市文件，不用提交里现成的，并且每座城各开一次。
- **连接挂着不动**（TECH-104，`onerror` 管不到）：20 秒还没到就调 `__noCity()`。慢但正常的不误伤：`models.js` 比城市文件先要、大 17 倍，它也还在路上说明是网慢，就继续等，等它到了再给 5 秒；最多等 60 秒。按秒数数，不看时钟，平板睡过一觉不算迟到。提示出来以后才到的文件不会再启动游戏，点「重新载入」即可。
- **发布时核对**（`pageFits()`，TECH-103）：页面不要 `net.js`，`game.js` 里就必须有联网客户端；页面里的城名单必须和该提交的 `MAP_IDS` 一样。
- **没下到**：`__noCity()` 盖一页「城市没有下载完 · 重新载入」（中英文），把 `window.__cityLost` 设成 `true`。**不许换成第八街区**。
- 自己打包 `main.js` 的检查工具不用管这些：没有这个替换，数据就在包里。
- `docs/play/` 下的新文件被 `.gitignore` 挡着，加一座城时 `git add -f docs/play/assets/city-<城>.js`。
- 检查：`node tools/heavy.mjs node tools/alone-check.mjs city`；`node tools/heavy.mjs node tools/city-pack.mjs`（用源文件和用城市文件，地图逐项相同、同一局跑两分钟结果相同）。

旧的具名导入（`GATES`、`zones`、`grid`、`walkable`……）是活绑定，指向选中的图。

**规则、服务器、工具**：`layoutOf('tokyo')` 拿布局；`createSim({ city: 'tokyo.1' })`；`new Room({ city })`；`node server/node.mjs` 按 `?city=` 分房间，城市对不上的页面会被拒（协议版本里含地图）。同一个进程可以同时有几张图。`server/worker.js`（Cloudflare 那份）同样按 `?city=` 分房间（C-106；没在真的 Cloudflare 上试过）。

**加一张图**：写 `tools/city-<名>.mjs`（设计：路、水、关口、地标、每块地盖什么），`node tools/city-make.mjs <名>` 生成 `src/shared/city/<名>.js`（不要手改），在 `layout.js` 的 `CITIES` 和 `constants.js` 的 `CITY` 各加一行，然后 `city-check`、`city-table`、`city-plan --v vN`、`balance --city <名>`。

### 10.2 布局里有什么（给美术和画面）

坐标都是米，北是 -z。`d`/`f` 是单位方向；`d` 在关口上指向城外。`free: true` 的图没有方格：`RV RH BX BZ CANAL HOSPITAL PARK` 是 `null`，用它们之前先看 `layout.free`。

| 字段 | 内容 |
|---|---|
| `size`、`EDGE`、`LINE`、`grid.n` | 图的边长、可站的边界、墙的大致位置、每边几格（960 米是 240 格，格子永远 4 米）。**不要写死 160 / 320 / 640** |
| `roads[]` | `{ id, name, kind, tier, half, pts }`：中心线、半宽；`tier` 是 `avenue` / `street` / `lane` |
| `blocks[]`、`zones[]` | 地块多边形；街坊（一个配电箱）`{ kind, ring, blocks, relay, line }`，`line` 是它在哪一层后面 |
| `buildings[]` | `{ x, z, w, d, f, ry, floors, h, kind, zone, top?, breaks? }`。`f` 是正面朝向，模型朝 +z 时转 `ry`。`breaks: false`（八层以上）不会塌 |
| `walls[]` | 挡人的实体 `{ …同上, h, kind }`：`ring wall levee`（工事）`sluice`（闸）`bank`（河岸墙）`viaduct`（高架桥墩墙）`pier`（门楼的墩，高 12 米，**挡炮弹**）`garden`（巷子两边的院墙）`block` |
| `towers[]` | 装甲塔楼 `{ house, name, duty, h }`，`house` 是 `buildings` 的序号；成对，都在 20 层以上，离街边至少 8 米 |
| `rampart[]`、`edge[]`、`fences[]` | 工事巨构的中线（高、厚、几层甲板）、外缘线、栏线 |
| `GATES[]` | 全部口子，外线在前：`{ line, no, back, x, z, d, half, door: { w, h }, out, name }`。`outer` 是外线有几个；`lines[]` 是每层的名字，`null` 表示只有一层（第八街区）；`back` 是它后面那一个 |
| `kills[]` | 每个外闸的杀伤区 `{ gate, pts }`，闸外 2–72 米的梯形：画焦痕、尸堆、火 |
| `spans[]` | 跨街结构 `{ kind, pts, y, h, w, gate? }`，`y` 是净高（都 ≥ 12 米）：`gate ring viaduct wall`（闸门上的桥身）`gatehouse`（门楼）`skybridge`（空中连廊）。规则里不挡人、不挡弹 |
| `mouths[]` | 巷口 `{ x, z, d, half, road }`：挂牌子、灯笼、限高杆的地方 |
| `fields[]`、`yards[]` | 射界（画线的硬地）、院子 |
| `depots[]` | 多了 `line`（第几层）和 `guard`（守它的口子，-1 没有）；`always` 永远开，`air` 是游隼的 |
| `cables[]`、`poles[]` | 配电箱到塔的电缆；`poles[k] = [x, z, 上一根]` |
| `water[]`、`landmarks[]`、`helipad`、`share`、`bounds` | 水面多边形；地标 `{ type, kind, x, z, d?, pts?, role }`，`role` 写它在玩法上管什么；占地统计；墙内范围 |

### 10.3 街道的规矩

- 坦克和火箭车（半径大于 2 的车）**进不了巷**：巷的格子记在 `grid.narrow`，`closed` 对车算堵、`nav` 为 0。冲阵兽、攻城兽也不进（`field.js` 的 `beastField`），只有步兵和犬能走。
- 门楼是两道错开的墩：两边房子退开成一个小院，人和坦克走 S 形穿过，炮弹被挡住。最长直线就是靠它截到 220 米以内。墩是固定体，不会升降。
- 游隼飞 34 米高，高过 31 米的楼对它是墙（`airFree(x, z, r)`）；连廊都在 12–28 米，它从上面过。

### 10.4 梯次防守（`src/sim/lines.js`，数值 `LINES`）

每个口子有 `line`，几层、每层几个、什么形状由地图定，规则里没有「三」。

- **里层的口子堵着时，尸潮不当它是墙，只当它是很贵的路**（`detour`），所以会先绕去开着的口子，绕不过才啃。
- **一层失守**：这层倒了三分之一（`lost`）算失守，封回到不足三分之一（`back`，C-097 起和 `lost` 是同一条线，中途进来的人不用知道之前的情形也判得对）算复灯。状态在 `state.lines[k] = { down, of, lost }`，本地和联网都有；画失守的焦痕、火和灭灯就查 `state.lines[zones[i].line].lost`。第八街区是 `null`。自己算用 `linesOf(layout, gates)`。
- **啃不动就转向**：口子前挤满 20 秒还剩三成五以上的血，尸潮放弃它 40 秒（`gate.firm`，联网也传），改去隔壁。
- **静默分摊**：每层倒一部分，全图尸潮就快一点，全丢快 25%。
- 事件：`lineLost`、`lineBack`（`line, down, of`）、`gateHeld`（`gate`）、`post`、`postBreak`（`id, x, z`）、`denied`（`why`）。喊话 `lineLost`、`lineBack` 带 `{ line }`。
- **重封**（C-097）：指令 `cmd.fort = 'seal'`。站在倒了的口子 17 米内、口子边的尸群低于平时动手修的那条线（`throng()`）、没有大家伙、战功够，就开始读条 `LINES.seal.time` 秒；读完才扣 `LINES.reseal`，口子以八成血立起来，之后 60 秒尸潮不来啃它（`firm`，只在有里层的地图）。走开、倒下、丢三成五的血、尸群又涌上来都会断，不扣。状态在 `gates[i].seal`（谁在封，座位号 + 1）和 `sealT`（还剩几秒）。
- **临时路障**：`cmd.fort = 'block'`。小队面前 7 米、横着尸潮来的方向，从路沿到路沿（最宽 36 米）。每人 2 处、全图 10 处，和口子合计最多 40 个。状态 `state.posts[] = { id, slot, x, z, dir, hp, maxHp, cells }`；`field.shut` 第 4 位。尸潮当它是很贵的路：绕得开就绕，绕不开才啃；旁边的小队能补，比修口子慢一半；攻城兽一撞就开。
- **能不能做**只问 `sealWhy()`、`blockWhy()`，规则、页面、电脑队友同一份，空串是可以，否则是原因。
- **事件**：`gateRepaired { gate, slot }`（带 `slot` 的是重封，不带的是间歇里修好的）、`sealStop { gate, slot, why }`、`post` 和 `postBreak { id, slot, x, z, dir }`、`denied { slot, what, why }`。
- **网络**：协议号 `last-street/11`。关口多一列 `sealT`，标志位里多谁在封；`posts` 是一张新表，格子不传，两边用 `across()` 从中间一格和朝向算出同一批。指令放在 `kind` 那个字节里（5、6），包没有变长。
- **没人用时**：不取随机数、不动别的状态，第八街区和 C-097 之前逐位一致。电脑队友只在有里层的地图重封，不放路障。
- **画面**：`src/game/works.js`（卡、公报、火花、复灯那一圈光）、`heaps.js`（全部路障两次绘制，没有时 0 次）、模型 `prop.roadblock`。

### 10.4.1 墙外的尸海（C-101，规则见 GDD C.37，`src/sim/sea.js`，数值 `SEA`）

- **放在哪**：人就在 `field.walkers` 里，放在「墙外、不能走」的格子（`seaMap(L).land`）。所以所有武器、瞄准、清点都不用知道有尸海，账还是 `spawned - killed = 全场`。街上的规则（`field.step`、咬人）不碰这些格子。`createSim({ sea: false })` 关掉它。
- **怎么走**：`SeaFlow.aim(关口)` 算出每一格归哪个关口、朝哪走，只看哪些关口被攻打、已破、以及 `gates[].next`，纯函数，页面自己算同一份。只在这些变的时候重算，写进同一张流场表给画面用。规则里分段算（`SEA_PIECE` 格一段，每步 `SEA_PIECES` 段，约 5 步），没算完先用旧的；`aim()` 仍是一次算完，给页面用。**`gates[].next` 由 `director.step()` 每一步写**（等于 `S.ahead()` 的那几个口，终局清掉），规则的流向已经认它；协议也带这一位（C-157，协议 15），页面和服务器算出的流向一格不差，`net-test` 三城每一步都核对。
- **一步只走二十分之一的格子**，离关口近的先走，一秒一轮。每格最多往两个邻格挪，再和一个邻格匀一匀；格子有上限（形状 × 这个关口该有多少人）。
- **该有多少**：`seaLevel({ flow, wave, difficulty, tide, boss })` 是底层，**城市、波次、难度只从这里进**；`director.js` 的 `load(i)` 是这个关口还没放出来的人，刚排好的一波用十几秒慢慢加进来（`EASE`）。不够的从地图边缘 45 米的一圈补，一轮（两秒）补差额的两成。**抵账封顶（GD-085）**：墙外打死的记进 `debt`，`settle()` 每次最多抵派出人数的 `SEA.spare`（0.25）；每一轮把账压到 `spare × load(i)`，多出来的作废，所以间歇里打死的不会抵掉下一波。账到顶的口（`books.dry`）不再从边缘补人，直到排好新的一波（GD-048）。
- **下一波打哪，墙外就在哪变厚（GD-059）**：`S.ahead()` 给出 `{ gates, k }`，从一波的最后 15 秒起有值，k 从 0 匀速到 1，间歇和集结里是 1，首领前是 null。这些口按 `SEA.main` 倍算，正在打的那些同时退回 1 倍；同一个口既是这一波又是下一波的，保持 `SEA.main` 不动（GD-089）。走路来不及，所以 `lean()` 每轮把别处多出来的人的一半「挪」过去：总数和抵账不变，只在没有灯照到的格子里减和加，底层厚度以内的人不动。首领阶段也这样挪向正在派人的口。**白天局一律不挪**（GD-087，任何一个座位的 `cmd.day` 为真就算白天局）。夜里另有两条限制，写成 `sea.js` 里的 `SLOW`（每格每轮最多增减几成）和 `BACK`（离墙、离关口多少米以外），默认 0 = 不限制，等夜里录像给美术评审看过再定（GD-100）。`S.coming()` 的含义没变。
- **`gates[].hot` 在每个阶段都是同一个意思**：导演正往这个口派主力（GD-079）。首领阶段每次换口都重写，不再标整侧；首领从哪一侧来看 `L.GATES[stats.bossGate].side`。
- **换向太勤时**：换一次向就重开一轮，但上一轮没走完就不再重开，那一轮结束时整个清点一遍（TECH-056）。终局时 `field.finish()`、`S.sea.finish()` 把没算完的做完（TECH-048）。
- **间歇里墙外打死的不翻倍（GD-047）**：`field.lull` 是间歇的倍数，只乘在墙内的格子（`field.home`）上；`field.toll` 只剩灭灯的那一项。`field.take()` 把用掉的弹数记在 `field.spent`，`weapons.js` 用它扣，不再除以 `toll`。
- **开销**：格子按「轮到的先后」排成一条连续的表（`job`、`how`），一步顺着读；`field.js` 的 `go`、`share` 同理，找路 `spread()` 用固定的桶，不再每次新建数组。改之前之后逐位相同，改这几处循环要用同一个种子比一次。量法和数字见 CHANGELOG C-101。
- **记账**：导演要放 n 个人时先问 `sea.settle(i, n)`（扣掉抵账），放出来后 `sea.left(i, n)` 记成待扣，同样多的人从引道远端附近离开尸海。不取随机数。
- **网络**：协议号当时是 `last-street/13`（C-123 起是 14）。尸海按 16 米一块、每块 6 位、每步发二十分之一，平均每步约 20–35 字节；流向不发。页面用 `SeaWire` 摊回每一格。
- **电脑队友**：`bots.js` 的粗格（16 米）加上 `S.sea.coarse`，连枷和远程支援会挑墙外厚的地方。
- **画面**：`horde.js` 的 `walk` 是街道加尸海；一帧画多少人不变，街上的先画，尸海分剩下的、至少四成。画不下的由贴地的密度片表现（`swarm.js`，会动的头点），拉远时一片盖 2 格或 4 格，绘制次数不变。全图时墙外的红先做一次模糊，看不出引道的边线。
- **引道**：上海、东京的引道在 `bake.js` 里张成喇叭口（`FLARE`），能走的墙外格子上海 1,982 → 4,967、东京 2,294 → 5,799。第八街区不变。

- **寻路分几步算（C-132）**：`field.reroute()` 只记下请求，之后每步 `field.step()` 做 `PIECE` 格，第八街区约 3 步、上海 5 步、东京 6 步；算好的那一步 `flow`、`route`、`version` 一起换，`field.laid` 为真一次。没算好之前用旧的。中间又来新请求，只留最新的一个。按格数分段，不看时钟，所以同种子同结果。第一次、以及 `field.finish()`（给测试和工具）是一次算完。改了路立刻要读 `field.route` 的测试，先调 `finish()`。
- **寻路缓存（C-132）**：`Ways(most)` 是有上限的表，满了丢最久没用的那份，数组接着用。`navField` 64 份、`airField` 48 份、`ruin.js` 的 `ways` 96 份（`RULES.ways`）。
- **墙外引道**每个关口隔一步走一次、一次走两步的路（`field.turn`），省一半。

### 10.5 每张图自己的数（`constants.js` 的 `CITY`）

`flow` 总量，`by[]` 每一波的倍数，`gates[]` 每个外闸分多少，`wave`、`lull` 波次和间歇的秒数，`boss` 攻城兽强度，`way` 它从多远走来。只调这些，兵种和武器三张图一样。`node tools/balance.mjs 16 0.5 1 1 16 --city shanghai --brief`（普通 16 局 + 高手 16 局），`--foot` 只用步兵，`--set CITY.shanghai.flow=1.1` 试数。报告里有每层第一次破、失守、夺回的时间，和每分钟开着的比例。

### 10.6 图能做多大

同一份设计等比缩放，30 个电脑玩家、街上保持约一万四千只，800 步（一步 50 毫秒）；机器上同时有别的程序在跑。

| 图 | 边长 | 可走的格 | 规则每步 中位 / 平均 / 95% | 打包 | 重算流场 | 每步的包 平均 / 95% | 进场的全量包 |
|---|---|---|---|---|---|---|---|
| 第八街区 | 640 | 7,245 | 0.87 / 1.03 / 2.1 毫秒 | 0.43 | 4.5 毫秒 | 857 / 1,137 字节 | 8.5 KB |
| 上海 | 640 | 4,330 | 0.99 / 1.23 / 2.8 | 0.35 | 2.9 | 768 / 1,079 | 6.4 KB |
| 上海 | **960** | 9,191 | 1.04 / 1.44 / 2.9 | 0.48 | 6.6 | 795 / 1,078 | 9.5 KB |
| 上海 | 1280 | 15,228 | 1.57 / 2.17 / 5.0 | 0.70 | 17.5 | 896 / 1,159 | 12.5 KB |
| 东京 | 640 | 4,951 | 1.18 / 2.37 / 6.2 | 0.43 | 3.6 | 710 / 1,003 | 6.9 KB |
| 东京 | **960** | 10,023 | 1.25 / 1.63 / 3.5 | 0.56 | 7.3 | 787 / 1,081 | 10.1 KB |
| 东京 | 1280 | 16,557 | 1.78 / 2.42 / 5.4 | 0.80 | 15.6 | 914 / 1,227 | 13.1 KB |

**用 960**：平均每步在 2 毫秒以内，包不比第八街区大。1280 平均超过 2 毫秒，重算一次流场要 16–18 毫秒，而且从外闸走到塔的路会长到坦克跑不过来。

### 10.7 画面那边要改的（C-078 没有动 `src/game/`、`src/ruin/` 的画面）

**C-090 已改完**，做法：`src/game/city.js` 是 `main.js` 的第一行引入，读 `?city=` 并 `useCity()`；`L.free` 为真就是城市（路不沿坐标轴、三道线），为假是第八街区，画面逐像素不变。城市的地面、楼、工事线、门楼、连廊、江河都由 `city-world.js` 按 `layout` 建，屋顶设备、街面标线、楼间电缆在 `city-dress.js`，小地图在 `city-map.js`。白昼和月光的影子贴图在城市里只罩镜头附近（`shadow-area.js`，走 26 米挪一次），塌楼时只重画这一块。口子和配电箱合成几个蒙皮网格（`bank.js`）。第八街区的白昼在平板和低档也用 `shadow-area.js`（C-095，`day-scene.js` 里的 `dark.lean`），中、高档仍是整街区一张大图；它的静态网格由 `strips.js` 切条，见 ls-scene-design「静态街区怎么画才便宜」。

**楼不动，挡住小队的部分让开（C-163，验收单 C7；取代 C-114 的 `lower.js`，已删）**：全在 `look.js`，三张图同一套。

- `surface(…, { xray })` 三种：`true` 楼、塔、大字（1.6 米以上）；`'high'` 街上的东西（9 米以上；电缆从 3 米起，它垂得低，靠顶点色 alpha 为 0 认）；`'near'` 树冠（小队头顶 12 米内）。
- `XK` 沿视线落到街面，查街道图 `tWalk` 和离小队多远：45 米内全让，到 62 米渐隐，切口在 .47。墙和暗色体（`ghosts`）都用它，改一处就都改。外圈是方的（`FAR`），地址加 `?cut=round` 看圆的。
- 边用 `fwidth` 算覆盖率，交给 `alphaToCoverage`；不许按像素随机丢。不透明材质必须写 `diffuseColor.a=xCov`（城市里顶点 alpha 0 是「发光」），透明的写 `*=`。切口外约 0.3 米往暗色过渡（`xInk`）。
- `src/ruin/` 认三样，改名要同时改它：着色器里的原文 `if(uXr.w>0.&&`、网格名 `ghosts`、暗色体着色器里的 `void main(){`。
- 查：`node tools/house-check.mjs [目录]`（两张图、夜和昼）。`webkit-test.mjs` 里也跑同一个函数。楼的顶点着色器不许读小队位置和时间，不许挪顶点。

原来写死了 160 格 / 320 / 640 米的地方：`horde.js`（`N`、`ORG`、墙距图）、`crowd-sim.js`、`walker.js`、`swarm.js`、`sight-view.js`、`look.js`（`SEEN_AT`）、`gore.js`（`far`）、`nav.js`、`main.js`（`N`）、`world.js`（地面图、`BX/BZ` 的地块）。直接用方格名字的：`world.js`、`aim.js`、`arms.js`、`day-town.js`。镜头的边界、小地图、界面里的「10 个关口」和里层口子的提示也要按 `layout` 来。

### 10.8 检查

`node tools/city-check.mjs [城市]`（约 25 秒，含逐项证明第八街区布局没变）；`node tools/city-table.mjs` 出街宽、直线、开阔处、高低分布的实测表；`node tools/city-plan.mjs --v v2` 画俯视图到 `docs/play/draft/city/`。

**教学关**：第八街区默认就是教学、只在单机；地址 `teach=0` 走完整规则，`teach=1` 强制打开；页面先设 `window.LastStreetLesson = false` 也能关掉（测试空间用）。判断只有一处：`session.js` 的 `lessonFor(opt)`。步骤条是 `teach-line.js`。

**补给点的架子**：`layout.racks[i]` 是第 i 个补给点的架子相对中心的位置（东、南，米），只供画面用，不进联网校验。上海、东京写在 `tools/city-*.mjs` 每个补给点的 `rack` 里，由 city-make 生成。改 `actors.js` 里单位位置的平滑方式，要同时跑 `tools/depot-check.mjs`。
