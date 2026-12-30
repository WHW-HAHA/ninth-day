# 交接：从旧工作区搬到 `E:\last-street`（2026-12-29）

用户 12-29 晚：「现在手上的活 差不多就赶紧做完 我们要打包去E 盘 我要新开一个工作区 不在现在这个工作区弄了」。

以前对话开在 `C:\Users\user1\Desktop\Project`，游戏在 E 盘。以后直接打开 `E:\last-street`。

## 0. 搬家之后的新决定（先看这一节，和下文冲突时以它为准）

- **项目改名「第九日｜THE NINTH DAY」**（用户 12-29，搬到新工作区之后定）。「末街 / LAST STREET」是旧名。游戏里、文档里、代码里的旧名还没换，等顶层设计定了一起换。文件夹仍是 `E:\last-street`。
- **现在在定故事和美术**：故事第三稿在 `docs/design/ninth-day/STORY.md`。三位评审 12-29 审过故事、主美、九个 skill 和东京底稿（第 1 轮，都是「改后通过」，报告在 `docs/for-review/findings/*-nd1-*.md`）。美术圣经 V1.0 在 `docs/design/ninth-day/ART.md`：以现在游戏里的风格为底（用户 12-29：「现在开发的美术风格不错」），总框架是用户贴的大纲 V0.1，**用户 12-29 确认它就是主美术设计**（「这个就是我们的主美」），和 `STYLE.md` 冲突时听它的；还没经过美术评审，评审到位后补看；LOGOS 白金单位和巴黎还没有图。母版在同目录 `ref/`（东京六张、上海四张、纽约、莫斯科、伦敦各一张），上一稿是 `ART-draft-v1-2026-12-29.md`。等用户点头的事看 `PENDING.md`。
- **九个美术 skill**（用户 12-29 同意；第九个 `nd-city-plan` 城市总体设计也已定稿）：`.claude/skills/nd-*`，先读 `nd-art`。东京的总体设计底稿在 `docs/design/ninth-day/cities/tokyo.md`，用户说先保留、不急着做。每个都很短（用户要求简洁）；专业细节写规格单（`docs/design/ninth-day/specs/`，还没有任何一张）。要做的新东西不在 skill 范围里：先告诉用户，先建 skill 再做。旧的 `ls-*` 只剩技术做法可查。
- **12-29 用户又定了一批**：装甲单位上的涂装全用白色（本城涂装色只刷工事和墙）；对局镜头不动、靠什么认出第九日（`ART.md` 第 3 节末）；民居屋顶；天空树舱体的装甲环；细节 D-001 到 D-017 的文档改动都已落完。载具（车、船、飞机）的条和编号都用白色，雪地白的车用深灰；警示条橙黑。`docs/PENDING.md` 里现在没有等用户定的事，下一步是玩法阶段。
- **宏加了两条**（用户 12-29）：第 7 条先改通用组件、模块化编程；第 8 条用户的每条输入先判断要不要改配置、skill、评审或文档。已写进任务书格式、验收单 D5、技术评审的角色文件。
- **新目标**（用户 12-29）：先不做新地图，把现有三张图做完，用来检验开发能力够不够高效；玩法阶段先放一放。用户又定：先做第八街区，上海和东京两张旧图放着；开局在中间的出生点、视野内的楼不自己降下去、建筑和单位不穿模（验收单 C6 到 C8）。进度和效率表在 `docs/BOARD.md`；楼挡住小队时用平滑半透明（C-054 第二版），不降楼。`CLAUDE.md` 已改写生效。**用户 12-29 已说「开始」**，范围加了主界面的所有信息、所有单位和动画效果；第八街区只是教学关，不要太复杂；宏加了第 9 条（保留开发素材）和第 10 条（主页面精细建模、游戏内低面数）。
- **用户不在时先按推荐做，回来再审**（用户 12-29 夜）：规则在 `CLAUDE.md` 宏一节末尾，做完登记在 `docs/PENDING.md` 的「先做了，待审」。上传、发布、花钱仍先问。
- 顶层设计已定稿（故事、美术、流程），12-29 开工。先看 `docs/BOARD.md`。

## 1. 新会话第一步读什么

