# 末街（Last Street）· 项目规则

网页多人尸潮游戏：30 人守一个 400 米见方的街区，灯亮着的地方是我们的。three.js + esbuild，打包成单个脚本，双击就能玩。正式游戏在 `docs/game/index.html`，测试空间在 `docs/play/lab.html`。

在这个项目里干活的人（包括每个 agent）开工前读完本文件，再读和任务有关的 skill。

## 最优先事项（用户 12-29 定）

**阶段性整理，给 reviewer 一个干净的目录**（用户 12-29：新建了几个 agent 来 review 项目，「你现在以及以后要阶段性的整理和存放所有文件」）：每完成一个阶段（验收、提交、发布之后），主会话更新 `docs/for-review/STATUS.md`（什么已通过、什么已发布、什么正在做、什么暂停）和三份指南（`game-design.md`、`art-story.md`、`optimization.md`）里变了的路径和「已经知道的问题」，把新验收通过的图登记进 `docs/for-review/gallery.json`，然后运行 `node tools/review-snapshot.mjs <提交>` 刷新 `E:\last-street-review`。reviewer 只看那个目录；他们的发现写在 `docs/for-review/findings/`，主会话每个阶段开始前读一遍。新文件按类放好：设计文档进 `docs/design/`，验收图进 `docs/play/draft/<主题>/`（文件名带版本），临时文件只放 `.tmp/`，不在根目录和 `docs/` 下散放文件。

**验收**（用户 12-29：「所有材料的 review 要严格遵循我说过的所有设计和性能要求」）：每件交付物按 `docs/design/REVIEW.md` 逐条审，硬项不过就打回，不进 `docs/test/`。先过第 0 节「均衡」：设计、玩法适配度、性能三样都要及格，且不能互相拖累。用户提了新要求，当天加进那张单子。

**气氛：天算已经成神，末世感**（用户 12-29）。它不在场、精确、巨大、漠然、从上面来；冷白的天光对琥珀的地灯。但人不是必亡：失地可以夺回（复灯），绝望七分、希望三分。迹象清单见 `docs/design/STYLE.md` 0.4 节，开始页、开场、每波开始、结算四处必须有。

**基准（用户 12-29 最后改定，取代五成 / 三成 / 两成的比例）：五个来源严格按顺序，冲突时听排在前面的：新世纪福音战士 → 终结者 → 生化危机 → Dust Front RTS（《灰烬战争》）→ 战锤 40k。** 每个来源学什么、比例真实、恐怖强度、敌人六类，见 `docs/design/STYLE.md` 0.6 节，它优先于其他各节；天算文明的造型听 0.7 节。只学手法和原理，不抄名字、界面、符号、配色和造型。

1. **设计风格第一。** 街区、建筑、单位、敌人、特效、界面，都按 `docs/design/STYLE.md`（「公报与祷文」：重、有编号、写着大字、安静，灯是唯一的暖色并用电缆连着塔）。一张关掉界面的截图要让人认出这是末街。
2. **资源消耗第二，和风格一起考虑。** iPad mini 流畅是硬线。风格和资源冲突时，换一种更便宜的办法表达同一个风格；不许丢风格，也不许超预算。
3. 然后才是网页上的手感，最后是写实和细节。建模可以粗，设计不许粗。
4. 做任何看得见的东西之前先读 `STYLE.md`；交付前过它的 §10 四关（眯眼、盖住界面、剪影、数字）。

## 文档在哪

| 要知道什么 | 读哪里 |
|---|---|
| 世界观（2050 六城）、名词、文风、背景故事的文案、能取和不能取 EVA / 战锤 40k 的什么 | `docs/design/WORLD.md` |
| 门户（地球）、战局、守城 / 战区 / 工厂、三个联邦的装备和六类兵种、分期 | `docs/design/EXPANSION.md`（设计图 `docs/design/portal/sheet.html`） |
| **设计风格总纲**：五根柱子、造型词汇、屋顶和街面怎么画、电缆、军械改装套件、验收四关 | `docs/design/STYLE.md` |
| 三张图（第八街区训练、上海、东京）的布局、地标、预算，三种变异兽 | `docs/design/CITIES.md` |
| 玩法、数值、单位、关卡 | `docs/design/GDD.md`（附录 B、C 覆盖正文里冲突的内容） |
| 程序结构、同步协议、接口 | `docs/design/TECH.md` |
| 整体美术风格、光、颜色、画质档 | `.claude/skills/ls-art-style/SKILL.md` |
| 操作、开火、弹道阻挡、击杀反馈的通用规则 | `.claude/skills/ls-combat/SKILL.md` |
| 单位和敌人怎么设计 | `.claude/skills/ls-unit-design/SKILL.md` |
| 街区、建筑、地标、破坏 | `.claude/skills/ls-scene-design/SKILL.md` |
| 界面、触屏、小地图、卡片 | `.claude/skills/ls-ui-design/SKILL.md` |
| 门户页（地球、城市卡、训练入口、档案）的样子、文案、检查 | `.claude/skills/ls-portal/SKILL.md` |
| 弹道、爆炸、音效 | `.claude/skills/ls-fx-audio/SKILL.md` |
| 素材怎么登记、调、烘焙、验收 | `.claude/skills/ls-assets/SKILL.md` |
| 做过什么、改过什么 | `docs/CHANGELOG.md` |
| 给 reviewer 的入口、状态表、三份指南（游戏设计 / 美术和故事 / 优化） | `docs/for-review/README.md` |

