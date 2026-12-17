export interface ClientApp {
  slug: string;
  name: string;
  category: '桌面客户端' | '移动端客户端' | '跨平台客户端' | '代理核心';
  platforms: string[];
  core: string;
  configFormat: string;
  officialRepo: string;
  officialDownloadNote: string;
  maintenanceStatus: string;
  checkedDate: string;
  summary: string;
  suitableFor: string;
  cautions: string[];
  steps: string[];
}

export const CLIENTS: ClientApp[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    category: '桌面客户端',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Mihomo (Clash.Meta) 内核',
    configFormat: 'Clash / Mihomo YAML',
    officialRepo: 'https://github.com/clash-verge-rev/clash-verge-rev',
    officialDownloadNote: '通过 GitHub Releases 官方仓库核对发布签名与安装包版本',
    maintenanceStatus: '持续活跃维护',
    checkedDate: '2026-12-16',
    summary: '基于 Tauri 构建的跨平台桌面代理 GUI，内置 Mihomo 内核，支持系统代理、虚拟网卡 TUN 模式、脚本覆写与规则分流。',
    suitableFor: 'Windows 与 macOS 桌面用户，特别是需要导入机场 Clash YAML 订阅并兼顾日常规则分流的人群。',
    cautions: [
      '开启 TUN 模式在 Windows 上需要管理员权限或安装服务模式（Service Mode）。',
      '请勿从第三方网盘下载所谓“汉化破解版”，仅从官方 GitHub Releases 获取安装包。',
    ],
    steps: [
      '从官方 Releases 下载对应系统架构（x64 / arm64）的安装包并完成安装。',
      '在机场控制台复制 Clash / Mihomo 专用订阅链接。',
      '打开 Clash Verge Rev 的「订阅（Profiles）」页面，粘贴链接并点击「导入」。',
      '选中导入的配置文件，在「代理（Proxies）」中切换规则模式（Rule）并选择目标地区节点。',
      '在「设置」中开启「系统代理」，如需接管全系统或游戏/终端流量可按需启用 TUN 模式。',
    ],
  },
  {
    slug: 'mihomo',
    name: 'Mihomo',
    category: '代理核心',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'OpenWrt'],
    core: 'Mihomo（原 Clash.Meta）命令行内核',
    configFormat: 'Mihomo YAML（兼容 Clash 规则语法并扩展 VLESS/Hysteria2/TUIC）',
    officialRepo: 'https://github.com/MetaCubeX/mihomo',
    officialDownloadNote: 'MetaCubeX 官方 GitHub Releases 与官方 Wiki 文档',
    maintenanceStatus: '持续活跃维护',
    checkedDate: '2026-12-16',
    summary: '目前中文社区最主流的开源代理内核之一，为 Clash Verge Rev、Mihomo Party、FlClash、OpenClash 等众多图形界面提供底层协议解析与路由能力。',
    suitableFor: '需要理解底层配置语法的进阶用户、软路由插件使用者以及排查新协议（VLESS Reality / Hysteria2）兼容性的用户。',
    cautions: [
      'Mihomo 本身是命令行核心，普通桌面用户建议配合 Clash Verge Rev 等 GUI 客户端使用。',
      '老旧仅支持 Clash 原版内核的客户端无法解析 Mihomo 扩展的 VLESS 或 Hysteria2 节点，导入时需确认机场订阅格式。',
    ],
    steps: [
      '确认所使用的 GUI 客户端或路由器插件已切换至 Mihomo / Meta 内核。',
      '在机场后台导出支持 Meta 内核的 YAML 订阅配置。',
      '在内核配置中启用 geodata 或 rule-providers 实现国内外分流与规则自动更新。',
      '通过外部控制器（如 Metacubexd / Yacd）面板检查节点延迟与连接日志。',
    ],
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket',
    category: '移动端客户端',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    core: '自研闭源网络扩展核心',
    configFormat: 'URI 节点链接、通用 Base64 订阅、Shadowrocket Conf 规则',
    officialRepo: 'https://apps.apple.com/app/shadowrocket/id932747118',
    officialDownloadNote: '仅通过非中国大陆区 Apple App Store 付费购买下载（谨防高仿免费应用）',
    maintenanceStatus: '持续维护（商业闭源）',
    checkedDate: '2026-12-16',
    summary: '俗称“小火箭”，iOS/iPadOS 平台普及度最高的轻量级网络代理工具，支持主流协议、模块脚本、DNS 覆写与按需连接。',
    suitableFor: 'iPhone 与 iPad 用户，兼容几乎所有机场的通用订阅链接。',
    cautions: [
      'App Store 国区已下架，需使用外区 Apple ID 购买官方正版，切勿登录他人来历不明的共享账号以防设备锁机。',
      '注意核对开发者名称（Shadow Launch Technology Limited），避免误下名称相似的付费仿冒软件。',
    ],
    steps: [
      '使用自备外区 Apple ID 在 App Store 购买并安装正版 Shadowrocket。',
      '复制机场提供的通用订阅链接或点击控制台的一键导入按钮。',
      '在 Shadowrocket 右上角点击「+」选择「类型：Subscribe」，粘贴订阅地址保存。',
      '将全局路由设置为「配置（Config）」，并下载或选用内置默认分流规则。',
      '开启顶部连接开关，首次连接在系统弹窗中允许添加 VPN 配置并输入锁屏密码。',
    ],
  },
  {
    slug: 'stash',
    name: 'Stash',
    category: '移动端客户端',
    platforms: ['iOS', 'iPadOS', 'macOS', 'tvOS'],
    core: '基于 Clash 规则生态的苹果端实现',
    configFormat: 'Clash / Stash YAML',
    officialRepo: 'https://stash.ws/',
    officialDownloadNote: '官网（stash.ws）引导至外区 App Store 官方页面获取',
    maintenanceStatus: '持续维护（商业闭源）',
    checkedDate: '2026-12-16',
    summary: '专为 Apple 生态设计的 Clash 规则兼容客户端，界面符合苹果设计语言，支持覆写（Override）、HTTP 复写与 Apple TV 网关。',
    suitableFor: '习惯 Clash YAML 规则体系且同时拥有 iPhone、iPad、Mac 或 Apple TV 的苹果生态用户。',
    cautions: [
      '导入机场订阅时请优先选择 Clash / Stash 专用 YAML 格式链接，而非 Base64 节点列表。',
      '部分机场若仅提供基础 URI 订阅，需通过服务商内置转换或自行配置覆写规则。',
    ],
    steps: [
      '从官方渠道确认并下载 Stash 应用。',
      '在「配置」页面选择「从 URL 下载」，粘贴机场 Clash 订阅链接。',
      '确认配置文件中的规则模式（Rule）和策略组（Proxy Group）已正常加载。',
      '点击主界面启动开关并完成系统网络扩展授权。',
    ],
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    category: '桌面客户端',
    platforms: ['Windows', 'Linux', 'macOS'],
    core: 'Xray-core / sing-box / Mihomo 多核心调度',
    configFormat: '通用 Base64 订阅、VLESS/VMess/Trojan/SS URI、JSON',
    officialRepo: 'https://github.com/2dust/v2rayN',
    officialDownloadNote: '2dust 官方 GitHub Releases（支持带核心整合包或独立包）',
    maintenanceStatus: '持续活跃维护',
    checkedDate: '2026-12-16',
    summary: 'Windows 平台历史悠久且开源透明的代理客户端，近年已扩展至 Linux 与 macOS，支持多核心切换（Xray / sing-box）与内置测速。',
    suitableFor: '习惯轻量化操作、主要使用 V2Ray/Xray/sing-box 通用订阅链接的 Windows 与 Linux 用户。',
    cautions: [
      '下载时注意区分是否包含核心（`With-Core`）；若下载无核心版需自行补全 Xray/sing-box 核心。',
      '默认启用「系统代理」即可满足浏览器访问，若需全局接管命令行工具再考虑开启 Tun 模式。',
    ],
    steps: [
      '从 2dust/v2rayN 官方 Releases 下载适配系统架构的压缩包并解压到非中文路径。',
      '打开主程序，点击「订阅分组」→「订阅分组设置」→「添加」，填入机场通用订阅地址。',
      '点击「订阅分组」→「更新全部订阅（不通过代理）」。',
      '在节点列表中选中低延迟节点设为活动服务器，底部状态栏将系统代理设为「自动配置系统代理」或路由设为「绕过大陆」。',
    ],
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    category: '移动端客户端',
    platforms: ['Android'],
    core: 'Xray-core (AndroidLibXrayLite)',
    configFormat: '通用 Base64 订阅、分享 URI、JSON',
    officialRepo: 'https://github.com/2dust/v2rayNG',
    officialDownloadNote: '2dust 官方 GitHub Releases 或 Google Play 官方页面',
    maintenanceStatus: '持续活跃维护',
    checkedDate: '2026-12-16',
    summary: 'Android 端最经典、轻量且开源的 Xray 客户端，资源占用极低，支持分应用代理（Per-App Proxy）与局域网共享。',
    suitableFor: 'Android 手机和平板用户，尤其是仅需简单导入通用订阅并按需放行国内 App 的人群。',
    cautions: [
      '部分机场针对 Hysteria2 / VLESS Reality 等较新协议需要新版 v2rayNG（建议保持在官方最新稳定版）。',
      'Android 后台杀进程会导致断连，请在系统电池设置中将 v2rayNG 设为“无限制/允许后台运行”。',
    ],
    steps: [
      '从 GitHub Releases 下载对应 CPU 架构（通常为 `arm64-v8a`）的 APK 安装。',
      '点击左上角菜单 →「订阅分组设置」→ 右上角「+」添加机场通用订阅地址。',
      '返回主界面，点击右上角三点菜单选择「更新订阅」。',
      '在设置中开启「绕过局域网及中国大陆地址」，选中节点后点击右下角启动按钮。',
    ],
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    category: '跨平台客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'tvOS'],
    core: 'sing-box 官方统一代理内核',
    configFormat: 'sing-box JSON',
    officialRepo: 'https://github.com/SagerNet/sing-box',
    officialDownloadNote: 'SagerNet 官方 GitHub Releases 与官方 App Store / Google Play 渠道',
    maintenanceStatus: '持续活跃维护',
    checkedDate: '2026-12-16',
    summary: '新一代通用代理平台与跨平台官方客户端（SFI/SFA/SFM），原生统一支持 VLESS、Hysteria2、TUIC、ShadowTLS、WireGuard 等现代协议。',
    suitableFor: '多端统一使用且机场后台明确提供 sing-box JSON 订阅配置的极客与进阶用户。',
    cautions: [
      'sing-box 使用 JSON 配置格式，不能直接导入 Clash YAML 订阅（需机场提供 sing-box 专用链接或使用支持多格式的客户端如 Hiddify/Karing）。',
    ],
    steps: [
      '确认机场后台是否提供 sing-box 专用订阅格式。',
      '在对应平台安装官方 sing-box 客户端（iOS 为 SFI，Android 为 SFA，macOS 为 SFM）。',
      '在 Profiles 中添加远程订阅地址并更新配置文件。',
      '在 Dashboard 中启用连接并检查规则路由日志。',
    ],
  },
  {
    slug: 'hiddify',
    name: 'Hiddify',
    category: '跨平台客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    core: '基于 sing-box 内核',
    configFormat: 'Clash YAML、sing-box JSON、通用 Base64 订阅与 URI',
    officialRepo: 'https://github.com/hiddify/hiddify-app',
    officialDownloadNote: 'Hiddify 官方 GitHub Releases 与官方商店页面',
    maintenanceStatus: '持续活跃维护',
    checkedDate: '2026-12-16',
    summary: '开源全平台客户端，基于 sing-box 核心构建，主打极简现代界面与广泛的订阅格式兼容能力（同时兼容 Clash 与通用订阅）。',
    suitableFor: '希望在手机和电脑上使用同一套极简界面、不想研究复杂分流语法的新手与跨平台用户。',
    cautions: [
      '部分机场使用自定义 Clash 复杂脚本策略组时，在 Hiddify 中可能被简化或需要切换默认区域设置（如设置 Region 为 China 以启用国内直连分流）。',
    ],
    steps: [
      '从官方渠道下载对应平台的 Hiddify 客户端。',
      '在首次启动设置中将地区规则（Region）设为「中国（cn）」，确保国内流量直连。',
      '点击首页「+ 新配置文件」，从剪贴板导入机场订阅链接。',
      '点击中央大圆按钮连接，并在代理页切换具体国家节点。',
    ],
  },
  {
    slug: 'karing',
    name: 'Karing',
    category: '跨平台客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'tvOS'],
    core: '基于 sing-box 内核',
    configFormat: 'Clash / Clash.Meta YAML、sing-box JSON、V2ray/SS URI、Stash/Shadowrocket 规则',
    officialRepo: 'https://github.com/KaringX/karing',
    officialDownloadNote: 'KaringX 官方 GitHub Releases 与外区 App Store',
    maintenanceStatus: '持续活跃维护',
    checkedDate: '2026-12-16',
    summary: '全平台兼容的新锐开源客户端，底层采用 sing-box，特点是内置格式转换能力，能直接读取 Clash、V2ray 与 sing-box 多种机场订阅。',
    suitableFor: '跨 Windows/iOS/Android 多设备、且手里同时有多个不同格式机场订阅的用户。',
    cautions: [
      '初次使用建议启用内置「新手模式」并确认分流规则集（Rule Set）已下载完成，避免国内网站误走代理消耗流量。',
    ],
    steps: [
      '从 KaringX 官方 GitHub 或外区 App Store 安装客户端。',
      '进入「设置」→「添加配置」，粘贴机场任意常见订阅链接（无需手动区分 Clash 或 V2Ray 格式）。',
      '等待规则集同步后，返回主页选择节点并开启代理开关。',
    ],
  },
];

export function getClientBySlug(slug: string): ClientApp | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}
