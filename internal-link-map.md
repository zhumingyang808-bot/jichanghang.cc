# 站内链接拓扑报告（internal-link-map.md）

> **自动扫描来源**：`node scripts/audit.mjs` 遍历 `dist/` 下全部 72 个静态 HTML 文件。

## 一、全站内链健康度结果
- **静态 HTML 断链数**：`0`（全部站内 `href="/..."` 均指向真实存在的构建文件）
- **孤立页（入链为 0 的内容页）**：`0`

## 二、核心 Hub-and-Spoke 链接流向
1. **主导航（Header）与三栏页脚（Footer）**：覆盖 `/ranking/`、`/recommend/`、`/stable-airports/`、`/cheap-airports/`、`/value-airports/`、`/airport-prices/`、`/brands/`、`/airport-reviews/`、`/tools/`、`/clients/`、`/knowledge/`、`/about/`、`/methodology/`、`/privacy/`、`/search/`。
2. **首页（`/`）**：直接连向固定前 6 品牌档案（`/brands/kuaili/` 至 `/brands/muguang/`）、4 大价格专题、9 大客户端与 5 篇核心知识文章。
3. **排行榜（`/ranking/`）**：连向全量 30 家品牌档案（`/brands/[brand]/`）及选型工具台。
4. **品牌档案（`/brands/[brand]/`）**：反向链接至 `/ranking/`、`/tools/#calculator`、`/tools/#compare`、`/clients/clash-verge-rev/`、`/clients/shadowrocket/` 及邻近品牌档案。
5. **知识库（`/knowledge/[slug]/`）**：每篇正文均内嵌指向相关知识篇目、对应客户端教程、品牌档案与选型工具的上下文链接。
