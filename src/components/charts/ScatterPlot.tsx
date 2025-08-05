import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BoltCard } from '../ui/BoltCard';

interface ScatterData {
  id: string;
  cac: number;
  ltv: number;
  size: number;
  channel: string;
}

interface ScatterPlotProps {
  data: ScatterData[];
}

const channelColors = {
  Facebook: '#1877F2',
  Google: '#4285F4',
  LinkedIn: '#0077B5',
  Instagram: '#E4405F',
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-neutral-200 rounded-lg shadow-lg">
        <p className="text-sm font-medium text-neutral-900">{data.id}</p>
        <p className="text-sm text-neutral-600">Channel: {data.channel}</p>
        <p className="text-sm text-neutral-600">CAC: ${data.cac.toFixed(2)}</p>
        <p className="text-sm text-neutral-600">LTV: ${data.ltv.toFixed(2)}</p>
        <p className="text-sm text-neutral-600">LTV/CAC Ratio: {(data.ltv / data.cac).toFixed(2)}x</p>
      </div>
    );
  }
  return null;
};

export const ScatterPlot: React.FC<ScatterPlotProps> = ({ data }) => {
  return (
    <BoltCard>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">CAC vs LTV Analysis</h3>
        <p className="text-sm text-neutral-600">Customer acquisition efficiency by channel</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-neutral-200)" />
            <XAxis 
              type="number" 
              dataKey="cac" 
              name="CAC"
              stroke="var(--color-neutral-600)"
              fontSize={12}
              tickFormatter={(value) => `$${value}`}
            />
            <YAxis 
              type="number" 
              dataKey="ltv" 
              name="LTV"
              stroke="var(--color-neutral-600)"
              fontSize={12}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {Object.keys(channelColors).map(channel => (
              <Scatter
                key={channel}
                name={channel}
                data={data.filter(d => d.channel === channel)}
                fill={channelColors[channel as keyof typeof channelColors]}
              >
                {data.filter(d => d.channel === channel).map((entry, index) => (
                  <Cell key={`cell-${index}`} r={Math.sqrt(entry.size) / 2} />
                ))}
              </Scatter>
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="flex flex-wrap gap-3">
          {Object.entries(channelColors).map(([channel, color]) => (
            <div key={channel} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: color }}
              ></div>
              <span className="text-sm text-neutral-600">{channel}</span>
            </div>
          ))}
        </div>
        <div className="text-xs text-neutral-500">
          Bubble size = Budget allocation
        </div>
      </div>
    </BoltCard>
  );
};