---
name: remind-switch-back-to-fable
description: 用户会把主会话换成 Opus 省用量；到了该用 Fable 的步骤时要主动提醒用户用 /model 换回
metadata:
  node_type: memory
  type: feedback
  originSessionId: 49dac33e-4528-4039-8580-ed515782f704
  modified: 2026-11-22T13:31:23.933Z
---

用户有时用 `/model` 把主会话从 Fable 换成 Opus。到了应该由 Fable 做的步骤，主会话（不管当时是哪个模型）要**主动提醒**用户换回 Fable，不要等用户问（用户 2026-11-21：「你要让我换回 fable 的时候主动提醒我」）。

**Why:** 等结果、核对、测试、提交这类活 Opus 就够；但有几类事之前定为留给 Fable。

**How to apply:** 在动手做下面这些事**之前**先停一下提醒：
- 见山的山体塑形、定山形走哪条路（见 [[mountain-view-agent-accuracy]]）
- 看图做审美取舍、给用户看之前的把关（夜空、列表版面、机位候选、接缝对比等）
- 徽章设计图（见 [[mountain-view-badge-two-agents]]）
- ZZZ archive：站点视觉样稿（手机版式、详情页、索引页、暗色模式）、首页选图、帧的取舍标准、设计笔记定稿（见 [[zzz-art-archive-site]]）

2026-11-22 用户再次确认并扩大为所有项目的默认规则：「我会切换回 opus，如果你需要我切换随时要告诉我，写到默认规则里」。反过来也一样：主会话是 Fable 而接下来一长段只是等结果、派活、核对时，也说一声可以换回 Opus。

提醒时一句话说明接下来是哪一步、为什么建议换；用户说不换就继续做，并写明是 Opus 做的判断。
