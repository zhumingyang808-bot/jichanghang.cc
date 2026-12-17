import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const brandsSrc = fs.readFileSync('src/data/brands.ts', 'utf8');
const brandSlugs = [...brandsSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const brandAffUrls = [...brandsSrc.matchAll(/affUrl:\s*'([^']+)'/g)].map((m) => m[1]);

console.log('=== WORKGROUP A: 30 BRANDS DIST VERIFICATION ===');
let brandIssues = 0;
const positionings = new Set();
for (let i = 0; i < brandSlugs.length; i++) {
  const slug = brandSlugs[i];
  const expectedUrl = brandAffUrls[i];
  const htmlPath = path.join(distDir, 'brands', slug, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    console.error('Missing brand HTML:', slug);
    brandIssues++;
    continue;
  }
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (!html.includes(expectedUrl)) {
    console.error('Missing expected affUrl on', slug);
    brandIssues++;
  }
  const posMatch = html.match(/<strong>品牌定位：<\/strong>(.*?)<\/p>/);
  if (posMatch) positionings.add(posMatch[1]);
}
console.log(`Brands checked: ${brandSlugs.length}, Issues: ${brandIssues}, Unique positionings: ${positionings.size}`);

console.log('\n=== WORKGROUP B: BING & PAGEFIND READINESS ===');
const pfFiles = ['pagefind/pagefind-ui.js', 'pagefind/pagefind-ui.css', 'pagefind/pagefind.js'];
for (const f of pfFiles) {
  console.log(`${f}: ${fs.existsSync(path.join(distDir, f))}`);
}
const indexNowKey = fs.readFileSync(path.join(distDir, 'jch20261216indexnowkeyjichanghangcc.txt'), 'utf8').trim();
console.log('IndexNow key content:', indexNowKey);
const robotsTxt = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
console.log('robots.txt:\n' + robotsTxt.trim());

console.log('\n=== WORKGROUP C: LIVE PREVIEW HTTP CHECK ===');
const endpoints = [
  '/',
  '/ranking/',
  '/recommend/',
  '/airport-prices/',
  '/value-airports/',
  '/cheap-airports/',
  '/stable-airports/',
  '/brands/kuaili/',
  '/tools/',
  '/search/',
  '/knowledge/iplc-vs-iepl/',
  '/clients/clash-verge-rev/',
  '/sitemap-index.xml',
  '/sitemap-0.xml',
  '/robots.txt',
  '/rss.xml',
  '/jch20261216indexnowkeyjichanghangcc.txt',
];
for (const ep of endpoints) {
  const res = await fetch(`http://localhost:4420${ep}`);
  console.log(`${ep} -> HTTP ${res.status}`);
}
const res404 = await fetch('http://localhost:4420/nonexistent-phase05-check/');
console.log(`/nonexistent-phase05-check/ -> HTTP ${res404.status}`);
