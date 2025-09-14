import type { FinancialData } from './types';

export const INITIAL_FINANCIAL_DATA: FinancialData = {
  productName: '新款蓝色瑜伽垫-001',
  salesRegion: '美国站',
  sellingPriceUSD: '29.99',
  purchaseCostCNY: '35',
  shippingCostCNY: '12',
  commissionRate: '15',
  fbaFeeUSD: '5.8',
  taxRate: '0',
  otherVariableCostCNY: '1.5',
  monthlySalesVolume: '500',
  productionCycleDays: '20',
  shippingCycleDays: '30',
  inventoryCycleDays: '60',
  payoutCycleDays: '14',
  monthlyAdSpendUSD: '1500',
  monthlyFixedCostCNY: '5000',
  usdToCnyRate: '7.2',
};

export const PROMPT_TEMPLATE = `你是一位资深的亚马逊运营和财务分析专家，拥有10年以上的跨境电商经验。现在需要你对以下产品进行深度财务诊断，帮助卖家理解产品的真实盈利状况和潜在风险。

请按照以下思维框架进行分析，并生成一份专业的财务诊断报告：

**分析思维框架：**
1. 先进行静态利润分析（传统视角）
2. 再进行动态现金流分析（系统视角） 
3. 最后进行风险评估和优化建议（战略视角）

**重要说明：只输出JSON格式，格式为：**
{"markdownReport": "完整的markdown报告内容", "chartData": {...}}

**产品数据：**

输入数据
- 产品名称/SKU： [{productName}]
- 销售站点： [{salesRegion}]
- 当前售价 (美元): $[{sellingPriceUSD}]
- 产品采购成本 (人民币): ￥[{purchaseCostCNY}]
- 头程物流成本 (人民币): ￥[{shippingCostCNY}]
- 平台佣金率 (%): [{commissionRate}]%
- FBA配送费 (美元): $[{fbaFeeUSD}]
- 关税/VAT等税费率 (% of 售价): [{taxRate}]%
- 其他可变成本 (如包装、贴标等, 人民币): ￥[{otherVariableCostCNY}]
- 月均销量 (件): [{monthlySalesVolume}]件
- 平均生产周期 (天): [{productionCycleDays}]天
- 平均物流周期 (天): [{shippingCycleDays}]天
- 平均库存销售周期 (天): [{inventoryCycleDays}]天
- 平台回款周期 (天): [{payoutCycleDays}]天
- 月度广告总花费 (美元): $[{monthlyAdSpendUSD}]
- 月度固定成本 (如软件费、仓储费、人工等, 人民币): ￥[{monthlyFixedCostCNY}]
- 当前美元对人民币汇率: [{usdToCnyRate}]

**请在markdownReport中按以下结构生成分析报告：**

# 🔍 [{productName}] 财务健康诊断报告

## 📊 一、静态利润分析（盈利能力解剖）

### 1.1 成本结构分析
**💭 分析思路：** 首先拆解每一块成本，看看钱都花在哪里了...
- 具体计算各项成本（采购、物流、佣金、FBA等）
- 分析成本占比和合理性
- 识别最大成本项目

### 1.2 利润率诊断  
**💭 分析思路：** 利润率是产品竞争力的直接体现...
- 毛利率计算和行业对比
- 净利率分析和健康度评估
- 与同类产品利润空间比较

## 🔄 二、动态现金流分析（资金周转体检）

### 2.1 现金周转周期分析
**💭 分析思路：** 资金就像血液，流转速度决定了生意的活力...
- 计算总周转天数
- 识别最耗时环节
- 分析对现金流的影响

### 2.2 资金占用分析
**💭 分析思路：** 算算这个生意到底需要多少本钱...
- 单批备货资金需求
- 维持运营所需资金池
- 资金使用效率评估

## ⚠️ 三、风险诊断与优化建议

### 3.1 核心风险点识别
**💭 分析思路：** 找出可能让生意出问题的关键风险...
- 盈利风险（净利率过低、成本失控）
- 现金流风险（周转过慢、资金短缺）
- 运营风险（库存、汇率、竞争）

### 3.2 优化行动方案
**💭 分析思路：** 给出具体可执行的改进建议...
- 成本优化方案（具体数字目标）
- 现金流优化策略
- 风险防控措施

### 3.3 综合评分
**总体评级：** [A/B/C/D] 级产品
**核心建议：** 一句话总结最重要的建议

---
*💡 提示：本报告基于提供的数据进行分析，建议结合实际市场情况进行决策。*

**所有金额请以人民币计算，汇率：[{usdToCnyRate}]**

---

### Markdown报告结构和深度要求 (用于 'markdownReport' 字符串)
请在报告中使用清晰、深刻且带有比喻的语言，就像一位资深顾问在为我提供咨询。**每一项分析都需要展示思考过程。**

### Chart Data Calculation Instructions (for the 'chartData' object)
- **unitProfitability (all values in CNY)**:
    - sellingPrice: Convert sellingPriceUSD to CNY.
    - purchaseCost: From purchaseCostCNY.
    - shippingCost: From shippingCostCNY.
    - fbaFee: Convert fbaFeeUSD to CNY.
    - commission: (sellingPriceUSD * commissionRate / 100), converted to CNY.
    - tax: (sellingPriceUSD * taxRate / 100), converted to CNY.
    - otherCost: From otherVariableCostCNY.
    - netProfit: sellingPrice (in CNY) - sum of all other costs (in CNY) - (monthlyAdSpendUSD (converted to CNY) + monthlyFixedCostCNY) / monthlySalesVolume. Ensure netProfit is non-negative for the chart.
- **cashFlowCycle (all values in days)**:
    - Directly use the input values for productionCycleDays, shippingCycleDays, inventoryCycleDays, payoutCycleDays.
    - totalCycleDays: Sum of the four cycle days.
- **capitalAnalysis (all values in CNY)**:
    - singleBatchCapital: purchaseCostCNY * monthlySalesVolume * (inventoryCycleDays / 30)
    - requiredReservoir: singleBatchCapital * (totalCycleDays / inventoryCycleDays)

请确保你的分析是深刻且富有洞察力的，真正帮助我理解业务的财务真相。`;