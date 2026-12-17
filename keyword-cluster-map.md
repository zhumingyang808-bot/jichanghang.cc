# 关键词集群与 URL 映射总表（keyword-cluster-map.md）

> **原则**：一个核心搜索意图对应一个明确主页面，禁止同义页面互相争抢流量；未接入第三方词库，搜索量/KD 均标为 `unknown`。

| 层级 | 核心关键词 | 专属承接 URL | 辅助/关联页面 | 防内耗说明 |
|---|---|---|---|---|
| **一级核心词** | 机场推荐 / 2026机场推荐 / 2027机场推荐 | `/` | `/recommend/`（场景指南） | 首页承接品牌推荐与前六精选，`/recommend/` 承接场景化四步选型 |
| **一级核心词** | 机场排行榜 / 机场排名 | `/ranking/` | `/value-airports/` | `/ranking/` 承接 30 家固定总榜，`/value-airports/` 专注单 GB 排序 |
| **二级商业词** | 稳定机场推荐 / 专线机场 | `/stable-airports/` | `/knowledge/iplc-vs-iepl/` | 商业选型与技术原理分离 |
| **二级商业词** | 高速机场推荐 / 机场评测 | `/airport-reviews/` | `/brands/[brand]/` | 汇总页导流至 30 家独立档案 |
| **二级商业词** | 便宜机场推荐 / 机场月付推荐 / 年付推荐 | `/cheap-airports/` | `/airport-prices/` | `/cheap-airports/` 聚焦 ¥20 内低门槛，`/airport-prices/` 展示全量分周期账本 |
| **二级商业词** | 性价比机场 | `/value-airports/` | `/tools/` | 单 GB 排名榜 + 交互计算器联动 |
| **品牌词** | [品牌名]评测 / 套餐 / 价格 / 优惠码 (×30) | `/brands/[brand]/` | `/brands/` | 30 家一对一独立档案，零重复 |
| **知识词** | IPLC机场 / IEPL机场 | `/knowledge/iplc-vs-iepl/` | `/stable-airports/` | 技术深度长文 |
| **知识词** | BGP机场 / 中转与直连 | `/knowledge/bgp-transit-vs-direct/` | `/knowledge/what-is-airport-node/` | 架构解析 |
| **知识词** | 机场倍率 / 机场流量 | `/knowledge/traffic-multiplier-explained/` | `/knowledge/per-gb-cost-calculation/` | 倍率计算 vs 单 GB 成本分工明确 |
| **知识词** | 机场延迟 / 机场丢包 | `/knowledge/latency-jitter-packet-loss/` | `/knowledge/peak-hours-performance/` | 指标定义 vs 晚高峰场景分离 |
| **知识词** | Clash订阅 / 客户端教程 | `/clients/clash-verge-rev/` | `/knowledge/tun-vs-system-proxy/` | 软件档案 vs 原理对比分离 |
