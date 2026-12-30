# Review 指南 · 游戏设计

管玩法、规则、数值、平衡、操作、关卡结构、联网规则。先读 `README.md` 和 `STATUS.md`。路径都相对于 `E:\ninth-day\archive\review`。

## 这个游戏是什么

网页多人尸潮游戏。30 人守一座城，一局约 14 分钟，分若干波。开局人人是四人步兵小队，打出战功后呼叫坦克、火箭车、直升机和远程轰炸。城有多层防线，外层破了向内退守，也能把口子封回去。

## 用户最看重的（review 的标尺）

1. **手感要对**：鼠标指哪打哪、自己打死的要看得出来、武器符合常识（子弹被挡、爆炸范围内全死）。来源是 GDD 附录 C 里每节标题后引的用户原话。
2. **平衡**：只靠步兵赢不了，重装备靠战功限制（C.22、C.25）。
3. **设计、玩法适配、性能三样均衡**：`docs/design/REVIEW.md` 的 E 部分。
4. **多层防线要灵活**，不是固定三道（`CITIES.md` 0.5 节，GDD C.33）。
5. 新功能先进测试空间，用户点通过才算数（`CLAUDE.md`）。

## 按这个顺序读

| 顺序 | 文件 | 看什么 |
|---|---|---|
| 1 | `docs/design/GDD.md` 正文（前 113 行） | 一局怎么打、单位、敌人、平衡目标。**正文和附录冲突时以附录为准** |
| 2 | `docs/design/GDD.md` 附录 B | 弹药、补给、单位名额、加特林、加速跑 |
| 3 | `docs/design/GDD.md` 附录 C | 每节是用户的一条要求和对应规则。重点：C.14–C.23 开火，C.22 战功呼叫，C.25 尸潮强度，C.26 四人小队，C.27 楼塌，C.28 视野，C.30 轰炸，C.32 三种兽，C.33 重封和路障 |
| 4 | `docs/design/CITIES.md` 第 0 节 | 地图的硬约束、多层防线、城市形状怎么为玩法服务 |
| 5 | `docs/design/EXPANSION.md` 第 2–5、8、12 节 | 守城、战区、工厂三种参加方式，三个联邦的装备，成长，分期（大部分还没实现） |
| 6 | `.claude/skills/ls-combat/SKILL.md` | 操作、开火、弹道、击杀反馈的通用规则 |

## 规则在哪些代码里

规则是确定性的，每秒 10 步，和画面分开。

| 文件 | 内容 |
|---|---|
| `src/shared/constants.js` | **所有数值**：单位、武器、敌人、波次、战功价格 |
| `src/shared/layout.js`、`src/shared/city/` | 三张地图的布局、关口、防线、补给点 |
| `src/sim/sim.js` | 主循环、阶段、波次、胜负 |
| `src/sim/weapons.js` | 开火、弹道阻挡、爆炸、换弹 |
| `src/sim/units.js`、`supply.js`、`support.js` | 单位移动和技能、补给、战功呼叫和远程轰炸 |
| `src/sim/field.js`、`foes.js`、`beasts.js`、`director.js` | 尸群密度场、精英和 Boss、三种兽、出怪导演 |
| `src/sim/lines.js` | 多层防线、失守、重封、路障 |
| `src/sim/ruin.js`、`src/ruin/rules.js` | 楼塌的规则 |
| `src/sim/bots.js` | 电脑队友（平衡测试用的就是它） |
| `src/shared/sight.js` | 有光才有视野 |
| `src/net/protocol.js`、`room.js`，`server/` | 同步协议、房间、服务器 |
| `src/game/input.js`、`goto.js`、`callin.js` | 玩家操作怎么变成指令 |
| `src/lab/items.js` | 测试空间的项目清单：每项写了看什么 |

## 怎么自己验证

在 `E:\ninth-day\archive\review` 下（`node_modules` 已接好）：

```
node tools/sim-test.mjs          # 规则测试
node tools/net-test.mjs          # 联网测试
node tools/city-check.mjs        # 三张地图的布局检查
node tools/ruin-test.mjs         # 楼塌规则
node tools/balance.mjs 24 --city shanghai   # 电脑对打 24 局，看通过率（默认 4 线程，慢）
```

想亲手玩：双击 `play/lab.html`（测试空间，能选兵种、调丧尸数量和强度、单人）或 `play/portal.html`。

**请不要同时开多个浏览器或多线程跑平衡测试**，用户正在这台机器上玩。

## 值得重点看的问题

- 数值之间是否自洽：战功收入对价格、弹药量对补给点间距、各兵种的击杀效率。
- 30 人时是否有人无事可做，或者一种打法压倒其他。
- 多层防线、重封、路障是否真的给出「退守还是夺回」的选择。
- 四人小队的三个专长是否各有用处。
- 楼塌、视野、轰炸这些系统之间有没有互相打架。
- 规则里有没有和 GDD 写的不一致的地方。
- 新手前三分钟能不能明白该干什么。

## 已经知道的问题（不用重复报）

- 难度和通关率的目标有两份对不上，等用户定（`docs/PENDING.md` 168）；定之前不调平衡，C-320 量过问题在哪。
- 三个联邦的数值和 18 个技能代码都在，开关关着（`FED.live`、`SKILL.live`），对局里三家数值一样；欧洲六个技能只做来测，不定稿。
- 没有多人真人局；真 iPad 只有用户 12-29 试过旧版；没有正式部署。
- 「档案收录」里「第一次打死才收录」对局这边还没接。
- 战区只有设计；工厂页有坦克总装线，其他车先不做。
