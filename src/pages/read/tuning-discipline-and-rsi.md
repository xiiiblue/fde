---
layout: ../../layouts/Reader.astro
title: 调优的克制、纠偏与持续进化
description: 复盘系统调优最怕的三种“勤奋式走偏”，看清当前一代大模型的边界，以及走向内生自我进化（RSI）的务实节奏。
---

# 调优的克制、纠偏与持续进化

做 AI 业务落地，把系统搭出来很难，但比搭出来更考验工程功力的，是**上线调优阶段怎么管住手**。

在长程实战里我们反复看到一个现象：很多项目不是败在不够努力，而是败在**缺乏大局观和工程审美的“过度调优”**——哪道题错了就在哪打补丁，短期分数看着越来越高，系统整体却越来越脆、越来越碎。

## 一、调优最怕的三种“勤奋式走偏”

以下三个教训都来自真实连续几十轮调优过程中的亲历与及时踩刹车：

### 1. 死抠单个特例，制造全局噪声

在一次周报核算测试里，单日报警条数和全周按日相加的设备台次碰巧出现了同一个数字，容易让人把两个不同单位混为一谈。为了防止模型看岔，一度在核算脚本里加了一条通用规则：“只要不同列出现相同数字，就自动弹出提醒”。

结果拿 2,000 份模拟台账一压测，这条看似聪明的防呆规则一下子扫出了 **4,400 处无关的数字巧合**——比如一条路三晚合计 6 条，碰巧等于另一条路第一晚 6 条，脚本也跟着大惊小怪。最后果断把这条逻辑整段删掉，老老实实回到把单位和口径讲清本身。

> **克制原则**：宁可把通用概念和口径讲透，也不要为了某一道巧合题，往脚本或提示词里写容易误伤全局的特判规则。

### 2. 拆东墙补西墙，表面瘦身实则污染全局

调优中途为了压缩技能入口文字，把一份近万字的技能简介硬生生压到了一千五百字，表面看非常利落。可回头一盘全局上下文才发现，一堆本来只属于单个任务的业务细则被顺手挪进了全局工作规范里，导致全局常驻提示词反倒膨胀了一倍。

这就好比把行李从手提包倒进了大背包，总重量一两没少，还拖累了所有根本用不到这些细则的日常对话。直到重新按“工作规范 / 知识库 / 技能 / 脚本”四层彻底拆清职责，系统才算真正减负。

### 3. 原地刷分过拟合，把通用助手调成应试机器

同一批 30 道测试题，连续调优跑了三十多轮（近千份答卷）之后，所有工程瓶颈基本都暴露并解决干净了。这时候最危险的诱惑，就是继续盯着这 30 道题微调措辞，追求每一道题都滴水不漏。

必须在这里**主动叫停**。一旦继续在老题上原地打磨，模型和提示词就会悄悄长成“只背熟了这 30 道题的应试模板”，换到真实一线工作台里，业务员稍微换种问法就可能翻车。正确动作是：拿到稳定的工程收益后立刻停止刷原题，把优化重点收束到架构减负，切回日常工作台做真实场景抽查，并把未曝光的新题留给下一轮外测。

## 二、为什么现阶段系统级调优离不开“人在回路”？

把上面三次走偏合在一起看，会触及一个非常现实的底层判断：**当前这一代前沿大模型（SOTA，当前最高水平模型），还不足以完全独立胜任系统级的自我调优。**

这并不是否认模型的能力——恰恰相反，这一代模型在查日志、写单测、改脚本、做局部润色上已经极其强悍。但系统级调优真正稀缺的，不是局部解方程的能力，而是三样东西：

- **大局观**：知道什么时候该停手、哪 1% 的指标不值得再花十倍代价去追；
- **工程审美与克制**：能一眼看出“这是在拆东墙补西墙”“这个特判太丑太碎”，果断做减法而不是叠补丁；
- **防刷分自觉**：清楚测试题只是真实世界的抽样，不把手段当成目的。

当前一代模型在这三点上仍极易钻进牛角尖：盯住一道错题就能顺手写出层层叠叠的防呆规则，把精简架构越补越臃肿。因此现阶段做 FDE 调优，**依然必须有人在一旁看住大局、做审美取舍、随时踩刹车纠偏。**

## 三、远景构想：从“外部动手术”走向内生自我进化（RSI）

跳出当下的限制往更远处看，真正理想的形态并不是每次业务变化或体验下滑，都靠人驱动外部编程助手从系统外面“动大手术”，而是让 AI 工作台具备**内生的持续自我改进能力（RSI，Recursive Self-Improvement，指系统定期复盘自身运行记录并自主迭代优化）**。

