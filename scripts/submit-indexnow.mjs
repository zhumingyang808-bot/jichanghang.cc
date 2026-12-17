import fs from 'node:fs';
import path from 'node:path';

const HOST = 'jichanghang.cc';
const KEY = 'jch20261216indexnowkeyjichanghangcc';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');

async function main() {
  // 1. Verify live key file is reachable before submitting
  try {
    const keyRes = await fetch(KEY_LOCATION);
    if (!keyRes.ok) {
      console.error(`Key verification failed: ${KEY_LOCATION} returned HTTP ${keyRes.status}`);
      process.exit(1);
    }
    const keyBody = (await keyRes.text()).trim();
    if (keyBody !== KEY) {
      console.error(`Key mismatch at ${KEY_LOCATION}: got "${keyBody}"`);
      process.exit(1);
    }
  } catch (err) {
    console.error(`Domain not reachable yet (${KEY_LOCATION}):`, err.message);
    process.exit(1);
  }

  // 2. Extract URLs from dist/sitemap-0.xml
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error('dist/sitemap-0.xml not found. Run build:prod first.');
    process.exit(1);
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urlList = [...xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urlList.length === 0) {
    console.error('No URLs found in dist/sitemap-0.xml');
    process.exit(1);
  }

  // 3. Submit to IndexNow (shared with Bing & Yandex)
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow submission HTTP ${res.status} (${urlList.length} URLs)`);
  if (!res.ok) {
    console.error(await res.text());
    process.exit(1);
  }
}

main();
