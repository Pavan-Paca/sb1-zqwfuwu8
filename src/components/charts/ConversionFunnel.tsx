import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BoltCard } from '../ui/BoltCard';

const funnelData = [
  { stage: 'Visitors', value: 10000, percentage: 100 },
  { stage: 'Leads', value: 2500, percentage: 25 },
  { stage: 'Opportunities', value: 750, percentage: 7.5 },
  { stage: 'Customers', value: 180, percentage: 1.8 },
];

const colors = ['#3B82F6', '#14B8A6', '#F59E0B', '#10B981'];

export const ConversionFunnel: React.FC = () => {
  return (
    <BoltCard>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">Conversion Funnel</h3>
        <p className="text-sm text-neutral-600">Customer journey visualization</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={funnelData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-neutral-200)" />
            <XAxis 
              type="number" 
              stroke="var(--color-neutral-600)"
              fontSize={12}
            />
            <YAxis 
              type="category" 
              dataKey="stage" 
              stroke="var(--color-neutral-600)"
              fontSize={12}
              width={80}
            />
            <Tooltip 
              formatter={(value: any, name: any) => [
                `${value.toLocaleString()}`, 
                'Count'
              ]}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {funnelData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-4">
        {funnelData.map((item, index) => (
          <div key={item.stage} className="flex items-center justify-between p-2 bg-neutral-50 rounded">
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: colors[index] }}
              ></div>
              <span className="text-sm font-medium">{item.stage}</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold">{item.value.toLocaleString()}</div>
              <div className="text-xs text-neutral-500">{item.percentage}%</div>
            </div>
          </div>
        ))}
      </div>
    </BoltCard>
  );
};