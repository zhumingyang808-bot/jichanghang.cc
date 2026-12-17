# Phase 06 生产环境上线前检查清单（phase06-production-checklist.md）

> **目标域名**：`https://jichanghang.cc`  
> **核查日期**：2026-12-16

---

## 一、域名、协议与构建配置（已完成）

- [x] **正式站点地址**：`astro.config.mjs` 已锁定 `site: 'https://jichanghang.cc'` 与 `trailingSlash: 'always'`，输出模式 `output: 'static'`。
- [x] **索引开放控制**：生产构建注入 `PUBLIC_INDEXABLE=true`，`robots.txt` 输出 `Allow: /`、`Disallow: /search/`、`Sitemap: https://jichanghang.cc/sitemap-index.xml`。
- [x] **Canonical 规范化**：全站 74 页 Canonical 均指向 `https://jichanghang.cc/...`（含结尾斜杠），0 处不一致。
- [x] **非索引页隔离**：`/tools/`、`/search/`、`/404.html` 已从 `sitemap-0.xml` 与 Pagefind 索引中排除，保持 71 页可索引口径完全对齐。
- [x] **RSS 与 IndexNow 密钥**：`/rss.xml` 与 `/jch20261216indexnowkeyjichanghangcc.txt` 已生成于 `dist/` 根目录。

---

## 二、品牌数据库与商业入口锁定（已完成）

- [x] **唯一数据源**：`src/data/brands.ts` 锁定 **30 家唯一品牌**、**41 档套餐**（月付 31 / 年付 2 / 一次性 8）、**30 条原始推广链接**。
- [x] **固定前六名顺序**：`1. 快狸` → `2. 极连云` → `3. 光年梯` → `4. 大佬云` → `5. 光速云` → `6. 暮光加速`，未作任何调换。
- [x] **未知字段规则**：未公布运营年份、并发数或节点数的品牌保持明确留空/未公布口径，未编造测试分数或虚构数据。
- [x] **品牌详情校验**：`scripts/phase05-verify.mjs` 核验 30 家品牌静态页 `Issues: 0, Unique positionings: 30`。

---

## 三、本地多端渲染与交互功能核验（已完成）

- [x] **类型与语法**：`npm.cmd run check`（`astro check && tsc --noEmit`）通过，33 个文件 0 errors / 0 warnings / 0 hints。
- [x] **本地预览 HTTP 检查**：`http://localhost:4420` 上首页、`/ranking/`、`/recommend/`、`/airport-prices/`、`/value-airports/`、`/cheap-airports/`、`/stable-airports/`、`/brands/kuaili/`、`/tools/`、`/search/`、`/knowledge/iplc-vs-iepl/`、`/clients/clash-verge-rev/`、`/sitemap-index.xml`、`/sitemap-0.xml`、`/robots.txt`、`/rss.xml`、`/jch20261216indexnowkeyjichanghangcc.txt` 均返回 **HTTP 200**；不存在路由返回 **HTTP 404**。
- [x] **Pagefind 与工具台**：`dist/pagefind/` 索引完整（71 页 / 16,426 词）；套餐计算器、每 GB 单价核算、三品牌对比与购前检查清单已加边界输入保护。

---

## 四、待用户授权与线上部署后核验项

- [ ] **待用户授权**：Git Push 到远程仓库。
- [ ] **待用户授权**：Cloudflare Pages 构建部署（需配置环境变量 `PUBLIC_INDEXABLE=true`，构建命令 `npm run build && npx pagefind --site dist`）。
- [ ] **待线上验证**：`https://jichanghang.cc/` 全站 HTTPS、301/308 尾部斜杠重定向、Cloudflare 边缘响应头与移动端真机加载性能。
- [ ] **待用户授权**：Bing Webmaster Tools 站长验证、Sitemap 提交与首批 IndexNow 推送。
