<!-- 技术 reviewer 2026-12-29 写，原文照存；处理见 docs/for-review/TRIAGE.md -->

# `src/game/main.js` 拆分方案（TECH-014）

写于 2026-12-29。依据是当时的工作目录（含未提交改动，main.js 共 271 行）。**行号会变，动手前按函数名重新对一遍。** 只读了代码，没有运行任何东西；标【推断】的是没验证的。

## 1. 结论
- 拆成 **13 个新文件**。`main.js` 只留两样：按顺序创建模块，和每帧的先后顺序，目标 120 行以内。
- 由**一个 agent 连续做 11 个小提交**，期间别人不碰 `main.js`。每一步都要从 `main.js` 里删东西，多人同时搬必撞。
- 动手前先补一个检查工具 `tools/main-same.mjs`（第 5 节）。现有检查各看一块，没有一条能证明整页行为没变。
- 为什么堵：最近 26 次改 `src/game` 的提交里，14 次碰了 `main.js`，是最多的。现在加一个功能要在里面改四五处：引入、创建、接线、每帧、重置。

## 2. 现在它管哪些事

| 行 | 内容 | 去处 |
|---|---|---|
| 3–50 | 引入。`./city.js` 必须最先 | 留 |
| 52–59 | 网址参数、小算式、档位、`stage`、`audio` | `run.js`，创建留 `main.js` |
| 62–72 | 夜和黎明的颜色、月光、阴影、`sky()` | `night.js` |
| 75 | 25 个左右的共享变量 | `run.js` |
| 76–83 | 给尸群的数组 `feed`、停着的车、`newHorde()` | `crowd-feed.js` |
| 86–94、106–113 | `Lamp`、`light()` | `lamps.js` |
| 95–105 | `applyWorld()`：前半是灯和路障，后半是尸群的路 | 前半 `lamps.js`，后半 `crowd-feed.js` |
| 115–141 | `inView`、`react()`：19 类事件变成画面和声音 | `news.js` |
| 143 | `reset()` | `match.js` |
| 145–153 | `conclude()`：结算页、天亮时尸群倒下 | `ending.js` |
| 156–183 | `frame()` | 顺序留 `main.js`，内容分到各文件 |
| 163–164、179 | 操作、发命令、接回座位、界面更新 | `controls.js` |
| 166–168、171、178 | 镜头、屋顶透视、暗角、受伤红边 | `lens.js` |
| 175 | 填 `feed` | `crowd-feed.js` |
| 186–195、198、263 | 换档、自动降档、显卡丢失后恢复、开局测速 | `quality.js` |
| 196–209 | 24 个左右的测试接口 `window.__*` | `probe.js` |
| 212–220 | 单位肖像（只有 `?faces` 用） | `portraits.js` |
| 224–229 | `settle()` | `boot.js` |
| 230–236 | `enter()`、`setBody()` | `match.js` |
| 238–242、244–249、264–265 | 开始页文字、昼夜开关、兵种卡、再来一局 | `front.js` |
| 243–270 | `boot()` 和主循环 | 加载放 `boot.js`，循环留 `main.js` |

## 3. 拆成什么

### 3.1 两个共用对象（`run.js`）
```
run  = { session, time, menu, finish, result, tier, mapHeld, snapNext, lightsDue, hold, storm }
game = { stage, scene, rig, audio, fx, world, actors, horde, hud, input, god, ruins, omen, vista, sunny, … }
```
- 两个对象在创建时就写全所有键，先填空值，以后**不许加新键**。形状固定，读写不分配对象。
- `run` 每帧会变，**每个键只许下表的文件写**。`game` 只在加载时填；例外是 `horde`，换档时重建，只由 `crowd-feed.js` 写。
- 现有模块的参数一律不改。`horde: () => horde` 只是换成 `() => game.horde`。

| `run` 的键 | 谁能写 |
|---|---|
| `time` | `main.js` |
| `session`、`menu` | `match.js`（菜单里的演示局由它提供函数，`boot.js` 调用） |
| `finish`、`result` | `ending.js`（`start`、`clear` 两个函数） |
| `tier` | `quality.js` |
| `mapHeld` | `controls.js` |
| `snapNext` | 设真：`match.js`、`quality.js`；设假：`lens.js` |
| `lightsDue` | `main.js`、`quality.js` |
| `hold` | `probe.js` |
| `storm` | `lamps.js`；`match.js` 开新局时经它的函数清零 |

只有一处用的不进 `run`，留在自己文件里：`seenTick`、`cellsDark`、`blindness`、`sentAt`、`started`、`wish`。

### 3.2 各文件的进和出

