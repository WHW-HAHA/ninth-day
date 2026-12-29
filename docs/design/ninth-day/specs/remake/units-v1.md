# 单位和动画效果 · 改造单 v1

2026-12-29。一次性 agent 写，只读审视，没开浏览器、没跑测试、没改任何别的文件。还没送美术评审和设计评审。

依据：`ART.md` 第 3、4、6、8、9、10、14、15 节；`STORY.md` 第 4 节；`REVIEW.md` A8、A9、B1、B3、B6；`nd-art`、`nd-human-units`、`nd-creatures`、`nd-logos`、`nd-fx-audio`；`PENDING.md` 27、54、56、57。

**阶段边界**：现在只做第八街区，它是教学关（C9），没有母版，只换颜色和光（PENDING 58）。所以本单把「换颜色、换光、删旧设定」和「新造型」分开：前者现在就能派，后者一律先出小样给用户点头。

## 0. 我看了什么，没看什么

**打开看过的图**
- 己方（`docs/art/sheets/`，c135）：`unit.anvil.cn` day / near / night；`unit.anvil.us` day；`unit.anvil.ru` day；`unit.rain.cn` near；`unit.rain.us` day；`unit.owl.cn` near；`unit.owl.ru` day；`unit.wick.cn` near / night；`unit.wick.ru` day；`unit.mule.cn` near；`unit.herd.cn` near；`unit.herd.us` day；`unit.drone` near。
- 敌人：`foe.walker` c135 day / night；`foe.brute` c138b near / night、v2-compare；`foe.spitter` c138b near / night；`foe.boss` c135 near / night；`foe.buffalo`、`foe.boar`、`foe.bear` c138b near；`foe.elephant` c138b near / night；`foe.packsh` c135 near。
- 物件：`prop.barricade` c138b near / night；`prop.relay` c135 near。
- 母版：东京 03、04、05、06。
- 动画和特效（`docs/play/draft/`）：`anim/` 六张全部；`weapons/` v21 的 cannon_night、salvo_night、strike_night、squad-gatling-3x_night、squad-rifle-3x_day，v23_crowd_night；`c131/` v1 的 jets_night_f3、guns_day_hit1、six_night_f3、thirty_night_f3、breach_night_f2、beam_night_ray（都是 after）；`c134/` v5-shanghai-night-six-before-after；`c136/` v6 night_close_12s；`c138/` v2_five_gate_night、v2_blood29_night；`c154/` v4 guns_edge 3-swap、5-landing；`c104/` compare-v1_kill-pop；`c099/` herd_shanghai_night_fire_v2；`c101/` emerge_brute_shanghai_day-v4；`c143/` pair_v2day_pc_zh_danger；`beasts-v2/` all-actions-v1、game-shanghai-night-siege-v1；`beasts-game/` ram_shanghai_night_v1；`ruin/` v5_night_fresh_near。

**没打开看的**（下面的结论不覆盖它们）
- 各素材的 `c135-black.jpg`（纯黑剪影）一张没看，所以「三联邦去掉颜色后靠轮廓分不分得开」没验证。
- `unit.wick.us`、`unit.owl.us`、`unit.rain.ru`、`unit.mule.us/ru`、`unit.herd.ru`、`foe.packtk`、`prop.roadblock` 的图。
- `c138b/` 里只有 `shots.json`，没有图。`guns/` 是录音，听不了。`crowd/`、`gore/`、`strike/`、`callin/`、`squad-boss/`、`c111/`、`c133/` 只列了文件名。
- **`anim/` 和 `weapons/` 拍的是第一版模型**（双管坦克、双涵道直升机，C-091 之前），只能看特效的做法，看不出现役单位动起来的样子。现役单位没有一张动作序列图。

**没量的**：一个三角形、一次绘制、一个字节都没量。下面的数字全部标「估」，或者抄自 `src/art/catalog.js` 的预算栏（那是预算，不是实测）。

## 1. 先改这四个通用件

