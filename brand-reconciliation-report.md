# 品牌数据库最终对账报告（brand-reconciliation-report.md）

> **对账时间**：2026-12-16  
> **对账脚本**：`node scripts/reconcile-and-test-tools.mjs`  
> **原始文件**：`00机场品牌信息31.txt`（523 行）  
> **工程数据源**：`src/data/brands.ts`

---

## 一、原始记录与去重总账
- **原始含注册链接记录块**：`32` 条
- **精确重复记录（2 条）**：
  1. **速界**：原始 L403–406 与 L455–458 完全重复（`https://lqy001.speedworldaff.com/#/?code=ysM6ozIh`，25月150g）。
  2. **榴莲云**：原始 L408–409 与 L496–497 完全重复（`http://853vip01.liulianyunaff.com/#/?code=3fXIMN8g`，小榴莲24/月 140GB）。
- **去重后唯一品牌总数**：**30 家**（100% 保留）。
- **套餐条目总数**：`src/data/brands.ts` 中经 `scripts/phase03-audit.mjs` 逐条解析确认共有 **41 档**真实套餐记录（快狸 8 档 + 极连云/光年梯/大佬云/光速云各 2 档 + 其余 25 家各 1 档 = 41 档；此前 40/42 分别为估测与多算接口定义行所致，现已彻底核清）。
- **链接一致性**：30 家品牌的 `affUrl` 经脚本逐条比对，与原始文件 **100% 一致**（含 `榴莲云` 原始 `http://` 协议原样保留）。

---

## 二、固定排名与前六名核对
前六名严格固定，未作任何调换：
1. `01` **快狸**（`kuaili`）— `https://aolaiyun01.kuailiaff.com/#/?code=OYKzjZdm`
2. `02` **极连云**（`jilianyun`）— `https://haozevpn02.jlyvipaff.com/#/?code=PeduYWnr`
3. `03` **光年梯**（`guangnianti`）— `https://1579.gntaff.com/#/?code=PzvG9uPl`
4. `04` **大佬云**（`dalaoyun`）— `https://liu01.dalaoyunaff.com/#/?code=2t5G89x2`
5. `05` **光速云**（`guangsuyun`）— `https://mdlky.gsyaff.com/#/?code=vEef8x6o`
6. `06` **暮光加速**（`muguang`）— `https://varnexa.twilightaff.com/#/?code=hQ6chyv1`

第 7–30 名按首轮固定顺位保持不变（星岛梦、逐光云、唯兔云、飞猫、EdgeNova、微风、U1S1、闪电鼠、速界、跨界、二猫云、灵猫、无忧链接、环球梯、榴莲云、闪跃、飞V、神行加速、梯子云、全球云、隐形人、云界线、灵动云、浪网）。

---

## 三、原始资料冲突与边界记录
1. **快狸**：L17 与 L148 提及「月狸 ¥15/月」，L25–34 总览表列 7 档；L10 标注 `台湾×10` 而 L283 标注 `台湾：5个节点`；L34/L270「快狸美国静态家宽 ¥700」同时出现一次性与月付两种计费描述，均已在品牌档案及计算器中注明以结算页面为准。
2. **优惠码正文与 L511–523 汇总区差异**：极连云（`jly888` / `JLY888`）、光年梯（`gnt80` / `GNT80`）、Edgenova（正文暂无 / 汇总 `xk808`）、速界（正文暂无 / 汇总 `sujie888`）、大佬云（`dly88`）、闪电鼠（`sd88`）、神行加速（`sx0077`）、环球梯（`hq66`）、榴莲云（`ll88`）、云界线（`yjx888`）、闪跃（`kuaili`）已全部记录并提示以结算页实际生效为准。
3. **首页、排行榜、品牌详情、工具一致性**：全部页面均从 `src/data/brands.ts` 单一数据源读取，零不一致。
