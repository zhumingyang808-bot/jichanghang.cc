import type { Brand, BrandPackage } from '../data/brands';

export interface PackageCostBreakdown {
  originalUnitCost: number | null;
  discountedUnitCost: number | null;
  annualMonthlyEquivalent: number | null;
  effectiveTotalTrafficGb: number | null;
}

/**
 * 月付单位成本：月付金额 ÷ 每月流量
 */
export function calcMonthlyUnitCost(price: number | null | undefined, monthlyTrafficGb: number | null | undefined): number | null {
  if (!price || price <= 0 || !monthlyTrafficGb || monthlyTrafficGb <= 0) return null;
  return Number((price / monthlyTrafficGb).toFixed(3));
}

/**
 * 年付单位成本：年付金额 ÷ 确认的全年总额度（每月/每30天额度 × 12 周期）
 */
export function calcAnnualUnitCost(
  annualPrice: number | null | undefined,
  perPeriodTrafficGb: number | null | undefined,
  periodsPerYear = 12
): number | null {
  if (!annualPrice || annualPrice <= 0 || !perPeriodTrafficGb || perPeriodTrafficGb <= 0 || periodsPerYear <= 0) {
    return null;
  }
  const totalAnnualGb = perPeriodTrafficGb * periodsPerYear;
  return Number((annualPrice / totalAnnualGb).toFixed(3));
}

/**
 * 一次性单位成本：一次性金额 ÷ 总流量
 */
export function calcOneTimeUnitCost(oneTimePrice: number | null | undefined, totalTrafficGb: number | null | undefined): number | null {
  if (!oneTimePrice || oneTimePrice <= 0 || !totalTrafficGb || totalTrafficGb <= 0) return null;
  return Number((oneTimePrice / totalTrafficGb).toFixed(3));
}

/**
 * 统一按套餐周期计算原价/折后每 GB 单位成本及年付折合月均
 */
export function calcPackageCost(pkg: BrandPackage): PackageCostBreakdown {
  const periods = pkg.billingCycle === '年付' ? 12 : 1;
  const effectiveTotalTrafficGb = pkg.trafficGb && pkg.trafficGb > 0 ? pkg.trafficGb * periods : null;

  const computeUnit = (amount: number | null | undefined): number | null => {
    if (!amount || amount <= 0 || !pkg.trafficGb || pkg.trafficGb <= 0) return null;
    if (pkg.billingCycle === '年付') return calcAnnualUnitCost(amount, pkg.trafficGb, 12);
    if (pkg.billingCycle === '一次性') return calcOneTimeUnitCost(amount, pkg.trafficGb);
    return calcMonthlyUnitCost(amount, pkg.trafficGb);
  };

  const originalUnitCost = computeUnit(pkg.price);
  const discountedUnitCost = pkg.discountedPrice ? computeUnit(pkg.discountedPrice) : null;
  const annualMonthlyEquivalent =
    pkg.billingCycle === '年付' && pkg.price > 0 ? Number((pkg.price / 12).toFixed(2)) : null;

  return {
    originalUnitCost,
    discountedUnitCost,
    annualMonthlyEquivalent,
    effectiveTotalTrafficGb,
  };
}

export function formatUnitPrice(unitCost: number | null): string {
  if (unitCost === null || !Number.isFinite(unitCost)) return '—';
  return `¥${unitCost.toFixed(3)}/GB`;
}

export function formatTraffic(trafficGb: number | null): string {
  if (!trafficGb || trafficGb <= 0) return '暂未公布';
  return `${trafficGb} GB`;
}

export function formatPriceLabel(price: number | null, billingCycle: BrandPackage['billingCycle']): string {
  if (price === null || !Number.isFinite(price)) return '暂未公布';
  const clean = Number.isInteger(price) ? String(price) : price.toFixed(2).replace(/0$/, '');
  if (billingCycle === '年付') return `¥${clean}/年`;
  if (billingCycle === '一次性') return `¥${clean}/一次性`;
  return `¥${clean}/月`;
}

export interface DatabasePricingStats {
  totalBrands: number;
  totalPackages: number;
  monthlyPackagesCount: number;
  annualPackagesCount: number;
  oneTimePackagesCount: number;
  monthlyMinPrice: number | null;
  monthlyMedianPrice: number | null;
  knownMonthlyUnitCount: number;
  monthlyUnitMin: number | null;
  monthlyUnitMedian: number | null;
  monthlyUnitMax: number | null;
  budgetTiers: {
    under15: number;
    under20: number;
    under30: number;
    under50: number;
  };
}

export function computeDatabasePricingStats(brands: Brand[]): DatabasePricingStats {
  const allPackages = brands.flatMap((b) => b.packages);
  const monthlyPkgs = allPackages.filter((p) => p.billingCycle === '月付');
  const annualPkgs = allPackages.filter((p) => p.billingCycle === '年付');
  const oneTimePkgs = allPackages.filter((p) => p.billingCycle === '一次性');

  const entryPrices = brands
    .map((b) => b.monthlyEntryPrice)
    .filter((p): p is number => p !== null && p > 0)
    .sort((a, b) => a - b);

  const monthlyMinPrice = entryPrices.length > 0 ? entryPrices[0] : null;
  const monthlyMedianPrice =
    entryPrices.length > 0
      ? entryPrices.length % 2 === 1
        ? entryPrices[(entryPrices.length - 1) / 2]
        : Number(((entryPrices[entryPrices.length / 2 - 1] + entryPrices[entryPrices.length / 2]) / 2).toFixed(2))
      : null;

  const monthlyUnitCosts = monthlyPkgs
    .map((p) => calcMonthlyUnitCost(p.price, p.trafficGb))
    .filter((u): u is number => u !== null)
    .sort((a, b) => a - b);

  const monthlyUnitMin = monthlyUnitCosts.length > 0 ? monthlyUnitCosts[0] : null;
  const monthlyUnitMax = monthlyUnitCosts.length > 0 ? monthlyUnitCosts[monthlyUnitCosts.length - 1] : null;
  const monthlyUnitMedian =
    monthlyUnitCosts.length > 0
      ? monthlyUnitCosts.length % 2 === 1
        ? monthlyUnitCosts[(monthlyUnitCosts.length - 1) / 2]
        : Number(
            (
              (monthlyUnitCosts[monthlyUnitCosts.length / 2 - 1] + monthlyUnitCosts[monthlyUnitCosts.length / 2]) /
              2
            ).toFixed(3)
          )
      : null;

  return {
    totalBrands: brands.length,
    totalPackages: allPackages.length,
    monthlyPackagesCount: monthlyPkgs.length,
    annualPackagesCount: annualPkgs.length,
    oneTimePackagesCount: oneTimePkgs.length,
    monthlyMinPrice,
    monthlyMedianPrice,
    knownMonthlyUnitCount: monthlyUnitCosts.length,
    monthlyUnitMin,
    monthlyUnitMedian,
    monthlyUnitMax,
    budgetTiers: {
      under15: monthlyPkgs.filter((p) => p.price <= 15).length,
      under20: monthlyPkgs.filter((p) => p.price <= 20).length,
      under30: monthlyPkgs.filter((p) => p.price <= 30).length,
      under50: monthlyPkgs.filter((p) => p.price <= 50).length,
    },
  };
}