## 硬性要求

1. **不能卡顿。** 最低设备是 **iPad mini**（按第 6 代、A15 处理器算）：横屏，平均 45 帧以上，不低于 30 帧。普通电脑 60 帧。预算见 `ls-art-style` 的「预算」一节。任何改动不能让这条变差；变差了要在交付报告里写出数字。
2. **名字、界面、素材是我们自己的。** 兵种代号（铁砧、灯芯……）原创；车辆也全部用自己的代号，不用现实型号名（用户 12-29 同意，统一设计时换；之前的占位名暂留），不用厂商商标、国徽、军徽。不用参考视频和别的作品（包括 EVA、战锤 40k）里的名字、标志、造型，不照搬它们的界面。清单在 `ls-unit-design` 和 `WORLD.md`「基调」。
3. **不部署、不碰任何账号。** 联网只在本机验证，上线要用户点头。
4. **资源放 E 盘。** 浏览器、缓存、下载的东西都不要落到 C 盘（Playwright 浏览器装在 `E:\last-street\.tmp\pw`，用环境变量 `PLAYWRIGHT_BROWSERS_PATH`）。
5. `docs/review/` 里有参考视频的画面，只在本机看，不发布、不进版本库。

## 改动要能追踪

- **每完成一项改动，在 `docs/CHANGELOG.md` 最上面加一条**（格式见该文件开头）。没写记录的改动不算交付。
- **通用的规则和功能要写进 skill 或项目文件**（用户 12-28 要求）。凡是以后做别的单位、武器、界面、场景也用得上的，交付前写进对应的 `ls-*` skill；玩法数值和一次性的决定写 GDD；程序接口写 `docs/design/TECH.md`；做事的规矩写本文件。没有合适的 skill 就新建一个，并加进上面的表。只写在聊天或交付报告里的不算。
- **新要求推翻旧规则时，改掉旧的那一句**，不要只在后面追加，否则两处互相矛盾。
- 版本库是本地 git（没有远程）。**agent 不提交**，由主会话验收后提交，提交说明里带记录编号。不要 `git reset`、`git checkout --`、`git stash`、`git clean`：别人正在同一个目录里改文件。
- **等用户点头的事一直列着**（用户 12-29）：统一记在 `docs/PENDING.md`，主会话每次回复用户都在末尾按重要性列出还没定的，编号固定不重排。agent 发现要用户定的事，写进交付报告，由主会话收进去。
- **徽章、联邦标记和旗帜由用户自己设计**（用户 12-29：「徽章和旗帜的设计工作都停掉」）：不出方案、不改形状、不加新位置、不评审。现有的当占位。
- **创作素材全部保留**（用户 12-29：「创作素材都保留，我们后面需要生成制作心路历程的视频」）：过程图、对比图、录像、试听、草稿页、被否掉的版本都不删、不覆盖，新一版用新文件名。主会话每验收一件就运行 `node tools/keep-making.mjs`，把它们复制到 `E:\last-street-making`（只增不删，不进版本库）。清理 `.tmp` 之前必须先跑它。每份交付报告写三五句「最初怎么想、哪里不对、为什么改成这样」，并指出最能说明变化的前后两张图。
- 临时文件放 `.tmp/`，截图放 `docs/play/draft/<主题>/` 或 `docs/art/sheets/`，旧图不覆盖（文件名带版本）。

## 先进测试空间，通过了才进正式游戏（用户 12-28 要求）

