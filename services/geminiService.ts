import type { FinancialData, AnalysisResult } from '../types';
import { PROMPT_TEMPLATE } from '../constants';

const API_KEY = process.env.API_KEY;
const API_URL = "https://api.moonshot.cn/v1/chat/completions";
const MODEL_NAME = "moonshot-v1-8k";

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

function formatPrompt(template: string, data: FinancialData): string {
  let formatted = template;
  for (const key in data) {
    const typedKey = key as keyof FinancialData;
    const placeholder = new RegExp(`\\[\\{${typedKey}\\}\\]`, 'g');
    formatted = formatted.replace(placeholder, data[typedKey]);
  }
  return formatted;
}

// 将文本分析转换为所需的JSON格式
function convertTextToJSON(text: string, data: FinancialData): AnalysisResult {
  // 从输入数据计算chartData
  const usdToCny = parseFloat(data.usdToCnyRate);
  const sellingPriceUSD = parseFloat(data.sellingPriceUSD);
  const fbaFeeUSD = parseFloat(data.fbaFeeUSD);
  const monthlyAdSpendUSD = parseFloat(data.monthlyAdSpendUSD);
  
  const sellingPrice = sellingPriceUSD * usdToCny;
  const purchaseCost = parseFloat(data.purchaseCostCNY);
  const shippingCost = parseFloat(data.shippingCostCNY);
  const fbaFee = fbaFeeUSD * usdToCny;
  const commission = (sellingPriceUSD * parseFloat(data.commissionRate) / 100) * usdToCny;
  const tax = (sellingPriceUSD * parseFloat(data.taxRate) / 100) * usdToCny;
  const otherCost = parseFloat(data.otherVariableCostCNY);
  
  const monthlySalesVolume = parseFloat(data.monthlySalesVolume);
  const monthlyAdSpendCNY = monthlyAdSpendUSD * usdToCny;
  const monthlyFixedCostCNY = parseFloat(data.monthlyFixedCostCNY);
  const unitFixedCost = (monthlyAdSpendCNY + monthlyFixedCostCNY) / monthlySalesVolume;
  
  const netProfit = Math.max(0, sellingPrice - purchaseCost - shippingCost - fbaFee - commission - tax - otherCost - unitFixedCost);
  
  const productionCycleDays = parseInt(data.productionCycleDays);
  const shippingCycleDays = parseInt(data.shippingCycleDays);
  const inventoryCycleDays = parseInt(data.inventoryCycleDays);
  const payoutCycleDays = parseInt(data.payoutCycleDays);
  const totalCycleDays = productionCycleDays + shippingCycleDays + inventoryCycleDays + payoutCycleDays;
  
  const singleBatchCapital = purchaseCost * monthlySalesVolume * (inventoryCycleDays / 30);
  const requiredReservoir = singleBatchCapital * (totalCycleDays / inventoryCycleDays);

  // 计算关键比率和高级分析指标
  const grossMarginRate = ((sellingPrice - purchaseCost - shippingCost - fbaFee - otherCost) / sellingPrice * 100).toFixed(1);
  const netMarginRate = (netProfit / sellingPrice * 100).toFixed(1);
  const costRatio = {
    purchase: (purchaseCost / sellingPrice * 100).toFixed(1),
    shipping: (shippingCost / sellingPrice * 100).toFixed(1),
    fba: (fbaFee / sellingPrice * 100).toFixed(1),
    commission: (commission / sellingPrice * 100).toFixed(1)
  };

  // 计算高级财务指标
  const monthlyNetProfit = netProfit * monthlySalesVolume;
  const annualNetProfit = monthlyNetProfit * 12;
  const roiMonthly = (monthlyNetProfit / requiredReservoir * 100).toFixed(1);
  const roiAnnual = (annualNetProfit / requiredReservoir * 100).toFixed(1);
  const paybackPeriod = (requiredReservoir / monthlyNetProfit).toFixed(1);
  
  // 行业基准对比
  const industryBenchmarks = {
    grossMargin: 35, // 行业平均毛利率
    netMargin: 8,    // 行业平均净利率
    cashCycle: 100,  // 行业平均现金周期
    roi: 15          // 行业平均年ROI
  };
  
  // 风险等级评估
  const riskLevel = () => {
    let score = 0;
    if (parseFloat(netMarginRate) < 5) score += 3;
    else if (parseFloat(netMarginRate) < 8) score += 2;
    else if (parseFloat(netMarginRate) < 12) score += 1;
    
    if (totalCycleDays > 120) score += 3;
    else if (totalCycleDays > 90) score += 2;
    else if (totalCycleDays > 60) score += 1;
    
    if (parseFloat(roiAnnual) < 10) score += 2;
    else if (parseFloat(roiAnnual) < 20) score += 1;
    
    if (score >= 6) return { level: '高风险', color: '🔴', desc: '需要立即采取行动' };
    else if (score >= 4) return { level: '中风险', color: '🟡', desc: '需要密切关注和改进' };
    else if (score >= 2) return { level: '低风险', color: '🟢', desc: '基本健康，可持续优化' };
    else return { level: '优秀', color: '🟦', desc: '表现优异，可考虑扩大规模' };
  };
  
  const risk = riskLevel();

  // 生成结构化的 Markdown 报告
  const markdownReport = `# 🔍 ${data.productName} 财务健康诊断报告

${risk.color} **风险等级：${risk.level}** - ${risk.desc}

## 📊 一、静态利润分析（盈利能力解剖）

### 1.1 成本结构分析
**💭 分析思路：** 首先拆解每一块成本，看看钱都花在哪里了

**成本明细（单位：元人民币）：**
- **产品售价：¥${sellingPrice.toFixed(2)}**
- 采购成本：¥${purchaseCost.toFixed(2)} (${costRatio.purchase}%)
- 头程物流：¥${shippingCost.toFixed(2)} (${costRatio.shipping}%)  
- FBA费用：¥${fbaFee.toFixed(2)} (${costRatio.fba}%)
- 平台佣金：¥${commission.toFixed(2)} (${costRatio.commission}%)
- 税费：¥${tax.toFixed(2)}
- 其他成本：¥${otherCost.toFixed(2)}
- 月度固定成本分摊：¥${unitFixedCost.toFixed(2)}
- **总成本：¥${(purchaseCost + shippingCost + fbaFee + commission + tax + otherCost + unitFixedCost).toFixed(2)}**

**成本结构诊断：**
${purchaseCost > sellingPrice * 0.4 ? '⚠️ 采购成本占比偏高（超过40%），建议优化供应链' : '✅ 采购成本控制合理'}
${(shippingCost + fbaFee) > sellingPrice * 0.25 ? '⚠️ 物流成本较高（超过25%），可考虑优化配送方案' : '✅ 物流成本在合理范围'}

### 1.2 利润率诊断与行业对比
**💭 分析思路：** 利润率是产品竞争力的直接体现，需要与行业基准对比

**盈利能力指标：**
- **毛利率：${grossMarginRate}%** ${parseFloat(grossMarginRate) > industryBenchmarks.grossMargin ? `✅ 超越行业平均(${industryBenchmarks.grossMargin}%)` : `⚠️ 低于行业平均(${industryBenchmarks.grossMargin}%)`}
- **净利率：${netMarginRate}%** ${parseFloat(netMarginRate) > industryBenchmarks.netMargin ? `✅ 超越行业平均(${industryBenchmarks.netMargin}%)` : `⚠️ 低于行业平均(${industryBenchmarks.netMargin}%)`}
- **单位净利润：¥${netProfit.toFixed(2)}**
- **月度净利润：¥${monthlyNetProfit.toFixed(0)}**
- **预估年净利润：¥${annualNetProfit.toFixed(0)}**

## 🔄 二、动态现金流分析（资金周转体检）

### 2.1 现金周转周期分析
**💭 分析思路：** 资金就像血液，流转速度决定了生意的活力

**周转周期构成：**
- 生产周期：${productionCycleDays}天
- 物流周期：${shippingCycleDays}天  
- 库存销售周期：${inventoryCycleDays}天
- 平台回款周期：${payoutCycleDays}天
- **总周转周期：${totalCycleDays}天** ${totalCycleDays > industryBenchmarks.cashCycle ? `（高于行业平均${industryBenchmarks.cashCycle}天）` : `（优于行业平均${industryBenchmarks.cashCycle}天）`}

**周期分析：**
${totalCycleDays > 120 ? '⚠️ 现金周转周期偏长，资金压力较大' : totalCycleDays > 90 ? '✅ 现金周转周期适中' : '✅ 现金周转效率高'}
${inventoryCycleDays > 60 ? '⚠️ 库存周期较长，需要优化库存管理' : '✅ 库存周期合理'}

### 2.2 资金占用与投资回报分析
**💭 分析思路：** 算算这个生意到底需要多少本钱，以及回报如何

**资金需求：**
- **单批备货资金：¥${singleBatchCapital.toFixed(0)}**
- **维持运营资金池：¥${requiredReservoir.toFixed(0)}**
- **月度营业额：¥${(sellingPrice * monthlySalesVolume).toFixed(0)}**
- **资金使用效率：${((sellingPrice * monthlySalesVolume) / requiredReservoir).toFixed(1)}倍/月**

**投资回报分析：**
- **月投资回报率：${roiMonthly}%** ${parseFloat(roiMonthly) > 2 ? '✅ 月回报优秀' : parseFloat(roiMonthly) > 1 ? '⚠️ 月回报一般' : '🚨 月回报偏低'}
- **年投资回报率：${roiAnnual}%** ${parseFloat(roiAnnual) > industryBenchmarks.roi ? `✅ 超越行业平均(${industryBenchmarks.roi}%)` : `⚠️ 低于行业平均(${industryBenchmarks.roi}%)`}
- **投资回收期：${paybackPeriod}个月** ${parseFloat(paybackPeriod) < 12 ? '✅ 回收期短' : parseFloat(paybackPeriod) < 24 ? '⚠️ 回收期适中' : '🚨 回收期较长'}

### 2.3 现金流健康度评估
**💭 分析思路：** 评估现金流的稳定性和可持续性

**现金流指标：**
- **营收稳定性：** ${monthlySalesVolume > 200 ? '✅ 销量规模健康' : monthlySalesVolume > 50 ? '⚠️ 销量规模中等' : '🚨 销量规模较小，风险较高'}
- **资金压力测试：** ${requiredReservoir < monthlyNetProfit * 6 ? '✅ 资金压力可控' : requiredReservoir < monthlyNetProfit * 12 ? '⚠️ 资金压力适中' : '🚨 资金压力较大'}
- **扩张能力：** ${parseFloat(roiAnnual) > 25 ? '✅ 具备快速扩张能力' : parseFloat(roiAnnual) > 15 ? '⚠️ 具备稳健扩张能力' : '🚨 扩张能力有限'}

## ⚠️ 三、风险诊断与优化建议

### 3.1 多维度风险矩阵
**💭 分析思路：** 从盈利、现金流、市场、运营四个维度全面评估风险

**🔴 高风险预警：**
${parseFloat(netMarginRate) < 5 ? '- **盈利风险：** 净利率过低(' + netMarginRate + '%)，微薄利润无法抵御市场波动\n  - 直接后果：价格战中首先出局，无资金投入产品优化\n  - 触发条件：广告成本上涨、汇率波动、竞争加剧' : ''}
${totalCycleDays > 120 ? '- **现金流风险：** 周转周期过长(' + totalCycleDays + '天)，资金流动性严重不足\n  - 直接后果：无法快速响应市场机会，补货资金紧张\n  - 触发条件：销量下滑、供应链延误、季节性波动' : ''}
${parseFloat(roiAnnual) < 10 ? '- **投资风险：** 年回报率过低(' + roiAnnual + '%)，资金使用效率极低\n  - 直接后果：资金机会成本过高，投资者撤资风险\n  - 触发条件：市场饱和、竞争激烈、成本上升' : ''}

**🟡 中度风险关注：**
${parseFloat(netMarginRate) >= 5 && parseFloat(netMarginRate) < 8 ? '- **盈利警戒：** 净利率处于警戒线(' + netMarginRate + '%)，缺乏安全边际' : ''}
${totalCycleDays >= 90 && totalCycleDays <= 120 ? '- **周转警戒：** 现金周期偏长(' + totalCycleDays + '天)，需要密切监控' : ''}
${monthlySalesVolume < 100 ? '- **规模风险：** 销量规模较小(' + data.monthlySalesVolume + '件/月)，抗波动能力弱' : ''}

### 3.2 精准优化行动计划
**💭 分析思路：** 基于风险分析制定具体可执行的改进方案，按优先级排序

**🎯 第一优先级（立即执行）：**
${parseFloat(netMarginRate) < 8 ? `\n**盈利能力提升计划：**
- **成本控制目标：** 总成本降低8-12%，净利率提升至12%以上
- **具体行动：**
  ${purchaseCost > sellingPrice * 0.4 ? `  - 采购成本优化：与供应商重新谈判，目标降低10%，可节省¥${(purchaseCost * 0.1 * monthlySalesVolume).toFixed(0)}/月` : ''}
  ${(shippingCost + fbaFee) > sellingPrice * 0.25 ? `  - 物流成本优化：寻找更优货代，目标降低15%，可节省¥${((shippingCost + fbaFee) * 0.15 * monthlySalesVolume).toFixed(0)}/月` : ''}
  ${parseFloat(data.commissionRate) > 15 ? `  - 佣金优化：考虑调整价格策略或寻找佣金更低的类目` : ''}
- **预期效果：** 月净利润增加¥${(monthlyNetProfit * 0.3).toFixed(0)}，年净利润增加¥${(annualNetProfit * 0.3).toFixed(0)}` : ''}

${totalCycleDays > 100 ? `\n**现金流优化计划：**
- **周转目标：** 总周期缩短至${Math.max(80, Math.round(totalCycleDays * 0.8))}天以内
- **具体行动：**
  ${inventoryCycleDays > 45 ? `  - 库存优化：实施JIT管理，目标库存周期降至45天，释放资金¥${(singleBatchCapital * 0.3).toFixed(0)}` : ''}
  ${productionCycleDays > 15 ? `  - 生产优化：与工厂协商缩短生产周期至15天内` : ''}
  ${payoutCycleDays > 14 ? `  - 回款加速：申请平台快速回款服务，缩短回款周期` : ''}
- **预期效果：** ROI提升至${(parseFloat(roiAnnual) * 1.25).toFixed(1)}%，投资回收期缩短${((parseFloat(paybackPeriod) - parseFloat(paybackPeriod) * 0.8)).toFixed(1)}个月` : ''}

**🎯 第二优先级（3个月内执行）：**
- **市场扩张准备：** ${parseFloat(netMarginRate) > 8 ? '利润率健康，可考虑适度扩大广告投入' : '先解决盈利问题再考虑扩张'}
- **风险缓冲建设：** 建立至少3个月运营资金的风险缓冲池（约¥${(monthlyNetProfit * 3).toFixed(0)}）
- **供应链多元化：** 寻找备用供应商，降低单一供应商依赖风险

**🎯 第三优先级（长期规划）：**
- **产品线拓展：** ${parseFloat(roiAnnual) > 20 ? '当前产品表现优秀，可考虑开发相关产品线' : '先优化现有产品再考虑拓展'}
- **品牌建设投入：** 分配部分利润用于品牌建设，提升产品溢价能力
- **技术升级：** 投资ERP系统，提升运营效率和数据分析能力

### 3.3 量化成功指标
**💭 分析思路：** 制定可衡量的成功标准，确保优化效果可追踪

**📈 3个月目标：**
- 净利率达到：${Math.max(10, parseFloat(netMarginRate) + 3).toFixed(1)}%（当前${netMarginRate}%）
- 现金周期缩短至：${Math.max(80, Math.round(totalCycleDays * 0.85))}天（当前${totalCycleDays}天）
- 月净利润增长至：¥${(monthlyNetProfit * 1.2).toFixed(0)}（当前¥${monthlyNetProfit.toFixed(0)}）

**📊 6个月目标：**
- 年ROI达到：${Math.max(20, parseFloat(roiAnnual) + 5).toFixed(1)}%（当前${roiAnnual}%）
- 投资回收期缩短至：${Math.max(8, parseFloat(paybackPeriod) - 2).toFixed(1)}个月（当前${paybackPeriod}个月）
- 风险等级提升至：${risk.level === '高风险' ? '中风险' : risk.level === '中风险' ? '低风险' : '优秀'}

### 3.4 最终诊断结论
${risk.color} **综合评级：${risk.level}** 

**一句话总结：** ${parseFloat(netMarginRate) < 5 ? '盈利能力严重不足，需要立即进行成本结构重组，否则存在亏损风险' : totalCycleDays > 120 ? '盈利基础尚可但现金流周转效率低下，应优先优化资金使用效率' : parseFloat(roiAnnual) > 25 ? '财务表现优异，建议保持优势并考虑规模化扩张' : '基本面健康，建议持续优化并稳健发展'}

**核心执行建议：** ${parseFloat(netMarginRate) < 5 ? '紧急成本控制 → 利润率提升 → 现金流优化 → 风险缓冲建设' : totalCycleDays > 120 ? '现金流优化 → 周转加速 → 盈利提升 → 规模扩张' : '持续优化 → 风险防控 → 稳健增长 → 品牌建设'}

---
*💡 提示：本报告基于提供的数据进行分析，建议结合实际市场情况进行决策。*`;

  return {
    markdownReport,
    chartData: {
      unitProfitability: {
        sellingPrice,
        purchaseCost,
        shippingCost,
        fbaFee,
        commission,
        tax,
        otherCost,
        netProfit
      },
      cashFlowCycle: {
        productionCycleDays,
        shippingCycleDays,
        inventoryCycleDays,
        payoutCycleDays,
        totalCycleDays
      },
      capitalAnalysis: {
        singleBatchCapital,
        requiredReservoir
      }
    }
  };
}

