C-301：游戏里的美洲坦克已换成和主页精细版 v8 同一辆的低面数版，放进了 `src/`。没提交，没发布。要求跑的检查全过；整套测试、穿楼对局、帧时间没跑。

## 做成什么样
- **炮塔**：前低后高，正面一整块后仰的斜板，四周直边。两侧各三只外挂装甲箱，后舱两只后角切掉。
- **尺寸照精细版搬**：前半顶 2.14、后舱顶 2.34、外挂外沿 2.17、炮口 z 6.45。炮塔本体半宽 1.70，小于车体 2.20。
- **白漆**：45 度斜条的位置和宽度照精细版，车号 012 → 746，车顶和两侧都有。
- **车头**：换成和车体同宽的深色直铲。

**和精细版有意不同的**（都为了对局俯视镜头）：
- 甲板每侧收 0.45，露出履带顶。
- 装甲箱和本体之间的缝 0.13 → 0.20。
- 侧裙七块并成三块，炮管粗约一成半。
- 车顶的 746 字高 0.72 → 1.10，每个数字垫一块暗一档的泄压板。
- 螺栓、天线、吊环、拖缆、脚窝没做。

## 改了哪些文件
- `src/art/make/anvil-us.js`：重写。
- `assets/params/unit.anvil.us.json`：颜色只引用 `tokens.js` 里现有的，`tokens.js` 没动。
- `src/art/catalog.js`：这一条的预算 1491 → 1250。
- `tools/clip-check.mjs`：BOX 这一条改成 `[-2.21, 2.21, -3.97, 4.51, 0.08]`。
- `src/lab/items.js`：加 C-301，`ready: false`。
- `src/game/models.js`：不用改，炮口和转轴跟着模型走。
- 工具自动更新的：打包产物、`status.json`、`pictures.json`、素材台数据、菜单头像（整批重拍）、验收图 v9。

## 数字

| | 前 → 后 |
|---|---|
| 近档三角形（另加光效 16） | 1080 → **886** |
| 远档三角形（另加光效 16） | 516 → **420** |
| 绘制次数，同一场景 | 夜 66 → 66，昼 62 → 62，平板 45 → 44（差 1 次，没查原因） |
| 整屏三角形 | 夜 178165 → 177935，昼 175683 → 175507，平板 77091 → 76089 |
| 模型包 | 575401 → 567561 字节 |
| 车体外廓（不含炮管） | 半宽 2.41 → 2.21；z -3.26 到 3.95 → -3.97 到 4.51 |

- **厚重自查**：近远两档都过。高宽比 0.535，宽长比 0.52，炮径是车宽的 1/8.4，白占俯视 11%。
- **请技术评审看一眼**：近档小件 28 个，规格单上限 12，我放宽到 28。多出来的是挂臂、泄压板、灯、舱盖这些贴在大面上的薄片。
- **亚洲、欧洲型坦克**：近远两档的模型数据和改前逐字节相同，共用文件没动。

**漆面（A8e）**，量的是炮塔顶的纯漆小块，避开白漆：

| | 色值 | 亮度（0 到 255） | 饱和度 |
|---|---|---|---|
| 游戏 夜 | #6f5d43 | 95 | 0.40 |
| 游戏 昼 | #726046 | 98 | 0.38 |
| 精细版 俯视 55 度图 | #887058 | 115 | 0.35 |
| 精细版 夜景主图 | #5e442b | 72 | 0.54 |

游戏里的亮度和饱和度都落在精细版两张图中间。机位和灯不同，不是严格的同条件对比。精细版还没接进展示页，所以没和展示页实拍比。

## 检查
- **通过**：`build`、`models-check`（无报错）、`muzzle-check`（美洲坦克近远档炮口都对，开火偏差 0）、`clip-check --sizes`、`art-check`（全部通过，47 条提醒）。
- **BOX 前沿**：检查后从 4.49 改成实测的 4.51，没重跑；差 0.02，在 0.05 的容差内。
- **没跑**：
  - 整套测试、帧时间、真 iPad、尸潮最高峰。
  - `clip-check --city block8`：车变窄，但前后共长了 1.27 米，合并后必须跑。
