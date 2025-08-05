import React from 'react';
import { BoltCard } from '../ui/BoltCard';

interface HeatmapData {
  day: string;
  data: { hour: number; value: number }[];
}

interface HeatmapChartProps {
  data: HeatmapData[];
}

export const HeatmapChart: React.FC<HeatmapChartProps> = ({ data }) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  const getColor = (value: number) => {
    const intensity = value / 100;
    return `rgba(59, 130, 246, ${intensity})`;
  };

  return (
    <BoltCard>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">Engagement Heatmap</h3>
        <p className="text-sm text-neutral-600">User activity by day and hour</p>
      </div>
      
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Hour labels */}
          <div className="flex">
            <div className="w-12"></div>
            {hours.map(hour => (
              <div key={hour} className="w-6 text-xs text-center text-neutral-500 mb-1">
                {hour.toString().padStart(2, '0')}
              </div>
            ))}
          </div>
          
          {/* Heatmap grid */}
          {data.map(({ day, data: dayData }) => (
            <div key={day} className="flex items-center mb-1">
              <div className="w-12 text-xs font-medium text-neutral-700 text-right pr-2">
                {day}
              </div>
              {dayData.map(({ hour, value }) => (
                <div
                  key={hour}
                  className="w-6 h-6 mr-0.5 rounded-sm border border-neutral-200 flex items-center justify-center cursor-pointer hover:border-neutral-400 transition-colors"
                  style={{ backgroundColor: getColor(value) }}
                  title={`${day} ${hour}:00 - ${value}% activity`}
                >
                  <span className="text-xs text-white font-medium opacity-0 hover:opacity-100">
                    {Math.round(value)}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-neutral-600">Less</span>
          <div className="flex gap-1">
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map(intensity => (
              <div
                key={intensity}
                className="w-3 h-3 rounded-sm border border-neutral-200"
                style={{ backgroundColor: `rgba(59, 130, 246, ${intensity})` }}
              ></div>
            ))}
          </div>
          <span className="text-neutral-600">More</span>
        </div>
        <div className="text-xs text-neutral-500">
          Last 7 days
        </div>
      </div>
    </BoltCard>
  );
};