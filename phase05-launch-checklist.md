# Phase 05 正式上线检查总表（phase05-launch-checklist.md）

> **发布状态**：**本地全部就绪，等待用户授权外部发布**

## 一、本地工程与内容准备（已完成）
- [x] `npm.cmd run check` (`astro check && tsc --noEmit`)：0 错误、0 警告
- [x] `PUBLIC_INDEXABLE=true npx.cmd astro build`：72 个静态 HTML 页面生成
- [x] `npx.cmd pagefind --site dist`：69 页、12,597 词索引随产物交付
- [x] `node scripts/audit.mjs`：72 唯一 Title/Description/H1、0 断链、0 孤立页、0 JSON-LD 错误、0 禁用词命中
- [x] `node scripts/phase05-verify.mjs`：30 品牌独立定位与推广链接 100% 一致，17 个核心端点 HTTP 200，404 端点 HTTP 404
- [x] V4.0 艺术编辑视觉与移动端 `390×844` 渲染截图复核通过

## 二、需要用户授权的外部发布动作（尚未执行）
- [ ] **Git Push**：将代码推送至远端代码仓库（需用户授权）
- [ ] **生产托管部署**：使用 `PUBLIC_INDEXABLE=true` 构建产物部署至 Cloudflare Pages 或指定静态主机（需用户授权）
- [ ] **DNS 解析与 HTTPS 验证**：配置 `jichanghang.cc` DNS 与公网证书（需用户授权）
- [ ] **Bing Webmaster Tools 提交**：验证域名并提交 `https://jichanghang.cc/sitemap-index.xml`（需用户授权）
- [ ] **IndexNow 正式推送**：向 Bing IndexNow 端点推送变更 URL（需用户授权）
- [ ] **上线后真实数据回填**：部署后按周回填 [bing-growth-tracker.csv](bing-growth-tracker.csv)（待线上验证）
