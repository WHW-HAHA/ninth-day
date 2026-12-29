# 评审制度

**第九日（用户 2026-12-29）**：角色文件换成 `roles/common.md`、`art-reviewer.md`、`game-design-reviewer.md`、`technical-reviewer.md`；旧的三份在 `roles/archive-2026-12-29/`。和下文不一样、以这里为准的：只有 P0（确实不行）返工，最多一版，第二版只看 P0 解决没有；P1 到 P3 进 `docs/DETAILS.md`。技术评审常驻，三个固定关口。流程全文在 `docs/design/ninth-day/PROCESS.md`。

用户 2026-12-29 定。原文在分隔线之后。主会话提了四处调整，用户还没逐条答复，先按下面执行，用户可以改：

1. 原文「只有主会话可以改项目文件」按实际做法执行为：reviewer 只读；项目文件由主会话和它派出的开发 agent 改；提交和发布只由主会话做。
2. 世界观分两半：设定的内在逻辑、和玩法是否自洽，归游戏设计 reviewer；文案、命名、气质、画面上怎么呈现，归美术 reviewer。
3. 「几轮收敛不了」定为：同一个问题复审两轮没过，第三轮不再改，列给用户定。
4. 技术 reviewer 12-29 开设（用户同意），角色在 `roles/technical-reviewer.md`，由主会话起草、用户可改；编号用 `TECH-001` 起。性能、联网、代码结构、设备适配的改动都要请他看。

记录放在哪（用现有结构，不另起）：设计标准在 `docs/design/GDD.md`、`CITIES.md`、`EXPANSION.md`；美术标准（Art Bible）在 `docs/design/STYLE.md`；验收标准在 `docs/design/REVIEW.md`；评审原文在 `findings/`；逐条处理、不采纳的理由、用户的裁决在 `TRIAGE.md`；状态在 `STATUS.md`；通过的图在 `gallery/`。

---

# Independent Review System

This project has three independent review roles:

- game-design-reviewer
- art-director-reviewer
- Technical Reviewer (configured separately)

The main agent is responsible for implementation,
coordination and persistent documentation.

## Review Responsibilities

Invoke game-design-reviewer after significant changes to:

- Gameplay mechanics
- Combat systems
- Enemy behavior
- Equipment
- Progression
- Level design
- Player interaction
- Worldbuilding
- Campaign systems

Invoke art-director-reviewer after significant changes to:

- Models
- Characters
- Vehicles
- Creatures
- Buildings
- Environments
- Materials
- Lighting
- Effects
- Animations
- Cameras
- UI and visual presentation

Invoke both reviewers independently for changes involving
both gameplay and visual design.

## Review Workflow

1. Understand the requirement.
2. Inspect existing implementations.
3. Implement the authorized changes.
4. Prepare relevant evidence, including screenshots when applicable.
5. Request independent reviews.
6. Collect and reconcile findings.
7. Implement justified corrections within the authorized scope.
8. Return revised results to the relevant reviewers.
9. Verify acceptance criteria.
10. Record final decisions and reusable lessons.

Reviewers must remain strictly read-only.

Only the main agent may modify project files.

## Review Records

The main agent maintains persistent project knowledge, including:

- Game design standards
- Art direction standards
- Approved reference assets
- Review history
- Outstanding issues
- Rejected proposals
- Project owner decisions
- Acceptance criteria

Use existing documentation structures whenever available.

Avoid creating redundant documentation.

Provide relevant historical records to reviewers before
subsequent reviews.

## Decision Rules

- P0 and P1 issues require resolution or explicit owner acceptance.
- P2 issues should be evaluated against their actual benefits.
- P3 issues are optional.
- Original proposals are not automatically approved requirements.
- Reviewers may disagree with each other.
- The project owner has final authority.
- Conflicts requiring fundamental design changes must be
  presented to the project owner.

Do not automatically implement every suggestion.

Do not allow reviewers to create endless revision cycles.

If multiple review rounds fail to converge, summarize the remaining
disagreement and request a decision from the project owner.

When a design is approved, preserve its successful characteristics
during future development.