| 序 | 通用件 | 在哪 | 一次修好什么 | 贵不贵 |
|---|---|---|---|---|
| 一 | **颜色表** | `src/art/tokens.js` | 载具上的红、蓝、黄块；队友的青；冷白的「天算」读数边；人类装备上发亮的红灯；偏红的余烬；黄黑落弹带。下面 2.1、2.2、3 里三十多行「改」有二十行靠它 | 便宜。三角形 ±0 |
| 二 | **涂装参数** | `assets/params/unit.*.json`（现役 19 个：六类 × 三套 18 个，加 `unit.drone.json`；另有 4 个退役的不动。改每个里的 `id`、`idDark`、`band`、`ident`、`strip`、`tail`） | 六类单位三套共 18 件一起换成「车身军绿或灰、条和编号白」。造型文件一行不用动，重新烘焙即可 | 便宜。三角形 ±0，模型包 ±1 KB（估） |
| 三 | **尸潮的两张颜色表** | `src/game/walker.js` 第 37 行 `DEAD`（夜）、`src/game/day.js` 第 33 行 `DAYDEAD`（昼）、`src/game/swarm.js` 的 `RED`（城外尸海） | 尸潮在灯下发黄、白天花花绿绿、城外一片红，三样一起压到近黑 | 便宜。三角形 ±0 |
| 四 | **特效等级表**（现在没有，要新建） | 新文件 `src/game/fx-level.js`；`src/game/cues.js`（震动的数字散写在第 29、32、50 行，爆炸大小在第 8 行的 `SIZE`）、`src/game/main.js`（第 123 到 134 行还有五个震动数字）和 `src/game/fx.js`（爆炸 `'s' / 'm' / 'l'`）改成查表 | 每种武器和事件登记是 L1 到 L5 哪一级，震动上限、火球寿命、烟柱、同屏个数都从表里取。「小东西做成大场面」以后查表就知道 | 中等。只加脚本约 1–2 KB（估） |

**颜色表要改的名字**（通用件一的全部内容）

| 名字 | 现在 | 改成 | 为什么 |
|---|---|---|---|
| 新增 `liveryWhite`、`liveryWhiteDark` | 没有 | 哑光的暖白和它的背光面（起点 `#cfcabb`、`#8f8c82`，估，进游戏再调） | `ART.md` 第 8 节：载具的条和编号一律白，不发亮 |
| 新增 `liveryGrey` | 没有 | 深灰 | 雪地白的车用（PENDING 57），现在用不到，先占名 |
| 新增 `uniformOlive`、`uniformOliveDark` | 没有（现成的 `hullOlive #4c5446` 可当起点） | 军绿两档 | 第 8 节：士兵一律军绿 |
| 新增 `logosRed`、`logosRedDim` | 没有 | `#e54030`、`#aa0f19`（`ART.md` 4.2 量的） | 第 6 节：黑色形体，一道竖直红光 |
| `arsIdCn/Us/Ru` 和三个 `…Dark` | 朱砂红、钴蓝、铬黄 | 名字留着，不再被任何参数引用；改完后由 art-check 确认没人用再删 | 第 14 节：载具上的蓝块去掉 |
| `arsStrip`、`airStrip` | 冷青发光条 | 不发光的深灰（或直接不画） | 第 4.1 节：人类的灯只有琥珀；第 15 节：什么都发光 |
| `mate`、`uiCyan` | `#19c3e6`、`#39cdea` | 骨白（和 `mateRing #beb7ab`、`uiInk #e9e2d0` 一族） | 第 14 节：队友圈换骨白 |
| `tailRed`、`navRed`、`relayOut`、`mastRed` | 发亮的红 | 琥珀，或不亮的暗色 | 第 4.1、15 节：人类的设施不装红灯，人类的灯只有琥珀 |
| `steleCold`、`shNSteleEdge`、`shNFarDot`、门户的 `cold` | 冷白 | 不再用于 LOGOS；兽背板和方碑改用 `logosRed` | 第 14 节：方碑带冷白边改成一道竖直红光 |
| `shNEmber`（`#ff3a12`）、`shNFireDeep` | 偏正红 | 橙黄一档 | `nd-fx-audio` 第 4 条：余烬偏橙黄，不烧成正红 |
| `callTape` | 警示黄 `#e0b622` | 工业橙（`#ee6204` 到 `#fb7514`） | 第 14 节：我们自己的炮，橙色细边。注意落弹带现在取的不是它，而是 `vehWarn`（`support-view.js` 第 19 行），G 那一件把它换过来 |
| `vehWarn`、`airWarn`、`infWarn` | 暗黄 `#9a7d18`（尾桨、桨轴上的黄黑条） | 先不动 | 闸门的警示条已定橙黑（PENDING 56）；载具上会动的部件要不要跟着换橙，是细节，记 `docs/DETAILS.md` |

`mastRed`、`shN…` 几个属于建筑和环境，不在本单范围，但在同一个文件里，交给改颜色表的那一件一起做，免得两个人改同一个文件。

## 2. 单位表

「留」= 不动；「改」= 现在就能做；「不用」= 这一阶段不进游戏；「新造型」= 先出小样给用户点头。

### 2.1 己方

