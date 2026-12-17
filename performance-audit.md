# 前端性能与构建体积审计（performance-audit.md）

## 一、工程与资源轻量策略
1. **零重型前端框架**：全站基于 Astro 5 静态 HTML 输出，交互工具（计算器、筛选器、对比器）与 3D 全球网络地球均采用原生轻量内联 JavaScript（无 React/Vue/Three.js 运行时包袱）。
2. **字体策略**：采用系统中文无衬线字体栈 + 等宽数字 `tabular-nums`，避免下载数 MB 的全量中文字体文件阻塞首屏渲染。
3. **动效与无障碍**：Hero 3D `<canvas>` 地球在后台标签页自动暂停绘制，并全面支持 `@media (prefers-reduced-motion: reduce)` 降级为静态视图。

## 二、构建与资源实测数据
- **静态构建耗时**：`2.23s`（72 个 HTML 页面）
- **Pagefind 索引耗时**：`0.720s`（70 页，10,657 词）
- **首页 HTML 体积**：`115,059` bytes（约 112 KB，含内联交互数据）
- **未测项**：实验室 Lighthouse / 真实用户现场 CWV（LCP/INP/CLS）需部署至公网环境后实测，本轮未编造模拟跑分。
