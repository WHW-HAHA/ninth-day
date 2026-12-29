<!-- 游戏设计 reviewer，电脑的视野判断，2026-12-29，原文照存；处理见 ../TRIAGE.md -->

# TECH-039、TECH-040 方案评审（电脑的视野判断）'|" -e "s|end='[^']*'|end='以上是评审意见，不是用户同意。我没有任何程序在跑'|" -e "s|len(o)>4000|len(o)>1500|" -e "s|美术 reviewer，特效批甲批|游戏设计 reviewer，电脑的视野判断|" -e "s|count('ART-1')|count('GD-05')|" .tmp/ex-a4.py > .tmp/ex-g6.py && python -I .tmp/ex-g6.py "C:/Users/user1/.claude/projects/c--Users-user1-Desktop-Project/a9cd61a0-f36f-45bb-bc9d-734ffff80118.jsonl" docs/for-review/findings/game-design-2026-12-29-r6-botsight.md && python -I - <<'EOF'
def rd(p): return open(p,encoding='utf-8',newline='').read()
def wr(p,s): open(p,'w',encoding='utf-8',newline='').write(s)
p='docs/PENDING.md'; s=rd(p); nl='\r\n' if '\r\n' in s else '\n'; L=s.split(nl)
i=[k for k,l in enumerate(L) if l.startswith('| 17 |')][0]
L.insert(i,'| 24 | 电脑队友能不能照着全图的红色，往墙外没灯的尸海打火箭、叫战机和舰炮？用户定过「电脑不许偷看黑处」，又在 C.37 说过打墙外尸海有用。放宽的话只限墙外、只用全图那张 16 米表、信号烟仍要落在亮处，墙内黑处永远不许 | 同意放宽到墙外（主会话）；评审建议先按严格的做，等用户定。没定之前按严格的做 | GD-057 |')
wr(p,nl.join(L))
p='docs/for-review/TRIAGE.md'; s=rd(p); nl='\r\n' if '\r\n' in s else '\n'
s=s.rstrip()+nl+'''
### 游戏设计评审对电脑视野的答复（原文 `findings/game-design-2026-12-29-r6-botsight.md`）

| 编号 | 级别 | 结论 | 处理 | 派给谁 |
|---|---|---|---|---|
| TECH-039 第 1 条 | P1 | 火箭落点、支援选点只算看得见的人：**同意** | **执行** | C-140 |
| GD-056 | P1（方案条件） | 轻武器不能一刀切，否则子弹会穿过暗处的人。分三种情况 | **执行**，按他的表 | C-140，和上一条分开改、分开报数 |
| GD-058 | P2 | 塔可以知道哪里危险，但不计墙外尸海；不做慢速搜索 | **执行** | C-140 |
| 支援门槛 | — | 不降 | 照办 | — |
| GD-057 | P2 | 电脑能不能往墙外没灯的尸海打 | **报用户定**，PENDING 24；没定前按严格的做 | — |
| 先后 | — | 排在 C-132 的规则返工之后、每城 80 局基线之前 | C-140 先在副本里做，C-132 交付后再落进工作目录 | 主会话 |
'''.replace('\n',nl); wr(p,s)
EOF
git add docs/PENDING.md docs/for-review/TRIAGE.md docs/for-review/findings/game-design-2026-12-29-r6-botsight.md && git commit -q -m "Bot sight plan approved with conditions; one question for the owner (PENDING 24)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" && git log --oneline --stat -1; node tools/heavy.mjs --status
