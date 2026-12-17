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
    .replace(/https?:\/\/[^\s)]+/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#+\s+/gm, '')
    .replace(/[*_~>-]/g, ' ');
  if (!includeTables) {
    s = s.replace(/^\|.*\|$/gm, '');
  }
  return (s.match(/[\u4e00-\u9fa5]/g) || []).join('');
}

function classifyGroup(file) {
  if (file.startsWith('guide-')) return { group: 'A', target: '10000-13000' };
  if (file.startsWith('review-')) return { group: 'B', target: '8000-11000' };
  if (file.includes('-vs-') && !file.startsWith('airport-vs-vpn') && !file.startsWith('tun-vs-system-proxy') && !file.startsWith('bgp-transit-vs-direct') && !file.startsWith('iplc-vs-iepl') && !file.startsWith('monthly-vs-annual') && !file.startsWith('troubleshoot-')) return { group: 'C', target: '4500-6500' };
  if (file.startsWith('annual-89') || file.startsWith('traffic-100gb')) return { group: 'C', target: '4500-6500' };
  if (file.startsWith('budget-') || file.startsWith('cost-') || file.startsWith('annual-total') || file.startsWith('coupon-') || file === 'monthly-vs-annual-cost.md' || file === 'per-gb-cost-calculation.md' || file === 'unlimited-time-traffic-packs.md') return { group: 'D', target: '4000-6000' };
  if (file.startsWith('tech-') || ['iplc-vs-iepl.md', 'bgp-transit-vs-direct.md', 'latency-jitter-packet-loss.md', 'traffic-multiplier-explained.md', 'vless-reality-hysteria2-protocols.md', 'what-is-airport-node.md', 'peak-hours-performance.md'].includes(file)) return { group: 'E', target: '3500-5500' };
  if (file.startsWith('client-') || ['tun-vs-system-proxy.md', 'dns-leak-and-routing-rules.md'].includes(file)) return { group: 'F', target: '3000-5000' };
  if (file.startsWith('troubleshoot-') || file === 'subscription-import-troubleshooting.md') return { group: 'G', target: '3000-5000' };
  if (file.startsWith('ai-') || file.startsWith('streaming-') || file.startsWith('ecommerce-')) return { group: 'H', target: '3000-4500' };
  return { group: 'I', target: '3000-4500' };
}

const rows = files.map((file, idx) => {
  const raw = fs.readFileSync(path.join(kbDir, file), 'utf8');
  const { fm, body } = parseFrontmatter(raw);
  const title = getField(fm, 'title');
  const category = getField(fm, 'category');
  const intent = getField(fm, 'intent');
  const slug = file.replace(/\.md$/, '');
  const charsNoTable = stripNonProse(body, false).length;
  const charsWithTable = stripNonProse(body, true).length;
  const { group, target } = classifyGroup(file);
  const minTarget = Number(target.split('-')[0]);
  const status = charsWithTable >= minTarget ? '达标' : charsWithTable >= 1200 ? '需扩写(已达1200+)' : '急需深度扩写';
  return {
    index: idx + 1,
    group,
    file,
    title,
    url: `/knowledge/${slug}/`,
    category,
    intent,
    charsNoTable,
    charsWithTable,
    target,
    status,
  };
});

const counts = rows.map((r) => r.charsWithTable).sort((a, b) => a - b);
const totalWithTable = counts.reduce((s, x) => s + x, 0);
const totalNoTable = rows.reduce((s, r) => s + r.charsNoTable, 0);

const summary = {
  totalArticles: rows.length,
  totalCharsWithTable: totalWithTable,
  totalCharsNoTable: totalNoTable,
  minChars: counts[0],
  maxChars: counts[counts.length - 1],
  avgChars: Math.round(totalWithTable / rows.length),
  medianChars: counts[Math.floor(counts.length / 2)],
  under300: counts.filter((c) => c < 300).length,
  under500: counts.filter((c) => c < 500).length,
  under1000: counts.filter((c) => c < 1000).length,
  under2000: counts.filter((c) => c < 2000).length,
  under3000: counts.filter((c) => c < 3000).length,
  over5000: counts.filter((c) => c >= 5000).length,
  over10000: counts.filter((c) => c >= 10000).length,
};

const csvLines = [
  '序号,分组,文章标题,文件路径,正式URL,所属分类,主要搜索意图,不含表格汉字数,含表格汉字数,目标篇幅,现有内容缺陷,完成状态',
  ...rows.map((r) => {
    const defect = r.charsWithTable < 1200 ? '当前篇幅偏短需补充深度原理/案例/计算/FAQ' : r.charsWithTable < Number(r.target.split('-')[0]) ? '低于V8目标篇幅待深化' : '无明显篇幅缺陷';
    return [
      r.index,
      r.group,
      `"${r.title.replace(/"/g, '""')}"`,
      `src/content/knowledge/${r.file}`,
      r.url,
      r.category,
      `"${r.intent.replace(/"/g, '""')}"`,
      r.charsNoTable,
      r.charsWithTable,
      r.target,
      defect,
      r.status,
    ].join(',');
  }),
];

fs.writeFileSync('reports/v8-content-inventory.csv', '\uFEFF' + csvLines.join('\n'), 'utf8');
fs.writeFileSync('reports/content-audit-v8.json', JSON.stringify({ summary, rows }, null, 2), 'utf8');
console.log('V8 CONTENT AUDIT SUMMARY:', JSON.stringify(summary, null, 2));
