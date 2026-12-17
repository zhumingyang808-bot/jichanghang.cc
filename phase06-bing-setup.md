# Phase 06 Bing 搜索引擎接入与增长监测方案（phase06-bing-setup.md）

> **适用域名**：`https://jichanghang.cc`  
> **状态**：本地技术就绪（尚未向 Bing 发送正式提交请求，待上线授权后执行）

---

## 一、Bing Webmaster Tools 接入步骤（待上线授权后执行）

1. **站点添加与所有权验证**：
   - 登录 Bing Webmaster Tools，添加站点 `https://jichanghang.cc/`。
   - 推荐验证方式：使用域名 DNS TXT 记录验证（或通过 Cloudflare 控制台直接完成 TXT 验证），其次可使用 HTML meta 标签或站点根目录验证文件。
2. **Sitemap 首次提交**：
   - 上线并确认 `https://jichanghang.cc/sitemap-index.xml` 返回 HTTP 200 后，在 Bing Webmaster Tools「站点地图」提交：
     - `https://jichanghang.cc/sitemap-index.xml`
   - 核查解析状态是否识别出 `sitemap-0.xml` 内的 **71 条可索引 URL**。
3. **IndexNow 密钥核验与首次按需推送**：
   - 密钥文件位置：`https://jichanghang.cc/jch20261216indexnowkeyjichanghangcc.txt`
   - 密钥内容：`jch20261216indexnowkeyjichanghangcc`
   - 确认线上访问返回 HTTP 200 且 `text/plain` 内容精确匹配后，再针对首批重点支柱页与更新页发送一次批量 IndexNow 请求（后续仅在文章或价格数据真实更新时触发，不重复轮询推送）。
4. **URL 检查抽样（URL Inspection）**：
   - 上线后使用 Bing「URL 检查」工具对首页、`/recommend/`、`/ranking/`、`/airport-prices/`、`/brands/kuaili/` 执行一次实时抓取测试，确认无 `noindex`、无重定向环或资源屏蔽。

---

## 二、上线后每周搜索增长监测体系（真实数据口径）

所有后续运营数据直接记录于 [bing-growth-tracker.csv](file:///c:/Users/Lenovo/Desktop/马来/jichanghang.cc/bing-growth-tracker.csv)，**严格以 Bing Webmaster Tools 后台导出数据为准，禁止任何估算或模拟填充**：

| 监测维度 | 采集来源 | 观测频率 | 重点观察对象 |
|---|---|---|---|
| **收录页面数量** | Bing 索引覆盖率 / Sitemap 统计 | 每周一次 | 全站 71 条 Sitemap URL 收录进度 |
| **展示次数 / 点击次数 / CTR / 平均排名** | Bing 搜索表现报告 | 每周一次 | 首页、`/recommend/`、`/ranking/`、`/airport-prices/`、前六品牌档案 |
| **核心与长尾查询词** | Bing 关键词表现 | 每周一次 | `机场推荐`、`2026机场推荐`、`机场排行榜`、`IPLC`、`每GB成本` 等 |
| **新增收录与未收录排查** | Bing URL 检查工具 | 每周一次 | 检查是否存在发现未抓取或重复规范判定问题 |
