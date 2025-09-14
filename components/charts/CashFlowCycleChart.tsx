import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';
import type { CashFlowCycleData } from '../../types';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children }) => (
  <div className="bg-stone-50/70 rounded-xl p-4 border border-stone-200/80">
    <h3 className="font-bold text-stone-700 text-center mb-2">{title}</h3>
    {children}
  </div>
);

export const CashFlowCycleChart: React.FC<{ data: CashFlowCycleData }> = ({ data }) => {
  const chartData = [
    { 
      name: 'Cycle', 
      '生产': data.productionCycleDays,
      '物流': data.shippingCycleDays,
      '库存': data.inventoryCycleDays,
      '回款': data.payoutCycleDays,
    },
  ];

  return (
    <ChartCard title={`总资金周期: ${data.totalCycleDays} 天`}>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart
          layout="vertical"
          data={chartData}
          margin={{
            top: 20, right: 20, left: 20, bottom: 20,
          }}
        >
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" hide />
          <Tooltip formatter={(value: number) => `${value} 天`} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: '12px', bottom: -5 }} />
          <Bar dataKey="生产" stackId="a" fill="#f59e0b" >
             <LabelList dataKey="生产" position="center" fill="#fff" fontSize={12} formatter={(v:number) => v > 0 ? v : ''} />
          </Bar>
          <Bar dataKey="物流" stackId="a" fill="#3b82f6">
             <LabelList dataKey="物流" position="center" fill="#fff" fontSize={12} formatter={(v:number) => v > 0 ? v : ''}/>
          </Bar>
          <Bar dataKey="库存" stackId="a" fill="#f97316">
            <LabelList dataKey="库存" position="center" fill="#fff" fontSize={12} formatter={(v:number) => v > 0 ? v : ''}/>
          </Bar>
           <Bar dataKey="回款" stackId="a" fill="#a8a29e">
            <LabelList dataKey="回款" position="center" fill="#fff" fontSize={12} formatter={(v:number) => v > 0 ? v : ''}/>
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};