| 文件 | 进 | 出 |
|---|---|---|
| `run.js` | 网址 | `run`、`game`、`Q`、`DIRECT`、`forced`、`MINE`、`clamp`、`mix`、`soft`、`hash` |
| `night.js` | `scene`、`stage`、`rig` | `NIGHT`、`sky(day, gloom)`、`aim()`、`follow()`、`hemi`、`moon` |
| `lamps.js` | 对局状态、`world`、`omen`、`night` | `sync(s)`、`frame(s, dt)`、`reset()` |
| `crowd-feed.js` | 对局状态、`world`、`ruins` | `rebuild()`、`sync(s)`、`frame(s)`、`feed`、`fallAtDawn(s)` |
| `news.js` | 事件列表 | `react(s, list)`、`late`、`inView()`、`reset()` |
| `ending.js` | 输赢 | `conclude(kind, s)`、`clear()` |
| `controls.js` | `session`、`actors` | `build()`、`take(list, me)`、`input(s, own, u, ev, dt)`、`guides(dt)`、`hud(s, own)`、`reset()` |
| `lens.js` | `own`、`u`、`rig` | `follow(dt, s, own, u)` 返回画面中心、`eyes(dt, s, own, u)` |
| `quality.js` | `stage`、`crowd-feed` | `setTier()`、`governor`、`lost`、`probe()` |
| `match.js` | 名字、`openSession` | `enter(name)`、`reset()`、`demo()`、`setBody()` |
| `front.js` | 文字表 | `build()`、`button`、`again()` |
| `boot.js` | 以上全部 | `boot()` |
| `extras.js` | 见 3.3 | `hear`、`tick`、`reset`、`end` |
| `probe.js`、`portraits.js` | `run`、`game`、`frame` | `window.__*` 原名不变；肖像图 |

规矩：
- 新文件**不许引入 `main.js`**，彼此尽量不互引；要用别人就从 `game` 取。循环引入会在加载时报「还没初始化」。
- 顶层不碰页面、不建场景、不加样式，全部放进函数，由 `main.js`、`boot.js` 按原顺序调用。
- 单独引入新文件的测试，自己先引入 `./city.js`，否则会得到默认城市的地图。

### 3.3 以后加功能走 `extras.js`
一个很短的数组，每项可以带四个函数，没有的不写：
```
hear(list, s)   有事件的那一帧
tick(s)         每 0.5 秒一次
reset()         新的一局
end(kind, s)    结算时一次
```
用普通下标循环，不建新数组。加一个功能就是新建自己的文件，再在这里加一行，**不碰 `main.js`**。每帧都要跑的画面效果不走这里，仍要写进 `frame()`，因为先后顺序有讲究。

### 3.4 拆完三个人怎么分

| 人 | 文件 |
|---|---|
| 联网和开局 | `match.js`、`front.js`、`boot.js`、`session.js` |
| 画面 | `night.js`、`lamps.js`、`lens.js`、`crowd-feed.js`、`quality.js` |
| 操作、界面、演出 | `controls.js`、`news.js`、`ending.js`、`extras.js` |

下一个堵点是 `text.js`：同一批提交里被碰了 13 次。建议本方案做完后按「开始页、对局、结算、错误」分成四份，另立任务。

## 4. 不许变的先后顺序
搬完后把这一节原样写进 `main.js` 的注释。

**每帧**
1. 时间、规则推进、取事件。
2. 对局步数变了才做：`applyWorld` → `works.sync` → `actors.sync`。
3. `react`。**之后才取 `own` 和 `u`**，因为 `match` 事件会在里面重置。
4. 操作：`going` → `callin` → `strikes` → `works` → `holding` → 读输入 → 发命令 → 预测自己的位置；然后是接回座位。
5. 镜头 → `snapNext = false` → `vista`。
6. `actors` → `beasts` → 推车 → `sights` → 屋顶透视 → `cues` → `strikeView` → 三种指示线 → `omen` → **`light`** → `ruins` → `ash`。
7. 填 `feed` → `horde` → 雨和特效 → 暗角和红边 → 界面 → 白昼 → `area.follow` → 画。

**事件**：`cues.begin` 会清掉镜头震动，必须最先。`strikeView.event` → `beasts.event` → `cues.event` 谁先认领就到谁为止。

**加载**
- `createGlLost` 必须在特效和城市创建之前：它改了 three.js 的 `onUpload`，晚了就留不住城市的数据，显卡丢失后接不回来。
- `ruins`、`ash`、`omen`、`vista` 必须在 `createActors` 之前：它们要读城市三角形，之后就被放掉了。
- `createKillPops`、`createTakeover`、`createGlLost` 都往页头加样式，先后会影响谁盖谁，保持现在的次序。
- `enter()` 里先 `reset()` 再 `applyWorld()`。
- 主循环里先问降档，再画。

## 5. 怎样证明行为没变

### 5.1 缺的检查，先写：`tools/main-same.mjs`
用法：`node tools/heavy.mjs node tools/main-same.mjs <旧版/index.html> <新版/index.html>`

