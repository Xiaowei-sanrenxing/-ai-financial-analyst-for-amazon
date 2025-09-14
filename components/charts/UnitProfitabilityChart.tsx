import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { UnitProfitabilityData } from '../../types';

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

const currencyFormatter = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' });

const COLORS = ['#22c55e', '#f97316', '#a8a29e', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];
const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }: any) => {
  if (percent < 0.05) return null; // Don't render labels for tiny slices
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs font-bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};


export const UnitProfitabilityChart: React.FC<{ data: UnitProfitabilityData }> = ({ data }) => {
    const chartData = [
        { name: '净利润', value: data.netProfit },
        { name: '采购成本', value: data.purchaseCost },
        { name: '头程物流', value: data.shippingCost },
        { name: 'FBA费用', value: data.fbaFee },
        { name: '平台佣金', value: data.commission },
        { name: '税费', value: data.tax },
        { name: '其他成本', value: data.otherCost },
    ].filter(item => item.value > 0);

  return (
    <ChartCard title="单位利润构成 (人民币)">
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => currencyFormatter.format(value)} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: '12px', bottom: -5 }}/>
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};