# Review 入口

给 review 这个项目的 agent 看。先读这一页，再读你那一类的指南。

## 你看哪个文件夹

**只看 `E:\ninth-day\archive\review`。** 它是某一次提交的干净副本，里面只有已经完成并验收过的工作。

不要看 `E:\ninth-day`。那是工作目录，随时有几个 agent 正在改，里面有做到一半的文件。

| 在 `E:\ninth-day\archive\review` 里 | 是什么 |
|---|---|
| `SNAPSHOT.txt` | 这份副本对应哪次提交、什么时候做的 |
| `docs/for-review/` | 本页、三份指南、状态表 |
| `play/` | 能玩的成品，和用户手里的一样。双击 `play/portal.html`（门户）或 `play/lab.html`（测试空间） |
| `gallery/` | 主会话验收通过的图，按主题分文件夹 |
| `docs/design/` | 设计文档 |
| `src/`、`tools/`、`assets/`、`server/` | 源码、检查工具、素材参数、联网服务器 |
| `.claude/skills/nd-*/SKILL.md` | 十一份美术规则（样子以 `docs/design/ninth-day/ART.md` 为准） |
| `.claude/skills/ls-*/SKILL.md` | 八份通用做法 |

## 三类 review

| 类别 | 指南 | 管什么 |
|---|---|---|
| 游戏设计 | `game-design.md` | 玩法、规则、数值、平衡、操作、关卡、联网规则 |
| 美术和故事设计 | `art-story.md` | 世界观、文案、风格、城市、军械、敌人、界面、门户、声音 |
| 优化设计 | `optimization.md` | 帧率、绘制开销、下载大小、规则耗时、联网流量、设备适配 |

## 每一类都要知道的四件事

1. **什么算完成**：读 `STATUS.md`。它分「用户已通过」「已发布、用户还没表态」「正在做」「暂停」四档。正在做和暂停的不用 review。
2. **按什么标准**：用户的要求全部收在 `docs/design/REVIEW.md`（验收单）。优先级是设计风格第一、资源消耗第二，见 `CLAUDE.md` 的「最优先事项」。
3. **已知的不足不用重复报**：每份指南最后有一节「已经知道的问题」。
4. **发现写在哪**（常驻 reviewer 不写文件，直接回给主会话，由主会话存档；下面这句只适用于用户自己另开的 reviewer）：写到 `E:\ninth-day\docs\for-review\findings\<类别>-<日期>.md`（这是唯一要写进工作目录的地方）。每条写：哪个文件或哪张图、问题是什么、违反哪条要求、建议怎么改。请不要改别的文件。

## 常驻 reviewer 和主会话怎么协作（用户 2026-12-29 定）

用户要主会话和常驻 reviewer 不断自迭代。角色定义在 `roles/`，完整的评审制度（什么时候请谁、十步流程、裁决规则）在 `REVIEW-SYSTEM.md`：

| 角色 | 定义 | 状态 |
|---|---|---|
| 三位共同的规矩 | `roles/common.md` | 12-29 启用 |
| 游戏设计评审 | `roles/game-design-reviewer.md` | 12-29 启用 |
| 美术评审（含故事的呈现） | `roles/art-reviewer.md` | 12-29 启用 |
| 技术评审（常驻，三个固定关口） | `roles/technical-reviewer.md` | 12-29 启用 |

一轮是这样走的：

1. 主会话完成一个阶段：验收、提交、发布、更新 `STATUS.md` 和指南、刷新 `E:\ninth-day\archive\review`。
2. 主会话把这一阶段改了什么发给对应的 reviewer。游戏设计的改动给游戏设计总监，美术和故事的改动给美术 reviewer。
3. reviewer 只看 `E:\ninth-day\archive\review`，不改任何项目文件，把评审回给主会话。
4. 主会话把评审原文存到 `findings/<类别>-<日期>.md`，在 `TRIAGE.md` 里逐条写处理：执行、报给用户定、不采纳（写理由）。
5. 主会话派开发 agent 执行，做完回到第 1 步，reviewer 复审并把每条标成已解决、部分、未解决或倒退。

三条边界：reviewer 的意见是主会话权衡的输入，不是用户的批准；和用户定过的东西冲突的，一律列给用户定；提交和发布只由主会话做。

## 这份副本怎么更新

主会话每完成一个阶段（验收、提交、发布之后）运行 `node tools/review-snapshot.mjs <提交>` 刷新它，并更新 `STATUS.md`。
