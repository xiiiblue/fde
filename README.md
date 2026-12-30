# HiveFDE 公开站点

**HiveFDE** 是面向公开读者整理的“企业 AI 业务落地（前线部署工程，FDE）方法论”静态网站，与 [ACDL](https://www.bluexiii.com/acdl/)（研发协同）、[HiveFlow](https://www.bluexiii.com/flow/)（自动化交付）和 [HiveLaunch](https://www.bluexiii.com/launch/)（多环境持续发布）共同构成蜂巢工程方法论四部曲。

线上访问地址：`https://www.bluexiii.com/fde/`

## 定位与脱敏边界

- 本站为纯静态文档网站，不包含业务后端、数据库、账号体系或任何生产环境连接能力。
- 全站内容提炼自真实复杂行业（城市基础设施照明运维）的 AI 落地重构、评测降本与调优演进实践，所有案例均已彻底脱敏为合成示范，不含任何真实公司名、客户名、城市地名、库表名、源码类名或内网地址。
- 本站当前版本为 **V1.1**（共 14 篇公开方法手册）：提炼自单一行业的长程实战，将在后续更多行业的检验中持续修订。

## 本地开发与验证

需要 Node.js 24.18.0+ 与 npm。在 macOS 上运行测试前请设置 `TMPDIR=/tmp`：

```sh
npm ci --ignore-scripts
npm run dev
TMPDIR=/tmp npm test
```

`npm test` 会执行静态构建，并自动核验：
1. 首页、404 页与全部 14 篇阅读页产出完整；
2. `/fde/` 子路径下全部站内链接与段落锚点有效；
3. 本地全文索引 `/fde/search-index.json` 与目录完全对齐；
4. 公开脱敏红线扫描（确认构建产物零敏感词、零内网地址、零真实库表/类名及禁用词泄露）；
5. `.nojekyll`、许可证、四部曲互链、长章速览与页脚合规信息完整。

## 许可与来源

本站实现与公开方法论正文采用 [Apache-2.0](LICENSE) 许可，第三方声明见 [NOTICE](NOTICE)。图标来自 Tabler Icons（MIT，见 [tabler-license.txt](public/tabler-license.txt)）。
