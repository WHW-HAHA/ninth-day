---
name: fable-limit-fallback-opus-xhigh
description: Fable 额度用完时，中断的审美 agent 改用 Opus、effort xhigh 接手（用户 2026-11-26 定过一次）
metadata:
  node_type: memory
  type: feedback
  originSessionId: 49dac33e-4528-4039-8580-ed515782f704
  modified: 2026-11-26T21:04:21.846Z
---

2026-11-26 见山像素版两个 Fable agent（出场小样）因 Fable 额度用完中断，主会话本打算等 23:00 额度恢复再让它们续；用户说「你用 Opus Extra high 让他们两个继续吧」。

**Why:** 用户不想为审美活干等额度恢复；Opus 用最高一档思考强度顶上。

**How to apply:** Fable 额度用完、有审美 agent 中断时，直接开 Opus（`effort: xhigh`）新 agent 接手，在任务文档写「交接」节列出留下的文件，并告诉用户。中断的 agent 不能换模型续，`SendMessage` 只会用原模型。平时派 agent 仍不设强度（用户的默认规矩）。这是我从一次决定推广的，用户若另有说法以用户为准。相关：[[agents-model-by-difficulty]]、[[remind-switch-back-to-fable]]。
