export interface BrandEditorialMeta {
  positioning: string;
  packageDiff: string;
  refreshRule: string;
  priceHistory: { date: string; note: string }[];
  relatedGuide: { title: string; href: string };
}

export const BRAND_EDITORIAL_META: Record<string, BrandEditorialMeta> = {
  kuaili: {
    positioning: '全周期覆盖型主力专线代表：当前月付由小狸 ¥22/月（150GB）起步，覆盖 1TB 旗舰、森狸年付、狸王永久 IPLC 及美国静态家宽。',
    packageDiff: '小狸基础版（¥22/月 150GB，约 ¥0.147/GB；8折码 kl888 折后 ¥17.60/月 ≈ ¥0.117/GB）与灵狸（¥35/300GB）是主力性价比核心；森狸年付（¥120/年，折后 ¥96/年，每30天66GB）适合轻度长期使用；狸王 100G/300G（¥99/¥296）为全 IPLC 永久不限时；快狸美国静态家宽定位固定住宅出口。',
    refreshRule: '周期订阅每 30 天自动刷新；狸王系列为一次性永久流量，不按月重置（周期优惠码不直接套用至一次性方案）。',
    priceHistory: [
      { date: '2026-12-16', note: '归档小狸/灵狸/天狸/森狸/狸王及静态家宽配置。' },
      { date: '2026-12-17', note: '核销已下架的 ¥15 月狸套餐，当前月付入口统一为小狸基础版 ¥22/月（150GB）。' },
    ],
    relatedGuide: { title: 'IPLC 与 IEPL 专线有什么区别？', href: '/knowledge/iplc-vs-iepl/' },
  },
  jilianyun: {
    positioning: '低门槛月付 + 大容量不限时双轨方案：兼顾 ¥18/月 100GB 日常入口与 ¥399 一次性 600GB 长期储备。',
    packageDiff: '¥18/月 100GB 折合 ¥0.180/GB，适合月度常规使用；¥399 不限时 600GB 折合 ¥0.665/GB，适合不愿按月续费的大容量备用储备。',
    refreshRule: '入门月付按月重置；不限时套餐一次性发放 600GB 总额度。',
    priceHistory: [{ date: '2026-12-16', note: '收录 ¥18/月（100GB）与 ¥399 一次性（600GB）两档及优惠码 jly888 / JLY888。' }],
    relatedGuide: { title: '不限时流量套餐适合谁？', href: '/knowledge/unlimited-time-traffic-packs/' },
  },
  guangnianti: {
    positioning: '均衡月付（¥18/110GB）与超低门槛年付（¥89/年）并存，年付折合月均仅 ¥7.42。',
    packageDiff: '月付 ¥18/110GB（¥0.164/GB）适合首月本地测试；年付限时 ¥89/年每月提供 50GB，适合确定长期轻量使用的读者控制年度预算。',
    refreshRule: '月付及年付均按月刷新对应月度流量（110GB 或 50GB）。',
    priceHistory: [{ date: '2026-12-16', note: '收录月付 ¥18/110GB、年付限时 ¥89/年及优惠码 gnt80 / GNT80。' }],
    relatedGuide: { title: '月付机场与年付机场怎么选？', href: '/knowledge/monthly-vs-annual-cost/' },
  },
  dalaoyun: {
    positioning: '20 元档入门月付（¥19.9）搭配 ¥268 专线独享终身通道，侧重晚高峰无感切换。',
    packageDiff: '入门套餐适合日常月度低门槛验证；大佬·专线独享套餐（¥268 一次性终身）面向看重独立高速专线通道的长周期用户，下单前建议核对具体流量政策。',
    refreshRule: '月付按月计费；专线独享为一次性终身方案，具体重置规则以官网后台为准。',
    priceHistory: [{ date: '2026-12-16', note: '收录 ¥19.9 入门档、¥268 专线独享及汇总优惠码 dly88。' }],
    relatedGuide: { title: '晚高峰网络表现怎么看？', href: '/knowledge/peak-hours-performance/' },
  },
  guangsuyun: {
    positioning: '前六中单 GB 成本极具竞争力的月付入门（¥17/110GB，约 ¥0.155/GB），并配有 ¥147 斯诺克 247GB 永久包。',
    packageDiff: '月付 ¥17/110GB 是 20 元以内主力备选；147 斯诺克永久套餐（247GB）单 GB 约 ¥0.595，在同库不限时方案中单价位居前列。',
    refreshRule: '月付按月重置 110GB；147 斯诺克为一次性永久 247GB。',
    priceHistory: [{ date: '2026-12-16', note: '收录 ¥17/110GB 月付及 ¥147/247GB 永久套餐（暂无优惠码）。' }],
    relatedGuide: { title: '机场每 GB 成本怎么算？', href: '/knowledge/per-gb-cost-calculation/' },
  },
  muguang: {
    positioning: '覆盖 ¥20/月 120GB 基础月付、¥40/月 240GB 标准月付及 ¥109/年 IPLC 年付轻量方案（70GB/每30天，1倍倍率）。',
    packageDiff: '基础套餐（¥20/月 120GB，约 ¥0.167/GB）与标准套餐（¥40/月 240GB，约 ¥0.167/GB）单位单价一致；年付轻量套餐 ¥109/年（折合约 ¥9.08/月，每30天70GB，IPLC线路 1倍倍率）适合轻量长周期用户。',
    refreshRule: '月付按月重置；年付轻量套餐每 30 天刷新 70GB（1倍倍率）。',
    priceHistory: [
      { date: '2026-12-16', note: '收录基础套餐 ¥20.00/月官方资料。' },
      { date: '2026-12-17', note: '补齐基础套餐 120GB、标准套餐 ¥40/240GB 及年付轻量 ¥109/年（70GB/月 IPLC）。' },
    ],
    relatedGuide: { title: '月付机场与年付机场怎么选？', href: '/knowledge/monthly-vs-annual-cost/' },
  },
  xingdaomeng: {
    positioning: '六年老牌运营背景，主打企业级内网专线与丰富解锁，支持不限时方案并附新人 9 折码 nmw888。',
    packageDiff: '超量 150G 档原价 ¥25/月（约 ¥0.167/GB），新人使用 nmw888 折后 ¥22.50/月（约 ¥0.150/GB）；官网另提供不限时套餐与多档进阶容量。',
    refreshRule: '超量 150G 为月付周期按月刷新；如选购其不限时套餐则按官网不限时规则计费。',
    priceHistory: [{ date: '2026-12-16', note: '收录超量 150G ¥25/月及新人 9 折优惠码 nmw888。' }],
    relatedGuide: { title: 'AI 工具网络出口与风控要点', href: '/knowledge/ai-tools-network-requirements/' },
  },
  zhuguangyun: {
    positioning: '全库月付单 GB 成本最低梯队之一：¥15/月即可获得 150GB 流量，折合每 GB 仅 ¥0.100。',
    packageDiff: '入门月付 ¥15/150GB 在同价位（¥15 档）中流量容量突出，叠加优惠码 kxy80 后实际成本更具竞争力，适合预算有限但有 100GB+ 月用量的用户。',
    refreshRule: '按月付周期每月刷新 150GB 流量配额。',
    priceHistory: [{ date: '2026-12-16', note: '收录 ¥15/月 150GB 入门档及优惠码 kxy80。' }],
    relatedGuide: { title: '每 GB 成本核算体系', href: '/knowledge/per-gb-cost-calculation/' },
  },
  weituyun: {
    positioning: '2020 年开业的老牌服务商，明确采用 VLESS 协议与 60+ 节点三网优化及智能负载均衡。',
    packageDiff: '普通版起步 ¥24.90/月；原始清单暂未标注普通版具体 GB 额度，建议注重 VLESS 协议与多节点负载的用户进入官网查看各档流量梯度。',
    refreshRule: '普通版按月付周期刷新，具体流量上限以控制台显示为准。',
    priceHistory: [{ date: '2026-12-16', note: '收录 2020 年开业档案、VLESS/60+ 节点特征及 ¥24.90/月普通版。' }],
    relatedGuide: { title: 'VLESS、Trojan 与 Hysteria2 协议区别', href: '/knowledge/vless-reality-hysteria2-protocols/' },
  },
  feimao: {
    positioning: '2023 年开业，主打 IEPL 专线性价比小包，星耀版 ¥25.00/月含 150GB 并配优惠码 flycat888。',
    packageDiff: '星耀版定价 ¥25/月（150GB，¥0.167/GB），结合 IEPL 专线定位与 flycat888 优惠码适合需要专线的中度日常用户；资料特别提示订阅导入如遇问题可联系在线客服。',
    refreshRule: '星耀版按月付周期每月刷新 150GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录 2023 年开业档案、星耀版 ¥25/150GB 及优惠码 flycat888。' }],
    relatedGuide: { title: 'IPLC 与 IEPL 专线区别详解', href: '/knowledge/iplc-vs-iepl/' },
  },
  edgenova: {
    positioning: '标准 20 元/100GB 月付入门定位，文末汇总补充候选优惠码 xk808。',
    packageDiff: '入门月付 ¥20/月含 100GB（¥0.200/GB），容量与定价规整；正文曾标注暂无优惠而汇总区提供 xk808，建议结账前实测 xk808 是否可用。',
    refreshRule: '按月付周期每月刷新 100GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录 ¥20/100GB 入门档及汇总码 xk808 核对备注。' }],
    relatedGuide: { title: '月付机场与年付机场怎么选？', href: '/knowledge/monthly-vs-annual-cost/' },
  },
  weifeng: {
    positioning: '25 元预算档的大容量代表：乘风 (Riding) 套餐 ¥25.00/月提供 200GB，单 GB 仅 ¥0.125。',
    packageDiff: '在 ¥25 价位段相比常见的 150GB 档位多出 50GB 月度空间（合计 200GB），适合日常观看 1080P/4K 视频或软件更新较多的用户。',
    refreshRule: '乘风套餐按月付周期每月刷新 200GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录乘风 (Riding) ¥25.00/月 200GB 方案。' }],
    relatedGuide: { title: '流媒体原生 IP 与流量规划', href: '/knowledge/streaming-unlock-basics/' },
  },
  u1s1: {
    positioning: '专注一次性不限时流量包的纯备用型品牌：¥168.00/一次性 288GB，单 GB ¥0.583 为全库不限时最低之一。',
    packageDiff: '当前资料仅收录 u1s1·不限时包（¥168/288GB），不设每月强制续费门槛，非常适合作为主力专线之外的应急容灾通道或低频长期储备。',
    refreshRule: '一次性发放 288GB 总流量，不限时消耗，用完为止。',
    priceHistory: [{ date: '2026-12-16', note: '收录 u1s1·不限时包 ¥168.00/288GB。' }],
    relatedGuide: { title: '不限时流量套餐适合谁？', href: '/knowledge/unlimited-time-traffic-packs/' },
  },
  shandianshu: {
    positioning: '¥19.88/月 100GB 性价比入门包（日均约 ¥0.66），配备汇总优惠码 sd88。',
    packageDiff: '性价版 ¥19.88/月含 100GB（¥0.199/GB），卡位 20 元整数门槛之下，搭配 sd88 优惠码适合轻量日常网页与 AI 使用。',
    refreshRule: '性价版按月付周期每月刷新 100GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录性价版 ¥19.88/100GB 及汇总优惠码 sd88。' }],
    relatedGuide: { title: '机场节点倍率与流量计算', href: '/knowledge/traffic-multiplier-explained/' },
  },
  sujie: {
    positioning: '标准 ¥25/月 150GB 月付方案，原始清单两条重复条目已去重合并，汇总优惠码 sujie888。',
    packageDiff: '入门月付 ¥25/150GB 折合 ¥0.167/GB，处于 25 元主流中档区间；结账时可测试汇总码 sujie888 是否生效。',
    refreshRule: '按月付周期每月刷新 150GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '去重合并两条相同记录，确认 ¥25/150GB 及汇总码 sujie888。' }],
    relatedGuide: { title: '机场订阅更新失败排查手册', href: '/knowledge/subscription-import-troubleshooting/' },
  },
  kuajie: {
    positioning: '轻云 Lite 套餐 ¥23.9/月包含 160GB，折合 ¥0.149/GB，性价比均衡。',
    packageDiff: '相比常见 ¥25/150GB 档位，轻云 Lite 价格略低（¥23.9）而流量多出 10GB（160GB），适合中度日常办公与影音用户。',
    refreshRule: '轻云 Lite 按月付周期每月刷新 160GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录轻云 Lite ¥23.9/月 160GB 官方数据。' }],
    relatedGuide: { title: '机场每 GB 成本怎么算？', href: '/knowledge/per-gb-cost-calculation/' },
  },
  ermaoyun: {
    positioning: '20 元档大流量月付选择：¥20/月提供 130GB 流量（¥0.154/GB）。',
    packageDiff: '在 ¥20 同价位通常仅给 100GB 的情况下，二猫云入门档提供 130GB（多出 30% 容量），适合预算严格锁定 20 元的用户。',
    refreshRule: '按月付周期每月刷新 130GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录 ¥20/月 130GB 入门方案（暂无优惠码）。' }],
    relatedGuide: { title: '延迟、丢包与抖动指标解读', href: '/knowledge/latency-jitter-packet-loss/' },
  },
  lingmao: {
    positioning: '百元级一次性不限时入门包：灵猫·基础 不限时 Smail ¥100.00/100GB（¥1.00/GB）。',
    packageDiff: '¥100 整买断 100GB 不限时流量，总价门槛低，适合极低频查资料或短期出差作为手机端备用订阅。',
    refreshRule: '一次性发放 100GB 总流量，不按月重置。',
    priceHistory: [{ date: '2026-12-16', note: '收录灵猫·基础 不限时 Smail ¥100.00/100GB。' }],
    relatedGuide: { title: '不限时流量套餐适合谁？', href: '/knowledge/unlimited-time-traffic-packs/' },
  },
  wuyoulianjie: {
    positioning: '舒心链接基础月付 ¥25.00/月，定位常规月度订阅入口。',
    packageDiff: '当前资料收录舒心链接 ¥25.00/月，原始资料未列具体月度 GB 数额，购买前请在官网后台核对对应流量配额与节点列表。',
    refreshRule: '按月付周期计费与刷新，具体配额以官网控制台为准。',
    priceHistory: [{ date: '2026-12-16', note: '收录舒心链接 ¥25.00/月基础记录。' }],
    relatedGuide: { title: '购买前风险核查与安全底线', href: '/knowledge/subscription-security-and-risks/' },
  },
  huanqiuti: {
    positioning: '20 元以内性价比入门：环球轻享 ¥19/月 120GB（¥0.158/GB），配汇总优惠码 hq66。',
    packageDiff: '环球轻享比常规 ¥20/100GB 套餐价格低 1 元且流量多 20GB，叠加 hq66 后适合轻中度日常用户验证本地网络。',
    refreshRule: '环球轻享按月付周期每月刷新 120GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录环球轻享 ¥19/120GB 及汇总优惠码 hq66。' }],
    relatedGuide: { title: 'BGP 多线中转与直连区别', href: '/knowledge/bgp-transit-vs-direct/' },
  },
  liulianyun: {
    positioning: '小榴莲基础套餐 ¥24/月 140GB（¥0.171/GB），配汇总优惠码 ll88，原始入口采用 HTTP 协议。',
    packageDiff: '¥24/140GB 属于中档月付配置；需特别注意其原始推广入口为 http:// 协议，访问与注册前请核对跳转后的最终官网页面。',
    refreshRule: '小榴莲按月付周期每月刷新 140GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '去重合并两条相同记录，保留 HTTP 原协议并记录优惠码 ll88。' }],
    relatedGuide: { title: '机场订阅安全与购买前风险核查', href: '/knowledge/subscription-security-and-risks/' },
  },
  shanyue: {
    positioning: '闪动 (Flicker) 基础套餐 ¥24.00/月提供 150GB（¥0.160/GB），汇总优惠码 kuaili。',
    packageDiff: '¥24/150GB 档位定价与容量均衡，适合需要 150GB 月度配额的办公与影音用户，结账时可测试优惠码 kuaili。',
    refreshRule: '闪动 (Flicker) 按月付周期每月刷新 150GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录闪动 (Flicker) ¥24.00/150GB 及汇总码 kuaili。' }],
    relatedGuide: { title: '机场节点是什么？三段式结构解析', href: '/knowledge/what-is-airport-node/' },
  },
  feiv: {
    positioning: 'FlyV 会员入门方案 ¥25.00/月包含 150GB（¥0.167/GB）。',
    packageDiff: '25 元 150GB 标准入门配置，原始资料提及包含速率属性但未列具体 Mbps 上限，购前建议在控制台查看入门方案速率说明。',
    refreshRule: '按月付周期每月刷新 150GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录 FlyV 会员入门方案 ¥25.00/月 150GB。' }],
    relatedGuide: { title: '晚高峰网络表现怎么看？', href: '/knowledge/peak-hours-performance/' },
  },
  shenxing: {
    positioning: '神行·性价比包 ¥19.88/月 100GB（¥0.199/GB），配汇总优惠码 sx0077。',
    packageDiff: '定价与流量卡位 20 元档轻量入口，搭配 sx0077 优惠码适合轻量网页浏览与日常 AI 对话。',
    refreshRule: '按月付周期每月刷新 100GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录神行·性价比包 ¥19.88/100GB 及汇总码 sx0077。' }],
    relatedGuide: { title: 'AI 工具网络出口要求', href: '/knowledge/ai-tools-network-requirements/' },
  },
  tiziyun: {
    positioning: '初阶网络·基础视界 ¥25.00/月包含 125GB（¥0.200/GB）。',
    packageDiff: '¥25/125GB 为常规基础月付档，暂无专属优惠码记录，购买前可对比同价位 150GB–200GB 方案确认节点质量是否匹配自身需求。',
    refreshRule: '按月付周期每月刷新 125GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录初阶网络·基础视界 ¥25.00/月 125GB。' }],
    relatedGuide: { title: '机场每 GB 成本怎么算？', href: '/knowledge/per-gb-cost-calculation/' },
  },
  quanqiuyun: {
    positioning: '标准 ¥20/月 120GB 月付方案（¥0.167/GB），结构简洁。',
    packageDiff: '相比 ¥20/100GB 常规档位多出 20GB 流量，暂无优惠码记录，适合 20 元档日常稳定浏览用户。',
    refreshRule: '按月付周期每月刷新 120GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录 ¥20/月 120GB 入门档（暂无优惠码）。' }],
    relatedGuide: { title: '规则分流与 DNS 泄漏基础原理', href: '/knowledge/dns-leak-and-routing-rules/' },
  },
  yinxingren: {
    positioning: '白银纪元基础套餐 ¥24/月 144GB（¥0.167/GB），容量与定价比例工整。',
    packageDiff: '白银纪元 ¥24/144GB 折合单 GB 成本与 ¥25/150GB 完全一致，适合中等月度流量需求用户。',
    refreshRule: '白银纪元按月付周期每月刷新 144GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录白银纪元 ¥24/月 144GB 官方资料。' }],
    relatedGuide: { title: 'TUN 模式与系统代理有什么区别？', href: '/knowledge/tun-vs-system-proxy/' },
  },
  yunjiexian: {
    positioning: '云界线·性价包 ¥19.88/月 100GB（¥0.199/GB），汇总优惠码 yjx888。',
    packageDiff: '卡位 ¥19.88 入门档并附 yjx888 优惠码，适合初次尝试月付的轻量级用户。',
    refreshRule: '按月付周期每月刷新 100GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录云界线·性价包 ¥19.88/100GB 及汇总码 yjx888。' }],
    relatedGuide: { title: 'Clash 客户端与订阅排障', href: '/knowledge/subscription-import-troubleshooting/' },
  },
  lingdongyun: {
    positioning: '灵动·拂风主推套餐 ¥20.00/月 100GB（¥0.200/GB）。',
    packageDiff: '标准 ¥20/100GB 入门月付方案，暂无优惠码记录，适合常规月度 100GB 以内使用。',
    refreshRule: '灵动·拂风按月付周期每月刷新 100GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录灵动·拂风 ¥20.00/月 100GB。' }],
    relatedGuide: { title: '月付机场与年付机场怎么选？', href: '/knowledge/monthly-vs-annual-cost/' },
  },
  langwang: {
    positioning: '浪网入门套餐 ¥30.00/月包含 150GB（¥0.200/GB），定位 30 元档基础月付。',
    packageDiff: '入门月费 ¥30 相对偏高（¥0.200/GB），建议购前进入官网核实其节点地区质量或更高性价比周期档位。',
    refreshRule: '浪网入门按月付周期每月刷新 150GB 流量。',
    priceHistory: [{ date: '2026-12-16', note: '收录浪网入门 ¥30.00/月 150GB 官方数据。' }],
    relatedGuide: { title: '机场每 GB 成本核算体系', href: '/knowledge/per-gb-cost-calculation/' },
  },
};

export function getBrandEditorialMeta(slug: string, name: string, tagline: string): BrandEditorialMeta {
  if (BRAND_EDITORIAL_META[slug]) return BRAND_EDITORIAL_META[slug];
  return {
    positioning: `${name}：${tagline}。`,
    packageDiff: `${name} 入门方案信息已按官方清单归档，购买前请于官网控制台核对具体节点与进阶档位。`,
    refreshRule: '按对应计费周期执行（具体以官网控制台说明为准）。',
    priceHistory: [{ date: '2026-12-16', note: `完成 ${name} 首轮官方套餐与优惠信息基线归档。` }],
    relatedGuide: { title: '机场每 GB 成本核算体系', href: '/knowledge/per-gb-cost-calculation/' },
  };
}
