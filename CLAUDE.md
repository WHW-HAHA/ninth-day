# 第九日｜THE NINTH DAY · 项目规则

旧名「末街 / Last Street」；主文件夹是 `E:\ninth-day`（旧名 `E:\last-street`，用户 12-30 让改）。附属文件夹都在 `E:\ninth-day\archive\`：`making` 制作素材、`ref` 参考图、`review` 评审副本、`upload` 上传包，只在本机，不进版本库；**E 盘根目录不再为本项目建新文件夹**。游戏里和代码里的旧名等统一换。

网页多人尸潮游戏：30 人守一个 400 米见方的街区，灯亮着的地方是我们的。three.js + esbuild，打包成单个脚本，双击就能玩。正式游戏在 `docs/game/index.html`，测试空间在 `docs/play/lab.html`。

在这个项目里干活的人（包括每个 agent）开工前读完本文件，再读和任务有关的 skill。

## 一、用户的宏要求（只用于第九日）

用户定，Claude 不擅自增删改；和别的文件冲突时，以这里为准。**收到用户的每条消息、每份 agent 交付，先读这一节再动手。**（2026-12-30 用户让压缩；原文在 `docs/design/ninth-day/archive/macro-full-2026-12-30.md`。）

1. **美术和美术评审一起迭代。** 新做的、改过的、接进游戏的都送审成品图。除第 13 条的小样外，不拿半成品问用户。**样子由用户在审查页审，不派美术评审 agent；用户说自己不在、让 agent 审时才派**（用户 12-30）。性能和玩法照旧由技术评审、设计评审看。
2. **玩法和设计评审一起做。** 动手前审方案，做完审结果。
3. **满负荷并行，主会话调度。** 一次一个阶段目标，功能数不限；不同时改相同的文件，每个 skill 同时只有一个 agent；不许锁死或无限等待。收到交付当次派下一件，没有空文件就派只读的活。测试和浏览器按机器余量开，性能单独测。
4. **处理器不超过 90%，优先于第 3 条。** 派之前先量：低于 70% 不限人数；70% 到 85% 按第 5 条限人数；85% 以上不派；超过 90% 让测试排队。
5. **先做完，再开新的，优先于第 3 条。**
   - 限人数时：用测试或浏览器的最多 4 个，只读的另算最多 4 个。
   - 一件活 1 小时内能交付，大的拆开；到点没交当次去查：收尾、拆小或停掉。
   - agent 只跑和自己有关的检查；整套由主会话合并后统一跑，一项不少。
   - 交了当次验收，攒够 3 件就合并。
   - 每小时查一次：交付为 0 或一半以上在等，就停派、收尾、告诉用户。
6. **返工最多一版，只改确实不行的。** 细节记进 `docs/DETAILS.md` 攒着给用户审，不为细节派 agent。
7. **先改通用组件，模块化编程。** 不在各处单独打补丁。
8. **用户的每条输入，先判断要不要改配置、skill、评审或文档**，该改的当次改。
9. **开发素材都保留，用于之后 post。** 新一版用新文件名。
10. **主页面精细建模（可用本机 Blender），游戏内按性能用低面数。**
11. **没把握的造型先看参考再建模。** EVA 优先（四部剧场版不限年份），其他作品只收 2018 年之后的；规矩在 `docs/design/ninth-day/ref/collect-plan-v1.md`。
12. **按工作难度选 agent 的种类和思考强度**，不浪费 token。对照表在 `docs/design/ninth-day/PROCESS.md`「模型和强度」。
13. **省 token。**
    - **评审攒着审**：同类攒 3 件，一次看完，每件照样审。后面没有同类的要来了，就不再等。
    - **先出便宜的小样**：新城、新造型、新界面、新规则先出灰模或一张图，过了评审、用户点头，再精做。
    - **agent 少走步**：互不依赖的命令并成一步，几张图拼成一张看；一件活约 60 步还没完就收尾交接。写进每份任务书。
    - **主会话少走步**：差不多同时交的几件攒在一起验收、派下一件，中间不查进度（优先于第 3、5 条的「当次」；到点没交的照旧去查，用户的答复照旧马上处理）。
    - **主对话早点换新**：一批活交完、没有 agent 在跑时，更新好 `docs/HANDOVER.md`，提醒用户压缩或开新对话。

**边界**：
- 返工一版后还不行，写清分歧，列进 `docs/PENDING.md` 请用户定。
- **用户不在时不等点头**：会挡住后面开发的事，过了评审就按推荐做，在 `docs/PENDING.md` 标「先做了，待审」，单独提交、留改前的图，能单独退回。优先于上面的「用户点头」。
- 评审的意见不等于用户同意。上传、发布正式版、花钱，一律先问用户。

**每份交付处理完自查**：送审或攒进待审了吗？返工派了吗？空出来的文件派出去了吗？有「没有」就先补上再回复。

**开工前和每次压缩后**：先读 `docs/HANDOVER.md`、`docs/design/REVIEW.md`、`docs/PENDING.md`。派 agent 时写上本文件和 `REVIEW.md` 的路径。

## 最优先事项（用户 12-29 定）

**阶段性整理，给 reviewer 一个干净的目录**（用户 12-29：新建了几个 agent 来 review 项目，「你现在以及以后要阶段性的整理和存放所有文件」）：每完成一个阶段（验收、提交、发布之后），主会话更新 `docs/for-review/STATUS.md`（什么已通过、什么已发布、什么正在做、什么暂停）和三份指南（`game-design.md`、`art-story.md`、`optimization.md`）里变了的路径和「已经知道的问题」，把新验收通过的图登记进 `docs/for-review/gallery.json`，然后运行 `node tools/review-snapshot.mjs <提交>` 刷新 `E:\ninth-day\archive\review`。reviewer 只看那个目录；他们的发现写在 `docs/for-review/findings/`，主会话每个阶段开始前读一遍。新文件按类放好：设计文档进 `docs/design/`，验收图进 `docs/play/draft/<主题>/`（文件名带版本），临时文件只放 `.tmp/`，不在根目录和 `docs/` 下散放文件。

**验收**（用户 12-29：「所有材料的 review 要严格遵循我说过的所有设计和性能要求」）：每件交付物按 `docs/design/REVIEW.md` 逐条审，硬项不过就打回，不进 `docs/test/`。先过第 0 节「均衡」：设计、玩法适配度、性能三样都要及格，且不能互相拖累。用户提了新要求，当天加进那张单子。

**现在的目标**（用户 12-30 让改）：把我方单位的技能、战斗中的升级和三个联邦的平衡做好：三家各有专长，每种单位都有用，难度合适。坦克和火箭车的改件位置、技能由用户设计，来之前不出灰模、不写升级规则。第八街区（只是教学关，不要太复杂）、主界面、现有单位和动画的重做大部分已完成，只收尾。先不做新地图，上海和东京两张旧图放着，东京新图等用户说开始。进度在 `docs/BOARD.md`。

**样子只听主美术设计**（用户 12-29：「这个就是我们的主美」）：`docs/design/ninth-day/ART.md`。做任何看得见或听得见的东西之前先读它，再读 `nd-art` 和对应部门的 skill。故事听 `docs/design/ninth-day/STORY.md`。旧的 `STYLE.md`、`WORLD.md` 和五个旧风格 skill（`ls-art-style`、`ls-scene-design`、`ls-unit-design`、`ls-ui-design`、`ls-portal`）里讲样子的部分作废，只留做法、预算和检查命令。

**参考的顺序**（用户 12-29）：新世纪福音战士 → 终结者 → 生化危机 → Dust Front RTS（《灰烬战争》）→ 战锤 40k，冲突时听排在前面的。只学手法和原理，不抄名字、界面、符号、配色和造型。细则在 `ART.md` 第 2 节。

1. **设计风格第一。** 一张关掉界面的截图要让人认出这是第九日（`ART.md` 第 3 节末：对局镜头里靠什么认）。
2. **资源消耗第二，和风格一起考虑。** iPad mini 流畅是硬线。风格和资源冲突时，换一种更便宜的办法表达同一个风格；不许丢风格，也不许超预算。
3. 然后才是网页上的手感，最后是写实和细节。建模可以粗，设计不许粗。
4. **主页面和游戏用两套模型**（宏第 10 条）：主页面的精细模型用 Blender（`C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`，命令行 `-b -P 脚本`），源文件和脚本放 `src/portal/make/`，进网页前烘成图或压缩模型，不许拖慢主页打开；游戏里的同一样东西是它的低面数版本，轮廓和标识一致。
5. 交付前过验收单 `docs/design/REVIEW.md`；美术另过 `ART.md` 第 16 节的六个维度。

## 文档在哪

| 要知道什么 | 读哪里 |
|---|---|
| **第九日的主美术设计**（用户确认，和下面的旧文件冲突时听它的） | `docs/design/ninth-day/ART.md` |
| **第九日的故事**、名词、文案口吻 | `docs/design/ninth-day/STORY.md` |
| **开发流程**：阶段目标、六步、任务书、交付报告、「改造」的轻流程 | `docs/design/ninth-day/PROCESS.md` |
| 进度板、谁占着哪些文件、效率表 | `docs/BOARD.md` |
| 等用户定的事；用户已经定的；攒着给用户审的细节 | `docs/PENDING.md`；`docs/design/ninth-day/archive/pending-decided-2026-12-30.md`；`docs/DETAILS.md` |
| **第九日的十一个美术 skill**：总规和规格单、城市总体设计、建筑和工事、环境和光、人类单位、LOGOS、生物、特效和声音、界面、武器装配产线、视频编导 | `.claude/skills/nd-art`、`nd-city-plan`、`nd-city`、`nd-env-light`、`nd-human-units`、`nd-logos`、`nd-creatures`、`nd-fx-audio`、`nd-ui`、`nd-works`、`nd-film`（先读 `nd-art`） |
| 每座城的总体设计（东京是样板） | `docs/design/ninth-day/cities/<城>.md`，模板在 `.claude/skills/nd-city-plan/city-template.md` |
| 一样东西的专业细节（规格单） | `docs/design/ninth-day/specs/<部门>/`，模板在 `.claude/skills/nd-art/spec-template.md` |
| 世界观（2050 六城）、名词、文风、背景故事的文案、能取和不能取 EVA / 战锤 40k 的什么 | `docs/design/WORLD.md` |
| 门户（地球）、战局、守城 / 战区 / 工厂、三个联邦的装备和六类兵种、分期 | `docs/design/EXPANSION.md`（设计图 `docs/design/portal/sheet.html`） |
| **设计风格总纲**：五根柱子、造型词汇、屋顶和街面怎么画、电缆、军械改装套件、验收四关 | `docs/design/STYLE.md` |
| 三张图（第八街区训练、上海、东京）的布局、地标、预算，三种变异兽 | `docs/design/CITIES.md` |
| 玩法、数值、单位、关卡 | `docs/design/GDD.md`（附录 B、C 覆盖正文里冲突的内容） |
| 程序结构、同步协议、接口 | `docs/design/TECH.md` |
| 画面的性能预算、画质档、镜头、验收图 | `.claude/skills/ls-art-style/SKILL.md` |
| 操作、开火、弹道阻挡、击杀反馈的通用规则 | `.claude/skills/ls-combat/SKILL.md` |
| 单位和敌人的做法、三角形预算、不能改的名字 | `.claude/skills/ls-unit-design/SKILL.md` |
| 街区、建筑、破坏的做法和预算 | `.claude/skills/ls-scene-design/SKILL.md` |
| 对局界面的做法：布局、触屏、字体打包 | `.claude/skills/ls-ui-design/SKILL.md` |
| 门户页的做法：断点、文案和数字的规矩、检查 | `.claude/skills/ls-portal/SKILL.md` |
| 弹道、爆炸、音效 | `.claude/skills/ls-fx-audio/SKILL.md` |
| 素材怎么登记、调、烘焙、验收 | `.claude/skills/ls-assets/SKILL.md` |
| 做过什么、改过什么 | `docs/CHANGELOG.md` |
| 给 reviewer 的入口、状态表、三份指南（游戏设计 / 美术和故事 / 优化） | `docs/for-review/README.md` |

上表里 `WORLD.md`、`EXPANSION.md`、`STYLE.md`、`CITIES.md` 和五个旧风格 skill 是末街时期的：讲样子和旧设定（天算、静默塔）的部分作废，做法、预算、检查命令仍然有效。旧 skill 都已压成一页（用户 12-30 同意），原文在各自目录的 `reference.md`。

## 硬性要求

1. **不能卡顿。** 最低设备是 **iPad mini**（按第 6 代、A15 处理器算）：横屏，平均 45 帧以上，不低于 30 帧。普通电脑 60 帧。预算见 `ls-art-style` 的「预算」一节。任何改动不能让这条变差；变差了要在交付报告里写出数字。
2. **名字、界面、素材是我们自己的。** 兵种代号（铁砧、灯芯……）原创；车辆也全部用自己的代号，不用现实型号名（用户 12-29 同意，统一设计时换；之前的占位名暂留），不用厂商商标、国徽、军徽。不用参考视频和别的作品（包括 EVA、战锤 40k）里的名字、标志、造型，不照搬它们的界面。清单在 `ls-unit-design` 和 `WORLD.md`「基调」。
3. **上线、上传、推送，每次都先问用户。** 只由主会话做，agent 不做。能用的只有两处：GitHub 私有仓库 `WHW-HAHA/ninth-day`，网站预览分支 `last-street-test`；别的账号不碰。平时联网只在本机验证。（用户 12-30 让改）
4. **资源放 E 盘。** 浏览器、缓存、下载的东西都不要落到 C 盘（Playwright 浏览器装在 `E:\ninth-day\.tmp\pw`，用环境变量 `PLAYWRIGHT_BROWSERS_PATH`）。
5. `docs/review/` 里有参考视频的画面，只在本机看，不发布、不进版本库。

## 改动要能追踪

- **每完成一项改动，在 `docs/CHANGELOG.md` 最上面加一条**（格式见该文件开头）。没写记录的改动不算交付。
- **通用的规则和功能要写进 skill 或项目文件**（用户 12-28 要求）。凡是以后做别的单位、武器、界面、场景也用得上的，交付前写进对应的 `ls-*` skill；玩法数值和一次性的决定写 GDD；程序接口写 `docs/design/TECH.md`；做事的规矩写本文件。**要做的新美术不在任何美术 skill（`nd-*`）的范围里：先停手，告诉用户，用户点头后先建 skill 再做**（用户 12-29；只管美术，玩法、声音、文案、程序沿用之前的），建好加进上面的表。**skill 要尽量简洁**（用户 12-29：「不然 agent 会忘」）：只留先读什么、管什么、最容易错的、还没定的，三十行上下；细节放规格单或附带文件。只写在聊天或交付报告里的不算。
- **新要求推翻旧规则时，改掉旧的那一句**，不要只在后面追加，否则两处互相矛盾。
- 版本库是本地 git，远程是私有仓库 `github.com/WHW-HAHA/ninth-day`（用户 12-30 让建）。只有主会话能推，推之前先问用户；不许改成公开。**agent 不提交**，由主会话验收后提交，提交说明里带记录编号。不要 `git reset`、`git checkout --`、`git stash`、`git clean`：别人正在同一个目录里改文件。
- **等用户点头的事都放审查页**（用户 12-30：「我在 审核 页面统一审核」）：记在 `docs/PENDING.md`，当次也加进 `docs/crew/review.json`（只有文字的加 `"word": true`），按重要性排，编号固定不重排。聊天末尾只说还剩几件和链接，不再列单子；上传、发布、花钱仍在聊天里问。agent 发现要用户定的事，写进交付报告，由主会话收进去。
- **徽章、联邦标记和旗帜由用户自己设计**（用户 12-29：「徽章和旗帜的设计工作都停掉」）：不出方案、不改形状、不加新位置、不评审。现有的当占位。
- **创作素材全部保留**（用户 12-29：「创作素材都保留，我们后面需要生成制作心路历程的视频」）：过程图、对比图、录像、试听、草稿页、被否掉的版本都不删、不覆盖，新一版用新文件名。主会话每验收一件就运行 `node tools/keep-making.mjs`，把它们复制到 `E:\ninth-day\archive\making`（只增不删，不进版本库）。清理 `.tmp` 之前必须先跑它。每份交付报告写三五句「最初怎么想、哪里不对、为什么改成这样」，并指出最能说明变化的前后两张图。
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
- **处理器占用不超过 90%**（用户 12-29）。测试、打包、开浏览器、批量计算，一律排队跑（先到先得；一次占位不超过 5 分钟，长的拆成几段，到 10 分钟会被工具停掉，退出码 76；**不许写「占住一个位置等活」的程序**；`.tmp/heavy/first.txt` 里点名的先跑，由主会话定）：`node tools/heavy.mjs <命令>`；量性能用 `node tools/heavy.mjs --alone <命令>`，它会等别人都停下再跑。一次只排一件，不要自己并行几件；命令的超时给到 10 分钟。退出码 75 是没排上、没有跑，过会儿再试，不算测试失败。读文件、搜索、改文件不用排。主会话派新 agent 前用 `node tools/heavy.mjs --status` 看：低于 70% 不限人数，70% 到 85% 按限人数派，85% 以上不派。
- **先做完，再开新的**（用户 12-29：「不要再发生这种 所有工作都排着 但是什么都没完成的情况了」）。占用 70% 以上时，要用测试或浏览器的 agent 同时最多 4 个；一件活按 1 小时内能交付来切。agent 只跑和自己改动有关的检查，一项最多排一次队；**整套测试由主会话合并后统一跑，一项不少**。改完、自查过就交回，把没跑的写清楚，不要为了等一个测试位置不交。
- 机器上同时有别的 agent 在跑，**帧时间的绝对值会偏慢且不稳**。性能结论以相对比较（同一时刻前后各测三次）和计数（绘制调用、三角形、像素、内存）为准。

## 常用命令（在 `E:\ninth-day` 下）

```
node build.mjs                      # 打包全部页面
node tools/lab-check.mjs            # 测试空间的操作测试
node tools/teach-check.mjs          # 教学关的界面（pc,pad,phone,off,front；--shots 出图）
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
node tools/crew.mjs                 # 值班室 http://127.0.0.1:4390：谁在干活、哪个组、干到哪（用户 12-29 要的；双击 tools\crew.cmd 也行）。/review 是美术审查页：清单 docs/crew/review.json，用户的答复 docs/crew/verdicts.jsonl 等于用户亲口说的，不许删改。组是从 agent 的标题认的：派活时标题写清「美术评审：…」「补拍…」「…方案」
node tools/suite.mjs                 # 整套检查（清单 tools/suite.txt，一次 4 项，只由主会话合并后跑，放后台）；写名字就只跑那几项
node tools/clip-check.mjs --city block8 --max 0.001 --who cars   # 量单位插进楼里多少
```

截图和测帧必须用真实显卡（`tools/play.mjs` 已带好参数），不能用软件渲染。

## 分工

- **模型最高用 Opus 5.6，Fable 暂时停用**（用户 12-30）：用户点名允许的活才用；派 agent 时写明 `opus` 或更低。
- 主会话负责设计和审美：定规则、看图验收、要求返工。
- agent 的种类和思考强度按宏第 12 条；每个任务开新的 agent，靠文档交接。
- 交付时给主会话**图**（游戏视角一张、近景一张、iPad 尺寸一张）和**数字**，并老实写出没测到的东西。
