import fs from 'node:fs';
import path from 'node:path';

const kbDir = path.resolve('src/content/knowledge');
const files = fs.readdirSync(kbDir).filter((f) => f.endsWith('.md')).sort();

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { fm: '', body: raw };
  return { fm: m[1], body: m[2] };
}

function getField(fm, key) {
  const m = fm.match(new RegExp(`^${key}:\\s*"?(.*?)"?\\s*$`, 'm'));
  return m ? m[1].replace(/^"|"$/g, '') : '';
}

function stripNonProse(md, includeTables) {
  let s = md
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/[^\s)]+/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^\[\[?toc\]?\]$/gim, '')
    .replace(/^#+\s+/gm, '')
    .replace(/[*_~>-]/g, ' ');
  if (!includeTables) {
    s = s.replace(/^\|.*\|$/gm, '');
  }
  return (s.match(/[\u4e00-\u9fa5]/g) || []).join('');
}

function analyzeParagraphs(md) {
  const noCode = md
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^\|.*\|$/gm, '')
    .replace(/<[^>]+>/g, ' ');
  const blocks = noCode
    .split(/\r?\n\s*\r?\n/)
    .map((b) => b.trim())
    .filter((b) => b.length > 0 && !b.startsWith('#') && !b.startsWith('---'));
  const seen = new Map();
  let dupCount = 0;
  for (const b of blocks) {
    const norm = (b.match(/[\u4e00-\u9fa5]/g) || []).join('');
    if (norm.length >= 40) {
      if (seen.has(norm)) dupCount++;
      else seen.set(norm, true);
    }
  }
  return { paragraphCount: blocks.length, internalDupCount: dupCount };
}

function classifyGroup(file) {
  if (file.startsWith('guide-')) return { group: 'A', targetMin: 10000, targetMax: 13000 };
  if (file.startsWith('review-')) return { group: 'B', targetMin: 8000, targetMax: 10000 };
  if (
    (file.includes('-vs-') &&
      !file.startsWith('airport-vs-vpn') &&
      !file.startsWith('tun-vs-system-proxy') &&
      !file.startsWith('bgp-transit-vs-direct') &&
      !file.startsWith('iplc-vs-iepl') &&
      !file.startsWith('monthly-vs-annual') &&
      !file.startsWith('troubleshoot-')) ||
    file.startsWith('annual-89') ||
    file.startsWith('traffic-100gb')
  ) {
    return { group: 'C', targetMin: 4500, targetMax: 6000 };
  }
  if (
    file.startsWith('budget-') ||
    file.startsWith('cost-') ||
    file.startsWith('annual-total') ||
    file.startsWith('coupon-') ||
    file === 'monthly-vs-annual-cost.md' ||
    file === 'per-gb-cost-calculation.md' ||
    file === 'unlimited-time-traffic-packs.md'
  ) {
    return { group: 'D', targetMin: 3000, targetMax: 5000 };
  }
  if (
    file.startsWith('tech-') ||
    [
      'iplc-vs-iepl.md',
      'bgp-transit-vs-direct.md',
      'latency-jitter-packet-loss.md',
      'traffic-multiplier-explained.md',
      'vless-reality-hysteria2-protocols.md',
      'what-is-airport-node.md',
      'peak-hours-performance.md',
    ].includes(file)
  ) {
    return { group: 'E', targetMin: 3000, targetMax: 5000 };
  }
  if (file.startsWith('client-') || ['tun-vs-system-proxy.md', 'dns-leak-and-routing-rules.md'].includes(file)) {
    return { group: 'F', targetMin: 3000, targetMax: 4500 };
  }
  if (file.startsWith('troubleshoot-') || file === 'subscription-import-troubleshooting.md') {
    return { group: 'G', targetMin: 3000, targetMax: 4500 };
  }
  if (file.startsWith('ai-') || file.startsWith('streaming-') || file.startsWith('ecommerce-')) {
    return { group: 'H', targetMin: 3000, targetMax: 4500 };
  }
  return { group: 'I', targetMin: 3000, targetMax: 4500 };
}

const rows = files.map((file, idx) => {
  const raw = fs.readFileSync(path.join(kbDir, file), 'utf8');
  const { fm, body } = parseFrontmatter(raw);
  const title = getField(fm, 'title');
  const category = getField(fm, 'category');
  const slug = file.replace(/\.md$/, '');
  const charsWithTable = stripNonProse(body, true).length;
  const charsNoTable = stripNonProse(body, false).length;
  const effectiveChars = charsNoTable;
  const tableChars = Math.max(0, charsWithTable - charsNoTable);
  const tableRatio = charsWithTable > 0 ? ((tableChars / charsWithTable) * 100).toFixed(1) + '%' : '0.0%';
  const { paragraphCount, internalDupCount } = analyzeParagraphs(body);
  const { group, targetMin, targetMax } = classifyGroup(file);
  return {
    index: idx + 1,
    group,
    file,
    title,
    url: `/knowledge/${slug}/`,
    category,
    charsWithTable,
    charsNoTable,
    effectiveChars,
    tableRatio,
    paragraphCount,
    internalDupCount,
    targetMin,
    targetMax,
  };
});

const effSorted = rows.map((r) => r.effectiveChars).sort((a, b) => a - b);
const totalWithTable = rows.reduce((s, r) => s + r.charsWithTable, 0);
const totalNoTable = rows.reduce((s, r) => s + r.charsNoTable, 0);
const totalEffective = totalNoTable;

const summary = {
  totalArticles: rows.length,
  totalCharsWithTable: totalWithTable,
  totalCharsNoTable: totalNoTable,
  totalEffectiveChars: totalEffective,
  minEffectiveChars: effSorted[0],
  maxEffectiveChars: effSorted[effSorted.length - 1],
  avgEffectiveChars: Math.round(totalEffective / rows.length),
  medianEffectiveChars: effSorted[Math.floor(effSorted.length / 2)],
  under1500: effSorted.filter((c) => c < 1500).length,
  under2000: effSorted.filter((c) => c < 2000).length,
  under3000: effSorted.filter((c) => c < 3000).length,
  over5000: effSorted.filter((c) => c >= 5000).length,
  over8000: effSorted.filter((c) => c >= 8000).length,
  over10000: effSorted.filter((c) => c >= 10000).length,
  internalDupArticles: rows.filter((r) => r.internalDupCount > 0).map((r) => r.file),
};

const csvLines = [
  '序号,分组,标题,文件路径,URL,文章分类,含表格汉字,不含表格汉字,有效正文汉字,表格汉字占比,独立段落数量,正文内部重复情况,V9目标区间',
  ...rows.map((r) =>
    [
      r.index,
      r.group,
      `"${r.title.replace(/"/g, '""')}"`,
      `src/content/knowledge/${r.file}`,
      r.url,
      `"${r.category.replace(/"/g, '""')}"`,
      r.charsWithTable,
      r.charsNoTable,
      r.effectiveChars,
      r.tableRatio,
      r.paragraphCount,
      r.internalDupCount === 0 ? '无重复' : `重复${r.internalDupCount}段`,
      `${r.targetMin}-${r.targetMax}`,
    ].join(',')
  ),
];

fs.writeFileSync('reports/article-wordcount-v9.csv', '\uFEFF' + csvLines.join('\n'), 'utf8');
fs.writeFileSync('reports/content-audit-v9.json', JSON.stringify({ summary, rows }, null, 2), 'utf8');
console.log('V9 Wordcount Summary:', JSON.stringify(summary, null, 2));
