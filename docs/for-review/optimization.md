# Review 指南 · 优化设计

管帧率、绘制开销、下载大小、规则耗时、联网流量、设备适配。先读 `README.md` 和 `STATUS.md`。路径都相对于 `E:\ninth-day\archive\review`。

## 硬要求

- **网页上不能卡顿。** 最低设备是 iPad mini（第 6 代，A15）：横屏平均 45 帧以上，不低于 30 帧。普通电脑 60 帧。
- **全世界的人都能进**：只用网页，双击 `index.html` 也能开（file://），所以打包成单个脚本，不用 module worker，不读本地文件。
- **设计风格第一、资源第二**：超预算时换一种更便宜的办法表达同一个风格，不许丢风格，也不许超预算。
- 每个房间 30 人，尸群上万。

## 预算（平板档是硬线）

| 项 | 高 | 中 | 平板 / 低 |
|---|---|---|---|
| 渲染像素 | ≤ 370 万 | ≤ 210 万 | ≤ 150 万 |
| 每帧绘制调用 | ≤ 160 | ≤ 130 | ≤ 100 |
| 镜头里的三角形 | ≤ 60 万 | ≤ 40 万 | ≤ 25 万 |
| 画出来的丧尸 | ≤ 36000 | ≤ 20000 | ≤ 9000 |
| 半透明粒子 | ≤ 1500 | ≤ 900 | ≤ 400 |
| 每帧脚本时间 | ≤ 4 毫秒 | ≤ 6 毫秒 | ≤ 10 毫秒 |
| 首次下载 | 2,048 KB 以内（全部档） | | |

完整的表在 `.claude/skills/ls-art-style/SKILL.md` 的「预算」一节；验收条目在 `docs/design/REVIEW.md` 的 B 部分；每座城的预算在 `docs/design/CITIES.md`。

### 平板档同屏份额（技术评审 TECH-060，2026-12-29；起点，不是实测）

规格单第八栏引用这张表。开工后用 `stage.census()` 数一次再定。各行加起来等于硬线，余量不许预支。

| 类别 | 绘制 | 三角形 | 另外的上限 |
|---|---|---|---|
| 城（建筑、地面、地标） | 30 | 10 万（整城仍不超过 14 万） | 每城 60 KB |
| 单位（30 个同屏） | 32 | 3 万 | 近 1,300、远 700 |
| 尸潮、兽、巨兽 | 10 | 9 万 | 画出不超过 9000 只 |
| 特效、碎块 | 8 | 1.5 万 | 粒子 400、曳光 96、烟柱 2（现有代码值） |
| 灯、天气、影子 | 6 | 0.5 万 | 影子一张 1024；电路不超过 128 |
| 世界里的标记 | 4 | 0.2 万 | — |
| 后处理 | 2 | — | 合成一遍，无泛光 |
| 余量 | 8 | 0.8 万 | 不许预支 |
| **合计** | **100** | **25 万** | |

还没有数、要先量出现状再定的：显卡毫秒、半透明覆盖层数、显存、界面每帧脚本、单帧最长停顿、每件下载增量。

## 按这个顺序读

| 顺序 | 文件 | 看什么 |
|---|---|---|
| 1 | `docs/design/TECH.md` 第 1–5 节 | 总体结构：规则、画面、联网三层怎么分 |
| 2 | `docs/design/TECH.md` 第 7–10 节 | 已交付模块的实际接口、门户、城市数据 |
| 3 | `.claude/skills/ls-art-style/SKILL.md` | 画质档、预算、省资源的画法 |
| 4 | `docs/design/EXPANSION.md` 第 11 节 | 扩展后的技术和资源打算（房间数、服务器） |
| 5 | `docs/CHANGELOG.md` 里的 C-095、C-081 第二轮、C-090 | 做过的几次压预算，各自量到的数字 |

## 关键做法和代码位置

| 做法 | 文件 |
|---|---|
| 尸群是密度场（4 米一格），规则不逐个模拟丧尸 | `src/sim/field.js` |
| 画面上的丧尸从密度场生成，实例化绘制，分远中近 | `src/game/horde.js`、`crowd-sim.js`、`swarm.js`、`walker.js` |
| 规则每秒 10 步、确定性，画面插值 | `src/sim/sim.js`、`src/game/session.js` |
| 画质档和设备判断 | `src/game/device.js`、`perf.js`、`main.js` 开头 |
| 城市合批、分块、远景 | `src/game/city-world.js`、`city-dress.js`、`strips.js`、`world.js`、`props.js` |
| 特效合批和对象池 | `src/game/fx-batch.js`、`fx.js`、`pool.js`、`gore.js` |
| 光：夜里用光图而不是实时灯 | `src/game/airlight.js`、`squad-light.js`、`omen-light.js`、`shadow-area.js` |
| 楼塌的碎块 | `src/ruin/`、`src/game/ruin.js`、`heaps.js` |
| 着色器启动时预编译 | `src/game/main.js` 里的 `compileAll` |
| 模型烘焙进一个包，头像小图 | `src/art/pack.js`、`baked.js`、`tools/bake.mjs` |
| 同步协议（当前 `last-street/11`）、房间 | `src/net/protocol.js`、`room.js`、`client.js`、`priors.js` |
| 服务器（本机 Node 版和 Cloudflare Worker 版，后者没部署过） | `server/node.mjs`、`server/worker.js` |
| 门户页按需加载军械和档案页 | `tools/portal-build.mjs`、`src/portal/dossier/` |
| 打包 | `build.mjs` |

