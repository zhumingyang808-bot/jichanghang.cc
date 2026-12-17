import assert from 'node:assert/strict';
import { BRANDS } from '../src/data/brands.ts';
import {
  calcMonthlyUnitCost,
  calcAnnualUnitCost,
  calcOneTimeUnitCost,
  calcPackageCost,
  formatUnitPrice,
  formatTraffic,
  computeDatabasePricingStats,
} from '../src/utils/pricing.ts';

// 1. 快狸校验：无 ¥15 月狸，入门为 ¥22 / 150GB = ¥0.147/GB（8折 ¥17.6 = ¥0.117/GB）
const kuaili = BRANDS.find((b) => b.id === 'kuaili');
assert.ok(kuaili, 'kuaili must exist');
assert.equal(kuaili.monthlyEntryPrice, 22);
assert.equal(kuaili.monthlyEntryTrafficGb, 150);
assert.equal(kuaili.packages.some((p) => p.price === 15), false, 'discontinued ¥15 package must be removed');
assert.equal(calcMonthlyUnitCost(22, 150), 0.147);
assert.equal(calcMonthlyUnitCost(17.6, 150), 0.117);
assert.equal(calcAnnualUnitCost(120, 66, 12), 0.152);
assert.equal(calcAnnualUnitCost(96, 66, 12), 0.121);
assert.equal(calcOneTimeUnitCost(99, 100), 0.99);

// 2. 暮光加速校验：3 档套餐 + 年付 ¥109/70GB 折合 ¥9.08/月
const muguang = BRANDS.find((b) => b.id === 'muguang');
assert.ok(muguang, 'muguang must exist');
assert.equal(muguang.packages.length, 3);
assert.equal(muguang.monthlyEntryPrice, 20);
assert.equal(muguang.monthlyEntryTrafficGb, 120);
const muguangAnnual = muguang.packages.find((p) => p.billingCycle === '年付');
assert.ok(muguangAnnual);
const muguangCost = calcPackageCost(muguangAnnual);
assert.equal(muguangCost.annualMonthlyEquivalent, 9.08);
assert.equal(muguangCost.originalUnitCost, 0.13);

// 3. 大佬云未知流量校验：返回 null 与 长横线
const dalaoyun = BRANDS.find((b) => b.id === 'dalaoyun');
assert.ok(dalaoyun);
assert.equal(calcMonthlyUnitCost(dalaoyun.monthlyEntryPrice, dalaoyun.monthlyEntryTrafficGb), null);
assert.equal(formatUnitPrice(null), '—');
assert.equal(formatTraffic(null), '暂未公布');

// 4. 全库统计校验（动态计算，不锁死 41）
const stats = computeDatabasePricingStats(BRANDS);
assert.equal(stats.totalBrands, 30);
assert.equal(stats.totalPackages, BRANDS.reduce((s, b) => s + b.packages.length, 0));
assert.ok(stats.monthlyPackagesCount > 0);
assert.ok(stats.annualPackagesCount >= 3);
assert.ok(stats.oneTimePackagesCount >= 8);

console.log('PRICING TEST PASSED:', JSON.stringify(stats, null, 2));