代码键 `cn / us / ru` 不改名；对应关系沿用 `EXPANSION.md` 5.2：**`cn` = 亚洲联邦，`us` = 美洲联邦，`ru` = 欧洲联邦**。三套现役模型都是占位（`ls-unit-design` 开头），外形方向等用户（`nd-human-units`「还没定的」）。

| 单位 | 是什么 | 现在的样子（看的图） | 和主美、故事差在哪 | 结论 | 怎么改（改哪里） | skill |
|---|---|---|---|---|---|---|
| 铁砧 `anvil` 三套 | 主战坦克 | 车身深灰绿 / 灰 / 墨绿；亚洲版炮口两侧整块朱砂红加一道琥珀线，美洲版钴蓝块，欧洲版铬黄条；骨白三位数车号（anvil.cn day / near / night，us day，ru day） | 红、蓝、黄整块上了车（第 8、14 节）；条不是白的。大切面、硬边、大编号是对的 | **改**（颜色）；外形**新造型** | `assets/params/unit.anvil.*.json`：`id`、`idDark` 指回车身色，`band` 指 `liveryWhite`，`strip` 去掉，`tail` 改琥珀。重新烘焙 | nd-human-units |
| 连枷 `rain` 三套 | 火箭车 | 同上的红块（cn near）、蓝块（us day）；车头有冷青发光条 | 同上 | **改**（颜色）；外形**新造型** | `unit.rain.*.json`，同上 | nd-human-units |
| 游隼 `owl` 三套 | 武装直升机 | 短翼上红块（cn near）、铬黄的翼面和挂架（ru day）；背上骨白机号；尾桨处有黄黑条 | 同上。黄黑条在代码里只画在尾桨涵道、尾梁靠尾桨的一段和桨轴上（`owl-arsenal.js` 第 119、150、182 行），是会动的部件，可以留 | **改**（颜色）；外形**新造型** | `unit.owl.*.json` 的 `ident` 指回机身色；造型文件不动 | nd-human-units |
| 灯芯 `wick` 三套 | 步兵四人：机枪手、医疗兵、火箭筒手、无人机操作员 | 亚洲版灰青色军服、朱砂红肩甲（cn near / night）；欧洲版暗橄榄加铬黄肩条（ru day）；头盔比军服亮；脚下橙圈 | **不是军绿**，靠肩甲色块分联邦（第 8 节：一律军绿，看背包和武器认兵种）。四个人的背包和武器轮廓分得开，这是对的；头身比例不动 | **改**（颜色） | `unit.wick.*.json`：`armour`、`armourDark`、`medicPackCol` 指 `uniformOlive` 两档，`ident` 指回军服色，`strip` 去掉。头盔亮一档保留（夜里先看到头）。医疗兵背上的标记不评不改 | nd-human-units |
| 小队无人机 `unit.drone` | 每队头上一架 | 白壳、顶上一块橙（drone near） | 母版 03 的无人机是深灰；白壳和 LOGOS 的白、人类墙的白都挤 | **改**（颜色，小） | `assets/params/unit.drone.json`：`hull` 从 `gunPale` 改深灰；顶上的小橙块留（「这是我的」） | nd-human-units |
| 驮马 `mule` | 吉普 | 灰绿车身、红车顶、白箱子、车头和车门有骨白号（cn near） | 红车顶同上。三套共用一个临时形体（C-099） | **改**（颜色）；正式造型**新造型** | `unit.mule.*.json` 的 `id`、`idDark` | nd-human-units |
| 牧犬 `herd` | 步兵车 | 车尾两大块红（cn near）、蓝（us day），炮塔一道琥珀线 | 同上，临时形体 | **改**（颜色）；正式造型**新造型** | `unit.herd.*.json` | nd-human-units |
| 战机 | 呼叫的一对，飞过一秒多 | 近黑的三角翼剪影，尾部两点火（c131 jets_night_f3） | 代码里每套带一块识别色（`src/game/jets.js` 的 `LOOK` 第 3、4 项是 `arsId…`） | **改**（颜色） | `src/game/jets.js`：`LOOK` 的识别色改 `liveryWhite` 两档 | nd-human-units |
| 舰炮 | 只有炮弹和落点，没有模型 | 落点火球和烟（c131 guns_day_hit1） | 无 | **留**；军舰模型这一阶段**不用** | 无 | nd-human-units |
| 队伍色（自己橙、队友青、其他灰白） | 单位上的细带、脚环、名牌、小地图点 | 队友的名牌和下划线是青色（c099 herd_fire_v2 的「Flint」「Dune」）；脚环已偏骨白（c138 v2_five_gate） | 队友仍是青（第 14 节） | **改** | 颜色表 `mate`、`uiCyan`；写死的 `#39cdea` 和 `var(--cyan)`：`src/game/hud.js` 第 76、79、185、190 行，`src/game/city-map.js` 第 33、36 行（其中 79、185、36 是队友打的标记，一起换）；`RING.mate` 在 `src/game/actors.js` 第 41 行，白天那一档已是骨色，夜里那一档核对一遍 | nd-ui |
| 第一版四件（`unit.anvil`、`rain`、`wick`、`owl`） | 已退役，只在素材台 | 没看 | — | **不用**，留档 | 无 | — |

