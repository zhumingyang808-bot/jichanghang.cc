import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const baseUrl = 'http://localhost:4420';
const outDir = path.resolve('reports/lighthouse-v9');
const rawDir = path.join(outDir, 'raw');
fs.mkdirSync(rawDir, { recursive: true });

const routes = [
  { key: 'home', path: '/' },
  { key: 'ranking', path: '/ranking/' },
  { key: 'airport-prices', path: '/airport-prices/' },
  { key: 'brands-kuaili', path: '/brands/kuaili/' },
  { key: 'recommend', path: '/recommend/' },
  { key: 'knowledge-iplc-vs-iepl', path: '/knowledge/iplc-vs-iepl/' },
  { key: 'tools-per-gb-cost', path: '/tools/per-gb-cost/' },
  { key: 'dictionary-iplc', path: '/dictionary/iplc/' },
];

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

function runLh(url, mode, outPath) {
  const args = [
    'lighthouse',
    url,
    '--only-categories=performance,accessibility,best-practices,seo',
    '--output=json',
    `--output-path=${outPath}`,
    '--chrome-flags=--headless=new --no-sandbox',
    '--quiet',
  ];
  if (mode === 'desktop') {
    args.push('--preset=desktop');
  }
  execFileSync('npx.cmd', args, { stdio: 'pipe', shell: true });
  const lhr = JSON.parse(fs.readFileSync(outPath, 'utf8'));
  return {
    performance: Math.round((lhr.categories.performance?.score || 0) * 100),
    accessibility: Math.round((lhr.categories.accessibility?.score || 0) * 100),
    bestPractices: Math.round((lhr.categories['best-practices']?.score || 0) * 100),
    seo: Math.round((lhr.categories.seo?.score || 0) * 100),
  };
}

const results = {};
for (const r of routes) {
  const url = `${baseUrl}${r.path}`;
  const mobileRuns = [];
  const desktopRuns = [];
  for (let i = 1; i <= 3; i++) {
    mobileRuns.push(runLh(url, 'mobile', path.join(rawDir, `${r.key}-mobile-run${i}.json`)));
    desktopRuns.push(runLh(url, 'desktop', path.join(rawDir, `${r.key}-desktop-run${i}.json`)));
  }
  const mMed = {
    performance: median(mobileRuns.map((x) => x.performance)),
    accessibility: median(mobileRuns.map((x) => x.accessibility)),
    bestPractices: median(mobileRuns.map((x) => x.bestPractices)),
    seo: median(mobileRuns.map((x) => x.seo)),
  };
  const dMed = {
    performance: median(desktopRuns.map((x) => x.performance)),
    accessibility: median(desktopRuns.map((x) => x.accessibility)),
    bestPractices: median(desktopRuns.map((x) => x.bestPractices)),
    seo: median(desktopRuns.map((x) => x.seo)),
  };
  results[r.path] = { mobile: { runs: mobileRuns, median: mMed }, desktop: { runs: desktopRuns, median: dMed } };
  console.log(r.path, 'M:', mMed, 'D:', dMed);
}

const summary = {
  generatedAt: new Date().toISOString(),
  lighthouseVersion: '13.9.0',
  baseUrl,
  runsPerMode: 3,
  routes: results,
};
fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(summary, null, 2), 'utf8');
console.log('Saved reports/lighthouse-v9/summary.json');
