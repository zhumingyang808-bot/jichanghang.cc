# 项目档案（PROJECT_PROFILE.md）

## 1. 身份与边界
- **正式域名**：`https://jichanghang.cc/`（规范主机 `jichanghang.cc`，尾斜杠统一）
- **中文品牌名称**：机场夯
- **英文标识**：JiChangHang（`JCH // DISPATCH`）
- **网站类型**：中文机场推荐、机场排行榜、品牌评测、套餐价格数据库、机场知识与客户端教程平台
- **语言与地区**：简体中文（`zh-CN`），面向中文网络服务选型与技术研究读者
- **本轮范围**：全新独立 Astro 静态站点建设（本地开发、全量内容生产、工具开发、Pagefind 索引、Bing SEO 基础设施及本地验收）；**不含** Git Push、Cloudflare Pages 部署、DNS 修改或搜索引擎正式提交。

## 2. 独有价值与竞品差异
- **首要读者**：需要对比机场套餐真实成本、线路原理与客户端兼容性的中文用户（含新手与进阶用户）。
- **第一项任务**：快速对比前六精选与全量 30 家品牌套餐价格、流量周期与每 GB 真实成本，并进入对应品牌档案或选型工具。
- **与竞品（MeSee / AirPick / 找机场）的核心差异**：
  1. **单一真相源**：全站 30 家品牌数据、价格、优惠码与排名由 `src/data/brands.ts` 统一生成，消除跨页排名打架或空壳“未采集”行。
  2. **内嵌实操工具**：首页与 `/tools/` 直接提供每 GB 单价计算器、月付/年付成本对比器、多条件筛选器、品牌横向对比与购买前检查清单。
  3. **多周期账本隔离**：严格分开月付、年付、一次性不限时总价与流量周期，移动端采用卡片化明细避免宽表横滑障碍。

## 3. 工程与环境规范
- **技术栈**：Astro 5 + TypeScript + MDX + Tailwind CSS v4 + Pagefind + `@astrojs/sitemap` + `@astrojs/rss`
- **环境隔离**：
  - `PUBLIC_INDEXABLE=false`（默认/预览）：输出 `<meta name="robots" content="noindex, nofollow">`
  - `PUBLIC_INDEXABLE=true`（生产候选）：允许核心内容页面索引（`index, follow`），`/search/` 与 `/404/` 保持 `noindex`
- **资料安全**：所有参考文件与审计报告保存在项目根目录或 `_private/`，不进入 `public/` 与 `dist/`。
