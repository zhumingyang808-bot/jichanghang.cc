import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const htmlFiles = [];
function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (ent.name.endsWith('.html')) htmlFiles.push(p);
  }
}
walk(distDir);

const titles = new Map();
const descs = new Map();
const forbidden = ['未核实', '未测试', '商业指定顺序', '非实测排名', '本站尚未独立实测', '尚未实测', '规则待核实', '榜单顺序为商业合作排序'];
const brokenLinks = [];
const h1Issues = [];
const canonicalIssues = [];
const jsonLdErrors = [];
const forbiddenHits = [];
const inboundCount = new Map();
const allUrls = new Set();

for (const f of htmlFiles) {
  const rel = '/' + path.relative(distDir, f).replace(/\\/g, '/').replace(/index\.html$/, '');
  const url = rel === '/404.html' ? '/404.html' : rel;
  allUrls.add(url);
  if (!inboundCount.has(url)) inboundCount.set(url, 0);
}

for (const f of htmlFiles) {
  const rel = '/' + path.relative(distDir, f).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');

  const tMatch = html.match(/<title>(.*?)<\/title>/);
  const title = tMatch ? tMatch[1] : '';
  if (!title) h1Issues.push(`Missing title: ${rel}`);
  if (titles.has(title)) h1Issues.push(`Duplicate title: ${title} (${rel} vs ${titles.get(title)})`);
  titles.set(title, rel);

  const dMatch = html.match(/<meta name="description" content="(.*?)"/);
  const desc = dMatch ? dMatch[1] : '';
  if (!desc) h1Issues.push(`Missing desc: ${rel}`);
  if (descs.has(desc)) h1Issues.push(`Duplicate desc: ${rel} vs ${descs.get(desc)}`);
  descs.set(desc, rel);

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) h1Issues.push(`H1 count=${h1Count} on ${rel}`);

  if (!html.includes('<link rel="canonical"')) canonicalIssues.push(`Missing canonical: ${rel}`);

  for (const kw of forbidden) {
    if (html.includes(kw)) forbiddenHits.push(`${rel} contains ${kw}`);
  }

  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      jsonLdErrors.push(`${rel}: ${e.message}`);
    }
  }

  const htmlNoScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const hrefs = [...htmlNoScripts.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]);
  for (const h of hrefs) {
    if (h.startsWith('/pagefind/') || h === '/favicon.svg' || h === '/rss.xml' || h === '/sitemap-index.xml') continue;
    const target = h.endsWith('/') ? path.join(distDir, h.slice(1), 'index.html') : path.join(distDir, h.slice(1));
    if (!fs.existsSync(target)) {
      brokenLinks.push(`${rel} -> ${h}`);
    } else if (h !== rel) {
      inboundCount.set(h, (inboundCount.get(h) || 0) + 1);
    }
  }
}

const orphans = [...inboundCount.entries()]
  .filter(([u, c]) => c === 0 && u !== '/' && u !== '/404.html')
  .map(([u]) => u);

const sm0 = fs.readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf8');
const smUrls = new Set([...sm0.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace('https://jichanghang.cc', '')));
const expectedIndexable = [...allUrls].filter((u) => !['/404.html', '/search/'].includes(u));
const missingInSm = expectedIndexable.filter((u) => !smUrls.has(u));
const extraInSm = [...smUrls].filter((u) => !expectedIndexable.includes(u));

// Knowledge article Chinese char counts
const kbDir = path.resolve('src/content/knowledge');
const kbStats = fs.readdirSync(kbDir).filter((n) => n.endsWith('.md')).map((n) => {
  const raw = fs.readFileSync(path.join(kbDir, n), 'utf8');
  const body = raw.replace(/^---[\s\S]*?---/, '');
  const hanCount = (body.match(/[\u4e00-\u9fa5]/g) || []).length;
  return { file: n, hanCount };
});

console.log('Total HTML pages:', htmlFiles.length);
console.log('Unique titles:', titles.size);
console.log('Unique descriptions:', descs.size);
console.log('H1/Title/Desc issues:', h1Issues.length, h1Issues);
console.log('Canonical issues:', canonicalIssues.length, canonicalIssues);
console.log('JSON-LD errors:', jsonLdErrors.length, jsonLdErrors);
console.log('Forbidden phrase hits:', forbiddenHits.length, forbiddenHits);
console.log('Broken internal links:', brokenLinks.length, brokenLinks);
console.log('Orphan pages:', orphans.length, orphans);
console.log('Sitemap URLs:', smUrls.size, 'Missing in SM:', missingInSm, 'Extra in SM:', extraInSm);
console.log('robots.txt:', fs.existsSync(path.join(distDir, 'robots.txt')));
console.log('rss.xml:', fs.existsSync(path.join(distDir, 'rss.xml')));
console.log('IndexNow key:', fs.existsSync(path.join(distDir, 'jch20261216indexnowkeyjichanghangcc.txt')));
console.log('Knowledge articles count:', kbStats.length);
kbStats.forEach((s) => console.log(`  ${s.file}: ${s.hanCount} 汉字`));