<figure class="fde-figure">
<svg viewBox="0 0 820 218" role="img" aria-label="HiveFDE 面向未来的内生自我进化四步闭环图">
<defs>
<marker id="rsi-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
<path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)"/>
</marker>
</defs>
<rect x="16" y="26" width="176" height="114" rx="12" fill="var(--surface)" stroke="var(--line-strong)"/>
<text x="104" y="54" font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--accent)">01 · 定时采样线上记录</text>
<text x="104" y="79" font-size="11.5" text-anchor="middle" fill="var(--ink-soft)">按周/月拉取真实会话</text>
<text x="104" y="99" font-size="11.5" text-anchor="middle" fill="var(--muted)">优先抽样高耗时、重问、</text>
<text x="104" y="117" font-size="11.5" text-anchor="middle" fill="var(--muted)">报错与一线人工纠错</text>

<line x1="192" y1="83" x2="216" y2="83" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#rsi-arrow)"/>

<rect x="220" y="26" width="176" height="114" rx="12" fill="var(--surface)" stroke="var(--line-strong)"/>
<text x="308" y="54" font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--accent)">02 · 自动复盘四类病根</text>
<text x="308" y="79" font-size="11.5" text-anchor="middle" fill="var(--ink-soft)">查缓存 · 查检索 · 查脚本</text>
<text x="308" y="99" font-size="11.5" text-anchor="middle" fill="var(--muted)">定位前缀断裂、绕圈翻书、</text>
<text x="308" y="117" font-size="11.5" text-anchor="middle" fill="var(--muted)">参数填反与越界啰嗦</text>

<line x1="396" y1="83" x2="420" y2="83" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#rsi-arrow)"/>

<rect x="424" y="26" width="176" height="114" rx="12" fill="var(--surface)" stroke="var(--line-strong)"/>
<text x="512" y="54" font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--accent)">03 · 四层边界最小改动</text>
<text x="512" y="79" font-size="11.5" text-anchor="middle" fill="var(--ink-soft)">规范 / 知识 / 技能 / 脚本</text>
<text x="512" y="99" font-size="11.5" text-anchor="middle" fill="var(--muted)">各归各层不叠全局补丁，</text>
<text x="512" y="117" font-size="11.5" text-anchor="middle" fill="var(--muted)">优先做减法与口径澄清</text>

<line x1="600" y1="83" x2="624" y2="83" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#rsi-arrow)"/>

<rect x="628" y="26" width="176" height="114" rx="12" fill="var(--accent-soft)" stroke="var(--accent-line)" stroke-width="1.2"/>
<text x="716" y="54" font-size="13.5" font-weight="700" text-anchor="middle" fill="var(--accent)">04 · 沙箱回归与灰度发布</text>
<text x="716" y="79" font-size="11.5" text-anchor="middle" fill="var(--ink-soft)">过基线 + 过未曝光保留题</text>
<text x="716" y="99" font-size="11.5" text-anchor="middle" fill="var(--muted)">确认准度不降、耗时成本改善，</text>
<text x="716" y="117" font-size="11.5" text-anchor="middle" fill="var(--muted)">人工审阅或灰度上线</text>

<path d="M 716 140 L 716 184 L 104 184 L 104 144" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="5 4" marker-end="url(#rsi-arrow)"/>
<text x="410" y="176" font-size="11.5" font-weight="600" text-anchor="middle" fill="var(--accent)">工作台内部定时任务周期驱动 · 越用越顺、越跑越强（先人审后渐进放权）</text>
</svg>
<figcaption>图 4：内生自我进化（RSI）构想——由工作台内部定期复盘真实线上提问并自我迭代，不再依赖外部工具临时动手术。</figcaption>
</figure>

这个构想的核心转变在于**执行主体和素材来源**：

- **执行主体内生化**：不是从外面接外部编码工具来做一次性重构，而是由工作台内部通过定时任务（例如每周一次小复盘、每月一次深度迭代）自己分析自己、自己修补自己；
- **优化素材真实化**：直接吃过去一周或一个月线上真实用户的提问、工具轨迹、回复效果和一线人工纠错，彻底告别“拍脑袋编假题”；
- **发布守门制度化**：每一轮自优化产出都必须先在隔离沙箱跑通自动化体检与未曝光保留题，确认没有引入过度特判、没有让全局规范变胖、速度和成本确实改善，才进入人工审核或灰度生效。

## 四、务实落地节奏：方向一定对，先留约半年窗口

把这个远景写进方法论，不是为了现在就仓促上线全自动自优化，而是为了把**时机判断**也说清楚：

1. **未来一定会发生**：只有走通内生持续进化，企业 AI 业务体系才能从“交付即老化的静态项目”变成“随业务越用越值钱的活系统”。
2. **当下先不急着放手全自动**：结合当前一代 SOTA 模型的全局判断与克制能力，更稳妥的窗口是**预留大约半年时间**。
3. **这半年该干什么**：不必空等模型升级，正好利用这半年把基础设施攒扎实——把线上真实问答的脱敏留痕、一线用户纠错回流通道、四仓自动化体检和未曝光保留测试集全部建齐。等下一代模型在长周期全局规划与反过拟合判断上跨过临界点，底座也已水到渠成，届时再把“系统自己优化自己”的飞轮正式转起来。
