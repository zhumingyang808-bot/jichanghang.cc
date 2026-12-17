# Bing SEO 上线前检查清单（bing-seo-checklist.md）

| 序号 | 检查项 | 实现位置 / 验证结果 | 当前状态 |
|---|---|---|---|
| 1 | 每页唯一 Title / Description / H1 | `BaseLayout.astro` + `audit.mjs`（72/72 通过） | 已完成 |
| 2 | Canonical 与 Open Graph | `BaseLayout.astro` 自动生成规范 `https://jichanghang.cc/.../` | 已完成 |
| 3 | XML Sitemap & `lastmod` | `@astrojs/sitemap` 生成 `sitemap-index.xml` / `sitemap-0.xml`（69 条） | 已完成 |
| 4 | `robots.txt` | `src/pages/robots.txt.ts` 指向 `https://jichanghang.cc/sitemap-index.xml` | 已完成 |
| 5 | 结构化数据（JSON-LD） | `Organization`, `WebSite`, `BreadcrumbList`, `ItemList`, `Article`, `FAQPage`（按需） | 已完成 |
| 6 | Answer-First 内容结构 | 首页、榜单、专题、品牌档案与全部 16 篇知识文章均采用 Answer-First 开头 | 已完成 |
| 7 | IndexNow 接入准备 | 已部署密钥校验文件 `public/jch20261216indexnowkeyjichanghangcc.txt` | 本地就绪（待授权上线后提交） |
| 8 | Bing Webmaster Tools 接入准备 | 已具备规范 Sitemap 与 `robots.txt`，等待用户提供验证文件或上线域名授权 | 待上线后验证 |
| 9 | 抓取与索引状态声明 | 本地构造完成不代表已被 Bing 收录或获得排名，需正式上线后提交观测 | 已标注 |