**现实型号名**：`src/art/catalog.js` 第 33、36 行的 `name`、`en`（99 式、M1A2、T-90M、PHL-16、M142、龙卷风-G、直-10、AH-64E、卡-52、QBZ-191 / PF-98、M4A1 / Carl Gustaf、AK-12 / RPG-7），还有「中系 / 美系 / 俄系」和「五〇改」；`src/art/make/anvil-*.js`、`rain-*.js` 文件头的注释；`EXPANSION.md` 5.2 的表。全部要换。换成什么见第 6 节「要用户定」第 1 条。

**没量的硬项**：`REVIEW.md` B3 写单位近处 ≤1,300 三角形，而登记表里铁砧、连枷、游隼、灯芯的预算是 1,491、1,483、1,364、1,306。实际是多少我没量，请技术评审量一次；超了就在统一设计时瘦，不在这次换色里动。

### 2.2 敌人

| 单位 | 故事里是什么 | 现在的样子（看的图） | 差在哪 | 结论 | 怎么改 | skill |
|---|---|---|---|---|---|---|
| 丧尸、奔袭者 | 转录体 | 白天能看出绿、褐、红的上衣（walker day）；夜里在灯下发黄（walker night）；成群时是一片灰蓝白（weapons v23_crowd_night，旧图） | 第 9、14 节：近黑的剪影，靠浅色路面衬出来；灯下不发黄 | **改** | `src/game/walker.js` 的 `DEAD` 和 `src/game/day.js` 的 `DAYDEAD` 压到 `#251e20` 一族，只留很小的深浅差 | nd-creatures |
| 城外尸海 | 同上，墙外的那一片 | 墙外整片暗红，夜里像发光的红地（c131 jets_night_f3、breach_night_f2；c134 v5 改后仍是红） | 第 5、9 节：墙外焦黑；红只给 LOGOS。这是全游戏面积最大的一块红 | **改**，出小样过美术评审 | `src/game/swarm.js` 的 `RED` 两档改成炭黑两档，疏密靠明暗说，不靠红 | nd-creatures |
| 巨汉 | 抄坏了的转录体 | 苍白的皮、粉红的手脚，驼背、长臂垂地（brute c138b near、v2-compare）；夜里在灯下是一团白（c138b night） | 轮廓独特，这是对的。白皮和「尸潮近黑」反着来，也和 LOGOS 管理单位的白挤 | **新造型**（用户早先同意重做，PENDING 8）；这之前**留** | 小样给两档：现在的苍白 / 压到比尸潮亮一档的深灰褐 | nd-creatures |
| 喷吐者 | 抄坏了的转录体 | 细长灰紫的身子，胸腹一只发亮的酸绿囊，红眼（spitter c138b near / night） | 酸绿的光不在第 4.1 节的颜色表里；第 15 节：什么都发光 | **新造型**（PENDING 8）；这之前**留** | 绿留不留见第 6 节第 3 条 | nd-creatures |
| 噬灯者 | 来历不定 | 近黑的巨兽，背上插满路灯杆，胸口橙色炉火（boss c135 near / night） | 琥珀和橙是人类的灯；它的炉火是全场最大的一块橙光。来历和用法都没定（`STORY.md` 第 4 节） | 第八街区**不用**（见第 6 节第 4 条）；重做是**新造型** | 不动 | nd-creatures |
| 犬群（上海、东京） | 试笔 | 断面露暗红，肩胛间一块黑板，板顶一道冷白，红眼（packsh near；all-actions） | 冷白读数边是旧设定「天算」（第 14 节） | **改**（只改板上的光） | `src/art/make/beast-kit.js` 第 48 行 `THREAD`、`FAINT` 和 `beast-dog.js` 第 37 行：板顶的横向冷白，换成板正面上段一道竖直的 `logosRed` 细线 | nd-logos（读 nd-creatures） |
| 水牛、野猪（冲阵兽） | 试笔 | 背上三块黑板，背脊切平处暗红，额前撞板（buffalo、boar c138b near） | 同上，只差板上的光 | **改**（同上） | 同一个 `beast-kit.js`，一处改完四种兽都换 | nd-logos |
| 象、熊（攻城兽） | 试笔 | 背上一座黑方碑，碑顶冷白边（elephant、bear c138b near；elephant night 里碑顶一道白很亮） | 同上。大小不动（第 14 节：街上的兽保留现在的大小） | **改**（同上） | 同上 | nd-logos |
| 城外巨兽 | 初稿 | 没有模型 | 第 9 节和母版 06 已有样子：黑色切面甲板、暗红筋肉、细长的腿、头上一道竖直红光 | 第八街区**不用**；以后是**新造型** | 对局里只做脚、影子和地上的红光（第 3 节末） | nd-creatures |
| 方碑 | LOGOS 的建筑 | 对局镜头里看不到；兽背上的板、远景的碑带冷白边 | 第 6 节：黑色，略微上收，顶端斜切，只有上段一道红光，必须落地 | 颜色**改**；上收和斜切是**新造型** | 远景的碑在 `src/game/vista.js`、`ash-map.js`，上海的在 `src/art/make/shanghai*.js`（上海先放着） | nd-logos |
| 预兆（`omen.js`） | 旧设定「天算」的三个迹象 | 没有图；读的代码 | 「落光」是一道冷白光柱（`omen.js` 第 27 行 `vec3(.66,.83,1.)`），冷白已不属于 LOGOS；「清点」在新故事里去掉了（`STORY.md` 第 11 节） | 落光**改**（先关），清点**不用**，复灯（琥珀）**留** | `src/game/omen.js`、`omen-light.js`：光柱强度置零，灯从失守处一盏盏灭保留；清点的数字不再显示。LOGOS 到场长什么样见第 6 节第 5 条 | nd-fx-audio |