做法照抄 `tools/ruin-pair.mjs`，它已经会固定随机数和时钟。要多做的：
1. 把 `performance.now` 也固定成同一个假时钟；输入、接回座位、`beasts` 的节奏都读它。量耗时的地方因此全是 0，不比。
2. 夜、昼各一局，上海和第八街区各一次；档位用 `pad` 和 `high`。
3. 先走 600 帧，再用 `__sim().debug.ev()` 把 `react()` 的每种事件各发一次，每种之后走 30 帧。`match`、`net` 走不了规则，直接调 `news.react`。
4. 每 30 帧记一份摘要并逐项比：对局状态、`__info()`、镜头位置和高度、灯的亮度、`G.uXr`、暗角和红边、绘制次数、三角形、`body` 的类名、界面文字、声音调用的名字和次序。
5. 十个时刻比图。
6. 再走一遍：进菜单 → 进入 → 观战 → 回来 → 天亮 → 再来一局；和塔倒 → 再来一局。

**先拿旧版和它自己比，差异必须是 0**。不是 0 就说明还有没固定住的来源，找到为止，否则后面的比较没有意义。再做一个故意改坏的版本（比如调换 `omen` 和 `light`），必须报出来。

### 5.2 缺的检查，第二条：每帧分配多少内存
同一个工具加 `--heap`：浏览器带 `--enable-precise-memory-info` 和 `--expose-gc`，清一次内存，不画图走 600 帧，看多了多少字节，取五次的中位数。**新版不得高于旧版**，误差按旧版自比的波动算。

### 5.3 缺的检查，第三条：不开浏览器的 `tools/main-check.mjs`
- 按 3.1 的表查：`run.某键 =` 出现在不该写的文件里就失败。
- `main.js` 超过 120 行，或新文件里有超过 240 字的行，就失败。
- 新文件引入 `main.js`，或顶层出现 `document.`，就失败。

### 5.4 搬的顺序
每一步一个提交。每步都跑 `node build.mjs`、`main-check`（从第 2 步起）、`main-same`，再加表里那几条。全部经 `heavy.mjs` 排队。

| 步 | 做什么 | 另外要过的 | 大小 |
|---|---|---|---|
| 0 | 写 5.1、5.2，自比为 0，记下基线 | — | 中 |
| 1 | **只断行**，不搬不改名 | 压缩后的 `game.js` 应逐字节相同【推断：压缩会去掉换行和注释】 | 小 |
| 2 | 在 `main.js` 里把共享变量换成 `run`、`game`；写 5.3 | `controls-test`、`--heap` | 中 |
| 3 | 搬 `portraits.js`、`probe.js`、`front.js` | `art-sheet --faces`、`call-check`、`lab-check`、`sight-start` | 小 |
| 4 | 搬 `night.js`、`lamps.js`，**同一提交改 5 个工具**（见 5.5） | `art-check`、`webkit-test` | 中 |
| 5 | 搬 `crowd-feed.js` | `near-check`、`ruin-page` | 小 |
| 6 | 搬 `news.js`、`ending.js` | `audio-check --life`、`goto-check`、`hud-check` | 中 |
| 7 | 搬 `controls.js` | `controls-test`、`call-check`、`takeover-check`、`muzzle-check` | 中 |
| 8 | 搬 `lens.js` | `director-check`、`vista-check` | 小 |
| 9 | 搬 `quality.js` | `gl-lost-check` 全部六项 | 中，最容易出错 |
| 10 | 搬 `match.js`、`boot.js` | `gl-lost-check net`、`takeover-check`、`ruin-online`、`net-test` | 中 |
| 11 | 加 `extras.js`（空的），写 TECH 和 CLAUDE 的说明 | `release --try` | 小 |

- **搬的提交里不许顺手改逻辑、改名、优化**。发现错误先记下来，另开一条。
- 任何一步 `main-same` 不为 0：只退回这一步，不往下走。
- 第 11 步后单独量一次时间：`heavy.mjs --alone` 跑 `frame-time.mjs` 新旧两版轮流，以及 `pad-bench.mjs`。中位和 95 分位都不能比旧版差出它自比的波动。

### 5.5 会被搬坏的工具
- **`art-check`、`style-build`、`ruin-build`、`tokyo-build`** 从 `main.js` 的文字里找 `const NIGHT = {…}`。搬走后改路径到 `night.js`；写成 `export const NIGHT = {…}` 仍能匹配。
- **`beast-shots`** 在 `main.js` 末尾接一行，直接用里面的 `hemi`、`moon`、`actors` 等名字。改成从 `game` 取。
- **`weapon-lib`** 只换 5 个旧文件（含 `main.js`）来和旧版比。拆完后旧 `main.js` 配新模块会不可信，改成像 `weapon-melee` 那样用整棵旧代码打包。
- `src/art/view.js`、`cues.js`、`look.js`、`vista.js`、`world.js` 的注释提到 `main.js`，一起改。

