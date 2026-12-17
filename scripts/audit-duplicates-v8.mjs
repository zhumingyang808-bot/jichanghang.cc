import fs from 'node:fs';
import path from 'node:path';

const kbDir = path.resolve('src/content/knowledge');
const files = fs.readdirSync(kbDir).filter((f) => f.endsWith('.md')).sort();

function parseArticle(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const fm = m ? m[1] : '';
  const body = m ? m[2] : raw;
  const pureZh = (body.replace(/```[\s\S]*?```/g, '').replace(/https?:\/\/[^\s)]+/g, '').match(/[\u4e00-\u9fa5]/g) || []).join('');
  const paras = body.split(/\r?\n\r?\n+/).map((p) => (p.match(/[\u4e00-\u9fa5]/g) || []).join('')).filter((p) => p.length >= 35);
  const h2s = [...body.matchAll(/^##\s+(.+)$/gm)].map((x) => x[1].trim());
  const intent = (fm.match(/^intent:\s*"?(.*?)"?\s*$/m) || [])[1] || '';
  const faqs = [...fm.matchAll(/^\s*-\s*q:\s*"?(.*?)"?\s*$/gm)].map((x) => x[1].trim());
  return { pureZh, paras, h2s, intent, faqs };
}

function ngrams(str, n = 10) {
  const set = new Set();
  for (let i = 0; i <= str.length - n; i++) set.add(str.slice(i, i + n));
  return set;
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

const docs = files.map((file) => {
  const raw = fs.readFileSync(path.join(kbDir, file), 'utf8');
  const parsed = parseArticle(raw);
  return {
    file,
    ...parsed,
    ng: ngrams(parsed.pureZh, 10),
    internalDupParas: parsed.paras.length - new Set(parsed.paras).size,
  };
});

const pairResults = [];
for (let i = 0; i < docs.length; i++) {
  for (let j = i + 1; j < docs.length; j++) {
    const sim = jaccard(docs[i].ng, docs[j].ng);
    if (sim > 0) {
      pairResults.push({
        a: docs[i].file,
        b: docs[j].file,
        simPct: Number((sim * 100).toFixed(2)),
      });
    }
  }
}

pairResults.sort((x, y) => y.simPct - x.simPct);
const top30 = pairResults.slice(0, 30);
const over8 = pairResults.filter((p) => p.simPct > 8);
const over15 = pairResults.filter((p) => p.simPct > 15);

const csvLines = [
  '文章A,文章B,10-gram相似度(%)',
  ...top30.map((p) => `${p.a},${p.b},${p.simPct}`),
];
fs.writeFileSync('reports/duplicate-pairs-v8.csv', '\uFEFF' + csvLines.join('\n'), 'utf8');

console.log(JSON.stringify({
  articlesChecked: docs.length,
  totalPairs: (docs.length * (docs.length - 1)) / 2,
  over8Count: over8.length,
  over15Count: over15.length,
  internalDupArticles: docs.filter((d) => d.internalDupParas > 0).map((d) => d.file),
  top5Pairs: top30.slice(0, 5),
}, null, 2));
