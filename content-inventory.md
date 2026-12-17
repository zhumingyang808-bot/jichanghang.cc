# 内容资产清单与正文统计（content-inventory.md）

> **更新日期**：2026-12-16  
> **总静态 HTML 页面数**：74 页（含 71 个可索引内容页 + `/tools/` + `/search/` + `/404.html`）

---

## 一、页面构成总览

| 页面类型 | 数量 | 索引策略（`PUBLIC_INDEXABLE=true`） | 说明 |
|---|---:|---|---|
| 核心支柱与专题页 | 8 | `index, follow` | `/`, `/ranking/`, `/recommend/`, `/stable-airports/`, `/cheap-airports/`, `/value-airports/`, `/airport-prices/`, `/airport-reviews/` |
| 品牌档案与评测页 | 31 | `index, follow` | `/brands/` + 30 家品牌独立档案 |
| 客户端目录与指南页 | 10 | `index, follow` | `/clients/` + 9 大主流客户端教程 |
| 深度知识库目录与长文 | 19 | `index, follow` | `/knowledge/` + 18 篇独立知识文章（五大技术专题 1,722–1,996 汉字，其余全部 1,216–1,445 汉字） |
| 信任与规范页面 | 3 | `index, follow` | `/about/`, `/methodology/`, `/privacy/` |
| 工具、搜索与错误页 | 3 | `noindex, nofollow` | `/tools/`, `/search/`, `/404.html` |
| **合计** | **74** | **71 可索引 / 3 排除** | 与 `sitemap-0.xml`（71 条）及 Pagefind（71 页）完全对齐 |

---

## 二、18 篇深度知识库文章有效中文字符统计

> **统计口径**：统计 `src/content/knowledge/*.md` 去除 Frontmatter 后的正文中文字符数（`[\u4e00-\u9fa5]`），不含 Markdown 符号、URL、英文代码与表格分隔符（由 `scripts/audit.mjs` 与 `scripts/phase03-audit.mjs` 实测输出）。

| 文件名 | 正文汉字数 | H2 数 | FAQ 数 | 状态 |
|---|---:|---:|---:|---|
| `iplc-vs-iepl.md` | 1,996 | 8 | 3 | ready（Phase 06 技术专题补强） |
| `bgp-transit-vs-direct.md` | 1,935 | 8 | 3 | ready（Phase 06 技术专题补强） |
| `tun-vs-system-proxy.md` | 1,823 | 8 | 3 | ready（Phase 06 技术专题补强） |
| `peak-hours-performance.md` | 1,820 | 8 | 3 | ready（Phase 06 技术专题补强） |
| `traffic-multiplier-explained.md` | 1,722 | 7 | 3 | ready（Phase 06 技术专题补强） |
| `streaming-unlock-basics.md` | 1,445 | 5 | 3 | ready（1,200+） |
| `what-is-airport-node.md` | 1,393 | 5 | 3 | ready（1,200+） |
| `latency-jitter-packet-loss.md` | 1,376 | 4 | 3 | ready（1,200+） |
| `dns-leak-and-routing-rules.md` | 1,371 | 6 | 3 | ready（1,200+） |
| `subscription-security-and-risks.md` | 1,356 | 5 | 3 | ready（1,200+） |
| `unlimited-time-traffic-packs.md` | 1,321 | 5 | 3 | ready（1,200+） |
| `subscription-import-troubleshooting.md` | 1,295 | 3 | 3 | ready（1,200+） |
| `ai-tools-network-requirements.md` | 1,272 | 3 | 3 | ready（1,200+） |
| `airport-vs-vpn.md` | 1,266 | 5 | 3 | ready（1,200+，新增） |
| `monthly-vs-annual-cost.md` | 1,245 | 4 | 3 | ready（1,200+） |
| `per-gb-cost-calculation.md` | 1,232 | 4 | 3 | ready（1,200+） |
| `vless-reality-hysteria2-protocols.md` | 1,223 | 5 | 3 | ready（1,200+） |
| `airport-risk-and-refund-guide.md` | 1,216 | 4 | 3 | ready（1,200+，新增） |
