[English](3_lifelog_system.md) · **中文**

---

# 生活记录系统

## 背景

我生活里有些东西是事件，不是实体。而它们唯一的存在记录就是记忆，很容易丢失。

- *上次洗床单是什么时候？*
- *宠物上次驱虫是什么时候？*
- *过去半年我的体重趋势是怎样的？*

我以前把这些写进日记。它们勉强算找得到——但无法聚合。我没法直接问“把体重随时间的变化给我”或“上次大扫除是什么时候”，除非手动翻日记或者搜索。数据就在那里，却是隐形的。

## 设计

生活记录（lifelog）= 一个结构化的事件层，与日记分开。

每一条记录都是一篇小小的笔记，只有结构化的 frontmatter，**没有正文**。单看一条没什么价值，价值是后面汇总出来的。

## 五种类型

这是我目前的用法，但生活记录完全因人而异——按你自己生活里真正需要记的东西来调就好。

| 类型 | 文件夹 | 记录什么 |
|---|---|---|
| Body Measurement | `2 Life/Lifelog/Body Measurement/` | 体重、体脂、肌肉、代谢 |
| Housework | `2 Life/Lifelog/Housework/` | 洗衣 / 大扫除 / 器材保养 |
| Coffee Beans | `2 Life/Lifelog/Coffee Beans/` | 烘焙商、烘焙度、开封 / 喝完日期 |
| Pet Grooming | `2 Life/Lifelog/Pet Grooming/` | 美容类型、地点、价格 |
| Pet Medical | `2 Life/Lifelog/Pet Medical/` | 诊所、诊断、用药、理赔 |

全部通过 [`../scripts/log_tracking.js`](../scripts/log_tracking.js) 这一个 QuickAdd 宏录入：选好类型，按提示填对应字段。这个脚本还可以内嵌进对应的看板（见下文）——这样你在看结果和趋势的时候就能顺手录入，符合直觉。

每种生活记录类型的完整字段定义——每个字段、选项列表、文件名规则——见 [`entity_lifelog_reference.md`](entity_lifelog_reference.md)。

## 闭环：看板

如果只往生活记录里写，它毫无价值。另一半是可视化——没有它，你只是在做数据录入。

[`../examples/lifelog-dashboard/BODY PAGE.md`](../examples/lifelog-dashboard/BODY%20PAGE.md) 是参考用的看板，使用了 vault 同一套设计系统：纯 DataviewJS，从 `2 Life/Lifelog/Body Measurement/` 读取数据，渲染出：

- 一个数值网格，带趋势徽标（与上一次读数相比的升 / 降）
- 一个 `1M / 3M / ALL` 时间范围筛选器
- 六张折线图
- 一个分页的全记录表格
- 一个 `LOG BODY` 按钮，通过 QuickAdd 触发新记录，把“读 → 写”闭环合上

![BODY PAGE 看板在 Obsidian 里渲染后的样子](../assets/lifelog.png)

*`BODY PAGE.md` 渲染后的样子——带趋势徽标的数值网格、`1M / 3M / ALL` 筛选器、六张折线图。*

在源 vault 里，其他生活记录类型也是同一套模式——HOUSEWORK PAGE（用“上次是什么时候”来追踪“床单该再洗了吗”）、GEAR PAGE、MEDIA PAGE 等等。
公开 repo 只附带 BODY PAGE 作为参考；其余的结构相同，各自从自己的生活记录文件夹读取。

关键点：看板需要根据需求来定，每个看板都去呈现这个数据本身要回答的问题：身体数据 → 随时间的趋势；家务 → 距上次过了多久；媒体 → 状态看板。生活记录文件夹只是数据；是看板把它变成了知识。
