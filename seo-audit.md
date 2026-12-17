# 全站 SEO 审计报告（seo-audit.md · Phase 02）

> **审计工具**：`node scripts/audit.mjs`（针对 `PUBLIC_INDEXABLE=true` 生产候选构建产物 `dist/`）

## 一、逐项自动化审计结果
| 检查项 | 预期 | 实测结果 | 状态 |
|---|---|---|---|
| HTML 页面总数 | 72 | 72 | 通过 |
| 唯一 `<title>` 数量 | 72 | 72（0 重复） | 通过 |
| 唯一 `<meta name="description">` 数量 | 72 | 72（0 重复） | 通过 |
| 每页唯一 `<h1>`（数量 = 1） | 72 页均通过 | 0 异常 | 通过 |
| `<link rel="canonical">` 存在性 | 72 页均通过 | 0 缺失 | 通过 |
| JSON-LD 语法解析 | 全部可解析 | 0 错误 | 通过 |
| 禁用词排查（未核实/未测试等） | 0 命中 | 0 命中 | 通过 |
| 站内断链与孤立页 | 0 断链、0 孤立页 | 0 断链、0 孤立页 | 通过 |
| `sitemap-0.xml` 双向差集 | 69 可索引 URL，0 差异 | Missing: `[]`, Extra: `[]` | 通过 |
| Pagefind 索引对齐 | 69 页（排除 3 个 `noindex` 页） | 69 页、10,781 词 | 通过 |
| `/robots.txt` 与 `/rss.xml` | 存在且可访问 | HTTP 200 | 通过 |
