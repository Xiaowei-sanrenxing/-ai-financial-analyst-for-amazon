export interface FinancialData {
  productName: string;
  salesRegion: string;
  sellingPriceUSD: string;
  purchaseCostCNY: string;
  shippingCostCNY: string;
  commissionRate: string;
  fbaFeeUSD: string;
  taxRate: string;
  otherVariableCostCNY: string;
  monthlySalesVolume: string;
  productionCycleDays: string;
  shippingCycleDays: string;
  inventoryCycleDays: string;
  payoutCycleDays: string;
  monthlyAdSpendUSD: string;
  monthlyFixedCostCNY: string;
  usdToCnyRate: string;
}

export interface UnitProfitabilityData {
  sellingPrice: number;
  purchaseCost: number;
  shippingCost: number;
  fbaFee: number;
  commission: number;
  tax: number;
  otherCost: number;
  netProfit: number;
}

export interface CashFlowCycleData {
  productionCycleDays: number;
  shippingCycleDays: number;
  inventoryCycleDays: number;
  payoutCycleDays: number;
  totalCycleDays: number;
}

export interface CapitalAnalysisData {
    singleBatchCapital: number;
    requiredReservoir: number;
}

export interface ChartData {
  unitProfitability: UnitProfitabilityData;
  cashFlowCycle: CashFlowCycleData;
  capitalAnalysis: CapitalAnalysisData;
}

export interface AnalysisResult {
  markdownReport: string;
  chartData: ChartData;
}
