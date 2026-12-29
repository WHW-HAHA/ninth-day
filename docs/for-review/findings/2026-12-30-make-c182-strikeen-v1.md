**C-182 结论：主目录里 `strikeen` 已经不会不过了，我没有改任何源码。** 修法就是 `src/game/hud.js` 里 C-162 那处没提交的改动，文件 23:54 就在，00:46 的包里也有。我确认了原因和修法，没有再打第二个补丁。

**原因**
- `src/game/goto.js` 给所有带 `data-go` 的元素加了 `pointer-events:auto!important`，点标签就会让小队前往。
- 旧的 `hide` 只把透明度设成 0，所以「你的关口 · N 米」（`#home`）看不见后仍留在原位接点击。
- 舰炮的落点点击因此变成「前往外 02」（测试里的原话是 `Heading to OUTER 02`），后面三条跟着不过。

**现有修法**
- 在 `hud.js` 第 24 行的通用 `hide`：透明度设 0 时同时设 `visibility:hidden`，显示时两样一起清掉。
- 用它的有 `.tag`、`.edge`（`#home`、`#sos`、`#self`）和 `#back`，不用在各处单独改。
- 对局里这些标签没有淡出过渡，所以不会切断动画。

**检查结果**（都走 heavy 排队，没有用 `--alone`）

| 跑了什么 | 结果 |
|---|---|
| `strikeen`，主目录原样 | `all passed`，22 条 |
| `strikeen`，用临时检查副本注入样式，把旧行为加回去 | `4 failed`，见下 |
| `strike,strikeen,strikepad`，主目录原样 | `all passed`，22 + 22 + 20 = 64 条 |

加回旧行为后不过的 4 条：
```
FAIL strikeen: a click calls them there  Heading to OUTER 02…
FAIL strikeen: says from where  Heading to OUTER 02…
FAIL strikeen: nine shells
FAIL strikeen: on top of a depot: refused, nothing paid
```

另写了一个探测脚本，查每个标签中心点由谁接点击，跑了中文电脑、英文电脑、英文平板三种：
- 旧行为：三种都有 2 个看不见的标签接点击（`#self`、`#home`）。
- 现在：三种都是 0 个。
- 看得见、可点的标签，新旧都是 2 次取样全部接得到点击。

**没测到的**
- 「改前」是注入样式模拟的，没有真的退回源码重打包。
- 没有重新打包，因为源码没动；测的是 00:46 的包。
- `strike` 系列以外的场景、整套 call-check、真 iPad、联网、上海和东京都没跑。中文平板没有单独探测。
- 探测只取了开局、开打、到关口三个时刻，`#sos` 是否出现过没有单独记。

**请主会话留意**
1. 这处修法还没提交，要随 C-162 一起提交 `hud.js`，漏了的话这 4 条会再出现。
2. `tools/call-check.mjs` 的 `dark` 场景有句注释说标签淡出后仍接点击，已经过时。这个文件不在我的可改范围，没动。

**可贴进 CHANGELOG 的文字**（C-162 那条已记了修法，这条只补确认）
```
### C-182 确认看不见的标签不再接点击（call-check strikeen 四条）
- 时间：2026-12-30 00:50　谁做的：Opus agent　状态：待验收
- 改了：没有新的源码改动。修法是 C-162 里通用的 `hide`（`src/game/hud.js`）：标签藏起来时除了透明度，再加 `visibility:hidden`。
- 原因：`goto.js` 让带 `data-go` 的标签一律接点击；旧的 `hide` 只改透明度，看不见的「你的关口 · N 米」把舰炮的落点点击变成了「前往关口」。
- 怎么确认的：在检查副本里把旧行为加回去，strikeen 正好 4 条不过；现在的页面 strike、strikeen、strikepad 共 64 条全过。逐个标签查中心点（中文电脑、英文电脑、英文平板）：看不见却接点击的由 2 个变成 0 个，看得见的照样能点。
- 没确认的：改前是用样式模拟的，没有退回源码重打包；真 iPad、联网、上海和东京没试；整套 call-check 没跑。
- 提交：
```

临时文件在 `E:\last-street\.tmp\strikeen\`：`before.txt`、`old-hide.txt`、`after.txt`、`probe.txt`，以及两个脚本 `old-hide-check.mjs`、`probe.mjs`。这次没有画面变化，所以没出图。