**物件**（任务点名要看的两件，归 `nd-city`，不在本单的活里）

| 物件 | 现在 | 结论 |
|---|---|---|
| `prop.barricade` | 沙袋、白色隔离墩带橙色短条、废车、拒马、暖色泛光灯，三种破损状态；路面上两道很宽的黄黑条（c138b near / night） | 形和三态**留**。路面的黄黑条：闸门的警示条已定橙黑（PENDING 56，`ART.md` 第 5 节），等第八街区定了涂装色一起换。登记表备注它 215 KB、占模型包大半，重做时要瘦 |
| `prop.relay` | 灰箱子加一盏琥珀灯（c135 near） | **留**。断电时的红光（`relayOut`）随颜色表改成不亮或琥珀 |

## 3. 动画和特效表

等级按 `ART.md` 第 10 节。**现役单位没有动作序列图，凡是讲「动得好不好」的，一律写「要看录像」。**

| 项 | 现在怎样（依据） | 该是哪一级，对不对 | 结论 | 怎么改 | 贵不贵 |
|---|---|---|---|---|---|
| 移动（悬挂、履带、车轮、倾斜） | `unit-anim.js`：每帧按状态算绝对姿态 | — | 要看录像 | — | — |
| 步兵开火、枪口火焰 | 每人枪口一点小火光，细的曳光（weapons v21 squad-gatling、squad-rifle，旧图） | L1，静帧看是克制的 | **留**；节奏要看录像 | — | — |
| 弹道、曳光 | 细、暖色，自己的比队友亮一档；白天是骨白带墨边（`fx.js` 第 102 行） | L1，对 | **留** | — | — |
| 命中 | 落点小火星和一圈小环（v21 squad-gatling） | L1，对 | **留**；金属、地面、水有没有分开，静帧看不出，要看录像 | — | — |
| 坦克主炮 | 炮口一团亮白的光，一条细线打穿人群（v21 cannon_night） | L2。闪光只照亮炮口周围，没有刷白画面 | **留**；闪光多久灭要看录像 | — | — |
| 爆炸分层 | 闪光、橙黄的平涂火球带暗边、黑烟夹余烬、灰烟、地上焦痕，五段看得清（v21 salvo_night） | 做法对：平涂、硬边、分阶段 | **留** | — | — |
| 火箭齐射（连枷） | 六枚落地，六团大火球把整个路口盖满（c131 six_night_f3） | 该是 L2，静帧看像 L3。半径等于规则半径，不能缩 | **改**（轻） | 进等级表后，L2 的火球寿命和亮度降一档，早点让给烟；半径不动 | 便宜 |
| 烟 | 四种云形、受街灯照亮（`fx.js` 第 21、30 行）；大命中留一根黑烟柱，有同屏上限（第 192 行） | 对 | **留**；被不被风带走要看录像 | — | — |
| 火、余烬 | 残骸和地上有发红的裂纹状余烬（c136 v6 night_close、c101 emerge） | `nd-fx-audio` 第 4 条：偏橙黄，不烧成正红。现在偏红 | **改** | 颜色表 `shNEmber`、`shDEmber`、`shNFireDeep`。我看的两张都是上海；这几个名字在源码里搜不到直接引用（应是按城市拼名字取的），第八街区的余烬取哪个颜色我没查到，做 F 的人先查 `src/game/ash.js` | 便宜 |
| 冲击波 | 贴地的尘环（`fx.js` 第 32 行 `SHOCK`） | 对，不扭曲画面 | **留**；静帧里没认出来，要看录像 | — | — |
| 弹壳 | 留在地上的弹壳印（`marks.js`），全场一次绘制，有上限 | L1，对 | **留**；抛壳的动作要看录像 | — | — |
| 履带和车辙 | 履带后面甩起的尘或水（`unit-fx.js`）；地上不留车辙 | — | **留**。车辙不做（E4：看不清的不花） | — | — |
| 直升机桨 | 现役是真桨叶（owl.cn near）；桨下有气流环（`unit-fx.js` 的 `RING`） | — | 要看录像 | — | — |
| 换弹 | 界面上有「换弹匣」；动作在 `unit-anim.js` | L1 | 要看录像 | — | — |
| 倒下和救援 | 被救的人头上三道短竖线（`fx.js` 第 31 行 `HEAL`）；脚环显示血量（c138 v2） | L1 | 要看录像。`anim/down_and_respawn_seq` 是第一版模型，不能作数 | — | — |
| 丧尸走、跑、扑、倒 | 全在显卡上算（`walker.js`、`crowd-sim.js`） | — | 要看录像 | — | — |
| 受击、死亡 | 背后喷血，倒地后在地面图上印一块（`gore.js`） | 第 9 节：恐怖靠环境和尺度，不靠血腥 | 动作要看录像；颜色见下一行 | — | — |
| 血 | 关口前成片的红（c131 thirty_night_f3，这张早于 C-136）；C-136 以后变暗，仍是成片的暗红（c136 v6 night_close）；最重的情形整条街是红的（c138 v2_blood29） | 第 9 节，偏多。红的面积也和「红只给 LOGOS」争 | **改**，但先要用户定（第 6 节第 2 条） | `src/game/gore.js`：再压暗一档，给面积一个上限 | 便宜 |
| 尸潮倒伏 | 爆炸把半径内的身体掀飞（`fx.js` 第 223 行，`horde.js`） | 随武器的级别 | 要看录像 | — | — |
| 兽的冲撞 | 刨地、冲、刹住；攻城兽有撞、暴怒、人立（all-actions 的静态姿势分得清） | L2；攻城兽撞门 L3 | 姿势**留**；重量感要看录像 | — | — |
| 战机掠过 | 一对近黑剪影，沿一条 120 米的带子炸出一串火球（c131 jets_night_f3）；带子两边是很粗的黄线 | L3，一局里少见，对 | 火球**留**；带子**改** | 见「支援瞄准圈」 | 便宜 |
| 舰炮落弹 | 圈里几团火球和烟柱（c131 guns_day_hit1）；圈是一道粗黄线 | L2 到 L3，对 | 火球**留**；圈**改** | 同上 | 便宜 |
| 路障破坏 | 火和烟从缺口冲进来（`fx.js` 第 216 行）；震动是全游戏最大的，到 1.2（`main.js` 第 123 行） | L3，对 | **留**；震得晕不晕要看录像 | — | — |
| 楼塌 | 大块楼板堆在街上，有尘（ruin v5_night_fresh_near） | L3，对 | **留**；交接里写大块楼板没做完，过程要看录像 | — | — |
| 电断和来电 | 失守时一道冷白光柱，灯从那里往外灭；夺回时琥珀灯从路障往外亮（`omen.js`） | L5 的小样。冷白是旧设定 | 光柱**改**（先关），灯的灭和亮**留** | 见 2.2「预兆」 | 便宜 |
| 方碑出现 | 对局镜头里没有；远景带冷白边 | L5，只该在开场、每波开始、结算、全图、上帝视角 | 颜色**改**；怎么出现是**新造型** | 见 2.2「方碑」 | — |
| 镜头震动 | `src/game/cues.js`：自己开炮 0.46，霰弹 0.8，导弹 0.22，火箭车发射 0.2（第 29 行）；爆炸按大小，大的最多 0.95，中的最多 0.45，小的不震（第 32 行）；首领脚步 0.5（第 50 行）。`src/game/main.js` 第 123 到 134 行：关口被破最多 1.2，自己倒下 1.1，首领死 1，攻城兽出场 0.8，失守 0.5。步兵开火不震；玩家可以关 | L1 不震是对的。霰弹是 L2 的武器，0.8 比 L3 的大爆炸只差一点，偏大 | 要看录像；数字收进等级表 | 等级表里 L2 上限先写 0.5，看了录像再定 | 便宜 |
| 击杀数字 | 墨底、骨白数字、一道红线，大数目盖一方红印（c104 compare 的下两排） | 界面，合第 12 节 | **留**。红线要不要换成橙，记细节清单 | — | — |
| 黑处弹击杀数字（PENDING 25） | `kill-pop.js` 里没找到按明暗取舍的代码 | — | **没验证**做没做，请玩法那边查 | — | — |
| 支援瞄准圈、落弹带 | 很宽的黄黑带，一道横过整个画面（c154 v4 guns_edge 3-swap、5-landing） | 第 14 节：橙色细边，不铺满 | **改** | `src/game/support-view.js` 第 19、20 行：`YELLOW` 从 `vehWarn` 换成 `callTape`（橙），`TAPE.w` 收窄成细线，带子里那层黑底（`TAPE.fill`）去掉；最后几秒黑橙交替的倒计时保留。画带子的通用件在 `src/game/guides.js` | 便宜 |
| 喷吐者的酸 | 绿色的弹和一滩发亮的绿（c101 emerge 图里那一发） | L1 到 L2 | 随喷吐者定 | — | — |
| 手电和无人机的光柱 | 暖色细光柱，只画自己小队的（`beams.js`；c131 beam_night_ray） | 不扫过画面，对 | **留** | — | — |

