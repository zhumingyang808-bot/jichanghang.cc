import fs from 'node:fs';
import { BRANDS } from '../src/data/brands.ts';
import { calcMonthlyUnitCost, calcPackageCost, computeDatabasePricingStats, formatPriceLabel, formatTraffic, formatUnitPrice } from '../src/utils/pricing.ts';

const stats = computeDatabasePricingStats(BRANDS);

const mdLines = [
  '# V8.0 品牌与套餐事实核对报告（brand-fact-check-v8.md）',
  '',
  `> **统计范围**：${stats.totalBrands} 家唯一品牌 / ${stats.totalPackages} 档在售套餐（月付 ${stats.monthlyPackagesCount} / 年付 ${stats.annualPackagesCount} / 一次性 ${stats.oneTimePackagesCount}）`,
  `> **月付最低价**：¥${stats.monthlyMinPrice}/月（逐光云、隐形人）`,
  `> **月付入门口径中位数**：¥${stats.monthlyMedianPrice}/月（按 ${BRANDS.filter((b) => b.monthlyEntryPrice !== null).length} 家已公布月付入门价品牌统计）`,
  `> **每 GB 中位数**：¥${stats.monthlyUnitMedian?.toFixed(3)}/GB（样本数：${stats.knownMonthlyUnitCount} 档已知流量的月付套餐；已排除流量暂未公布的品牌如大佬云、隐形人等）`,
  '',
  '| # | 品牌 | 最低月付 | 套餐名称 | 周期 | 流量额度 | 刷新规则 | 单位成本 | 优惠码 | 推广入口 |',
  '|---|---|---|---|---|---|---|---|---|---|',
];

for (const b of BRANDS) {
  for (let i = 0; i < b.packages.length; i++) {
    const p = b.packages[i];
    const c = calcPackageCost(p);
    mdLines.push(
      `| ${i === 0 ? String(b.rank).padStart(2, '0') : '↳'} | ${b.name} | ${i === 0 ? formatPriceLabel(b.monthlyEntryPrice, '月付') : '—'} | ${p.name} | ${p.billingCycle} | ${formatTraffic(p.trafficGb)} | ${p.trafficReset} | ${formatUnitPrice(c.originalUnitCost)} | ${b.couponCode ?? '暂无'} | ${b.affUrl} |`
    );
  }
}

fs.writeFileSync('reports/brand-fact-check-v8.md', mdLines.join('\n'), 'utf8');
console.log('BRAND FACT CHECK WRITTEN: 30 brands,', stats.totalPackages, 'packages');