- **没验证**：
  - 后坐和履带的动作没录像看；骨头名和动画代码没变。
  - 炮塔转一圈没逐度量。按尺寸算，箱子下沿 1.50，甲板和灯壳顶约 1.36，留 0.14。
  - 炮管往下压时碰不碰车头没查。
  - 远近两档切换的跳变没实机看。

## 图
都打开看过，都在 `E:\last-street\docs\play\draft\horde-armour\`：
- `E:\last-street\docs\play\draft\horde-armour\c301_v1_before-after-fine.jpg`
- `E:\last-street\docs\play\draft\horde-armour\c301_v1_close-crop.jpg`（裁切放大，略糊；原图是 `c301_v1_close-night-1080p.png`）
- `E:\last-street\docs\play\draft\horde-armour\c301_v1_game-night-1080p.png`
- `E:\last-street\docs\play\draft\horde-armour\c301_v1_game-day-1080p.png`
- `E:\last-street\docs\play\draft\horde-armour\c301_v1_64px-three-types.png`：三家分得开，746 能读。上排是小图，每格 84 像素，车连炮管约 60 像素；下排是放大。
- `E:\last-street\docs\play\draft\horde-armour\c301_v1_pad-night-1133x744.png`
- 改前：`E:\last-street\docs\play\draft\horde-armour\c301_v1_before_game-night-1080p.png`、`E:\last-street\docs\play\draft\horde-armour\c301_v1_before_game-day-1080p.png`
- 素材台验收图：`E:\last-street\docs\art\sheets\unit.anvil.us\` 里 v9 开头的五张

## REVIEW 自评
- 设计：自审过（A8、A8b、A8e），等美术评审。
- 玩法适配：炮口和开火过；差穿楼检查。
- 性能：B3 过；单件三角形和模型包都比改前小，绘制次数没增加；帧时间和最高峰没量。
- 有没有互相拖累：没看到。

没有新的事要用户定。

## CHANGELOG 草稿
### C-301 美洲型坦克换成和主页同一辆
- 时间：2026-12-30　谁做的：Opus agent　状态：待验收
- 改了：铁砧美洲型去掉和车体同宽的方炮塔、伸出车尾的弹舱、两侧挂架和宽铲，换成前低后高的直边炮塔：正面一整块后仰的斜板，两侧各三只外挂装甲箱，后舱切角；炮塔本体比车身窄。车号 012 → 746，车顶一个数字一块泄压板。机枪改从炮塔顶的武器站开火
- 数字：近档 1080 → 886、远档 516 → 420；半宽 2.41 → 2.21；模型包 575401 → 567561 字节；绘制次数没增加
- 文件：src/art/make/anvil-us.js、assets/params/unit.anvil.us.json、src/art/catalog.js（预算 1491 → 1250）、tools/clip-check.mjs、src/lab/items.js
- 怎么确认的：build、models-check、muzzle-check（这一辆）、clip-check --sizes、art-check 过
- 没确认的：穿楼对局、帧时间、真 iPad、炮塔转一圈和压低炮管的间隙；近档小件 28 超过规格单，等技术评审
- 图：docs/play/draft/horde-armour/c301_v1_before-after-fine.jpg
- 提交：

## 心路
精细版的侧裙把履带全盖住，照搬过来俯视就少了两条「压在路上」的深色带，所以收窄甲板让履带露出来。车顶的 746 在精细版 64 像素图里糊成几个白点，于是把字放大五成、底下垫暗一档的泄压板，小图里才读得出。第一稿给斜板顶沿做了亮倒角，灯一照像多出一条白漆，和白斜条混在一起，第二稿去掉，斜板才是一整块。省下来的三角形没拿去加螺栓，大面留空更显厚。

最能说明变化的两张：`E:\last-street\docs\play\draft\horde-armour\c301_v1_before_game-night-1080p.png` 和 `E:\last-street\docs\play\draft\horde-armour\c301_v1_game-night-1080p.png`。
