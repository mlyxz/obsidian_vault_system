[English](README.md) · **中文**

---

# Obsidian Vault System

> 一个以写日记为核心的 Obsidian 系统：写下的人、地点、书会自动汇集成页面，零碎的生活数据汇成看板，整套再交给 AI 维护——在每天高频使用中迭代而成，开源供参考。

你照常写日记。那些反复出现的人、地点、书、想法，加上生活里零碎的小数据（体重、宠物驱虫时间、咖啡豆……），它会顺手一并系统化，整理成一份**能查、能回顾**的人生记录。

![实体页在 Obsidian 阅读视图下的样子](assets/sey_entity.png)

*系统里的一个"实体页"——咖啡馆 SEY Coffee 的页面。顶部是它的基本信息，中间是几条关于它的事实笔记（我第一次去的时候因为好奇查询而记录），底部那一长串，是系统自动找出来的、我每一次在日记里提到这家店的内容。整页运行在文中会讲到的 Matisse 视觉系统下。*

<p align="center">
  <img src="assets/entity_insert.png" alt="写日记时一键建实体" width="32%" />
  <img src="assets/lifelog.png" alt="生活数据看板" width="32%" />
  <img src="assets/visual.png" alt="Matisse 视觉系统" width="32%" />
</p>

*从左到右：写日记时一键建实体页、生活数据看板、贯穿全局的 Matisse 视觉系统——下文逐一展开。*

---

## 这适合谁

如果你已经在用 Obsidian 写点东西，却总觉得"写了一大堆，过后既想不起来、也用不上"——这个仓库是给你看的。

你**不需要会写代码**，但需要愿意装几个 Obsidian 社区插件、跟着步骤改几处设置（下面都会讲清楚）。

## 它是怎么运作的：一个例子

假设某天你在日记里写下："今天去了 SEY Coffee，买了一包豆子。"

你只要在写到它时按一个快捷键——几秒钟完成，不打断写作流程，不需要跳出——这个系统就会：

1. 自动给 "SEY Coffee" 单独建一个页面；
2. 那个页面会**自动收集**你过去、以及将来每一次在日记里提到它的地方（连带前后文）。

下次你想起这家店，打开它的页面，你和它的全部交集都在那儿——不用翻日记、不用搜索、不用手动整理。书、电影、宠物的药、最近在想的某个概念……都可以这样处理。

https://github.com/user-attachments/assets/de542399-86ea-428f-909f-a0acc2765538

*上面这个流程的 26 秒录屏——一个快捷键，新页面和它的 `[[wikilink]]` 就在不离开句子的情况下建好。*

这就引出系统里的两个核心词：

- **实体（entity）**——值得单独成页的"名词"：一个人、一个地方、一本书、一个概念。系统帮你把散落在各处的相关记录，自动汇集到这个名词自己的页面上，慢慢长成一部"你的人生维基"。
- **生活记录（lifelog）**——值得记下来的"事件"，而不是名词：这次称的体重、这次洗床单的日期、宠物上次驱虫是什么时候。单看每一条都没什么用，但攒起来、画成图表，就能回答"我最近半年体重怎么变的""床单是不是该洗了"这类问题。

## 缘起

我用 Obsidian，是从写日记开始的，最早就只是纯文本。

写了一年，发现日记里总有些东西反复出现：人、地点、书、最近在琢磨的概念；还有一堆懒得记在脑子里的琐事——体重、咖啡机该洗了、宠物的驱虫时间。我想把前者从日记里拎出来、各自成页，也想把后者好好存起来——这就是后来的实体层和生活记录。但那时维护全靠手动，记是记了，真要用的时候还是只能一页页翻。

真正让整套系统跑起来的，是 AI 能替我维护结构之后：补字段、生成月报、定期做一致性检查。它第一次不再靠我手动撑着；再加上几个更进阶的脚本，可视化和自动化也跟着上了一个台阶。

视觉是我一直没将就的部分。界面不好看，我根本坚持不下去；而一旦停笔，前面那些也就都不成立了。

这是我用了一阵、自己挺满意的版本。开源出来，一是万一对谁有用，二是有人问起"你的 Obsidian 到底怎么用"时，我能直接丢个链接。系统里东西不少，不必全拿——挑用得上的就好；哪怕只是某个思路给了你一点启发，那也挺好。

## 系统的四个部分

整套系统由四块组成，彼此独立——你可以只用其中任意一块。

### 1 · 日常记录：让写日记这件事本身舒服、值得

