---
name: ninth-day-keep-making-material
description: 末街的创作素材全部保留，归档在 E:\ninth-day\archive\making，以后做「制作心路历程」视频用
metadata:
  type: feedback
---

12-29 用户：「创作素材都保留 我们后面会 需要生成制作心路历程的视频」。

**Why:** 视频要讲过程，被否掉的版本、前后对比和当时的对话都是素材；而过程图多半在 `.tmp`（不进版本库），以前收尾时会被删掉。

**How to apply:** 不再 `rm` 过程图；清理前先跑 `node tools/keep-making.mjs`（只增不删，复制到仓库外的 `E:\ninth-day\archive\making\files`）；对话记录在 `E:\ninth-day\archive\making\conversation`，要定期补拷（含私人信息，不外发）；`ref-*` 和 `docs/review` 是别人的画面，只作参考，不能进成片。agent 交付报告要写三五句思路变化并指出前后两张图。见 [[ninth-day-zombie-game]]、[[mountain-view-making-of-record]]。

12-29 13:20 故事册第一版做好：`E:\ninth-day\archive\making\story\`（index.html 陈列页、story.md 16 章、quotes.md 150 条原话、gaps.md 缺口）。素材收到约 13:15 为止，以后每个大阶段续写一次。**待做**：没有任何游戏录屏，等机器空下来派 agent 用旧提交逐帧推进补拍（写到 `E:\ninth-day\archive\making\recordings\`）。