## 4. 活的清单（8 件）

按「玩家第一眼看得见的程度」排。A 是前置，做完其他的才开。文件互不重叠；同一个 skill 的两件排队做，不同时开。三角形和下载量都是估的。

| # | 活 | skill | 能改的文件 | 要拍的验收图 | 三角形 / 下载 | 前置 |
|---|---|---|---|---|---|---|
| A | **颜色表一次改完**（第 1 节的那张表） | nd-art | `src/art/tokens.js` | 改前改后的色块对照一张；art-check 的结果 | ±0 / ±0 | 无 |
| B1 | **载具换涂装**：铁砧、连枷、游隼、驮马、牧犬三套，加战机 | nd-human-units | `assets/params/unit.anvil.*.json`、`unit.rain.*.json`、`unit.owl.*.json`、`unit.mule.*.json`、`unit.herd.*.json`；`src/game/jets.js`（第 22 行 `LOOK`） | 六类三套的 day、near、night、black 新一版；三套并排缩到 64 像素宽的黑剪影一张；30 人混战夜景一张（对 c131 thirty_night_f3）；iPad 尺寸一张 | ±0 / ±1 KB | A |
| C | **尸潮近黑，尸海去红** | nd-creatures | `src/game/walker.js`、`src/game/swarm.js`、`src/game/day.js`（只动 `DAYDEAD` 一行，别人可能正在改这个文件的光） | 小样：关口前近景、全图、iPad 三张，昼夜各一，前后并排；灯下一群的近景（对 walker night）；缩到 320 像素看还读不读得出疏密 | ±0 / ±0 | A |
| B2 | **步兵和无人机换军绿** | nd-human-units（B1 之后） | `assets/params/unit.wick.*.json`、`unit.drone.json` | 三套的 day、near、night、black；四个人在游戏镜头下认不认得出兵种的对照一张；iPad 尺寸一张 | ±0 / ±0 | A、B1 |
| G | **落弹圈改橙色细边，队友色改骨白** | nd-ui | `src/game/support-view.js`、`src/game/guides.js`、`src/game/hud.js`、`src/game/city-map.js`、`src/game/actors.js`（只动 `RING`） | 舰炮和战机的落点各五帧（对 c154 v4）；队友名牌和小地图近景；灰度图一张，看圈和街面还分不分得开；iPad 尺寸一张 | ±0 / ±0 | A |
| D | **兽背板的光**：冷白横边换成一道竖直红线 | nd-logos（读 nd-creatures） | `src/art/make/beast-kit.js`、`src/art/make/beast-dog.js` | 六种兽的 near 和 night 新一版；游戏镜头下攻城兽一张（对 beasts-v2 siege）；红线在游戏大小下是「一道细线」而不是一块红的放大图 | 每只 ±0 到 +8 / ±0 | A |
| E | **特效等级表**，顺手关掉冷白光柱和清点 | nd-fx-audio | 新建 `src/game/fx-level.js`；`src/game/cues.js`、`src/game/fx.js`、`src/game/omen.js`、`src/game/omen-light.js`；`src/game/main.js` 只把第 123 到 134 行的五个震动数字改成查表，别的不碰，交付时列出 | 每一级一段十秒录像（L1 步兵交火、L2 主炮和齐射、L3 空袭和破门）；三十人混战的压力场景一段，报特效的存活数、最高数、被挤掉的数、绘制次数；失守那一刻前后两帧 | ±0 / +1–2 KB | 无（不依赖 A） |
| F | **血和余烬压暗** | nd-fx-audio（E 之后） | `src/game/gore.js`、`src/game/ash.js`（血的颜色在 `gore.js` 哪一行、余烬的颜色是不是在 `ash.js`，我都没找到，开工先查） | 对 c136 v6 night_close 和 c138 v2_blood29 各拍一张前后并排；录像一段看血干得多快 | ±0 / ±0 | A；用户定了第 6 节第 2 条 |

