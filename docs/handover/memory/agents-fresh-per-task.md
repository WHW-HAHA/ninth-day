---
name: agents-fresh-per-task
description: 用户要省 token：后台 agent 每个任务开新的、靠文档交接；派每个 agent 时都要告诉它怎样少占上下文（「如何 compact」）
metadata:
  node_type: memory
  type: feedback
  originSessionId: 49dac33e-4528-4039-8580-ed515782f704
  modified: 2026-11-19T18:29:04.406Z
---

用户原话（2026-11-19，「看山」项目里，见 [[mountain-view-meili]]）：「每个 agent 当它在完成一个具体的任务之后，要 compact 一下它的 context。用来节省 token。」同日稍后又说：「还有为了省token 注意 告诉每个agent 如何compact」。

Claude Code 没有「子 agent 做完任务后自动压缩」的设置或 hook，agent 也不能自己执行 `/compact`（hook 只能跑命令，不能触发压缩；`autoCompactWindow` 最低 100000，会连主会话一起影响，是否作用于子 agent 我没有验证）。

**Why:** 之前我用 SendMessage 把一轮又一轮新任务续给同一个 agent，地球 agent 和贡嘎 agent 各自累计到 40 万到 60 万 token，旧上下文每轮都重新计费。

**How to apply:**
- 一个 agent 做完一个具体任务就结束；交回前让它把交接信息写进对应层的文档；下一个任务开新的 agent 并让它先读文档。只在对刚交回的任务做小修补时才续用旧 agent。
- 派每个 agent 时，在任务说明里明确让它照「少占上下文」的规矩做：只读需要的片段、截短命令输出、少看图且先缩小、阶段性把状态写进文档、上下文太大就写好文档交回让新 agent 接手、报告要短。「看山」项目里这些写在 `Mountain view/CLAUDE.md` 的「给后台 agent：怎样少占上下文」一节，任务说明里点名让它读；别的项目没有这一节时，把这几条直接写进任务说明。
- 这是我对用户要求的落实方式（agent 无法真的 compact），不是用户逐字指定的做法。
