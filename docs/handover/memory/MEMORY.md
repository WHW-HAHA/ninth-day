# Memory Index

- [末街：全球多人网页尸潮游戏](last-street-zombie-game.md) — **12-29：设计风格第一、资源第二（STYLE.md）；2050 年；第八街区当训练，先做上海东京且不做方格；只做三种兽**；**12-28 夜用户把设定扩成 2035 六城战局：AI「天算」、地球门户页、中美俄三个军械体系、守城/战区/工厂，喜欢 EVA 和 40k 的美术；设计在 `docs/design/WORLD.md`、`EXPANSION.md`，灯塔改静默塔**；在 `E:\last-street`；不能卡顿、至少 30 人守一个大街区；最低设备 iPad mini；新功能先进测试空间 docs/test/lab.html，用户点通过才发布到 docs/game；规则在项目 CLAUDE.md 和 ls-* skill，改动记 docs/CHANGELOG.md + 本地 git；步兵四人一组；没有部署
- [末街：徽章和旗帜用户自己设计](last-street-badges-by-owner.md) — 12-29 用户定；我不设计、不审核，现有标记当占位
- [末街：创作素材全部保留](last-street-keep-making-material.md) — 12-29 用户要做「制作心路历程」视频；不删过程图，归档到 E:\last-street-making（tools/keep-making.mjs）
- [末街：每次回复都列等用户点头的事](last-street-pending-list.md) — 12-29 用户定；按重要性排、一直累着列，清单在 docs/PENDING.md，编号固定
- [资源尽量放 E 盘](resources-on-e-drive.md) — 12-28 用户定：C 盘紧张，新项目、素材、下载、构建产物放 E 盘；搬旧项目时原位置留目录联接
- [生图先给用户看提示词](image-gen-show-prompt-first.md) — 12-29 用户定：调生图 API 前展示完整提示词，一张一张来，点头才生成；用阿里云百炼钥匙
- [后台 agent 每个任务开新的](agents-fresh-per-task.md) — 用户要省 token：做完一个任务就结束，靠文档交接，不把新任务续给旧 agent；没有自动压缩子 agent 的设置
- [派 agent 按难度选模型](agents-model-by-difficulty.md) — 11-21 用户确认默认给 Sonnet 的清单（批量截图、接入登记、多语言、资料核对、文档、新山前半段）；opus 做引擎和跨文件规则；汇报时写明模型
- [默认分工：什么自己做、什么直接派 agent](agents-when-to-delegate.md) — 11-20 长期授权：塑形和审美取舍自己做；认可后的批量截图/检查、接入登记、管线活不用问直接派
- [Fable 额度用完：Opus xhigh 接手](fable-limit-fallback-opus-xhigh.md) — 11-26 用户定：中断的审美 agent 改用 Opus、effort xhigh，写交接节；平时不设强度
- [视觉方案必须附图](options-need-pictures.md) — 推荐和备选都要给图片，做并排对比页，不能只描述
- [PowerShell here-string 坑](powershell-heredoc-quoting.md) — 多行脚本要落文件再跑；Bash 工具还会吃掉一层反斜杠转义并弄乱非 ASCII
- [该换模型时主动提醒](remind-switch-back-to-fable.md) — **所有项目的默认规则（11-22 再次确认）**：用户常把主会话换成 Opus；到塑形、审美把关、徽章设计、ZZZ 站点样稿和设计笔记定稿这些步骤前先提醒用 /model 换回 Fable
