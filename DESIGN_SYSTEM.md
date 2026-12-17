# DESIGN_SYSTEM.md — 机场夯 V4.0 色彩、材质与排版规范

## 1. 正式色彩系统（V4.0）
| 色彩角色 | Hex | 用途 |
|---|---|---|
| **象牙白（Ivory Paper）** | `#F5F3EC` | 全站主背景、封面纸面、低对比等高线底 |
| **纯白（Pure White）** | `#FFFFFF` | 内容卡片、收藏档案票据、文章正文纸面、数据表格 |
| **深炭黑（Deep Charcoal）** | `#20221F` | 主文字、刊头标志、核心正文与对比表格 |
| **森林绿（Forest Green）** | `#244B3B` | 品牌主强调色、价格数据高亮、主按钮与导航激活 |
| **朱红（Vermilion）** | `#D94B36` | 巨型栏目编号、收藏印章、重点排名序号、焦点提示 |
| **柔和黄绿（Sage Olive）** | `#B8C98B` | 植物图鉴线描填充、柔和徽章底色、次级辅助 |
| **暖灰（Warm Border Gray）** | `#DCD9D0` | 1px 精细分隔线、网格标尺、票据虚线边框 |

## 2. 字体与排版规范
- **展示大标题**：`'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif`（体现出版物与典藏刊物气质）
- **正文阅读**：`'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', system-ui, sans-serif`（`17px`、行高 `1.82`、行宽 `68ch–70ch`）
- **等宽编号与价格**：`'JetBrains Mono', 'Cascadia Code', ui-monospace, monospace`（全局数字开启 `tabular-nums`）

## 3. 印刷材质与交互组件
- `.paper-surface`：象牙白底叠加极低透明度 SVG 噪点颗粒纹理，营造纸张触感。
- `.swiss-grid-bg`：极细 `#DCD9D0` 瑞士网格线底纹。
- `.ticket-card`：纯白票据卡片 + `1px solid #DCD9D0` 细边框 + 顶部/侧边虚线齿孔装饰 + 悬停微位移。
- `.stamp-badge`：朱红或森林绿双线印章边框，用于核查标识与档案编号。
- `.emboss-num`：巨型压纹数字，结合局部错位与微弱浮雕阴影。