每件都另交：游戏视角一张、近景一张、iPad 尺寸一张，和「最初怎么想、哪里不对、为什么改成这样」三五句。B1、B2、D 改完要排队重新烘焙（`node tools/heavy.mjs node tools/bake.mjs …`）。

**这一轮顺便补拍**（不算一件活，只读的 agent 可做）：现役六类单位各一组动作序列（移动、开火、受损、阵亡），丧尸走跑扑倒、兽的冲撞、楼塌、破门各一段录像。第 3 节里十几行「要看录像」等它。

## 5. 新造型：先出小样给用户点头，这一轮不派

| 东西 | 归谁 | 卡在哪 |
|---|---|---|
| 三个联邦的载具各自的外形方向 | nd-human-units | 等用户（`nd-human-units`「还没定的」） |
| 驮马、牧犬的正式造型 | nd-human-units | 现在是三套共用的临时形体 |
| 巨汉、喷吐者重做 | nd-creatures | 用户同意过重做（PENDING 8）；先给深浅两档的小样 |
| 噬灯者重做 | nd-creatures | 来历没定 |
| 城外巨兽（初稿）；对局里的脚、影子、地上的红光 | nd-creatures | 没有模型；第八街区不用 |
| 方碑的新形（上收、顶端斜切、落地） | nd-logos | 现在只改了光的颜色 |
| LOGOS 到场的那一刻（失守、断电时画面上出现什么） | nd-fx-audio | `nd-fx-audio`「还没定的」：等它的图，不许自己编 |

