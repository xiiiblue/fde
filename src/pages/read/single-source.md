---
layout: ../../layouts/Reader.astro
title: 一源多端分发链路
description: 一份 Git 源稿如何同步驱动免登录知识站、群机器人与员工工作台，彻底消灭多头维护。
---

# 一源多端分发链路

> **本页 1 分钟速览**：① 所有业务文档只在 Git 知识仓库维护一份唯一源稿，杜绝多处后台手工改稿导致的口径分叉；② 通过确定性脚本自动派生为“免登录知识站、群机器人知识包、AI 员工工作台知识库”三种形态；③ 同步工作台时自动剥离网页装饰标签并按路径原地更新，保住既有文档编号和历史引用。

业务知识整理出来之后，不同角色的查阅习惯完全不同：
- 业务负责人和运维同事想**在浏览器里免登录直接打开、随手搜索公式和排查表**；
- 一线值班人员习惯**在日常工作群里随口问一句机器人**；
- 在 AI 员工工作台里办业务时，模型需要**按当前登录员工的岗位权限精准检索、回读原文并附带参考链接**。

如果给这三个入口各自维护一份 Word 或后台文档，不出一个月，三处口径就会完全分叉。HiveFDE 的做法是**严守单一真相源：所有修改只发生在知识仓库的源文件，三端全部由确定性构建脚本派生。**

<figure class="fde-figure">
<svg viewBox="0 0 820 230" role="img" aria-label="单一知识源头向内网知识站、群机器人与工作台三端自动分发示意图">
<defs>
<marker id="dist-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
<path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)"/>
</marker>
</defs>
<rect x="20" y="60" width="196" height="108" rx="12" fill="var(--accent-soft)" stroke="var(--accent-line)" stroke-width="1.3"/>
<text x="118" y="92" font-size="14" font-weight="700" text-anchor="middle" fill="var(--accent)">唯一源头（Git 知识仓）</text>
<text x="118" y="116" font-size="12" text-anchor="middle" fill="var(--ink-soft)">业务速查 · 专题问答</text>
<text x="118" y="136" font-size="12" text-anchor="middle" fill="var(--ink-soft)">分析方法 · 典型案例</text>
<text x="118" y="156" font-size="11" text-anchor="middle" fill="var(--muted)">统一维护基线与哈希校验</text>
<line x1="216" y1="90" x2="292" y2="48" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#dist-arrow)"/>
<line x1="216" y1="114" x2="292" y2="114" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#dist-arrow)"/>
<line x1="216" y1="138" x2="292" y2="180" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#dist-arrow)"/>
<rect x="296" y="16" width="504" height="58" rx="10" fill="var(--surface)" stroke="var(--line-strong)"/>
<text x="316" y="40" font-size="13.5" font-weight="700" fill="var(--ink)">形态一：内网静态知识站（面向人类直接阅读）</text>
<text x="316" y="60" font-size="12" fill="var(--muted)">保留矢量图示与卡片排版 · 静态生成全文检索 · 构建后自动跑 30 组业务词命中验收</text>
<rect x="296" y="86" width="504" height="58" rx="10" fill="var(--surface)" stroke="var(--line-strong)"/>
<text x="316" y="110" font-size="13.5" font-weight="700" fill="var(--ink)">形态二：即时通讯群机器人知识包（面向群内即问即答）</text>
<text x="316" y="130" font-size="12" fill="var(--muted)">按选文清单过滤研发草稿 · 写入版本号与 SHA-256 校验清单 · 原子切换生效目录</text>
<rect x="296" y="156" width="504" height="58" rx="10" fill="var(--surface)" stroke="var(--line-strong)"/>
<text x="316" y="180" font-size="13.5" font-weight="700" fill="var(--ink)">形态三：AI 员工工作台知识库（面向按岗检索与引用）</text>
<text x="316" y="200" font-size="12" fill="var(--muted)">自动剥离网页 SVG/HTML 标签 · 增量原地更新保留历史文档编号 · 员工端回读验证</text>
</svg>
<figcaption>图 3：一源多端分发链路——按受众裁剪展现形态，同时用基线校验锁死三端内容一致性。</figcaption>
</figure>

## 三个形态各自要处理哪些工程细节

同一份内容发往三个不同端，并不是简单 `cp` 复制过去就行，每个端都有必须提前解决的“格式摩擦”：

1. **内网静态知识站**：适合放原生 SVG 架构图、交互试算器和完整交叉链接，但必须把外链图片、未脱敏调试信息挡在门外，并在构建阶段自动检查零断链、零越权外链，以及核心业务词（如“亮灯率计算方式”“一控多灯”“工单闭环”）搜索全部命中前五。
2. **群机器人知识包**：群聊问答只需要“已整理好的业务手册”，不应该把研发期核对记录、测试脚本或待确认空白表单塞进去干扰检索。同步脚本必须先校验本地仓库处于干净主干、核对全量选文哈希，再原子切换到运行目录。
3. **AI 员工工作台知识库**：
   - **剥离网页装饰标签**：静态站里很好看的 `<figure><svg>...</svg></figure>` 如果原样传进工作台纯文本知识库，会变成几百行无意义的坐标代码，既浪费上下文又污染全文检索。导出脚本必须在生成工作台副本时干净剥离这类块，保留文字表述。
   - **原地更新，保住旧文档编号**：线上已经有很多历史对话、规范或网页链接指向某篇文档的固定编号。刷新工作台时必须按路径匹配原地更新版本（未变文档跳过），绝不能“先全删再重建”，否则所有既有引用链接会瞬间失效。

## 为什么这套链路能极大降低维护心智

只要一源多端跑通，以后业务方确认了一条新口径、或者修补了一处笔误，维护动作就是固定的机械流程：改 Git 源稿 → 跑自动化测试与维护基线更新 → 依次执行知识站发布、群机器人同步、工作台增量刷新。全程可核验、可回滚，不再担心“到底哪个入口忘了更新”。
