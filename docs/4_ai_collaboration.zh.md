[English](4_ai_collaboration.md) · **中文**

---

# AI 协作

## 背景

这套系统能这么好用，靠的是 AI 如今能帮我处理视觉、批量自动化、月报总结这些活。但让 AI 进入一个私人笔记系统，是有风险的——所以怎么和 AI 协作、以及给它定什么约束，也是 vault 管理里很重要的一块。

我用的是 Claude，下面就以 Claude 为例；其他 AI 工具按需调整即可。

## 设计

### 0. 关闭训练选项

在做任何别的之前，第一件事：

- 在 settings - privacy 中关掉 “help improve Claude”，这样你的信息才不会被用于训练；
- API 模式下默认不会用于训练，所以 API 模式可忽略。

### 1. 文件夹访问分级——把 AI 挡在与它无关的地方之外

[`../CLAUDE.md`](../CLAUDE.md) 里列出详细文件层级和权限访问表。隐私敏感的区域（日记、mental / finance / work 文件夹）默认排除在外。开放的工作区（entity、system、output、knowledge）则可以自由使用。

实际跑下来，隐私权限执行得非常严——日记不允许读、也不允许改。严到什么程度？有时候我自己想让 Claude 动一下日记，它都得先让我去改这个约束文件的措辞，否则不肯动手。

### 2. Agent log——每一次改动都留下痕迹

任何一次碰过 vault 内容的会话结束后，agent 都会往 `8 Output/agent-log/YYYY-MM-DD-description.md` 写一份 markdown 日志，记录：

- 改了什么（涉及哪些文件、哪类编辑）
- 跳过或推迟了什么（附原因）
- 注意到但没有处理的问题
- 留待后续的悬而未决的问题

这是一条纪律，写入了 `CLAUDE.md` 作为顶层约束。成本：每次会话一个很小的文件。收益：一条完整的审计轨迹，几个月后也能轻松重新找回头绪。

完整的讨论见 [`agent_log.md`](agent_log.md)。

## 输入与输出：两个文件夹模式

为 AI 自动化设置的两个 vault 文件夹：

### `7 System/`——agent 的资料库

- **`7 System/Instructions/`**——给 agent 读的 markdown 规格说明和 SOP（标准操作流程）。比如 [`monthly_report_sop.md`](monthly_report_sop.md) 精确告诉 Claude 如何产出一份月报。文件名约束为类型后缀（`_spec`、`_sop`、`_structure` 等），agent 扫一眼文件夹就知道每份是什么类型的文档。
- **`7 System/Scripts/`**——QuickAdd 宏（见 [`2_entity_system.zh.md`](2_entity_system.zh.md) 和 [`3_lifelog_system.zh.md`](3_lifelog_system.zh.md)）。
- **`7 System/Templates/`**——用于新建文件的 Templater 模板。大部分已被 QuickAdd 取代，但日记模板还放在这里。

### `8 Output/`——agent 的产出面

看板、生成的报告、agent log。一切是系统**产物**、而非**源头**的东西。

两个文件夹切分，帮人和 agent 都分清“人的创作产出”和“AI 的创作产出”。agent 可以自由地重新生成 `8 Output/` 里的内容，不能擅自改写 `1 Entity/` 或 `2 Life/` 里的东西。

## CLAUDE.md 的理念

vault 的 `CLAUDE.md` 放在 vault 的同级目录里，Claude 会往上一层读到它——它是这里 AI 行为的**唯一事实来源**。

三条原则：

1. **隐私约束**——清晰严格的文件夹权限划分，访问表可以被任何 agent 执行。
2. **约定被编码进了代码**——QuickAdd 脚本掌管数据录入，规则因此不会漂移。
3. **每一次改动都留下痕迹**——agent log 纪律让 AI 驱动的改动可被审计。

可以根据自己的 vault 需求改写模板，见 [`../CLAUDE.md`](../CLAUDE.md)。