## 6. 要用户定的

1. **三套军械叫什么。** 现实型号名要全部换掉。推荐：兵种代号不变，后面只跟联邦，「铁砧 · 亚洲型 / 美洲型 / 欧洲型」，英文 Anvil · Asia pattern 这样；「五〇改」和所有型号不再出现。
2. **血留多少。** 现在打得凶时整条街是红的。推荐：颜色压到近黑的褐，面积设上限，远看只是一片更深的地面。这会动到以前通过的击杀反馈，所以先问。
3. **喷吐者的酸绿留不留。** 它是全游戏唯一的绿光，不在主美的颜色表里。推荐：留绿（玩家要认得出那一滩不能踩），但只有飞着的弹和地上那一滩亮，身上的囊不发光。
4. **第八街区出不出噬灯者、巨汉、喷吐者、兽。** 它是教学关，敌人种类要少。推荐：只留丧尸、奔袭者和巨汉一种，其余放到正式的城里。这是玩法的事，要过设计评审。
5. **失守的那一刻画面上出现什么。** 旧的冷白光柱要关。推荐：这一阶段只留「灯从那里一盏盏灭」，不加任何 LOGOS 的光；等 LOGOS 的图来了再做。
6. **去掉红、蓝、黄以后，三个联邦只靠轮廓和编号分。** 这是主美第 8 节写明的，这里只是提醒一句：改完后三套会比现在难分得多，黑剪影图我没看，B1 交付时要专门验。

## 7. 和 PENDING 27（单位能力表）的关系

特效等级表的键直接用规则里的武器名，以 `src/game/cues.js` 第 8 行 `SIZE` 表和第 29 行里出现的为准（我看到的有 `cannon`、`canister`、`missile`、`rocket`、`bazooka`、`gun`、`acid`、`stomp`、`gatling`、`rifle`、`pistol`、`mg`、`drone`；战机和舰炮的键名我没查到，由做 E 的人补）。能力表做出来以后，加一种新武器 = 能力表一行、等级表一行，两张表并排查。E 这一件不等 27，但键名不要自己另起。