1. `node build.mjs` 只更新 `docs/play/`（开发版和测试空间 `lab.html`），**不会**动正式游戏。
2. 每个看得见、摸得着的新功能，交付时在 `src/lab/items.js` 加一行：标题、看什么、怎么摆场景。做完并经主会话验收后才把 `ready` 改成 `true`；返工后把 `v` 加一，用户以前的判断就作废重测。
3. 用户用的是**固定的测试空间 `docs/test/lab.html`**：主会话验收后运行 `node tools/release.mjs <提交> --lab` 更新它，agent 做到一半的东西不会出现在里面。`docs/play/lab.html` 是开发用的。用户点「通过 / 不行」，点「复制结果」发回来。**通过的从 `src/lab/items.js` 删掉**（用户 12-28），结论记在 CHANGELOG。
4. 用户通过的，由主会话提交并运行 `node tools/release.mjs <提交编号>` 放进 `docs/game/`。它只从提交打包，不拿工作目录里的半成品；夜战、白昼有一个打不开就不发布。**agent 不运行它，也不手改 `docs/game/`。**
5. 测试空间用的就是游戏本身的代码，只从外面控制（`src/lab/ground.js`）。它依赖 `sim.debug` 上的 `refit`、`hurt`、`hitGate`、`field.step`、`field.take`、`field.haste`、`field.shut`，改名要同时改它，并跑 `node tools/lab-check.mjs`。

## 多个 agent 同时干活

- 每个任务会写明**你能改哪些文件**。别的文件只读；必须动时，改动要小，并在交付报告里列出。
- 用精确替换改文件，不要整文件重写别人的文件，不要重排格式。改之前重新读一遍要改的那一段，别人可能刚改过。
- `node build.mjs` 会把所有人的源码一起打包。别人的半成品让打包失败时，等一两分钟再试，不要去「修」别人的文件。
- **处理器占用不超过 90%**（用户 12-29）。测试、打包、开浏览器、批量计算，一律排队跑（先到先得；一次占位不超过 5 分钟，长的拆成几段，到 10 分钟会被工具停掉，退出码 76；**不许写「占住一个位置等活」的程序**；`.tmp/heavy/first.txt` 里点名的先跑，由主会话定）：`node tools/heavy.mjs <命令>`；量性能用 `node tools/heavy.mjs --alone <命令>`，它会等别人都停下再跑。一次只排一件，不要自己并行几件；命令的超时给到 10 分钟。退出码 75 是没排上、没有跑，过会儿再试，不算测试失败。读文件、搜索、改文件不用排。主会话派新 agent 前用 `node tools/heavy.mjs --status` 看，低于 85% 才派。
- **先做完，再开新的**（用户 12-29：「不要再发生这种 所有工作都排着 但是什么都没完成的情况了」）。要用测试或浏览器的 agent 同时最多 8 个；一件活按 1 小时内能交付来切。agent 只跑和自己改动有关的检查，一项最多排一次队；**整套测试由主会话合并后统一跑，一项不少**。改完、自查过就交回，把没跑的写清楚，不要为了等一个测试位置不交。
- 机器上同时有别的 agent 在跑，**帧时间的绝对值会偏慢且不稳**。性能结论以相对比较（同一时刻前后各测三次）和计数（绘制调用、三角形、像素、内存）为准。

## 常用命令（在 `E:\last-street` 下）

```
node build.mjs                      # 打包全部页面
node tools/lab-check.mjs            # 测试空间的操作测试
node tools/call-check.mjs           # 战功呼叫、下车、开始页（--shots 出图，VER=v3 换文件名）
node tools/release.mjs <提交> --try  # 试打正式版；去掉 --try 就是发布（只由主会话做）
node tools/sim-test.mjs             # 游戏逻辑测试
node tools/net-test.mjs             # 联网测试
node tools/balance.mjs 40 --city shanghai --append .tmp/x.jsonl   # 电脑对打统计；断了或到 9 分钟（退出码 3）再跑同一条就接着跑，--vs 同种子对比两组规则，--help 看全部；改完工具跑 balance-test.mjs
node tools/controls-test.mjs        # 操作测试
node tools/director-check.mjs       # 上帝视角的镜头晕不晕（--quick 每城一局）
node tools/play.mjs <脚本>          # 用真实显卡的浏览器跑一段脚本（截图、测帧）
node tools/game-bench.mjs           # 各画质档帧时间
node tools/pad-bench.mjs            # 模拟 iPad mini 测帧（处理器降速 2、4 倍）
node tools/webkit-test.mjs          # Safari 内核里有没有脚本和着色器错误
node tools/serve.mjs                # 局域网里给真 iPad 打开单机版，Ctrl+C 停
node server/node.mjs                # 本机联网服务器
```

截图和测帧必须用真实显卡（`tools/play.mjs` 已带好参数），不能用软件渲染。

## 分工

- 主会话（Fable）负责设计和审美：定规则、看图验收、要求返工。
- 引擎、渲染、联网这类活派给 Opus agent；每个任务开新的 agent，靠文档交接。
- 交付时给主会话**图**（游戏视角一张、近景一张、iPad 尺寸一张）和**数字**，并老实写出没测到的东西。
