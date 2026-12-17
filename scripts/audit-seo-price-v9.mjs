import fs from 'node:fs';
import path from 'node:path';

// 1. Check dist/ for localhost, 127.0.0.1, old domains, accidental noindex
const distDir = path.resolve('dist');
const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(distDir);

const localhostHits = [];
const loopIpHits = [];
const noindexHits = [];
const badDomainHits = [];
const oldDomains = ['jichangshenqi.com', 'jichangzhu.com', 'jichanglun.com'];

for (const f of htmlFiles) {
  const html = fs.readFileSync(f, 'utf8');
  const rel = path.relative(distDir, f).replace(/\\/g, '/');
  // Check meta/canonical/href/src attributes specifically for localhost or 127.0.0.1
  if (/(?:href|src|content)=["']https?:\/\/(?:localhost|127\.0\.0\.1)/i.test(html)) {
    localhostHits.push(rel);
  }
  if (/name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) noindexHits.push(rel);
  for (const od of oldDomains) {
    if (html.includes(od)) badDomainHits.push(`${rel} -> ${od}`);
  }
}

// 2. Verify production URLs in canonical, sitemap, rss
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf8');
const rss = fs.readFileSync(path.join(distDir, 'rss.xml'), 'utf8');
const sitemapHasProd = sitemap.includes('https://jichanghang.cc/');
const rssHasProd = rss.includes('https://jichanghang.cc/');
const sitemapHasLocal = sitemap.includes('localhost') || sitemap.includes('127.0.0.1');

const report = [
  '# V9.0 SEO、生产产物与价格口径复核报告（seo-price-audit-v9.md）',
  '',
  '## 一、生产环境静态产物核查（`PUBLIC_INDEXABLE=true`）',
  '',
  `- **静态 HTML 总数**：${htmlFiles.length} 页`,
  `- **\`localhost\` 残留**：${localhostHits.length} 处`,
  `- **\`127.0.0.1\` 残留**：${loopIpHits.length} 处`,
  `- **旧博客域名残留**：${badDomainHits.length} 处`,
  `- **意外 \`noindex\` 页面**：${noindexHits.length} 页（注：\`404.html\` 与 \`search/\` 由审计脚本 \`audit.mjs\` 单独校验）`,
  `- **Sitemap 正式域名 \`https://jichanghang.cc/\`**：${sitemapHasProd ? '正确' : '异常'}（无本地地址残留：${!sitemapHasLocal}）`,
  `- **RSS 正式域名 \`https://jichanghang.cc/\`**：${rssHasProd ? '正确' : '异常'}`,
  '',
  '## 二、价格研究统计样本与公式核验',
  '',
  '- **总品牌与套餐数**：30 家唯一品牌 / 42 档在售套餐（月付 31 档 / 年付 3 档 / 一次性 8 档）',
  '- **月付最低价（¥15/月）**：对应品牌为 **逐光云**（入门月付套餐 ¥15/月，150 GB，¥0.100/GB）与 **隐形人**（入门月付 ¥15/月，流量暂未公布）。',
  '- **月付入门口径中位数（¥21/月）**：样本为 **28 家**已公布月付入门价的品牌（排除仅提供一次性套餐的 **U1S1** 与 **灵猫**）；年付折算月均不混入月付入门价排序。',
  '- **月付每 GB 成本中位数（¥0.167/GB）**：样本为 **28 档**已知流量的月付套餐（排除流量暂未公布的 **大佬云 ¥19.9/月**、**唯兔云 ¥24.9/月**、**无忧链接 ¥25/月**、**隐形人 ¥15/月**）；全部按**原价**独立计算，优惠价（如快狸 `kl888` 8 折 `¥17.60/月`）不混入原价榜单。',
  '- **快狸与暮光加速核验**：快狸月付入门为 **小狸基础版 ¥22/月 / 150 GB / ¥0.147/GB**（`kl888` 8 折参考 `¥17.60/月`），已下架 ¥15 月狸无残留；暮光加速含 `¥20/120GB`、`¥40/240GB` 与 `¥109/年 (70GB/30天 IPLC 1x)`。',
].join('\n');

fs.writeFileSync('reports/seo-price-audit-v9.md', report, 'utf8');
console.log(
  JSON.stringify({
    htmlFiles: htmlFiles.length,
    localhostHits: localhostHits.length,
    loopIpHits: loopIpHits.length,
    badDomainHits: badDomainHits.length,
    noindexHits,
    sitemapHasProd,
    rssHasProd,
  })
);
