---
name: ls-unit-design
description: 第九日（旧名末街）单位和敌人的做法：动画认的名字（改名就坏）、三角形预算、命名和要避开的名字、换外形的规矩、兽群合批、新增单位的步骤、检查命令。做或改任何单位、敌人、Boss 的模型、动画、名字前先读。样子听 nd-art。
---

# 单位和敌人：做法、预算、检查

**样子听 `docs/design/ninth-day/ART.md` 第 3、8、9 节和 `nd-art`；人类看 `nd-human-units`，尸潮和兽看 `nd-creatures`。** 旧版全文在本目录 `reference.md`，动哪一块先读它对应的那一节。登记和烘焙看 `ls-assets`。

## 改了就会坏的名字

- `userData`：`soldiers[i]`（`root body torso arms legs muzzle`）、`gatling`、`gesture`、`muzzle` / `muzzles` / `breech`；Boss 的 `pose`、`furnace`、`hands`、`feet`、`drawn`、`setStage`、`heat`。
- 骨头：车 `barrelL/R`、`wheel{i}{L|R}`；直升机 `rotorL/R`、`ductL/R`；步兵 `m{i}body` 等；兽 `hips > chest > neck > head`、`armL/R > foreL/R`、`thighL/R > shinL/R`。新特征挂在现有骨头上，不加骨头。
- 内部代号 `anvil rain wick owl mule herd`、联邦键 `cn us ru`（亚洲、美洲、欧洲）不跟着显示名改。

## 最容易错的

1. **换外形不动规则**：同一粒种子跑一局，结果逐位相同；三个联邦占地、血量、枪口位置一样。
2. 坦克半宽 ≤2.55 米，火箭车 ≤1.95 米，两车要能交会。
3. 枪口、管口、轴距这些米数写在生成函数的 `at` 里，动画代码里不许出现。
4. **枪口永远在地面以上；交战时不背对敌人**（用户）。
5. 编号用字形三角形，不加贴图；一个单位永远一张蒙皮网格加一张灯光网格。漆面用 `clean` 材质。
6. 近版和远版一起做，挂点相同；开局建好，`window.__load.live` 必须是 0。
7. 不用现实型号名、国别字。起名两个字（旧物或动物），查重也查读音；避开：壁垒、夜枭、骤雨、破译站、荆棘、长钉、怒涛、蚀月、泰坦、第九街区、午夜。
8. **兽等用户给素材，没有素材不做新造型**（用户 12-30）。
9. 改了共用文件（骨架、`arsenal-kit.js`、字形），烘焙不会自己发现，要加 `--force`。

## 预算（三角形）

单位近 ≤1300、远 ≤700（`REVIEW.md` B3；每件的数以 `src/art/catalog.js` 为准）；行尸近 120、中 40；巨汉 600；喷吐者 500；犬 120；冲阵兽 400；攻城兽 2500；Boss 6000。己方全部单位的动画脚本 ≤0.4 毫秒/帧。重做后总数不比重做前高（B9）。

## 检查命令（前面加 `node tools/heavy.mjs`）

`node tools/bake.mjs <编号> [--force]` · `art-sheet.mjs`（标准图）· `art-check.mjs`（预算、重名）· `muzzle-check.mjs`（枪口；`TIME=night` 再跑一次）· `unit-count.mjs` · `beast-shots.mjs`、`beast-webkit.mjs`（兽）· `clip-check.mjs`（穿楼）· 动了数值跑 `sim-test.mjs`、`balance.mjs`

## 要做什么 → 看 `reference.md` 哪一节

先看俯视剪影 → 判断标准 · 外廓和比例 → 基准和验收 · 起名 → 命名 · 步兵动作、背枪、无人机 → 步兵四人组的做法 · 查名字 → 动画要用到的名字 · 换模型 → 接进游戏 · 车、直升机、步兵的骨架 → 占位模型（车辆、直升机、步兵）· 加一套 → 怎么加一套外形 · 三个联邦 → 军械：三个联邦 · 巨大的敌人 → 比楼还大的东西怎么做、噬灯者 · 兽的骨架、步态、合批 → 动物类敌人 · 补动作 → 动作清单 · 从头做 → 新增一个单位的步骤

## `reference.md` 里已经不算数的

「军械的最新要求」里「等统一设计才动手」（已开工）；「己方单位」表的剪影和发光、青色队友；「占位模型」里各联邦的造型、底色、色带、现实型号（现在亚洲军绿、欧洲冷灰、美洲沙黄，条和编号一律白）；医疗兵的白十字（标记等用户定）；「敌人」里的造型、「天算」和「被天算改造过」。
