export const SITE_CONFIG = {
  name: '机场夯',
  englishName: 'JiChangHang',
  code: 'JCH // DISPATCH',
  domain: 'jichanghang.cc',
  url: 'https://jichanghang.cc',
  description:
    '机场夯（jichanghang.cc）提供 2026–2027 机场推荐、30 家机场固定排行榜、多周期套餐价格计算器、独立品牌评测、线路技术解析与客户端教程。',
  language: 'zh-CN',
  updatedAt: '2026-12-16',
  indexNowKey: 'jch20261216indexnowkeyjichanghangcc',
  isIndexable: process.env.PUBLIC_INDEXABLE === 'true',
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: '排行榜',
    href: '/ranking/',
    children: [
      { label: '30 家完整排行榜', href: '/ranking/', desc: '固定前六名与全量 30 家机场对照' },
      { label: '机场推荐指南', href: '/recommend/', desc: '按办公、AI、流媒体与备用场景选型' },
      { label: '稳定专线机场', href: '/stable-airports/', desc: 'IEPL / IPLC 专线与晚高峰选型要点' },
    ],
  },
  {
    label: '价格与性价比',
    href: '/airport-prices/',
    children: [
      { label: '套餐价格数据库', href: '/airport-prices/', desc: '月付、年付、不限时分周期对比' },
      { label: '便宜机场推荐', href: '/cheap-airports/', desc: '20 元以内月付与低门槛年付清单' },
      { label: '高性价比机场', href: '/value-airports/', desc: '按每 GB 单价与流量额度对比' },
    ],
  },
  {
    label: '品牌评测',
    href: '/brands/',
    children: [
      { label: '30 家品牌档案库', href: '/brands/', desc: '逐家查看套餐、优惠码与官网入口' },
      { label: '深度评测汇总', href: '/airport-reviews/', desc: '重点品牌结构化评测与对比维度' },
    ],
  },
  {
    label: '选型工具',
    href: '/tools/',
    children: [
      { label: '价格与单 GB 计算器', href: '/tools/#calculator', desc: '输入预算与周期计算每 GB 成本' },
      { label: '品牌横向对比器', href: '/tools/#compare', desc: '多品牌套餐、协议与优惠码并排对照' },
      { label: '多条件套餐筛选器', href: '/tools/#filter', desc: '按预算、流量、计费周期筛选' },
      { label: '购前检查清单', href: '/tools/#checklist', desc: '下单前必核对的 8 项规则' },
    ],
  },
  {
    label: '客户端',
    href: '/clients/',
  },
  {
    label: '知识库',
    href: '/knowledge/',
  },
];
