# 知识库内容深度审计报告（content-depth-audit.md）

> **审计对象**：`src/content/knowledge/*.md`（共 16 篇独立知识文章）  
> **审计原则**：不删除已有文章、不批量同义替换、不编造未实测数据。

## 一、Phase 01 基线统计与缺口分析

| 文件名 | 独立搜索意图 | Phase 01 汉字数 | FAQ 数 | 主要章节 | 信息缺口与扩写方向 |
|---|---|---:|---:|---|---|
| `iplc-vs-iepl.md` | IPLC与IEPL区别 | 1,257 | 2 | 4 | **优先扩写专题 3**：补充帧结构、BGP协同、容灾与品牌实操 |
| `bgp-transit-vs-direct.md` | BGP中转与直连区别 | 1,069 | 2 | 4 | **优先扩写专题 4**：补充三网路由机制、Anycast、回程优化与实操 |
| `what-is-airport-node.md` | 机场节点是什么 | 972 | 2 | 3 | 补充节点负载均衡与地区容灾 |
| `latency-jitter-packet-loss.md` | 延迟丢包抖动 | 946 | 2 | 3 | **优先扩写专题 6 关联**：补充 TCP BBR 与丢包重传关系 |
| `subscription-import-troubleshooting.md` | 订阅更新失败排查 | 862 | 2 | 2 | **优先扩写专题 8**：补充 HTTP 状态码 403/502/TLS 报错矩阵 |
| `traffic-multiplier-explained.md` | 节点倍率计算 | 836 | 2 | 4 | **优先扩写专题 5 关联**：补充复合倍率账本案例 |
| `dns-leak-and-routing-rules.md` | 规则分流与DNS泄漏 | 821 | 2 | 4 | 补充 Fake-IP 与 Redir-Host 机制对比 |
| `unlimited-time-traffic-packs.md` | 不限时流量套餐 | 800 | 2 | 4 | 完整覆盖 6 家不限时对比 |
| `peak-hours-performance.md` | 晚高峰稳定性 | 783 | 2 | 3 | **优先扩写专题 6**：补充晚高峰三层拥塞与 mtr 自查思路 |
| `tun-vs-system-proxy.md` | TUN与系统代理区别 | 759 | 2 | 3 | **优先扩写专题 7**：补充 Clash Verge Rev / Mihomo 完整配置指南 |
| `ai-tools-network-requirements.md` | AI工具网络出口 | 750 | 2 | 3 | 覆盖 ChatGPT/Claude/Gemini 地区策略 |
| `vless-reality-hysteria2-protocols.md` | 代理协议区别 | 750 | 2 | 4 | 补充 TLS 1.3 与 QUIC 适用边界 |
| `subscription-security-and-risks.md` | 订阅安全与风险 | 731 | 2 | 3 | 覆盖防泄露与苹果共享账号风险 |
| `streaming-unlock-basics.md` | 流媒体解锁基础 | 701 | 2 | 3 | 覆盖自制剧与流量预算 |
| `monthly-vs-annual-cost.md` | 月付vs年付成本 | 683 | 2 | 3 | **优先扩写专题 5 关联**：补充 12 个月现金流与风险账本 |
| `per-gb-cost-calculation.md` | 每GB成本计算 | 631 | 2 | 3 | **优先扩写专题 5**：补充全周期单 GB 核算体系与常见误区 |
