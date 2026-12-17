# 竞品关键词与页面映射分析（competitor-keyword-map.md）

> **生成日期**：2026-12-16  
> **数据来源**：基于 MeSee、AirPick、找机场实际可访问页面的 Title、H1、Meta Description、导航及站内链接结构提取。  
> **声明**：未获取任何竞品的搜索引擎后台搜索量、KD、CPC 或实际排名位置，相关数值均不编造，标记为 `unknown`。

---

## 一、竞品核心关键词与 URL 映射观察

| 关键词簇 | 搜索意图 | MeSee 承接方式（已观察） | AirPick 承接方式（已观察） | 找机场承接方式（已观察） |
|---|---|---|---|---|
| **机场推荐 / 2026机场推荐** | 商业调查 | `/`（导航“首页”）、`/rankings/` | `/`（`AirPick 2026 机场推荐指南`） | `/`（`机场推荐2026：38家机场测评...`） |
| **机场排行榜 / 机场排名** | 商业调查 | `/rankings/`（`2026 机场排行榜 Top 100+`） | `/airport/ranking/top/best-airports-2026` | `/ranking/`（`机场排行榜2026：38家机场排名与价格对比`） |
| **便宜机场推荐** | 商业调查 / 价格 | `/pianyi/` | `/airport/price/cheap/` | `/cheap-airport/` |
| **高性价比机场** | 商业调查 / 价格 | `/analysis/`（价格分析） | `/airport/ranking/` 子分类 | `/best-value-airport/` |
| **专线机场 / 稳定机场** | 商业调查 / 线路 | `/zhuanxian/`、`/wending/` | `/tech/line/iepl/`、`/tech/line/iplc/` | `/recommend/weifeng-stability/`、`/knowledge/line-types-explained/` |
| **机场套餐价格 / 不限时** | 商业调查 / 计算 | `/coupons/`、`/rankings/`（单 GB 图表） | `/airport/price/pay-as-you-go/` | `/ranking/`（四维价格子榜）、`/compare/` |
| **品牌词（品牌名+测评/价格/优惠码）** | 导航 / 商业调查 | `/brands/<slug>`（约 16 个页面） | `/reviews/<brand>/`（宣称 42 家，排行榜仅链 1 家） | `/jichang/<brand>/`（38 家独立测评） |
| **客户端教程（Clash / 小火箭 / v2rayN）** | 操作型 | `/guide/clash-airport`、`/guide/shadowrocket-airport`、`/guide/v2rayn-airport` | `/clash/`、`/tutorial/` | `/guide/clash-verge-rev-windows-tutorial-2026/` 等 |
| **AI 与流媒体（ChatGPT / Netflix）** | 场景调查 | `/rankings/streaming`、`/guide/chatgpt-anti-ban` | `/airport/` 场景入口（未深访） | `/recommend/firefly-streaming-ai/` |
| **故障排查与风险** | 操作 / 风险 | `/faq/`、`/about/` | `/help/`（首页列“节点超时十步自救”） | `/knowledge/`（跑路风险清单、订阅安全） |

---

## 二、关键词策略规律与意图防内耗观察

1. **头部意图必须严格分流**：
   - **找机场**将「机场推荐（`/`）」与「机场排行榜（`/ranking/`）」明确拆开：首页承接“推荐与选型入口 + 前三/前五精选”，`/ranking/` 承接“完整 38 家榜单 + 四维价格子榜 + 排名变化”。
   - **AirPick** 在首页也放了 `Top 12 排行榜`，导致 `/` 与 `/airport/ranking/top/best-airports-2026` 在目标词与榜单内容上出现重叠和冲突。
2. **机场夯（`jichanghang.cc`）的优化映射方案**：
   - `/`：聚焦 **2026–2027 机场推荐与深度评测**（核心枢纽 + 前六精选 + 计算器工具）。
   - `/ranking/`：聚焦 **机场排行榜 / 机场排名**（完整 30 家固定榜单 + 四维价格/单 GB/流量子榜）。
   - `/recommend/`：聚焦 **机场推荐指南**（按人群、设备、AI/流媒体场景选型）。
   - `/stable-airports/`、`/cheap-airports/`、`/value-airports/`、`/airport-prices/`：分别承接「稳定机场」「便宜机场」「高性价比机场」「套餐价格对比与计算」。
   - `/brands/[brand]/`：30 家品牌独立档案与评测（`[品牌名]评测 / 套餐价格 / 优惠码 / 线路`）。
   - 搜索量 / KD / CPC：本轮未接入第三方付费词库，统一在 `keyword-map.md` 中标记为 `unknown`。
