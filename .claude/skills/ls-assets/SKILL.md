---
name: ls-assets
description: 第九日（旧名末街）的美术素材怎么管理、调整：素材登记表、参数和代码分开、统一的颜色表、素材台网页（看、调、对比）、烘焙、标准验收图、预算检查。新增或修改任何模型、建筑、物件、特效、声音、界面图片时先读；想批量调整风格或查某个素材的现状时也读。样子听 nd-art。
---

# 第九日 · 素材册

**改一个素材只动一处，改完看得到，改前改后有图可比，超预算自动报。** 登记表的写法、素材台的功能、启动加载的细节在同目录 `reference.md`，用到再读（其中「现状」是 12-28 的，已过时）。

## 东西在哪

| 东西 | 在哪 |
|---|---|
| 颜色表（颜色的唯一来源） | `src/art/tokens.js` |
| 登记表（一个素材一行：编号、预算、取景） | `src/art/catalog.js` |
| 生成函数 | `src/art/make/*.js`；会动的还要在 `src/art/live.js` 加一行 |
| 参数 | `assets/params/<编号>.json` |
| 素材台（看、调、比） | `docs/art/index.html`；要保存参数先开 `node tools/art-server.mjs` |
| 烘焙结果 | `docs/play/assets/models.js`，不手改 |
| 验收图 | `docs/art/sheets/<编号>/v<版本>-<视角>.jpg`，`art-sheet` 自动出 |

## 步骤

- **调已有的**：素材台里切「游戏大小」→ 只改参数文件 → `node tools/art-sheet.mjs <编号>` → 看新旧对比图 → `node tools/art-check.mjs` → 记 CHANGELOG（原值 → 新值）。
- **加新的**：登记 → 参数 → 生成函数 → 烘焙 → 验收图 → 检查 → 记录。会动的模型的具体写法见 `reference.md`「干活的流程」。
- 验收由主会话做：`node tools/art-sheet.mjs --accept <编号>`。外观变了版本自动加一；只改材质或动作用 `--bump`。

## 最容易错的

- 颜色写颜色表里的名字，不写色号；数字放参数文件，不写死在生成函数里。
- 联邦键名 `cn` / `us` / `ru` = 亚洲 / 美洲 / 欧洲。
- 别人随时会打包：大改先在 `.tmp/` 的副本里做，成了再放进 `src/`。
- 棚拍图好看不算数，在普通缩放的真实画面里看。
- 改部件名会弄坏动画，先看 `ls-unit-design`。
- 变体只差几块的，登记表写 `diff`，包里只存差别；模型包上限 700,000 字节。
- 新材质、后期、离屏画面要在开局 `compileAll` 那一帧出现，否则第一次用到时卡一下；新贴图不在开局现场画。
- 主页精细版走 `src/portal/make/kit.py` 的 `FINE`，不照搬游戏里放大过的零件；近景用 70 到 85 毫米长焦，主炮和镜头夹角不小于 35°，视图变换用 Standard。
- 多人同时做：一人一个素材，登记表只动自己那一行。

## 命令

```
node tools/bake.mjs [编号…] [--force]     # 烘焙，不带编号只做有变化的
node tools/art-sheet.mjs [编号…]          # 验收图和新旧对比；--row 重拍剪影排队图
node tools/art-check.mjs                  # 预算、颜色、缺图、旧头像
node tools/art-boot.mjs                   # 启动时间
```
