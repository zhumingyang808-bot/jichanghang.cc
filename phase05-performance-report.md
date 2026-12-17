# Phase 05 性能与构建资源报告（phase05-performance-report.md）

> **工作组 C 核验结果**

- **静态输出架构**：**已完成**（Astro 5 纯静态 HTML + Tailwind CSS v4，无 React/Vue/Three.js 等重型前端运行时）。
- **构建与索引耗时**：`astro build` 72 页耗时 `2.50s`；`pagefind` 索引 69 页耗时 `0.881s`。
- **首屏与字体优化**：**已完成**（系统中文无衬线 + 等宽数字 `tabular-nums`，零外链大体积中文字体阻塞；Hero SVG 图谱仅数 KB，支持 `prefers-reduced-motion`）。
- **移动端适配**：**已完成本地视口验证**（`390×844` 截图无遮挡、无横向撑破；物理真机与公网现场 CWV 数据标记为 **待线上验证**）。
