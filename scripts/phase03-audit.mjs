import fs from 'node:fs';
import path from 'node:path';

// Evaluate brands.ts data cleanly by stripping TS type syntax
const tsCode = fs.readFileSync('src/data/brands.ts', 'utf8');
const brandBlocks = tsCode.split(/\n  \{\n    id: '/).slice(1);
let totalPkgs = 0;
const brandSummary = brandBlocks.map((blk) => {
  const id = blk.split("'")[0];
  const name = blk.match(/name:\s*'([^']+)'/)?.[1] || '';
  const rank = blk.match(/rank:\s*(\d+)/)?.[1] || '';
  const affUrl = blk.match(/affUrl:\s*'([^']+)'/)?.[1] || '';
  const sourceNote = blk.match(/sourceNote:\s*'([^']+)'/)?.[1] || '';
  const pkgLines = [...blk.matchAll(/\{\s*name:\s*'([^']+)',\s*price:\s*([\d.]+)(?:,\s*discountedPrice:\s*([\d.]+))?,\s*billingCycle:\s*'([^']+)',\s*trafficGb:\s*(null|\d+),\s*trafficReset:\s*'([^']+)'/g)];
  totalPkgs += pkgLines.length;
  return {
    rank: Number(rank),
    id,
    name,
    affUrl,
    sourceNote,
    packages: pkgLines.map((m) => ({
      name: m[1],
      price: Number(m[2]),
      discountedPrice: m[3] ? Number(m[3]) : null,
      billingCycle: m[4],
      trafficGb: m[5] === 'null' ? null : Number(m[5]),
      trafficReset: m[6],
    })),
  };
});

console.log(`Brands parsed: ${brandSummary.length}, Total packages: ${totalPkgs}`);
for (const b of brandSummary) {
  console.log(`#${b.rank} ${b.name} (${b.id}): ${b.packages.length} pkg(s)`);
}

// Measure pure prose Chinese characters in knowledge/*.md
const kbDir = path.resolve('src/content/knowledge');
const files = fs.readdirSync(kbDir).filter((f) => f.endsWith('.md')).sort();
console.log('\n=== KNOWLEDGE ARTICLES BASELINE ===');
for (const f of files) {
  const raw = fs.readFileSync(path.join(kbDir, f), 'utf8');
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const fm = fmMatch ? fmMatch[1] : '';
  const title = fm.match(/title:\s*"([^"]+)"/)?.[1] || f;
  const intent = fm.match(/intent:\s*"([^"]+)"/)?.[1] || '';
  const faqCount = (fm.match(/^\s*- q:/gm) || []).length;
  const body = raw.replace(/^---[\s\S]*?---\r?\n/, '');
  const h2Count = (body.match(/^## /gm) || []).length;
  // Strip code blocks, URLs, and markdown syntax
  const proseOnly = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/https?:\/\/\S+/g, '');
  const hanCount = (proseOnly.match(/[\u4e00-\u9fa5]/g) || []).length;
  console.log(`${f} | ${hanCount} 汉字 | H2:${h2Count} | FAQ:${faqCount} | intent:${intent} | ${title}`);
}
