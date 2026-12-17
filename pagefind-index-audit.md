# Pagefind 与索引统计差异排查报告（pagefind-index-audit.md）

> **排查起因**：Phase 01 报告显示 `72 个 HTML`、`69 个 Sitemap URL`、`70 个 Pagefind 页面`，存在 1 个页面统计差异。

## 一、根因定位
1. `dist/` 共生成 **72** 个静态 HTML 文件。
2. 其中 3 个页面显式设置了 `noindex={true}`（不进入搜索引擎可索引集合）：
   - `/tools/`（交互工具台）
   - `/search/`（站内搜索页）
   - `/404.html`（错误页）
3. `astro.config.mjs` 的 `sitemap.filter` 排除了上述 3 个页面，因此 `sitemap-0.xml` 为 **69** 条 URL。
4. Phase 01 中 `/search/` 与 `/404.html` 设置了 `pagefindIgnore={true}`，但 `/tools/` 遗漏了 `pagefindIgnore={true}`，导致 Pagefind 多索引了 `/tools/`，出现 `70` 页。

## 二、修复与逐 URL 对账结果
- **修复措施**：已在 `src/pages/tools.astro` 中补充 `pagefindIgnore={true}`。
- **修复后对齐目标**：
  - `dist/` HTML 总数：`72`
  - 排除 `noindex` 页面：`/tools/`、`/search/`、`/404.html`（共 `3` 页）
  - **可索引集合 = Sitemap URL 数 = Pagefind 索引页数 = `69` 页**，完全一致且未删除任何正常内容页。