// 开发环境调试开关
const DEBUG_MODE = process.env.NODE_ENV === 'development';

export async function generateFinancialAnalysis(data: FinancialData): Promise<AnalysisResult> {
  const prompt = formatPrompt(PROMPT_TEMPLATE, data);
  
  if (DEBUG_MODE) {
    console.log('API Request Details:', {
      url: API_URL,
      model: MODEL_NAME,
      hasApiKey: !!API_KEY,
      promptLength: prompt.length
    });
  }
  
  try {
    const requestBody = {
      model: MODEL_NAME,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7
    };

    // 生产环境下不显示完整请求体
    if (DEBUG_MODE) {
      console.log('Request body:', JSON.stringify(requestBody, null, 2));
    }

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify(requestBody)
    });

    if (DEBUG_MODE) {
      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    }

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error response body:', errorText);
      throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`);
    }

    const apiResponse = await response.json();
    
    // 生产环境下不显示完整API响应
    if (DEBUG_MODE) {
      console.log('API Response:', apiResponse);
    }
    
    const resultText = apiResponse.choices?.[0]?.message?.content?.trim();
    
    if (!resultText) {
      throw new Error("Empty response from API");
    }

    if (DEBUG_MODE) {
      console.log('Raw API response text:', resultText);
    }

    // 尝试清理响应文本，移除可能的 markdown 代码块标记
    let cleanedText = resultText;
    
    // 移除可能的 ```json 开始标记
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.replace(/^```json\s*/, '');
    }
    if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.replace(/^```\s*/, '');
    }
    
    // 移除可能的 ``` 结束标记
    if (cleanedText.endsWith('```')) {
      cleanedText = cleanedText.replace(/\s*```$/, '');
    }
    
    if (DEBUG_MODE) {
      console.log('Cleaned response text:', cleanedText);
    }

    let resultJson;
    try {
      // 先尝试解析JSON
      resultJson = JSON.parse(cleanedText);
      if (DEBUG_MODE) {
        console.log('Successfully parsed JSON:', resultJson);
      }
      
      // 验证JSON结构
      if (!resultJson.markdownReport || !resultJson.chartData) {
        if (DEBUG_MODE) {
          console.warn('JSON missing required fields, using fallback conversion');
        }
        throw new Error('Invalid JSON structure');
      }
    } catch (parseError) {
      if (DEBUG_MODE) {
        console.warn('JSON parse failed, converting text to required format:', parseError);
      }
      // 如果JSON解析失败，使用我们的转换函数
      resultJson = convertTextToJSON(cleanedText, data);
      if (DEBUG_MODE) {
        console.log('Converted to JSON:', resultJson);
      }
    }
    
    return resultJson as AnalysisResult;

  } catch (error) {
    console.error("Error calling or parsing API response:", error);
    if (error instanceof Error) {
        throw new Error(`API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the API.");
  }
}
