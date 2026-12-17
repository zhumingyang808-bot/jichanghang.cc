import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'src/content/knowledge');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();

function stripFrontmatter(md) {
  const m = md.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n([\s\S]*)$/);
  return m ? m[1] : md;
}

function getPureChinese(text) {
  return (text.match(/[\u4e00-\u9fa5]/g) || []).join('');
}

function getNgrams(str, n = 10) {
  const set = new Set();
  for (let i = 0; i <= str.length - n; i++) {
    set.add(str.slice(i, i + n));
  }
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const g of a) if (b.has(g)) inter++;
  return inter / (a.size + b.size - inter);
}

const articles = files.map((f) => {
  const raw = fs.readFileSync(path.join(dir, f), 'utf8');
  const body = stripFrontmatter(raw);
  const zh = getPureChinese(body);
  const paras = body
    .split(/\r?\n\r?\n+/)
    .map((p) => getPureChinese(p))
    .filter((p) => p.length >= 40);
  const dupParas = paras.length - new Set(paras).size;
  return {
    file: f,
    chars: zh.length,
    dupParas,
    ngrams: getNgrams(zh, 10),
    raw,
  };
});

let totalChars = 0;
for (const a of articles) totalChars += a.chars;

const over8 = [];
const over15 = [];
let pairs = 0;
for (let i = 0; i < articles.length; i++) {
  for (let j = i + 1; j < articles.length; j++) {
    pairs++;
    const sim = jaccard(articles[i].ngrams, articles[j].ngrams);
    if (sim > 0.15) over15.push({ a: articles[i].file, b: articles[j].file, sim: Number((sim * 100).toFixed(2)) });
    else if (sim > 0.08) over8.push({ a: articles[i].file, b: articles[j].file, sim: Number((sim * 100).toFixed(2)) });
  }
}

const forbidden = ['未核实', '未测试', '商业指定顺序', '非实测排名', '本站尚未独立实测', '尚未实测', '规则待核实', '快狸月狸', '¥15/66GB'];
const forbiddenHits = [];
for (const a of articles) {
  for (const term of forbidden) {
    if (a.raw.includes(term)) forbiddenHits.push({ file: a.file, term });
  }
}

console.log(JSON.stringify({
  articleCount: articles.length,
  totalChineseChars: totalChars,
  pairsChecked: pairs,
  internalDupParas: articles.filter((a) => a.dupParas > 0).map((a) => a.file),
  over8PctCount: over8.length,
  over15PctCount: over15.length,
  over8Samples: over8.slice(0, 10),
  over15Samples: over15,
  forbiddenHits,
}, null, 2));
