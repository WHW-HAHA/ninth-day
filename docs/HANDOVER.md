# 交接（2026-12-30 晚）

新对话先读这一份，再读 `docs/design/REVIEW.md`、`docs/PENDING.md`、`docs/BOARD.md`。搬家时的旧交接在 `docs/design/ninth-day/archive/HANDOVER-2026-12-29.md`。

## 1. 现在在做什么

- **文件夹改名已完成（12-30 晚）**：主文件夹是 `E:\ninth-day`，旧文件夹已不在，19 个联接、三处版本库都核对过。E 盘根目录的 `rename-ninth-day.cmd` 和 `.ps1` 已没用，删除被安全检查拦下，由用户自己删。旧记录（CHANGELOG、`findings/`）里的 `E:\last-street-making|ref|review|upload` 就是现在的 `archive\` 下同名夹。
- **下一步是改技能**：用户正在设计坦克、火箭车的改件位置和技能，来之前不出灰模、不写升级规则（`specs/human-units/upgrades-v1.md`）。
- **故意没提交的**：军械页和登录页的新技能文字（`src/portal/dossier/{main,numbers,text}.js`、`dossier.css`、`fonts.*`，`src/portal/{text,federation}.js`、`fonts.*`），等技能重做完再放，不许退回。

- **12-30 16:15 恢复派活**：技能设定用户已同意（`specs/human-units/skills-v1.md`、`skill-design-v1.md`），谁在做什么看 `docs/BOARD.md`。

- 目标（用户 12-30 让改）：把我方单位的技能、战斗中的升级和三个联邦的平衡做好：三家各有专长，每种单位都有用，难度合适。第八街区、主界面、单位和动画的重做只收尾。上海、东京两张旧图放着；东京新图等用户说开始。
- 三个联邦 18 件装备在主页都有精细模型，游戏里的低面数版也换了；军械页有缩放、标尺、全家福；工厂页有坦克总装线；作战室警报已进游戏。
- 做到哪、谁占着哪些文件：`docs/BOARD.md`。等用户定的：审查页和 `docs/PENDING.md`。

## 2. 谁来审

- **样子**：用户在审查页审，不派美术评审 agent；用户说「我不在，让 agent 审」才派。
- **性能和玩法**：技术评审、设计评审，12-31 起恢复，攒 3 件看一次。先补欠账：`docs/DETAILS.md` D-114（工厂页平板三角形）、D-115（几件装备小件数超标），还有警报。
- 用户没说就走开：要看样子的等着；会挡住后面开发的才先按推荐做，标「先做了，待审」。
- 审查页 http://127.0.0.1:4390/review ：服务器用 `node tools/crew.mjs` 开。加一条 `python tools/crew/add.py <json>`，记答复 `python tools/crew/heard.py <id> <编号> <回执> <已定那一行>`，改完跑 `node tools/crew/peek.mjs`。用户的答复在 `docs/crew/verdicts.jsonl`，等于用户亲口说的，绝不改；等答复用 `node tools/crew/votes.mjs <当前字节数>`（后台）。

## 3. 用户定过、最容易忘的

- **底色**：亚洲军绿、欧洲冷灰、美洲沙黄，士兵衣服同色；条和编号哑光白。游戏、工厂里看起来要和展示页一样，送审前出同光并排图并量数字（`nd-art`「做和审」）。
- **展示光照**：主页一律用「夜」，标准图 `docs/play/draft/blender/squad-v3-with-anvil.jpg` 最下面一格。
- **厚重感**：标杆 `anvil-v5-compare-v3.jpg` 右列。炮塔本体不许比车身宽；宽出去的是外挂装甲，要标注。直升机要看得出飞得起来。
- **我方单位只做最小改动**（用户 12-30）：「最小改动原则，只改必要的部分，现在的设计我已基本满意，飞机的外观先不改」。只按 `skill-design-v1.md` 第 5、6 节加件、换件；直升机外观不碰，**欧洲单位的外观也先不改**：欧洲六个技能还在测、不定稿（量每局用几次、有没有实际作用，`skills-v1.md`）。单件靶场是常备工具，不删。
- **三家精细程度要一样**：哪家先升级，另外两家跟上。
- **怪兽、首领、巨汉、喷吐者不做**，等用户参考图；奔袭者是普通丧尸，照做。徽章和旗帜由用户设计。
- **产线先只做坦克**，其他车等用户说开始。改了坦克模型跑 `node tools/works.mjs anvil`，查过期跑 `--check`。
- 三套军械名字、战机：先不管，不再问。
- 楼不降下去，挡住小队时用半透明；开局在中间出生点，电脑队友也是。

## 4. 怎么干活

- **用户每条输入（聊天和审查页的点击都算）处理完，回复里写一句「规则：改了哪份 / 不用改」**（宏第 8 条；用户 12-30 追问过有没有遵守）。同一类意见第一次听到就写进规则，不等第二次。
- 值班室的 token 数每件活结束时更新一次，不实时算（用户 12-30）；页面要显示有几件等用户审。

- 一切测试、打包、浏览器、Blender 都排队：`node tools/heavy.mjs <命令>`；派 agent 前看 `--status`。
- **整套检查**：`node tools/suite.mjs`（后台跑），清单 `tools/suite.txt`（49 段），结果在 `.tmp/checks/<名字>.txt`；一次 4 项，开 8 项会占满处理器、假失败。只跑几项就写名字。
- **任务书**都写上 `docs/design/ninth-day/task-common.md`（通用规矩），不再每次重抄。
- 每攒 3 件通过的：合并、跑整套、更新测试版 `node tools/heavy.mjs node tools/release.mjs <提交> --lab`。用户用的链接固定：`docs/test/portal.html`。**请用户看车、直升机、轰炸时给完整战斗的链接** `docs/test/index.html?teach=0`：从主页进第八街区是教学，没有呼叫卡。
- **更新测试版前先提交打包好的单位模型和头像**：`git add -f docs/play/assets/models.js docs/play/assets/face-*`。更新只认提交里的那份，漏了的话测试版里还是旧车（12-30 差点漏掉）。
- 只有主会话提交；按文件名 `git add -f`（`docs/play/` 被 .gitignore 挡着），不 `-A`。不要 `reset`、`checkout --`、`stash`、`clean`。
- GitHub 私有仓库 `WHW-HAHA/ninth-day` 只存 `main`，以后每次推之前先问用户。它和网站预览是两回事。
- 上传网站预览每次都要用户重新点头，只用 `last-street-test` 预览分支，绝不碰 `main`。正式版只放用户通过的。
- 不要递归删除 `.tmp/m2`、`.tmp/merge1`、`.tmp/blood/tree`、`.tmp/f7/tree`、`.tmp/teach/tree`、`.tmp/dusk/tree`（里面有指向真目录的联接）。清 `.tmp` 前先跑 `node tools/keep-making.mjs`。
- **模型最高用 Opus 5.6，Fable 暂时停用**（用户 12-30）：不再提醒换回；哪件活能用 Fable 由用户说。

## 5. 还没验证的

- **真 iPad**：用户 12-29 试过线上旧版（`12fd6ee`），说单机性能没问题；换新模型后没再试，没量过帧数，流畅是硬线。请用户用 iPad 打开玩一局（`node tools/serve.mjs`，同一局域网）。
- 真 Safari、帧时间没单独量；第 8 波出现过一次 42 毫秒的卡顿，没查。

## 6. 编号

看 `docs/CHANGELOG.md`、`docs/DETAILS.md`、`docs/PENDING.md`（连同存档）、`docs/for-review/TRIAGE.md` 里最大的号往后接。写这份时：CHANGELOG 下一个 C-334，PENDING 下一个 184，DETAILS 下一个 D-136。整套检查里已知不过的只有：hud 三处（C-315 送审时写明的编号相压、警报条重叠）、旁观镜头 D-135。
