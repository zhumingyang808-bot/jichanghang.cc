# Phase 05 Bing 上线准备与监测方案（phase05-bing-readiness.md）

> **边界声明**：本报告严格区分「本地技术就绪（已完成）」与「Bing 线上表现（待线上验证 / 需要用户授权）」。技术就绪不代表已被收录或获得排名。

## 一、Bing 上线前 10 项技术检查
| 序号 | 检查项 | 状态 | 实测依据 |
|---:|---|---|---|
| 1 | Sitemap 可访问性 | **已完成** | `http://localhost:4420/sitemap-index.xml` & `/sitemap-0.xml` 返回 HTTP 200（69 URL） |
| 2 | `robots.txt` | **已完成** | HTTP 200，指向 `https://jichanghang.cc/sitemap-index.xml`，屏蔽 `/search/` |
| 3 | Canonical 规范地址 | **已完成** | 72/72 页均含规范 `https://jichanghang.cc/.../` |
| 4 | IndexNow 密钥文件 | **已完成** | `/jch20261216indexnowkeyjichanghangcc.txt` 返回 HTTP 200 |
| 5 | 搜索引擎抓取权限 | **已完成** | `PUBLIC_INDEXABLE=true` 下 69 页输出 `index, follow` |
| 6 | 重要页面内链入口 | **已完成** | 0 孤立页，0 断链 |
| 7 | 标题与描述意图匹配 | **已完成** | 72 页唯一 Title / Description，Answer-First 开头 |
| 8 | JSON-LD 结构化数据 | **已完成** | `Organization`、`WebSite`、`BreadcrumbList`、`ItemList`、`Article`、`FAQPage` 0 错误 |
| 9 | 移动端响应表现 | **已完成** | 390×844 视口截图验证通过（真机实测待上线后补充） |
| 10 | 内容去重检查 | **已完成** | 30 品牌定位 100% 唯一，16 篇知识长文意图独立 |

## 二、Bing Webmaster Tools 接入与上线后监测（待线上验证 / 需要用户授权）
- 已建立 [bing-growth-tracker.csv](bing-growth-tracker.csv)，首批重点追踪 `/`、`/ranking/`、`/recommend/`、`/airport-prices/`、`/value-airports/` 及前六品牌档案（全部数值栏位当前为空，待正式部署并提交 Bing 后按真实报表填写）。
- **需要用户授权的外部操作**：生产部署、DNS 解析、Bing Webmaster Tools 域名验证、Sitemap 提交与 IndexNow 正式推送。
