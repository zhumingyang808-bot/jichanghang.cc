import fs from 'node:fs';
import path from 'node:path';

// 1. Inspect brands.ts & brandEditorial.ts
const brandsSrc = fs.readFileSync('src/data/brands.ts', 'utf8');
const edSrc = fs.readFileSync('src/data/brandEditorial.ts', 'utf8');
const customEditorialKeys = [...edSrc.matchAll(/^\s{2}([a-z0-9]+):\s*\{/gm)].map((m) => m[1]);

const pkgMatches = [...brandsSrc.matchAll(/billingCycle:\s*'([^']+)'/g)].slice(1); // skip TS interface line
const cycleCounts = {};
for (const m of pkgMatches) {
  cycleCounts[m[1]] = (cycleCounts[m[1]] || 0) + 1;
}

console.log('=== BRAND & PACKAGE LOCK ===');
console.log('Package cycle breakdown:', cycleCounts, 'Total:', pkgMatches.length);
console.log('Custom bespoke editorial entries in brandEditorial.ts:', customEditorialKeys);

// 2. Inspect 3 pillar pages in dist/
for (const p of ['recommend/index.html', 'ranking/index.html', 'airport-prices/index.html']) {
  const html = fs.readFileSync(path.join('dist', p), 'utf8');
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/);
  const mainText = (mainMatch ? mainMatch[0] : html)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ');
  const han = (mainText.match(/[\u4e00-\u9fa5]/g) || []).length;
  const h2 = (html.match(/<h2[\s>]/g) || []).length;
  const hasFaqSchema = html.includes('"@type":"FAQPage"');
  console.log(`Pillar /${p.replace('index.html', '')}: ${han} 汉字 | H2:${h2} | FAQPage:${hasFaqSchema}`);
}
