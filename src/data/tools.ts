export interface ToolSpec {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  formula: string;
  unitNote: string;
  exampleText: string;
  boundaryNote: string;
  relatedArticle: { title: string; href: string };
  inputs: { id: string; label: string; defaultVal: number; min: number; step: number; unit: string }[];
  mode:
    | 'per_gb'
    | 'effective_cost'
    | 'annual_monthly_cmp'
    | 'annual_eq'
    | 'onetime_cycle'
    | 'multiplier'
    | 'monthly_need'
    | 'video_traffic'
    | 'bandwidth_speed'
    | 'download_time'
    | 'brand_compare'
    | 'budget_selector';
}

export const TOOLS_LIST: ToolSpec[] = [
  {
    slug: 'per-gb-cost',
    code: '01',
    title: '每 GB 成本计算器',
    shortTitle: '每 GB 成本',
    description: '输入月付/周期实付金额、标称流量、折扣比例与节点平均倍率，精确核算真实每 GB 单位成本。',
    formula: '真实单价 = (标价 × 折扣) ÷ (标称流量 ÷ 节点平均倍率)',
    unitNote: '金额单位：人民币（¥）；流量单位：GB（十进制商业面板口径）。',
    exampleText: '以快狸小狸基础版为例：¥22/月、150GB、1x 倍率，原价单价为 ¥0.147/GB；使用 8 折码后 ¥17.60/月，折后单价约 ¥0.117/GB。',
    boundaryNote: '标称流量或倍率为 0、负数时禁止除零运算并提示核验输入；未知流量套餐不参与单 GB 核算。',
    relatedArticle: { title: '机场每 GB 成本怎么算？全周期核算体系', href: '/knowledge/per-gb-cost-calculation/' },
    mode: 'per_gb',
    inputs: [
      { id: 'price', label: '套餐实付/标价 (¥)', defaultVal: 22, min: 0.1, step: 0.1, unit: '¥' },
      { id: 'traffic', label: '标称流量额度 (GB)', defaultVal: 150, min: 1, step: 1, unit: 'GB' },
      { id: 'discount', label: '折扣系数 (1=原价, 0.8=八折)', defaultVal: 0.8, min: 0.1, step: 0.05, unit: '倍' },
      { id: 'mult', label: '常用节点平均倍率', defaultVal: 1, min: 0.1, step: 0.1, unit: 'x' },
    ],
  },
  {
    slug: 'effective-usage-cost',
    code: '02',
    title: '实际流量使用成本计算器',
    shortTitle: '实际使用成本',
    description: '考虑“月底未使用流量清零”因素，按你每月实际消耗的 GB 数计算真实消费单价与闲置浪费率。',
    formula: '实际有效单价 = 月付实付金额 ÷ min(实际月用量, 套餐可用流量)',
    unitNote: '月付及年付套餐均按月/每30天清零，不跨月结转。',
    exampleText: '购买 ¥20/月 120GB 套餐，若每月实际只使用 40GB，则实际每 GB 消耗成本为 ¥20 ÷ 40 = ¥0.500/GB，流量利用率仅 33.3%。',
    boundaryNote: '当实际用量高于套餐上限时，超出部分通常需购买流量重置包或升级档位。',
    relatedArticle: { title: '月付机场与年付机场怎么选？', href: '/knowledge/monthly-vs-annual-cost/' },
    mode: 'effective_cost',
    inputs: [
      { id: 'price', label: '每月实付金额 (¥)', defaultVal: 20, min: 1, step: 0.5, unit: '¥' },
      { id: 'quota', label: '套餐月度上限 (GB)', defaultVal: 120, min: 1, step: 1, unit: 'GB' },
      { id: 'used', label: '每月实际消耗 (GB)', defaultVal: 45, min: 1, step: 1, unit: 'GB' },
    ],
  },
  {
    slug: 'annual-monthly-compare',
    code: '03',
    title: '月付年付比较器',
    shortTitle: '月付年付比较',
    description: '横向对比连续 12 个月购买月付与直接购买年付的年度总支出差额、节省比例及回本临界月数。',
    formula: '年付回本临界月数 = 年付实付金额 ÷ 月付实付金额',
    unitNote: '仅当稳定使用时间超过回本临界月数时，年付总支出才低于月付。',
    exampleText: '对比暮光加速基础月付 ¥20/月（12月=¥240）与年付轻量 ¥109/年：使用满 5.5 个月即可追平年付总价，全年可省 ¥131。',
    boundaryNote: '月付与年付的月度流量额度可能不同（如 120GB vs 70GB），需先确认年付月度流量满足需求。',
    relatedArticle: { title: '月付机场与年付机场怎么选？', href: '/knowledge/monthly-vs-annual-cost/' },
    mode: 'annual_monthly_cmp',
    inputs: [
      { id: 'monthly', label: '月付单月价格 (¥)', defaultVal: 20, min: 1, step: 0.5, unit: '¥' },
      { id: 'annual', label: '年付实付总额 (¥)', defaultVal: 109, min: 1, step: 1, unit: '¥' },
      { id: 'months', label: '预计稳定使用月数', defaultVal: 12, min: 1, step: 1, unit: '月' },
    ],
  },
  {
    slug: 'annual-equivalent',
    code: '04',
    title: '年付折算计算器',
    shortTitle: '年付折算',
    description: '输入年付一次性总价与每周期流量（通常 12 周期），输出折合月均费用、全年总流量与每 GB 单位成本。',
    formula: '年付单 GB 成本 = 年付总额 ÷ (每周期流量 × 12)；折合月均 = 年付总额 ÷ 12',
    unitNote: '严格区分“折合月均参考”与“下单当期实付总额”。',
    exampleText: '快狸森狸年付 ¥120/年、每 30 天 66GB（12 周期合计 792GB）：折合 ¥10.00/月，单 GB 约 ¥0.152/GB；符合 8 折时 ¥96/年（¥0.121/GB）。',
    boundaryNote: '部分年付为“每 30 天刷新”，一年 365 天约含 12.17 个周期，常规估算按 12 周期计算。',
    relatedArticle: { title: '年付套餐比较专题', href: '/annual-plans/' },
    mode: 'annual_eq',
    inputs: [
      { id: 'annual', label: '年付实付总价 (¥)', defaultVal: 109, min: 1, step: 1, unit: '¥' },
      { id: 'perMonthGb', label: '每月/每30天流量 (GB)', defaultVal: 70, min: 1, step: 1, unit: 'GB' },
      { id: 'periods', label: '全年额度周期数', defaultVal: 12, min: 1, step: 1, unit: '周期' },
    ],
  },
  {
    slug: 'onetime-cycle-estimator',
    code: '05',
    title: '一次性流量使用周期估算',
    shortTitle: '一次性周期估算',
    description: '根据一次性不限时流量包的购买价格与总流量，按你的月均用量估算可用月数及等效月均支出。',
    formula: '预计可用月数 = 一次性总流量 ÷ 月均消耗；等效月费 = 一次性总价 ÷ 可用月数',
    unitNote: '适合低频查资料、AI 文本对话或作为主力之外的容灾备用通道评估。',
    exampleText: '光速云 147 斯诺克（¥147 / 247GB）：每月用 12GB 可用约 20.58 个月，等效月均仅 ¥7.14。',
    boundaryNote: '若月均消耗超过 25GB，一次性套餐通常会在半年内耗尽，此时月付更具性价比。',
    relatedArticle: { title: '不限时流量套餐适合谁？', href: '/knowledge/unlimited-time-traffic-packs/' },
    mode: 'onetime_cycle',
    inputs: [
      { id: 'price', label: '一次性套餐价格 (¥)', defaultVal: 147, min: 1, step: 1, unit: '¥' },
      { id: 'totalGb', label: '套餐总流量 (GB)', defaultVal: 247, min: 1, step: 1, unit: 'GB' },
      { id: 'monthlyUse', label: '预计每月用量 (GB)', defaultVal: 15, min: 0.5, step: 0.5, unit: 'GB' },
    ],
  },
  {
    slug: 'traffic-multiplier',
    code: '06',
    title: '流量倍率计算器',
    shortTitle: '流量倍率',
    description: '对比在 1x、1.5x、2x 或 0.5x 不同节点倍率下，实际可用流量、日均可用额度及实际扣除量。',
    formula: '实际可用流量 = 标称流量 ÷ 节点倍率；真实扣费 = 原始传输数据 × 节点倍率',
    unitNote: '代理服务器同时统计上行与下行传输总和后再乘以节点倍率。',
    exampleText: '150GB 套餐若全部用于 2x 专线节点，实际可用数据只有 75GB；全 1x 倍率则保持 150GB 满额可用。',
    boundaryNote: '倍率必须大于 0；部分低倍率（0.2x/0.5x）多用于非高峰直连或特定大带宽下载节点。',
    relatedArticle: { title: '机场节点倍率是什么意思？', href: '/knowledge/traffic-multiplier-explained/' },
    mode: 'multiplier',
    inputs: [
      { id: 'quota', label: '套餐标称流量 (GB)', defaultVal: 150, min: 1, step: 1, unit: 'GB' },
      { id: 'mult', label: '目标节点倍率 (x)', defaultVal: 1.5, min: 0.1, step: 0.1, unit: 'x' },
      { id: 'rawUse', label: '预计原始使用数据 (GB)', defaultVal: 60, min: 1, step: 1, unit: 'GB' },
    ],
  },
  {
    slug: 'monthly-traffic-need',
    code: '07',
    title: '月度流量需求估算',
    shortTitle: '月度需求估算',
    description: '按日常网页/AI 时长、1080P 视频小时数与大文件同步总量，估算每月安全选购的最低套餐流量档位。',
    formula: '建议月度套餐 = (文本AI小时 × 0.08 + 视频小时 × 2.0 + 工程下载GB) × 1.3 安全余量',
    unitNote: '乘以 1.3 安全系数用于覆盖系统后台更新、图片预加载与上下行确认开销。',
    exampleText: '每天 2 小时网页/AI + 1 小时 1080P 视频 + 每月 10GB 工程同步，月净耗约 74.8GB，建议选购 100GB–120GB 档位。',
    boundaryNote: '4K 视频码率约为 1080P 的 3 倍，若主看 4K 建议改用工具 08 精确核算。',
    relatedArticle: { title: '2026–2027 机场推荐完整指南', href: '/recommend/' },
    mode: 'monthly_need',
    inputs: [
      { id: 'webHoursPerDay', label: '每日网页/AI办公 (小时)', defaultVal: 2, min: 0, step: 0.5, unit: '小时' },
      { id: 'videoHoursPerDay', label: '每日高清视频 (小时)', defaultVal: 1, min: 0, step: 0.5, unit: '小时' },
      { id: 'extraGb', label: '每月工程/镜像下载 (GB)', defaultVal: 10, min: 0, step: 1, unit: 'GB' },
    ],
  },
  {
    slug: 'video-traffic',
    code: '08',
    title: '视频流量估算',
    shortTitle: '视频流量估算',
    description: '按视频码率（Mbps）与每日观看时长，估算 720P / 1080P / 4K 串流在指定节点倍率下的月总流量消耗。',
    formula: '每小时流量(GB) ≈ 码率(Mbps) × 3600 ÷ 8 ÷ 1000 × 1.06 协议开销',
    unitNote: '1.06 系数计入 TLS 握手、代理头部封装与 TCP 上行确认包开销。',
    exampleText: '5 Mbps 码率的 1080P 视频每小时约消耗 2.39GB；每天看 1.5 小时，每月 30 天共约 107.3GB。',
    boundaryNote: 'YouTube 等平台采用动态码率，4K 60fps HDR 峰值码率可达 18–25 Mbps。',
    relatedArticle: { title: '流媒体原生 IP 与解锁基础知识', href: '/knowledge/streaming-unlock-basics/' },
    mode: 'video_traffic',
    inputs: [
      { id: 'bitrateMbps', label: '平均视频码率 (Mbps)', defaultVal: 5, min: 0.5, step: 0.5, unit: 'Mbps' },
      { id: 'hoursPerDay', label: '每日观看时长 (小时)', defaultVal: 1.5, min: 0.25, step: 0.25, unit: '小时' },
      { id: 'mult', label: '节点倍率 (x)', defaultVal: 1, min: 0.1, step: 0.1, unit: 'x' },
    ],
  },
  {
    slug: 'bandwidth-speed-converter',
    code: '09',
    title: '带宽速度换算',
    shortTitle: '带宽换算',
    description: '快速在运营商标称带宽 Mbps（兆比特每秒）与客户端实测下载速率 MB/s（兆字节每秒）之间双向换算。',
    formula: '理论峰值 MB/s = 带宽 Mbps ÷ 8；有效吞吐 ≈ 理论值 × (1 - 协议损耗)',
    unitNote: '1 Byte = 8 bits；代理封装与跨境握手通常存在约 6%–10% 开销。',
    exampleText: '300 Mbps 家宽理论峰值下载为 37.5 MB/s；经代理隧道有效吞吐约 33.8–35.2 MB/s。',
    boundaryNote: '实际单线程下载还受限于落地服务器出口带宽与 TCP 丢包率。',
    relatedArticle: { title: '延迟、丢包与抖动如何影响体验？', href: '/knowledge/latency-jitter-packet-loss/' },
    mode: 'bandwidth_speed',
    inputs: [
      { id: 'mbps', label: '标称带宽 (Mbps)', defaultVal: 300, min: 1, step: 10, unit: 'Mbps' },
      { id: 'overheadPct', label: '协议与跨境损耗 (%)', defaultVal: 8, min: 0, step: 1, unit: '%' },
    ],
  },
  {
    slug: 'file-download-time',
    code: '10',
    title: '文件下载耗时计算器',
    shortTitle: '下载耗时计算',
    description: '输入目标文件大小（GB）与节点实际稳定速率（MB/s 或 Mbps），估算传输完成时间与套餐流量扣除量。',
    formula: '预计耗时(秒) = (文件大小GB × 1024 MB) ÷ 稳定速率(MB/s)',
    unitNote: '1 GB 按 1024 MB 计算，适合大型开发镜像、数据集与系统备份拉取估算。',
    exampleText: '下载 8GB 镜像，若节点稳定速率为 12 MB/s（约 96 Mbps），理论耗时约 682 秒（约 11.4 分钟）。',
    boundaryNote: '未计入服务端限速或多线程并发加速因素，大文件下载建议切换至 1x 或低倍率节点。',
    relatedArticle: { title: '机场节点倍率与双向计费规则', href: '/knowledge/traffic-multiplier-explained/' },
    mode: 'download_time',
    inputs: [
      { id: 'fileGb', label: '文件总大小 (GB)', defaultVal: 8, min: 0.1, step: 0.5, unit: 'GB' },
      { id: 'speedMBs', label: '节点稳定下载速率 (MB/s)', defaultVal: 12, min: 0.1, step: 0.5, unit: 'MB/s' },
      { id: 'mult', label: '节点倍率 (x)', defaultVal: 1, min: 0.1, step: 0.1, unit: 'x' },
    ],
  },
  {
    slug: 'brand-compare',
    code: '11',
    title: '多品牌自由对比',
    shortTitle: '多品牌对比',
    description: '从 30 家统一品牌数据库中任意选择两到三家品牌，即时对比入门月付、流量、每 GB 成本、年付/一次性方案与优惠码。',
    formula: '统一调用 pricing.ts 核算月付、年付及一次性单位成本',
    unitNote: '缺失流量字段显示“暂未公布”及“—”，严禁虚构对比分值。',
    exampleText: '例如同时选择快狸（¥22/150GB）、极连云（¥18/100GB）与暮光加速（¥20/120GB）进行同屏对比。',
    boundaryNote: '所有数据实时取自 src/data/brands.ts。',
    relatedArticle: { title: '热门机场品牌横向比较专题', href: '/comparisons/' },
    mode: 'brand_compare',
    inputs: [],
  },
  {
    slug: 'budget-selector',
    code: '12',
    title: '预算套餐选择助手',
    shortTitle: '预算选择助手',
    description: '按你的每月最高预算（¥）与最低月度流量要求（GB），自动筛选库内符合条件的全部在售方案并按单 GB 成本排序。',
    formula: '筛选条件：月付实付 ≤ 预算上限 且 月度流量 ≥ 需求下限',
    unitNote: '支持一键切换至品牌档案或官网入口。',
    exampleText: '设置预算上限 ¥22/月、最低流量 110GB，可筛选出逐光云、光速云、光年梯、暮光加速、快狸小狸等方案。',
    boundaryNote: '未公布具体流量的入门套餐（如部分品牌仅标注月付金额）将在筛选结果中单独标记。',
    relatedArticle: { title: '按预算及使用量选择专题', href: '/budget/' },
    mode: 'budget_selector',
    inputs: [],
  },
];