## 怎么量

在 `E:\ninth-day\archive\review` 下。量帧必须用真显卡（工具已带参数），并且**一次只开一个浏览器**：用户正在这台机器上玩，而且并行会让数字失真。

```
node build.mjs                                   # 打包（产物在 docs/play/）
RATES=2 SECS=12 QUERY="tier=pad&city=shanghai" node tools/pad-bench.mjs   # 模拟 iPad mini（处理器放慢 2 倍）
node tools/game-bench.mjs                        # 各画质档的帧耗时、绘制数、三角形
node tools/ruin-bench.mjs                        # 楼塌时的开销
node tools/portal-bench.mjs                      # 门户页
node tools/netbench.mjs                          # 联网流量
node tools/art-check.mjs                         # 素材面数和首次下载大小
node tools/webkit-test.mjs                       # Safari 内核有没有着色器错误（要先设 PLAYWRIGHT_BROWSERS_PATH=E:/ninth-day/.tmp/pw）
```

页面参数：`tier=high|mid|pad|low`、`city=shanghai|tokyo|block8`、`time=day|night`、`t=<秒>` 跳到那一刻、`bots=1` 让电脑打、`perf=1` 显示计数。

## 主会话量到的数字

| 测的是什么 | 结果 | 版本 |
|---|---|---|
| 平板档，三座城 | 60 帧，脚本每帧约 3 毫秒，绘制 40–56 次，三角形 9–18 万 | 393df7f |
| 电脑高画质 1920×1080，集结时 | 62 帧，占 0.65–0.71 个处理器核 | 393df7f |
| 同上，第 4、6 波交战 | 62 帧，占 0.84 个核 | 393df7f |
| 首次下载 | 夜 2,002.7 KB、昼 2,032.4 KB（上限 2,048，只剩约 16 KB；技术评审 12-29 按 `art-check` 的算法数 `docs/play` 的现成文件，TECH-057）。旧数 1,761–1,787 KB 已过时 | b962405 之后 |

这些是在电脑上模拟的。当前版本（`SNAPSHOT.txt` 里的提交）的平板档**没有复测**。

## 值得重点看的问题

- 平板档有没有哪种情形会超预算：全城视角、Boss 波、多栋楼同时塌、30 人同时开火。
- 显卡侧的开销：半透明叠加、全屏效果、像素填充。目前只量过脚本时间和计数，没量过显卡时间。
- 有没有每帧分配内存、每帧重建几何体或贴图的地方。
- 首次下载还能不能再小，哪些可以推迟加载。
- 30 人满房时的规则耗时和每人流量；服务器一个进程能带多少房间。
- 低端手机和 Safari 上会坏的写法。
- 结构上有没有以后扩到六座城、每城多张图时撑不住的地方。

## 已经知道的问题（不用重复报）

- 真 iPad 只有用户 12-29 试过旧版，没量帧数；没有量过显卡时间和真实网络。
- 工厂页长产线在平板上 26 万到 31 万三角形，线是 25 万，有一次单帧 233 毫秒没查（D-114）；美洲坦克近档小件 28 个，上限 12（D-115）；声音合成载入时占住页面 21 到 25 毫秒（D-119）；第 8 波出现过一次 42 毫秒，没查。
- 全城视角（按 M 或滚轮拉到最远）在平板档绘制约 170–250 次，超预算。
- 试玩时偶发 0.3–0.5 秒停顿，时间花在显卡驱动一侧，位置随机。当时后台有三个 agent 各开着一个真显卡浏览器，原因没确定，等机器安静后复测。
- 档案页的像素上限是 160 万，验收单写的是 150 万。
- agent 报的数字（平衡通过率、门户大小等）主会话没有逐个复测，`docs/CHANGELOG.md` 里的数字多数是 agent 报的。
- `docs/design/TECH.md` 第 0 节有过时的话（写着「不是 git 仓库」），现在是 git，有一个私有远程。
- `src/main.js`、`src/district.js`、`src/night.js`、`src/city.js`、`src/units.js`、`src/builder.js`、`src/lite.js`、`src/styles.js` 和 `docs/style/`、`docs/district/` 是最早的美术风格样稿，不是游戏本体。
