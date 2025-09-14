import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';
import type { CapitalAnalysisData } from '../../types';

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

const currencyFormatter = (value: number) => `¥${(value / 1000).toFixed(1)}k`;

export const CapitalAnalysisChart: React.FC<{ data: CapitalAnalysisData }> = ({ data }) => {
  const chartData = [
    {
      name: '资金',
      '单批备货': data.singleBatchCapital,
      '运营资金池': data.requiredReservoir,
    },
  ];

  return (
    <ChartCard title="资金需求分析 (人民币)">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart 
          data={chartData}
          margin={{
            top: 20, right: 10, left: 20, bottom: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tickLine={false} axisLine={false} />
          <YAxis tickFormatter={currencyFormatter} width={40} tickLine={false} axisLine={false} />
          <Tooltip formatter={(value: number) => new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(value)} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: '12px', bottom: -5 }}/>
          <Bar dataKey="单批备货" fill="#3b82f6" radius={[4, 4, 0, 0]}>
             <LabelList dataKey="单批备货" position="top" fill="#3b82f6" fontSize={12} formatter={currencyFormatter} />
          </Bar>
          <Bar dataKey="运营资金池" fill="#f97316" radius={[4, 4, 0, 0]}>
             <LabelList dataKey="运营资金池" position="top" fill="#f97316" fontSize={12} formatter={currencyFormatter}/>
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};