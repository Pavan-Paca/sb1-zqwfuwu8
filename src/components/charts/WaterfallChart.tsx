import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BoltCard } from '../ui/BoltCard';

const waterfallData = [
  { name: 'Starting Revenue', value: 750000, cumulative: 750000, type: 'positive' },
  { name: 'New Customers', value: 125000, cumulative: 875000, type: 'positive' },
  { name: 'Upsells', value: 45000, cumulative: 920000, type: 'positive' },
  { name: 'Churn', value: -68000, cumulative: 852000, type: 'negative' },
  { name: 'Price Changes', value: -15000, cumulative: 837000, type: 'negative' },
  { name: 'Ending Revenue', value: 837000, cumulative: 837000, type: 'total' },
];

const getBarColor = (type: string) => {
  switch (type) {
    case 'positive': return '#10B981';
    case 'negative': return '#EF4444';
    case 'total': return '#3B82F6';
    default: return '#6B7280';
  }
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-neutral-200 rounded-lg shadow-lg">
        <p className="text-sm font-medium text-neutral-900">{label}</p>
        <p className="text-sm text-neutral-600">
          Change: {data.value > 0 ? '+' : ''}${data.value.toLocaleString()}
        </p>
        <p className="text-sm text-neutral-600">
          Total: ${data.cumulative.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export const WaterfallChart: React.FC = () => {
  return (
    <BoltCard>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">Revenue Waterfall Analysis</h3>
        <p className="text-sm text-neutral-600">Monthly revenue change breakdown</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={waterfallData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-neutral-200)" />
            <XAxis 
              dataKey="name" 
              stroke="var(--color-neutral-600)"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="var(--color-neutral-600)"
              fontSize={12}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {waterfallData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.type)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm text-neutral-600">Positive Impact</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-sm text-neutral-600">Negative Impact</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-sm text-neutral-600">Total</span>
        </div>
      </div>
    </BoltCard>
  );
};