一套不啰嗦的日记模板（把"做了什么 / 感受 / 零碎想法"分成三段）、一份每月交给 AI 自动生成的回顾月报流程，以及为了"写得舒服、读着也舒服"专门做的视觉系统。日记里"零碎想法"那一段，还可以靠一个 Telegram 机器人从手机随手发送、自动汇入（见另一个仓库 [telegram-to-obsidian](https://github.com/mlyxz/telegram-to-obsidian)）。

→ 详见 [docs/1_daily_writing.zh.md](docs/1_daily_writing.zh.md)

### 2 · 实体系统：不打断写作，顺手建起"人生维基"

写日记时遇到值得单独成页的人、地点、书……按个快捷键，几秒钟就建好页面、并自动收集所有相关记录。就是上面 SEY Coffee 那个例子。

→ 详见 [docs/2_entity_system.zh.md](docs/2_entity_system.zh.md)

### 3 · 生活记录：把零碎的生活数据变成能看的图表

体重、家务、咖啡豆、宠物……快速记一条，系统把它们攒成趋势图和看板，随时回答"最近怎么样""上一次是什么时候"。

→ 详见 [docs/3_lifelog_system.zh.md](docs/3_lifelog_system.zh.md)

### 4 · 和 AI 协作：让 AI 帮你维护，又不越界

这套系统能跑得动，靠的是 AI 帮忙做整理、生成月报、维护结构。这一块讲的是：怎么把 AI 放进一个私人笔记系统里——既让它干活，又用规则把它挡在隐私内容之外。这套规则就写在一个叫 `CLAUDE.md` 的纯文本文件里，放在 vault 旁边——本仓库带了一份，可以直接复制、改成你自己的。

→ 详见 [docs/4_ai_collaboration.zh.md](docs/4_ai_collaboration.zh.md)

## 仓库结构

```
.
├── snippets/   Matisse 视觉系统的 CSS 文件
├── scripts/    3 个脚本——建实体、记生活记录、补全页面信息
├── docs/       每个部分的设计文档（讲清楚"为什么这样做"）
├── examples/   可以直接打开来看的示例
│   ├── entity-case/        演示实体自动汇集的迷你 vault
│   ├── lifelog-dashboard/  能直接渲染的数据看板（自带样本数据）
│   └── templates/          空白模板
└── CLAUDE.md   给 AI 的 vault 操作规则
```

## 快速上手

**只想看看长什么样？** 不用装任何东西——这个页面和 `docs/` 里都有截图，`examples/` 里的文件直接在 GitHub 上点开也能读个大概。

想真正跑起来，需要先装两个 Obsidian 社区插件：[Dataview](https://github.com/blacksmithgu/obsidian-dataview) 和 [QuickAdd](https://github.com/chhoumann/quickadd)。然后：

1. **看实体怎么自动汇集。** 分三步：
   - 把 [`examples/entity-case/`](examples/entity-case/) 这个文件夹，当作一个新的 Obsidian vault 打开；
   - 装好 Dataview 插件后，进它的设置，打开 *JavaScript Queries* 这个开关；
   - 用阅读模式打开 `1 Entity/POI/SEY Coffee.md`。

   你会看到这个实体页的底部，自动列出了 3 篇提到它的日记。
2. **看一个数据看板。** 打开 [`examples/lifelog-dashboard/`](examples/lifelog-dashboard/) （同样作为 vault，以及需要 Dataview）。`BODY PAGE.md` 会用 27 条样本数据，渲染出一个完整看板：数值卡片、趋势曲线、可翻页的表格。
3. **试试视觉系统。** 把 `snippets/` 里的 `.css` 文件复制到你自己 vault 的 `.obsidian/snippets/` 文件夹，在 Obsidian 的 *外观 → CSS 代码片段* 里启用——搭配 Baseline 主题更佳。
4. **接上快捷脚本。** 安装 QuickAdd 插件，按 [docs/quickadd_setup.md](docs/quickadd_setup.md) 配好那 3 个脚本，你就能用快捷键建实体、记数据了。

## 想再深入：参考文档

下面这些写得比较细，**平时可以跳过，需要时再查**（目前仅有英文版；需要某份的中文版，欢迎提 issue）：

| 文档 | 内容 |
|---|---|
| [docs/folder_structure.md](docs/folder_structure.md) | 顶层文件夹的编号结构 |
| [docs/data_conventions.md](docs/data_conventions.md) | 数据格式、命名、标签等约定 |
| [docs/entity_lifelog_reference.md](docs/entity_lifelog_reference.md) | 每种实体 / 生活记录的完整字段定义 |
| [docs/monthly_report_sop.md](docs/monthly_report_sop.md) | 月报生成流程（写给 AI 读的） |
| [docs/visual_system.md](docs/visual_system.md) · [docs/matisse_spec.md](docs/matisse_spec.md) | Matisse 视觉系统：概览 + 完整规范 |
| [docs/quickadd_setup.md](docs/quickadd_setup.md) | QuickAdd 脚本的接入步骤 |
| [docs/agent_log.md](docs/agent_log.md) | "操作日志"机制的说明 |

## 致谢

- 视觉系统基于 **Baseline** 主题（Obsidian 社区主题）。
- 配色逻辑借用 Henri Matisse 的色彩体系。
- [Dataview](https://github.com/blacksmithgu/obsidian-dataview)（含 DataviewJS）by blacksmithgu。
- [QuickAdd](https://github.com/chhoumann/quickadd) by chhoumann。

## 协议

MIT —— 见 [LICENSE](LICENSE)。
