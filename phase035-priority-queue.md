# Phase 03.5 内容生产与升级优先级队列（phase035-priority-queue.md）

> **执行原则**：先审计，再按 P0 → P1 → P2 顺序增量升级缺口项，不重复建设已合格页面。

## P0（最高优先级：核心商业支柱页厚度与转化闭环）
1. **`/recommend/`**（当前 922 字、无 FAQ）：扩写为完整的「2026–2027 机场推荐权威指南」，补齐选择标准、价格与流量成本分析、付款周期对比表、线路对照、客户端匹配矩阵、品牌横向对比摘要及 5–6 条真实 FAQ（配套 `FAQPage` Schema）。
2. **`/airport-prices/`**（当前 302 字、无 FAQ）：补充月付/年付/一次性价格区间分析、年付折算误区算例、流量重置周期说明与价格 FAQ（配套 `FAQPage` Schema）。
3. **`/ranking/`**（当前 1,420 字）：保留现有 3 张子榜与 30 家档案卡，补充「排名方法论摘要与更新记录机制」说明区块。

## P1（高优先级：五大核心技术与选型专题深化）
4. **IPLC 与 IEPL 深度技术解析**（`iplc-vs-iepl.md`，当前 1,257 字）：扩展至 3,000–5,000 字，补充传输帧结构、BGP 入口协同与企业级容灾架构。
5. **BGP、中转与直连技术**（`bgp-transit-vs-direct.md`，当前 1,069 字）：扩展三网回程路由差异、Anycast 路由抖动与多线选路机制。
6. **晚高峰网络表现**（`peak-hours-performance.md`，当前 956 字）：扩展三大运营商晚高峰表现特征、`mtr`/`tcping` 排查命令解读。
7. **套餐流量与倍率成本**（`per-gb-cost-calculation.md` 855 字 + `traffic-multiplier-explained.md` 836 字）：扩展复合倍率账本与年付/不限时临界点计算。
8. **Clash 客户端教程**（`tun-vs-system-proxy.md` 839 字 + `/clients/clash-verge-rev/`）：扩展规则分流脚本、DNS Fake-IP 排障与服务模式常见错误恢复。

## P2（常规优先级：品牌差异化与长尾补全）
9. **30 家品牌档案第 7–30 名逐篇差异化**：在 `src/data/brandEditorial.ts` 为星岛梦、逐光云、唯兔云、飞猫、U1S1、灵猫、榴莲云等补全独立 `packageDiff` 与场景分析，消除回退模板句式。
10. **剩余知识文章补充**：重点补全 `monthly-vs-annual-cost.md`（683 字）、`streaming-unlock-basics.md`（701 字）等薄弱长文。
11. **新增缺失长尾专题**：新增「机场与传统 VPN 区别」「跑路风险识别与退款条款核查」2 篇独立长文。
