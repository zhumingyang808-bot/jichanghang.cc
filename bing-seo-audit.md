# Bing SEO 专项审计与上线监测方案（bing-seo-audit.md）

> **参考标准**：Bing Webmaster Guidelines · 本轮仅完成本地技术就绪，未执行正式上线提交。

## 一、技术基线检查结果
1. **首页与排行榜关键词关系**：首页聚焦「2026–2027 机场推荐与深度评测」，`/ranking/` 聚焦「30 家品牌排名与价格对比」，无标题与 H1 冲突。
2. **品牌实体与结构化数据**：`Organization`、`WebSite`（含 `SearchAction`）、`BreadcrumbList`、`ItemList`、`Article`、`FAQPage`（按需）全部通过 JSON.parse 校验，0 语法错误。
3. **Sitemap 与 IndexNow**：`sitemap-0.xml` 收录 69 个可索引 URL，与 Pagefind（69 页）及 `noindex` 规则 100% 对齐；IndexNow 密钥文件 `public/jch20261216indexnowkeyjichanghangcc.txt` 已随构建产物输出至 `dist/`。
4. **可抓取性与移动端**：正文与核心链接全部输出为静态 HTML，不依赖 JS 渲染；390×844 视口无遮挡。

## 二、Bing 上线后数据记录方案（待正式部署后启用）
- 在 Bing Webmaster Tools 验证域名后提交 `https://jichanghang.cc/sitemap-index.xml`。
- 每周记录一次 Sitemaps 已发现 URL 数、已编入索引数、抓取错误数与 IndexNow 提交回执（注：提交成功不等于已收录，存在 Sitemap 不承诺排名）。
- 按月导出 Search Performance 报表，对照 `keyword-cluster-map.md` 核查展示、点击与平均排名变化，再决定后续内容扩写或内链微调。
