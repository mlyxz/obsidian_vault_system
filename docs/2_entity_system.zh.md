[English](2_entity_system.md) · **中文**

---

# 实体系统

## 背景

一旦真的开始写日记，生活里那些反复出现、又跟外部信息打交道的名词就冒出来了——也就是实体（entity）：餐厅、咖啡馆、书、电影、最近在关注的概念、在学的领域，甚至是药。它们既出现在日常里，本身又带着不少值得深挖的信息。

举个例子：医生给我的狗开了三种药。我大概会在日记里提一句，但要是把每种药的药效、注意事项都留在日记里，以后想用就麻烦了——所以更好的做法，是给每种药单独建一个文件，靠 Obsidian 的双链连起来。

但这里有个实际问题。一个新建的实体，我要给它填信息，就得点进那个双链——日记写作就被打断了。而且为了方便管理，它还需要一些必要的 frontmatter。

那有没有办法，既不打断写作、又能让每个实体都拿到该有的信息？于是有了这套实体系统——靠 QuickAdd 和一些 JS 脚本实现。

## 设计

三个 QuickAdd 宏：

- **`insert_entity.js`**——书写中途从任何位置触发（配置快捷键，我的是 cmd+option+e）。选实体类型，必要字段在弹出的填空里直接填好，文件会创建在预设文件夹，并在日记光标处插入 `[[实体名称]]`。5–10 秒完成，句子不断。
- **`fill_entity_properties.js`**——用于已经存在的实体页面，调用后自动变成对应模板。
- **`log_tracking.js`**——用途不同，见 [3_lifelog_system.zh.md](3_lifelog_system.zh.md)。

https://github.com/user-attachments/assets/de542399-86ea-428f-909f-a0acc2765538

*书写中途触发 `insert_entity.js`：选实体类型，其余交给逐字段填空——新文件和 `[[wikilink]]` 都在不离开句子的情况下建好。*

## 实体类型

12 种类型，每种都有定义好的 frontmatter 字段结构。子类型和条件字段由宏来处理。

- 地点、组织、人物，这是信息管理三大要素。实际 PKM（个人知识管理）中，组织和人物其实并不重要，可视情况决定是否采用；
- 媒体，主要对应日常生活中的精神消费；
- 消费品、物品，生活中的物质管理；
- Experience 和 Projects，如徒步过的路线、参与过的培训等；

大体分为这么几类，具体如下：

| 类型 | 例子 | 主要字段 |
|---|---|---|
| POI | 咖啡馆、餐厅、博物馆 | subtype, country, city, featured |
| Country、City | 地点占位页（stub） | 极少——通常自动创建 |
| ORG | 企业、组织 | subtype, country, poi |
| Person | 人 | country |
| Media | 书、电影、剧、游戏、播客 | subtype, creator, country, topic, status, featured |
| APP | 软件 | subtype, license type, price, status |
| Gear | 实体器材 | subtype, brand, price, status |
| Drug | 药物 | aliases, purpose, alert |
| Experience | 展览、比赛、训练 | subtype, start/end dates, venue, status |
| Project | 个人项目 | subtype, dates, status |
| Concept | 想法、框架、感兴趣的领域 | related |

**全部 12 种类型的完整字段结构**——每个子类型、条件字段、跨系统链接——见 [`entity_lifelog_reference.md`](entity_lifelog_reference.md)。空白 YAML 模板见 [`../examples/templates/`](../examples/templates/)；带自动反查的完整示例见 [`../examples/entity-case/`](../examples/entity-case/)。

## Mentioned In

每个实体（少数特化类型除外）使用 DataviewJS 块聚合 vault 内所有提及该实体的相关内容，全自动生成，构成你的人生维基：

```dataviewjs
const name = dv.current().file.name;
const pages = dv.pages('-"Templates"')
  .where(p => p.file.outlinks.some(l => l.path === dv.current().file.path));
// ... 对每个链接到这里的页面，把它连同 wikilink 上下文的几行一起列出
```

这是整套系统的核心。靠它，实体页面变成一个活的界面——每一处日记提及、每一条生活记录（lifelog）引用、每一篇相关笔记，都会自动浮现出来，还带着链接上下各一行的上下文。不用手动维护，也不需要另开一个反向链接（backlinks）面板。

比如，我在日记里写过读《德米安》，又导入了 Kindle 上《德米安》的划线和笔记。通过“德米安”这个实体，我在整个 vault 里对这本书的所有消费和思考，就汇到了一处。

渲染效果见 `examples/entity-case/1 Entity/POI/SEY Coffee.md`，那里有三篇样本日记在给它供数据。

## 特化变体

少数实体类型会替换（或补充）Mentioned In 块：

- **Drug** 类型换成一个 **Medical Records** 块——用 DataviewJS 查询 `2 Life/Lifelog/Pet Medical/` 里所有引用过这款药的就诊记录，按日期排序。不用翻页就能回答“每一次用这款药、分别是什么日期、什么症状”。
- **Gear** 类型在 Mentioned In 之外多一个 **Maintenance History** 块——用 DataviewJS 查询 `2 Life/Lifelog/Housework/` 里提到这件器材的 GearMaintenance 记录。“咖啡磨豆机上次保养是什么时候？”立刻有答案。

这个模式可以复制：任何一个有对应生活记录数据流的实体，都能在自己的页面里直接嵌入一个领域专属的聚合块。
