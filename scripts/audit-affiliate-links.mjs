import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const brandsSrc = fs.readFileSync('src/data/brands.ts', 'utf8');
const originalAffUrls = new Set([...brandsSrc.matchAll(/affUrl:\s*'([^']+)'/g)].map((m) => m[1]));

function walk(dir) {
  let res = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) res = res.concat(walk(p));
    else if (e.name.endsWith('.html')) res.push(p);
  }
  return res;
}

const htmlFiles = walk('dist').sort();
let totalAffiliateLinks = 0;
let missingTargetBlank = 0;
let missingSponsored = 0;
let missingNofollow = 0;
let missingNoopener = 0;
let missingNoreferrer = 0;
let urlChangedCount = 0;
let internalNofollowCount = 0;
let nonCommercialSponsoredCount = 0;
const failures = [];

function getAttr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, 'i'));
  return m ? m[1] : null;
}

for (const file of htmlFiles) {
  const rawHtml = fs.readFileSync(file, 'utf8');
  const html = rawHtml.replace(/<script\b[\s\S]*?<\/script>/gi, '');
  const relPath = path.relative('dist', file).replace(/\\/g, '/');
  const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map((m) => m[0]);

  for (const tag of anchors) {
    const href = getAttr(tag, 'href');
    if (!href) continue;
    const target = getAttr(tag, 'target');
    const rel = getAttr(tag, 'rel') || '';
    const relTokens = new Set(rel.toLowerCase().split(/\s+/).filter(Boolean));

    const isInternal =
      href.startsWith('/') ||
      href.startsWith('#') ||
      href.startsWith('https://jichanghang.cc') ||
      href.startsWith('mailto:');

    if (isInternal) {
      if (relTokens.has('nofollow')) {
        internalNofollowCount++;
        failures.push({ file: relPath, href, issue: 'internal_link_has_nofollow' });
      }
      continue;
    }

    const isKnownAff = originalAffUrls.has(href);
    const looksLikeAff = /aff\.|code=|register\?code=/i.test(href);

    if (isKnownAff || looksLikeAff) {
      totalAffiliateLinks++;
      if (!isKnownAff) {
        urlChangedCount++;
        failures.push({ file: relPath, href, issue: 'aff_url_mismatch_original' });
      }
      if (target !== '_blank') {
        missingTargetBlank++;
        failures.push({ file: relPath, href, issue: 'missing_target_blank' });
      }
      if (!relTokens.has('sponsored')) {
        missingSponsored++;
        failures.push({ file: relPath, href, issue: 'missing_sponsored' });
      }
      if (!relTokens.has('nofollow')) {
        missingNofollow++;
        failures.push({ file: relPath, href, issue: 'missing_nofollow' });
      }
      if (!relTokens.has('noopener')) {
        missingNoopener++;
        failures.push({ file: relPath, href, issue: 'missing_noopener' });
      }
      if (!relTokens.has('noreferrer')) {
        missingNoreferrer++;
        failures.push({ file: relPath, href, issue: 'missing_noreferrer' });
      }
    } else {
      if (relTokens.has('sponsored')) {
        nonCommercialSponsoredCount++;
        failures.push({ file: relPath, href, issue: 'non_commercial_has_sponsored' });
      }
    }
  }
}

// Browser dynamic DOM check on /tools/ and /tools/budget-selector/
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9233;
const userDataDir = 'C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\d64b7b85-eb94-47a0-b32d-c0fa7b78231b\\scratch\\chrome-aff';
fs.mkdirSync(userDataDir, { recursive: true });

const chrome = spawn(
  chromePath,
  ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=${userDataDir}`, 'about:blank'],
  { stdio: 'ignore' }
);

async function waitForWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((x) => x.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Chrome CDP timeout');
}

function connectCdp(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    ws.onopen = () => {
      const send = (method, params = {}) =>
        new Promise((res, rej) => {
          const cid = ++id;
          pending.set(cid, { res, rej });
          ws.send(JSON.stringify({ id: cid, method, params }));
        });
      resolve({ ws, send });
    };
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    };
    ws.onerror = reject;
  });
}

let dynamicDomChecks = [];
try {
  const wsUrl = await waitForWs();
  const { ws, send } = await connectCdp(wsUrl);
  await send('Page.enable');
  await send('Runtime.enable');

  for (const route of ['/tools/', '/tools/budget-selector/', '/', '/ranking/', '/brands/kuaili/']) {
    await send('Page.navigate', { url: `http://localhost:4420${route}` });
    await new Promise((r) => setTimeout(r, 1000));
    if (route === '/tools/') {
      await send('Runtime.evaluate', {
        expression: `(() => {
          const sel = document.getElementById('f-budget');
          if (sel) { sel.value = '30'; sel.dispatchEvent(new Event('change')); }
        })()`,
      });
      await new Promise((r) => setTimeout(r, 300));
    }
    const r = await send('Runtime.evaluate', {
      expression: `(() => {
        const links = [...document.querySelectorAll('a[href]')];
        const affs = links.filter(a => /aff\\.|code=|register\\?code=/i.test(a.getAttribute('href') || ''));
        const bad = affs.filter(a => {
          const rel = new Set((a.getAttribute('rel') || '').toLowerCase().split(/\\s+/));
          return a.getAttribute('target') !== '_blank' || !rel.has('sponsored') || !rel.has('nofollow') || !rel.has('noopener') || !rel.has('noreferrer');
        });
        return { route: location.pathname, affCount: affs.length, badCount: bad.length };
      })()`,
      returnByValue: true,
    });
    dynamicDomChecks.push(r.result?.value);
  }
  ws.close();
} finally {
  chrome.kill();
}

const report = {
  scannedHtmlPages: htmlFiles.length,
  totalAffiliateLinks,
  missingTargetBlank,
  missingSponsored,
  missingNofollow,
  missingNoopener,
  missingNoreferrer,
  urlChangedCount,
  internalNofollowCount,
  nonCommercialSponsoredCount,
  dynamicDomChecks,
  failures,
};

fs.writeFileSync('reports/affiliate-link-audit.json', JSON.stringify(report, null, 2), 'utf8');
console.log(JSON.stringify(report, null, 2));