## 6. 必须断开的长行
240 字以上共 66 行，搬的时候顺手断。**第 1 步就要断开的是超过 400 字的 27 行**，它们一行里挤着几件事，两个人改不同的事也会冲突：

| 行（字数） | 是什么 | 怎么断 |
|---|---|---|
| 209（1935） | 测试接口 | 一个接口一行 |
| 198（1195） | 显卡恢复 | `back()` 拆成有名字的几步 |
| 252、253、254（687、794、601） | 创建界面和接线 | 一个模块一行 |
| 124、121、120（733、573、487） | 灯亮、路障破、路障被打 | 一种事件一个函数 |
| 163（717） | 读输入、发命令、预测 | 分三段 |
| 143（618） | 重置 | 一个模块一行，**次序不变** |
| 65（614） | 月光 | 一项设置一行 |
| 215、217、218（516、573、447） | 肖像 | 按步断开 |
| 234（535） | 进入一局 | 一步一行 |
| 152（528） | 结算三个数 | 每个数一行，以后还要加行 |
| 175、178（518、507） | 填 `feed`；暗角和红边 | 一个量一行 |
| 168（503） | 镜头跟随 | 先算方向，再调用 |
| 63、83、109、149、204、208、251、263、267、268 | 其余 | 按语句断开 |

## 7. 性能
- 模块之间互相调用在打包后是同一个作用域里的函数，不会多一层加载。文件多不影响下载方式，体积预计只多几 KB【推断，第 2 步后看实际】。
- `run`、`game` 每帧只读写，不新建。各文件每帧的函数**直接收参数，不收临时对象**，也不返回新对象或新数组。
- 不要做「所有模块排成数组、每帧轮着调用」：顺序会看不见，这一页的顺序又很要紧。`extras` 不进每帧画面，所以可以。
- 现在每帧已有的几处小分配原样保留，搬完另开一条再减：`react()` 里的 `dist` 函数、`cues.frame({…})`、白昼的 `[actors.root]`、`Object.assign(actors.me, {…})`。

## 8. 规则批会碰到哪里
对照 `docs/design/plans/rules-batch.md`：

| 规则批 | 现在的位置 | 拆完只碰 |
|---|---|---|
| R3 去掉命令里的昼夜（4.1） | 163 行 `input.cmd.day`，`takeover.js` | `controls.js`、`takeover.js` |
| R3 一局一换昼夜、重载、先单机开打（4.1、4.2） | 232–242、265 行 | `match.js`、`front.js`、`session.js` |
| R4 清点数（5.1） | 122 行 `omen.tally`、152 行 `omen.page` | `ending.js`；公式在 `omen.js` |
| R4 档案收录 `seen-log.js`（5.2） | 原计划改 `main.js` 两行 | `extras.js` 一行 |
| R5 自动恢复开火（3.5） | 163 行附近 | `controls.js`、`hold.js`，要认代打状态 |
| R5 标记后果、「你的口子」（3.6） | 133、152 行 | `news.js`、`ending.js`、`extras.js` |
| R6 分工（6） | 157 行后的 `cues`、`actors` 调用不变 | 基本不碰 |
| R7 价格按联邦打折（7.3） | 248 行兵种卡 | `front.js`、`callin.js` |
| R8 选难度、结算写档名（8.3） | 开始页、152 行 | `front.js`、`match.js`、`ending.js` |

**插在哪里做**：规则批的「时段一」里，`main.js` 归联网 agent。两条路：
1. **推荐：先拆，再开 R3、R4。** 否则 R3、R4 的改动落在 232–268 行，正是最后要搬的地方，要搬两次。
2. 如果 R3 等不起：拆到第 9 步停住，等 R3、R4 合并后再做第 10、11 步。

R1、R2 不碰 `main.js`，可以和拆分同时做。

## 9. 前置条件和风险
- **前置**：尸海（C-101）、楼塌（C-111）、显卡恢复（C-122）、手机界面，以及 C-124 都合并并提交，`git status` 里 `src/game/main.js` 是干净的。
- **最容易出错**：第 9 步显卡恢复。它会自己调 `react()` 和 `frame()`，还会临时改 `gore.still`。
- **第二容易**：第 10 步加载顺序。错了不一定报错，可能只是显卡丢失后城市少一块，`main-same` 看不出来，只有 `gl-lost-check` 看得出。
- **三条新检查也查不到的**：真 iPad 的触摸和内存、真实网络断线、声音好不好听。发布前照旧人工看。
- **冻结期**：第 1 到 11 步期间，别人要改 `main.js` 的，写成一小段说明交给拆分的 agent 代接。

## 10. 需要用户定的
没有。这是内部整理，玩家看不出变化；如果看得出，就是做错了。
