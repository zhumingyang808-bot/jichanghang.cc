# 竞品 SEO 与技术实现分析（competitor-seo-analysis.md）

> **生成日期**：2026-12-16  
> **数据边界**：仅基于竞品页面公开 HTML/DOM/JSON-LD 及移动端视口实测结果分析，未访问 Bing Webmaster 后台或第三方估算工具。

---

## 一、三家竞品 SEO 要素对比

| SEO 检查项 | MeSee (`/rankings/`) | AirPick (`/` & 排行榜) | 找机场 (`/`, `/ranking/`, 测评) |
|---|---|---|---|
| **技术架构** | 类 VitePress/Starlight 静态输出 | VitePress v1.6.4 静态输出 | 静态/服务端直出轻量 HTML |
| **Title / Description / H1** | 唯一完整，含年份与品牌定位 | 唯一完整，含核心词与长尾场景 | 唯一完整，含更新月份与数量（注：SOGO云页 Meta 日期滞后正文 1 个月） |
| **Canonical** | 存在（`https://mesee.net/rankings/`） | 存在 | 存在 |
| **JSON-LD 结构化数据** | 未见复杂 FAQ/ItemList（侧重正文） | 排行榜：`Article` + `BreadcrumbList`<br>首页：`WebSite` + `Organization` | 首页：`WebSite` + `Organization` + `ItemList` + `FAQPage`<br>排行榜：`ItemList` + `BreadcrumbList` + `FAQPage` |
| **Answer-First 结构** | 顶部有「本页要点」5 条摘要框 | 排行榜有方法论开篇，但较长 | 首页与测评页均有「一句话总结」摘要框 |
| **内链密度** | 极高，向榜单子页、品牌页、教程、FAQ 辐射 | 首页辐射强，排行榜页内链极少（仅链 1 家品牌） | 极高，Hub-and-Spoke 辐射网，带归因参数与文末相关阅读卡片 |
| **更新时间管理** | 顶部明确 `更新于 2026-07-21` | 排行榜页脚 `2026/11/14`，首页无可见更新时间 | 全站页头页脚 `2026 年 12 月 4 日`，首页附更新日志时间线 |
| **移动端表现 (390×844)** | 单栏折叠正常，但表格偏长 | 无整页溢出，页面高达 15,056px，表格压缩换行 | 无整页溢出，页面 11,046px，表格宽 640–677px 需局部横滑 |

---

## 二、Bing SEO 专项吸收与超越要点

1. **吸收找机场的强 Schema 与 E-E-A-T 信号**：
   - 全站部署 `Organization` + `WebSite`（含站内搜索 `SearchAction`），每页部署 `BreadcrumbList`，榜单/分类页部署 `ItemList`，评测与知识文章部署 `Article`，仅在页面实际可见真实问答时按需部署 `FAQPage`。
   - 为每页维护准确的 `lastmod`（同步至 XML Sitemap、页面可见日期与 JSON-LD `dateModified`），杜绝“正文 12 月、Meta 11 月”的不一致。
2. **吸收 AirPick 的技术深度与语义层级**：
   - 保持严谨的 H1（每页唯一）→ H2 → H3 层级，所有核心页面开篇采用 **Answer-First** 结论块，直接回应用户搜索意图，方便 Bing 搜索摘要与 AI 摘要提取。
3. **解决三家竞品的移动端与内链短板**：
   - 杜绝 15,000px 级超长重复页面和 677px 宽表横滑痛点；确保全站 30 家品牌在排行榜、首页、价格页、计算器与知识文章之间实现双向可抓取内链，无孤立页。
   - 接入 `Bing Webmaster Tools` 验证准备与 `IndexNow` 密钥路由/推送脚本模板（本地建设阶段不执行正式上线提交）。
