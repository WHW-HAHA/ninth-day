# C-298 交付：缩放、标尺和三张全家福接进军械页

都接好了，跑过的检查全部通过。没提交、没发布。

**提交时注意**：`docs/play/assets/` 被 `.gitignore` 挡着，三张新图要 `git add -f docs/play/assets/family-v1-*.webp`，不加的话正式版没有全家福。

## 做了什么
**缩放和标尺**
- 只留乙「图纸标线」，默认打开；甲的代码从 `ruler.js` 删掉了，小样和旧图没动。
- 档案收录用的是同一套代码，那边也有缩放和标尺。
- `fine.js` 里登记了精细模型的小队，会自动有标尺。我在浏览器里临时把美洲小队登记成亚洲小队的模型试过，量出 1.85 米。真正的 C-300 模型还没试。

**全家福**
- **位置**：联邦标签左边一张卡片，和标签加装备栏一样高，进页就看得到。手机竖屏放在标签正下方，手机横屏放在装备栏下面。
- **点开**：大图顶替模型的位置，后面的模型停画。左上是联邦名，右下照旧是「选定这个联邦」和特点。
- **切换**：点标签换图，点任何一件装备就回到模型。
- **压字处**：左边、右下和底部加了暗渐变。
- **保底**：没登记图，或图没下载到，卡片就不出现，装备栏铺满，没有空洞和破图。
- **换图**：只改 `family.js` 里的一个文件名。

## 数字
| | 改前 | 改后 |
|---|---|---|
| 首屏 `portal.js` | 668,075 字节 | 668,075，逐字节相同 |
| 首屏合计（gzip） | 251.1 KB | 251.1 KB |
| 进军械页才下载的脚本（gzip） | 205.5 KB | 217.2 KB（+11.7） |
| 每帧绘制上限 | 11（C-285 的数） | **12，到顶了** |

全家福：亚洲 95 KB、美洲 110 KB、欧洲 100 KB。进军械页只下当前联邦那张，点到别的标签才下别的。

## 改的文件
- `src/portal/dossier/`：`main.js`、`stage.js`、`fine.js`（只加一个字段）、`ruler.js`、`dossier.css`、`text.js`，新增 `family.js`；`fonts.css` 和 `fonts.json` 用 `font.py` 重新生成，补了「家」「福」。`zoom.js` 没改。
- `tools/portal-check.mjs`：新增 `close`（缩放标尺）和 `family`（全家福）两段。
- `docs/play/assets/`：`family-v1-cn-1920.webp`、`family-v1-us-1920.webp`、`family-v1-eu-1920.webp`。
- 只用 `tools/portal-build.mjs` 重打了主页，没跑 `build.mjs`。
- `tools/clip-check.mjs` 也显示有改动，不是我改的。

## 检查
- **过了**：words、desk、hand、close、family、record、hd、window、pad、phone、mini、air、safari、side、cars、rest。words 之前的 `M4` 报错这次没出现。
- **没跑**：cover、works，和这次无关。
- **没验证**：真 iPad、真 Safari 内核（safari 那段只是窗口尺寸）、iPad 帧时间。没往 `src/lab/items.js` 加条目，它不在我能改的范围里。

## 已知的小毛病
- 电脑和 iPad 上，全家福最左边那名士兵的脚被联邦标签挡住一点。
- 小队页的 1.8 米人形和医疗兵的背包有重叠；手机竖屏初始角度看不到「含炮管」。这两条 C-285 就有。

## 按 REVIEW 自评
- **设计**：过，等美术评审。A8c 用的是同一套夜；A8d 能缩放，有米制标尺，读数从模型量，缩放和旋转后不变。
- **玩法适配**：过。触屏按钮都不小于 44 像素，单指照常滚页，中英文都有。
- **性能**：计数过（B4 首屏不变，B8 不拖慢主页打开），帧时间没量。
- **有没有互相拖累**：没有。但绘制次数已经没有余量，以后往展示页加东西要先省出一次。

## 图（`E:\last-street\docs\play\draft\portal-fine\`）
改前改后那张单独打开看过，其余在拼图里看的，录像看的是抽帧。
- 全家福：`c298_v1_family_asia_1920.png`、`c298_v1_family_america_1920.png`、`c298_v1_family_europe_1920.png`
- 标尺：`c298_v1_ruler_tank_1920.png`、`c298_v1_ruler_heli_1920.png`、`c298_v1_ruler_squad_1920.png`
- 最近、最远：`c298_v1_zoom_nearest_1920.png`、`c298_v1_zoom_farthest_1920.png`
- iPad：`c298_v1_pad_tank.png`、`c298_v1_pad_family.png`
- 手机竖屏：`c298_v1_phone_tank.png`、`c298_v1_phone_family.png`
- 改前改后：`c298_v1_before_after.jpg`
- 录像 14 秒：`c298_v1_handling.mp4`（缩放、转动、复位、开关标尺、三张全家福、回到直升机）

## CHANGELOG 草稿
```
### C-298 军械页能放大缩小、带米制标尺，三个联邦各有一张全家福
- 时间：2026-12-30　谁做的：Opus agent　状态：待验收
- 加了：滚轮、按钮、键盘、双指缩放，双击复位；标尺用「图纸标线」，默认打开，尺寸从模型量，旁边站一个 1.8 米的人；联邦标签旁的「全家福」卡片，点开大图顶替模型，切联邦跟着换，只下载当前那张，没有图时卡片不出现
- 改了：小样里没选中的「地面标尺」从代码里删掉；portal-check 多了 close、family 两段
- 文件：src/portal/dossier/（main、stage、fine、ruler、family、text、dossier.css、fonts）、tools/portal-check.mjs、docs/play/assets/family-v1-{cn,us,eu}-1920.webp
- 怎么确认的：portal-check 除 cover、works 外都过；首屏字节不变（gzip 251.1 KB），军械页脚本 gzip 多 11.7 KB，全家福每张 95 到 110 KB；每帧最多 12 次绘制（上限 12）
- 没确认的：真 iPad 和 Safari 内核；iPad 帧时间；欧洲、美洲小队的精细模型还没登记，现在没有标尺
- 图：docs/play/draft/portal-fine/c298_v1_*
- 提交：
```

## 心路
- 最初想让全家福当进页的第一屏。但用户来这里是看单件装备的，一进来被大图盖住反而多点一次，所以改成一直看得见的卡片，点了才放大。
- 第一版右侧整条压暗，步兵车几乎看不见。后来只压右下角有字的那一块，车就露出来了。
- 第一版手机上联邦名比装备名大一号，切换时画面会往下跳，改成同样大小就不跳了。
- 最能说明变化的两张都在 `c298_v1_before_after.jpg` 里：左边是改前，右边是改后。右侧压暗的前后对比是 `E:\last-street\.tmp\c298\a_fam_cn.png` 和 `c298_v1_family_asia_1920.png`；前一张在 `.tmp`，清理前先跑 `keep-making`。
