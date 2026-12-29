---
name: powershell-heredoc-quoting
description: "This harness's PowerShell strips double quotes from @'...'@ here-strings — write a temp .py/.sh file instead"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: e7bda9fb-9004-44bf-b089-e6da03865863
  modified: 2026-07-28T07:41:22.664Z
---

在本机 harness 的 PowerShell 工具里用单引号 here-string 传多行代码给 `python -c` 会**丢掉里面的双引号**：`print("x:", n)` 变成 `print(x:, n)` → SyntaxError。

**Why**：命令经过 harness 的包装层（`-Command "..."` + 转义重写）时，here-string 内部的引号没被完整保留。这与 PowerShell 本身的 here-string 语义无关，所以照文档写也会中招。

**How to apply**：多行脚本一律先用 Write 工具落到 scratchpad 目录的 `.py` / `.sh` 文件，再 `& python.exe <path>` 调用。单行、无引号的命令才直接内联。Bash 工具的 heredoc 不受影响，可正常使用。

---

**同源的第二个坑：计划任务参数里不能放非 ASCII。** 用 `New-ScheduledTaskAction -Argument "... -Label `"收盘后30分钟`""` 注册后，任务实际跑起来时中文变成 `鏀剁洏鍚?0鍒嗛挓`（UTF-8 被按 GBK 解），且**不报错**——只有看日志或收到的消息才发现。

---

**第三个坑：Bash 工具会吃掉一层反斜杠转义。** 2026-08-19 用 `python - <<'PY'` 传补丁脚本时，
源码里的 `return "
".join(body)`（字面反斜杠+n）在我的期望字符串里写成 `"\n"`，
到 Python 手上却变成了**真换行符**——匹配必然失败，且报错信息里两边 repr 看起来一模一样，很难看出差别。
同一批操作里 `⚡` 也被转成了乱码 `‚ö°`（UTF-8 被按 Latin-1 解一次）。

**How to apply**：用 Bash heredoc 传 Python 补丁时，**匹配串里避开反斜杠和非 ASCII**——
按行号或用不含反斜杠的相邻行定位；非 ASCII 字符用 `chr(0x26A1)` 这类写法构造。
改完立刻 `grep | cat -A` 或数一下出现次数验证，别信"assert 过了就没事"。

---

**How to apply**：计划任务的 `-Argument` 一律只传 ASCII key（如 `close30`），中文措辞放在被调用的 Python/脚本内部做映射。见 `scripts/earnings_push.py` 的 `LABELS`。同理，wrapper 里要设 `$env:PYTHONIOENCODING = "utf-8"`，否则 Python 打印中文到日志会 `UnicodeEncodeError: gbk codec`。

---

**第四个坑：`Select-Object -First N` 会掐死上游进程。** 2026-09-16 用
`& python.exe -m bb_monitor.highs ... | Select-Object -First 6` 验证推送，
拿到 exit -1。`-First` 满足后会向上游抛 StopUpstreamCommandsException 终止管道，
python 可能在发出 Telegram 之前就被杀掉了——而 console notifier 已经打印过报告，
**输出看起来完全正常**，无法判断到底发出去没有。`-Last N` 不受影响（它必须读完整个流）。

**How to apply**：验证任何**有副作用**（发消息、写文件、调 API）的命令时，
先 `$out = & cmd 2>&1` 落到变量，再 `$out | Select-String ...` 过滤，
并检查 `$LASTEXITCODE`。绝不用 `-First` / `head` 截断这类命令的输出。
