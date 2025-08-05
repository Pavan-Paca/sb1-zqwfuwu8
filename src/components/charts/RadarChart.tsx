import React from 'react';
import { Radar, RadarChart as RechartsRadar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { BoltCard } from '../ui/BoltCard';

const radarData = [
  { metric: 'CTR', Facebook: 2.4, Google: 1.8, LinkedIn: 3.2, industry: 2.1 },
  { metric: 'CPC', Facebook: 1.85, Google: 2.45, LinkedIn: 3.85, industry: 2.5 },
  { metric: 'Conv Rate', Facebook: 3.8, Google: 2.9, LinkedIn: 4.2, industry: 3.2 },
  { metric: 'ROAS', Facebook: 4.1, Google: 3.2, LinkedIn: 5.1, industry: 3.8 },
  { metric: 'Engagement', Facebook: 2.9, Google: 1.4, LinkedIn: 2.1, industry: 2.0 },
  { metric: 'Reach', Facebook: 4.5, Google: 3.8, LinkedIn: 2.8, industry: 3.5 },
];

export const RadarChart: React.FC = () => {
  return (
    <BoltCard>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">Multi-Channel Performance</h3>
        <p className="text-sm text-neutral-600">Comparative analysis vs industry benchmarks</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsRadar data={radarData}>
            <PolarGrid stroke="var(--color-neutral-300)" />
            <PolarAngleAxis 
              dataKey="metric" 
              tick={{ fontSize: 11, fill: 'var(--color-neutral-600)' }}
            />
            <PolarRadiusAxis 
              tick={{ fontSize: 10, fill: 'var(--color-neutral-500)' }}
              tickCount={4}
            />
            <Radar
              name="Facebook"
              dataKey="Facebook"
              stroke="#1877F2"
              fill="#1877F2"
              fillOpacity={0.1}
              strokeWidth={2}
            />
            <Radar
              name="Google"
              dataKey="Google"
              stroke="#4285F4"
              fill="#4285F4"
              fillOpacity={0.1}
              strokeWidth={2}
            />
            <Radar
              name="LinkedIn"
              dataKey="LinkedIn"
              stroke="#0077B5"
              fill="#0077B5"
              fillOpacity={0.1}
              strokeWidth={2}
            />
            <Radar
              name="Industry Avg"
              dataKey="industry"
              stroke="#94A3B8"
              fill="none"
              strokeDasharray="5 5"
              strokeWidth={1}
            />
            <Legend />
          </RechartsRadar>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 text-xs text-neutral-500 text-center">
        Metrics normalized to 0-5 scale for comparison
      </div>
    </BoltCard>
  );
};