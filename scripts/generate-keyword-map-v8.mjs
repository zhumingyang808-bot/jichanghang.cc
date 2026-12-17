import fs from 'node:fs';
import path from 'node:path';
import { BRANDS } from '../src/data/brands.ts';
import { CLIENTS } from '../src/data/clients.ts';
import { TOOLS_LIST } from '../src/data/tools.ts';
import { DICTIONARY_TERMS } from '../src/data/dictionary.ts';

const rows = [
  ['/', '首页', '机场推荐/2026机场推荐/2027机场推荐', '全站总览与前六品牌展陈'],
  ['/recommend/', '支柱页', '机场推荐完整指南', '完整选购知识体系与场景方案'],
  ['/ranking/', '支柱页', '机场排行榜/机场排名', '30家固定顺位榜单与价格口径'],
  ['/airport-prices/', '价格研究', '机场价格/机场套餐', '全库42档分周期套餐账本'],
  ['/cheap-airports/', '价格研究', '便宜机场推荐', '低预算月付门槛与单价排布'],
  ['/value-airports/', '价格研究', '高性价比机场', '每GB实际单价排序与核算'],
  ['/stable-airports/', '稳定性研究', '稳定机场推荐/专线机场', 'IEPL/IPLC与三网BGP稳定性分析'],
  ['/annual-plans/', '价格研究', '年付机场/年付套餐比较', '年付总额与12周期折算研究'],
  ['/one-time-plans/', '价格研究', '不限时机场/一次性流量包', '一次性买断总流量与周期估算'],
  ['/price-history/', '价格研究', '机场价格变动记录', '真实采集核销与校准时间轴'],
  ['/comparisons/', '横向比较', '机场对比/品牌横向比较', '热门品牌双边对比聚合'],
  ['/budget/', '预算专题', '按预算选机场', '15/20/30/50元分档匹配'],
  ['/coupons/', '优惠专题', '机场优惠码', '已收录优惠码与适用边界'],
  ['/airport-reviews/', '评测汇总', '机场评测', '30家品牌深度评测总览'],
  ['/brands/', '品牌目录', '机场品牌大全', '30家品牌档案索引'],
  ['/clients/', '客户端目录', '机场客户端/Clash订阅', '9大主流代理客户端总览'],
  ['/knowledge/', '知识库目录', '机场技术与避坑知识库', '100篇独立深度文章总索引'],
  ['/tools/', '工具中心', '机场计算器/单GB计算', '12款消费决策工具总览'],
  ['/dictionary/', '网络词典', '机场术语词典', '40个跨境网络与协议术语'],
  ['/about/', '信任页', '关于机场夯', '站点定位与编辑原则'],
  ['/methodology/', '信任页', '机场评测方法论', '数据口径与排序规范'],
  ['/editorial-policy/', '信任页', '内容编辑规范与纠错', '事实核查与未知字段规则'],
  ['/changelog/', '信任页', '资料更新日志', '版本校准记录'],
  ['/privacy/', '合规页', '隐私政策', '本地检索与无追踪声明'],
  ['/terms/', '合规页', '使用条款与免责声明', '信息参考边界说明'],
  ['/sitemap/', '索引页', 'HTML网站地图', '全站可索引页面总目录'],
];

for (const b of BRANDS) {
  rows.push([`/brands/${b.slug}/`, '品牌档案', `${b.name}机场/${b.name}套餐价格`, `结构化参数与官方入口（${b.name}）`]);
}
for (const c of CLIENTS) {
  rows.push([`/clients/${c.slug}/`, '客户端指南', `${c.name}教程/${c.name}下载`, `${c.name}官方版本与导入说明`]);
}
for (const t of TOOLS_LIST) {
  rows.push([`/tools/${t.slug}/`, '独立工具', t.title, `交互计算器：${t.shortTitle}`]);
}
for (const d of DICTIONARY_TERMS) {
  rows.push([`/dictionary/${d.slug}/`, '词典词条', `${d.term}是什么意思`, `定义与机制：${d.enName}`]);
}

const kbDir = path.resolve('src/content/knowledge');
for (const f of fs.readdirSync(kbDir).filter((x) => x.endsWith('.md')).sort()) {
  const raw = fs.readFileSync(path.join(kbDir, f), 'utf8');
  const intent = (raw.match(/^intent:\s*"?(.*?)"?\s*$/m) || [])[1] || f;
  const title = (raw.match(/^title:\s*"?(.*?)"?\s*$/m) || [])[1] || f;
  rows.push([`/knowledge/${f.replace(/\.md$/, '')}/`, '深度文章', intent, title]);
}

const csv = ['URL,页面类型,核心搜索意图,定位与相邻页面区分', ...rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))].join('\n');
fs.writeFileSync('reports/keyword-url-map-v8.csv', '\uFEFF' + csv, 'utf8');
console.log('KEYWORD URL MAP WRITTEN:', rows.length, 'indexable URLs');
