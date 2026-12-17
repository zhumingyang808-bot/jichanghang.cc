import fs from 'node:fs';
import path from 'node:path';

function walk(dir, exts) {
  let res = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) res = res.concat(walk(p, exts));
    else if (exts.some((x) => e.name.endsWith(x))) res.push(p);
  }
  return res;
}

const srcFiles = walk('src', ['.astro', '.ts', '.tsx', '.js', '.mjs', '.md', '.mdx']);
console.log('=== SRC SCAN (affUrl / rel= / _blank) ===');
for (const f of srcFiles) {
  if (f.endsWith('brands.ts')) continue;
  const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/);
  lines.forEach((l, i) => {
    if (/affUrl|rel=|_blank/.test(l)) {
      console.log(`${f}:${i + 1}: ${l.trim().slice(0, 140)}`);
    }
  });
}

// Check if any markdown knowledge articles contain external links
console.log('=== MARKDOWN EXTERNAL LINKS ===');
const mdFiles = walk('src/content', ['.md', '.mdx']);
for (const f of mdFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  const matches = [...txt.matchAll(/https?:\/\/[^\s)"'>]+/g)].map((m) => m[0]);
  if (matches.length > 0) {
    console.log(`${f}: ${matches.join(', ')}`);
  }
}
