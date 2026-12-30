---
name: ls-portal
description: 第九日（旧名末街）门户页的做法：四种屏幕的断点、文案和数字的规矩、字体怎么重做、不能改的名字、预算、加新页面的步骤、检查命令。改门户（地球、城市卡、登记、军械、档案收录、纪事）的界面、文案或数据前先读。样子听 nd-art 和 nd-ui。
---

# 门户页：做法、预算、检查

**样子听 `docs/design/ninth-day/ART.md` 第 4、12、13 节和 `nd-art`、`nd-ui`；文案听 `docs/design/ninth-day/STORY.md` 第 10 节。** 旧版全文在本目录 `reference.md`，动哪一块先读它对应的那一节。对局界面归 `ls-ui-design`。

## 硬规矩

1. **内部键不改名**：`cn` / `us` / `ru` = 亚洲 / 美洲 / 欧洲，和游戏的 `arsenal=`、浏览器里存的旧值是同一套；`ls.intro`、`ls.seen` 也不改。
2. 旗帜原样用，只放身份牌和登记页，只有一份代码 `src/shared/flag.js`；不写国名、不写现实型号。
3. 红只给正在发生的坏事；没做的功能用骨白印或虚线灰，不许有点了没反应的东西。
4. **数字要诚实**：没有真的在线人数就不写；演示数据标明；还没进规则的标「还没接进对局」。
5. 第一次来的人先打后填表：0 次打字，最多 2 次点击。不做签到、倒计时奖励这类留人花样。
6. 文字全在 `src/portal/text.js`，中英文各一份；宋体字要加进 `serif()` 再重做字体。夜数只从 `src/shared/night.js` 取，不写月日。
7. 联邦加成只改 `federation.js`，哪些车已列装只改 `service.js`（都在 `src/portal/`）。
8. 存取走 `keep()`，不直接调 `localStorage`；去游戏的地址只用 `play(城)` 拼。
9. 展示页的样式不许用主页已有的类名；不用正则后行断言（老 Safari 整个打不开）。
10. 可点的不小于 44×44，字对比不低于 4.5:1；新加的固定块写进 `portal-check.mjs` 的 `piled()`。

## 预算

首屏三个文件 gzip ≤300 KB；文字 1 秒内出现；地球 ≤12 次绘制、≤6 万个点、没有后处理；不在前台就停画；不预先加载游戏，不发网络请求。精细模型点进去才下载，iPad mini 转动不卡（`REVIEW.md` B8）。

## 命令（前面加 `node tools/heavy.mjs`）

```
python tools/portal-font.py            # 改了文案必跑
python src/portal/dossier/font.py      # 接着跑
node src/portal/dossier/shapes.mjs     # 模型外形改了才跑
node tools/portal-build.mjs            # 打包，报体积
node tools/portal-check.mjs [段名]     # 走查；机器忙时分段，段名见「命令」一节
node tools/portal-webkit.mjs           # Safari 内核
VER=v3 node tools/portal-shots.mjs pc_globe,phone_city   # 出图，旧图不覆盖
node tools/portal-bench.mjs            # 体积、帧、内存
```

## 要做什么 → 看 `reference.md` 哪一节

硬规则 → 六条硬规则 · 字体和字号 → 字 · 印、门牌、灯 → 母题 · 旗 → 联邦的旗 · 按钮和入口 → 主次 · 断点 → 四种屏幕 · 写字 → 文案 · 写数 → 数字要诚实 · 动画 → 动 · 体积 → 预算 · 新页面 → 加一个新页面 · 跑检查 → 命令 · 复灯、攻势圈 → 第三版加的 · 敌人解锁、剪影、展台 → 档案收录和纪事

## `reference.md` 里已经不算数的

「颜色」里「冷白只给天算」；「第三版加的」里的天轨、天算的网；「母题」里的祷文出处和「文案」里的「六城公约」（现在叫零号公约）、天算；开头说的样子基准图。展示页要统一换成「夜」展示台（`nd-ui` 第 11 条）；还没换的那几件，「档案收录和纪事」里的亮度数字仍有效，`portal-check` 的 record 段照着量。