1. `CLAUDE.md`（自动加载；第一节是用户的宏，一字不改搬过来的）
2. 本文件
3. `docs/design/REVIEW.md`（验收单）
4. `docs/PENDING.md`（等用户点头的事；都放进审查页，聊天里只说还剩几件）
5. `docs/for-review/STATUS.md`（做到哪了）

## 2. 东西都在哪

| 是什么 | 在哪 |
|---|---|
| 项目、源码、文档、本地 git（没有远程） | `E:\last-street` |
| 给用户玩的测试版 | `docs/test/portal.html`（桌面快捷方式「末街」指向它）、`docs/test/lab.html` |
| 正式版（只放用户点过「通过」的） | `docs/game/` |
| 制作素材，只增不删 | `E:\last-street-making`；旧会话的草稿和对话记录在其中 `handover-2026-12-29\` |
| 评审看的干净副本 | `E:\last-street-review`，用 `node tools/review-snapshot.mjs <提交>` 刷新 |
| 上传包 | `E:\last-street-upload` |
| 记忆 | `C:\Users\user1\.claude\projects\e--last-street\memory\`。这个目录名是按规律推的；新会话要是没自动看到记忆，就从 `docs/handover/memory/` 抄进它自己的记忆目录 |
| 自动提醒 | `.claude/settings.json`：每条消息附上宏第一节；压缩后提醒重读 |

- 项目必须留在 `E:\last-street` 这个路径：很多脚本写死了它。
- `docs/play/draft/`、`.tmp/`、`node_modules/` 不进 git。要换机器就整个文件夹拷，不要用 git 克隆。
- `.tmp/merge1` 里有三个目录联接（`node_modules`、`.tmp\pw`、`docs\art\sheets`）指向真目录。**不要递归删除它**，会连真的一起删掉。

## 3. 旧会话里的 agent 不会跟过来

评审和开发 agent 都属于旧会话。新会话要重新开：

- 三个评审的角色定义在 `docs/for-review/roles/`：`common.md`（共同规矩）、`art-reviewer.md`、`game-design-reviewer.md`、`technical-reviewer.md`，用户 12-29 同意启用；旧的三份在 `roles/archive-2026-12-29/`。评审制度在 `REVIEW-SYSTEM.md`。内容只有用户同意才能改。
- 他们以前的结论在 `docs/for-review/findings/`（带轮次），处理结果在 `TRIAGE.md`，美术评审的工作笔记在 `docs/for-review/notes/`。新评审先读这三处，免得重提已经定过的事。
- 下一个编号：看 `TRIAGE.md` 和 `CHANGELOG.md` 里最大的号往后接。

## 4. 怎么干活（容易忘的）

- 一切测试、打包、开浏览器都排队：`node tools/heavy.mjs <命令>`。`--status` 看占用，低于 85% 才派新 agent。
- 只有主会话提交、发布。按文件名提交，不要 `git add -A`；不要 `reset`、`checkout --`、`stash`、`clean`。
- 发布测试版：`node tools/heavy.mjs node tools/release.mjs <提交> --lab`。发布正式版去掉 `--lab`，只放用户通过的。
- 上传到手机网址每次都要用户重新点头。只用 `last-street-test` 这个预览分支，绝不碰 `main`（那是见山的正式站）。
- 徽章、联邦标记、旗帜由用户自己设计：不出方案、不改、不评审。三面联邦旗用户 12-29 已给，在 `docs/design/ninth-day/flags/`，用户已确认，以 `*-v1.svg` 为准；开工后换掉游戏里的占位标记。
- 画面里不许有扫过去的光，也不许整段静音（用户 12-29 删掉的）。
- 生图（现在暂停）：先给用户看完整提示词，一张一张来，点头才生成。
- 审美验收前提醒用户用 `/model` 换回 Fable。

## 5. 搬家那一刻的状态（12-29 19:52）

- 所有 agent 都已交回，没有人在改文件。用户手里的测试版是 `036397a`。
- 最后一批是 `84b54fc`，能打包。主要检查已跑完，有 3 处没过（联网走向表、iPad 连点呼叫、东京塔没出新图），修好之前不要发布到测试版。结果和下一步在 `docs/for-review/STATUS.md` 第 3 节。
- 第一件事：看那些结果，修掉不过的，把 STATUS 第 6 节的图送评审，过了再发布测试版。
- 旧会话的对话记录和草稿：`E:\last-street-making\handover-2026-12-29\`（`chat\` 里是完整对话，查细节用）。
