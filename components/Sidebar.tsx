
import React, { useState } from 'react';
import type { FinancialData } from '../types';
import { AccordionItem, BriefcaseIcon, CoinsIcon, FactoryIcon, HandCoinsIcon, PercentIcon } from './ui/UIAccordion';
import { GenerateButton } from './ui/UIButton';

interface SidebarProps {
  formData: FinancialData;
  setFormData: React.Dispatch<React.SetStateAction<FinancialData>>;
  onGenerate: () => void;
  isLoading: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ formData, setFormData, onGenerate, isLoading }) => {
  const [openSection, setOpenSection] = useState<number>(1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-stone-200/50 p-6 space-y-4 sticky top-8">
      <div className="flex items-center space-x-3 mb-4">
        <BriefcaseIcon />
        <h2 className="text-lg font-bold text-stone-700">项目: 亚马逊产品分析</h2>
      </div>

      <div className="space-y-2">
        <AccordionItem 
          title="1. 基础信息 (Basic Information)" 
          sectionId={1} 
          isOpen={openSection === 1} 
          setIsOpen={setOpenSection}
          icon={<FactoryIcon />}
        >
          <InputField label="产品名称/SKU (Product Name/SKU)" name="productName" value={formData.productName} onChange={handleInputChange} />
          <InputField label="销售站点 (Sales Region)" name="salesRegion" value={formData.salesRegion} onChange={handleInputChange} />
          <InputField label="售价 ($) (Selling Price)" name="sellingPriceUSD" type="number" value={formData.sellingPriceUSD} onChange={handleInputChange} />
        </AccordionItem>
        
        <AccordionItem 
          title="2. 单位成本 (Unit Costs)" 
          sectionId={2} 
          isOpen={openSection === 2} 
          setIsOpen={setOpenSection}
          icon={<CoinsIcon />}
        >
          <InputField label="采购成本 (¥) (Purchase Cost)" name="purchaseCostCNY" type="number" value={formData.purchaseCostCNY} onChange={handleInputChange} />
          <InputField label="头程物流成本 (¥) (Shipping Cost)" name="shippingCostCNY" type="number" value={formData.shippingCostCNY} onChange={handleInputChange} />
          <InputField label="FBA费用 ($) (FBA Fee)" name="fbaFeeUSD" type="number" value={formData.fbaFeeUSD} onChange={handleInputChange} />
           <InputField label="其他可变成本 (¥) (Other Variable Cost)" name="otherVariableCostCNY" type="number" value={formData.otherVariableCostCNY} onChange={handleInputChange} />
        </AccordionItem>
        
        <AccordionItem 
          title="3. 运营与周转 (Operations & Turnover)" 
          sectionId={3} 
          isOpen={openSection === 3} 
          setIsOpen={setOpenSection}
          icon={<HandCoinsIcon />}
        >
           <InputField label="月均销量 (Monthly Sales Volume)" name="monthlySalesVolume" type="number" value={formData.monthlySalesVolume} onChange={handleInputChange} />
           <InputField label="生产周期 (天) (Production Cycle)" name="productionCycleDays" type="number" value={formData.productionCycleDays} onChange={handleInputChange} />
           <InputField label="物流周期 (天) (Shipping Cycle)" name="shippingCycleDays" type="number" value={formData.shippingCycleDays} onChange={handleInputChange} />
           <InputField label="库存周期 (天) (Inventory Cycle)" name="inventoryCycleDays" type="number" value={formData.inventoryCycleDays} onChange={handleInputChange} />
           <InputField label="回款周期 (天) (Payout Cycle)" name="payoutCycleDays" type="number" value={formData.payoutCycleDays} onChange={handleInputChange} />
        </AccordionItem>
        
         <AccordionItem 
          title="4. 固定开销与费率 (Overheads & Rates)" 
          sectionId={4} 
          isOpen={openSection === 4} 
          setIsOpen={setOpenSection}
          icon={<PercentIcon />}
        >
           <InputField label="平台佣金率 (%) (Commission Rate)" name="commissionRate" type="number" value={formData.commissionRate} onChange={handleInputChange} />
           <InputField label="税费率 (%) (Tax Rate)" name="taxRate" type="number" value={formData.taxRate} onChange={handleInputChange} />
           <InputField label="月度广告花费 ($) (Monthly Ad Spend)" name="monthlyAdSpendUSD" type="number" value={formData.monthlyAdSpendUSD} onChange={handleInputChange} />
           <InputField label="月度固定成本 (¥) (Monthly Fixed Cost)" name="monthlyFixedCostCNY" type="number" value={formData.monthlyFixedCostCNY} onChange={handleInputChange} />
           <InputField label="美元对人民币汇率 (USD to CNY Rate)" name="usdToCnyRate" type="number" value={formData.usdToCnyRate} onChange={handleInputChange} />
        </AccordionItem>

      </div>

      <div className="pt-4">
        <GenerateButton onClick={onGenerate} isLoading={isLoading} />
      </div>
    </div>
  );
};

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, ...props }) => {
  return (
    <div className="mb-3 last:mb-0">
      <label className="block text-sm font-medium text-stone-600 mb-1">{label}</label>
      <input 
        {...props}
        className="w-full bg-stone-100 border border-stone-200 rounded-lg px-3 py-2 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-shadow"
      />
    </div>
  );
};