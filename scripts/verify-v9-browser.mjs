import { spawn } from 'node:child_process';
import fs from 'node:fs';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9231;
const userDataDir = 'C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\d64b7b85-eb94-47a0-b32d-c0fa7b78231b\\scratch\\chrome-v9';
fs.mkdirSync(userDataDir, { recursive: true });

const chrome = spawn(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${userDataDir}`,
  'about:blank',
], { stdio: 'ignore' });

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

try {
  const wsUrl = await waitForWs();
  const { ws, send } = await connectCdp(wsUrl);
  await send('Page.enable');
  await send('Runtime.enable');

  async function navAndEval(url, expr) {
    await send('Page.navigate', { url });
    await new Promise((r) => setTimeout(r, 900));
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    return r.result?.value;
  }

  // 1. 10 Viewports check on 5 key pages
  const viewports = [
    [320, 568], [375, 667], [390, 844], [414, 896], [430, 932],
    [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080],
  ];
  const pages = ['/', '/recommend/', '/ranking/', '/knowledge/iplc-vs-iepl/', '/tools/per-gb-cost/'];
  const vpResults = [];
  for (const [w, h] of viewports) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 });
    for (const p of pages) {
      const res = await navAndEval(
        `http://localhost:4420${p}`,
        `({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, overflow: document.documentElement.scrollWidth > window.innerWidth })`
      );
      vpResults.push({ viewport: `${w}x${h}`, page: p, ...res });
    }
  }
  const overflows = vpResults.filter((x) => x.overflow);

  // 2. Visual & Data consistency check on desktop
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  const homeCheck = await navAndEval(
    'http://localhost:4420/',
    `(() => {
      const text = document.body.innerText;
      const canvas = document.querySelector('canvas');
      const svgs = document.querySelectorAll('svg').length;
      return {
        hasKuaili22: text.includes('¥22'),
        hasKuaili15: text.includes('¥15/月') && text.includes('月狸'),
        hasMuguang120: text.includes('120 GB') || text.includes('120GB'),
        hasCanvas: !!canvas && canvas.width > 0 && canvas.height > 0,
        svgCount: svgs
      };
    })()`
  );

  // 3. Pagefind Chinese search check on /search/
  const searchCheck = await navAndEval(
    'http://localhost:4420/search/',
    `(async () => {
      const pf = await import('/pagefind/pagefind.js');
      await pf.init();
      const r1 = await pf.search('快狸');
      const r2 = await pf.search('IPLC');
      return { kuailiHits: r1.results.length, iplcHits: r2.results.length };
    })()`
  );

  // 4. 404 status check
  const res404 = await fetch('http://localhost:4420/non-existent-v9-check/');

  const report = {
    viewportsChecked: vpResults.length,
    overflowCount: overflows.length,
    overflows,
    homeCheck,
    searchCheck,
    status404: res404.status,
  };
  fs.writeFileSync('reports/browser-verify-v9.json', JSON.stringify(report, null, 2), 'utf8');
  console.log(JSON.stringify(report, null, 2));
  ws.close();
} finally {
  chrome.kill();
}
