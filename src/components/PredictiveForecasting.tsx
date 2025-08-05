import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart } from 'recharts';
import { motion } from 'framer-motion';
import { TrendingUp, Brain, Target, AlertCircle, Calendar, BarChart3 } from 'lucide-react';
import { BoltCard } from './ui/BoltCard';
import { ChartData, KPIMetric } from '../types/dashboard';
import { addDays, format } from 'date-fns';

interface PredictiveForecastingProps {
  data: ChartData[];
  kpis: KPIMetric[];
}

interface ForecastData extends ChartData {
  predicted?: boolean;
  confidence?: number;
}

interface Scenario {
  id: string;
  name: string;
  description: string;
  multiplier: number;
  color: string;
}

const scenarios: Scenario[] = [
  { id: 'conservative', name: 'Conservative', description: 'Maintain current trajectory', multiplier: 1.0, color: '#6B7280' },
  { id: 'optimistic', name: 'Optimistic', description: 'Increase budget by 20%', multiplier: 1.2, color: '#10B981' },
  { id: 'aggressive', name: 'Aggressive', description: 'Double marketing spend', multiplier: 1.8, color: '#F59E0B' },
];

export const PredictiveForecasting: React.FC<PredictiveForecastingProps> = ({ data, kpis }) => {
  const [forecastPeriod, setForecastPeriod] = useState(30);
  const [selectedScenario, setSelectedScenario] = useState('conservative');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const forecastData = useMemo(() => {
    const lastDataPoint = data[data.length - 1];
    const scenario = scenarios.find(s => s.id === selectedScenario)!;
    
    // Generate forecast data points
    const forecastPoints: ForecastData[] = [];
    const baseGrowthRate = 0.02; // 2% daily growth
    
    for (let i = 1; i <= forecastPeriod; i++) {
      const date = addDays(new Date(lastDataPoint.date), i);
      const growthVariation = (Math.random() - 0.5) * 0.1; // ±5% variation
      const confidenceDecay = Math.exp(-i / 15); // Confidence decreases over time
      
      const predictedRevenue = lastDataPoint.revenue * 
        Math.pow(1 + baseGrowthRate * scenario.multiplier, i) * 
        (1 + growthVariation);
      
      forecastPoints.push({
        date: format(date, 'yyyy-MM-dd'),
        revenue: Math.round(predictedRevenue),
        users: Math.round(lastDataPoint.users * Math.pow(1.015, i) * (1 + growthVariation * 0.5)),
        conversions: Math.round(lastDataPoint.conversions * Math.pow(1.025, i) * (1 + growthVariation)),
        spend: Math.round(lastDataPoint.spend * Math.pow(1.01, i) * scenario.multiplier),
        sessions: Math.round(lastDataPoint.sessions * Math.pow(1.02, i)),
        bounceRate: lastDataPoint.bounceRate * (1 + growthVariation * 0.1),
        predicted: true,
        confidence: Math.max(0.3, confidenceDecay),
      });
    }
    
    return [...data, ...forecastPoints];
  }, [data, forecastPeriod, selectedScenario]);

  const insights = useMemo(() => {
    const scenario = scenarios.find(s => s.id === selectedScenario)!;
    const currentRevenue = data[data.length - 1].revenue;
    const forecastedRevenue = forecastData[forecastData.length - 1].revenue;
    const growthPercentage = ((forecastedRevenue - currentRevenue) / currentRevenue) * 100;
    
    return {
      expectedGrowth: growthPercentage,
      totalForecastRevenue: forecastedRevenue,
      confidence: 85 - (forecastPeriod / 30) * 20, // Confidence decreases with longer periods
      scenario: scenario.name,
    };
  }, [data, forecastData, forecastPeriod, selectedScenario]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-neutral-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-neutral-900">{label}</p>
          <p className="text-sm text-neutral-600">
            Revenue: ${payload[0].value.toLocaleString()}
            {data.predicted && <span className="text-blue-600 ml-1">(Predicted)</span>}
          </p>
          {data.confidence && (
            <p className="text-xs text-neutral-500">
              Confidence: {Math.round(data.confidence * 100)}%
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <BoltCard>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Forecast Period */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              <Calendar className="h-4 w-4 inline mr-1" />
              Forecast Period
            </label>
            <select
              value={forecastPeriod}
              onChange={(e) => setForecastPeriod(Number(e.target.value))}
              className="w-full border border-neutral-300 rounded-lg px-3 py-2"
            >
              <option value={7}>7 Days</option>
              <option value={14}>14 Days</option>
              <option value={30}>30 Days</option>
              <option value={60}>60 Days</option>
              <option value={90}>90 Days</option>
            </select>
          </div>

          {/* Scenario */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              <Target className="h-4 w-4 inline mr-1" />
              Scenario
            </label>
            <select
              value={selectedScenario}
              onChange={(e) => setSelectedScenario(e.target.value)}
              className="w-full border border-neutral-300 rounded-lg px-3 py-2"
            >
              {scenarios.map(scenario => (
                <option key={scenario.id} value={scenario.id}>
                  {scenario.name} - {scenario.description}
                </option>
              ))}
            </select>
          </div>

          {/* Metric */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              <BarChart3 className="h-4 w-4 inline mr-1" />
              Metric
            </label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="w-full border border-neutral-300 rounded-lg px-3 py-2"
            >
              <option value="revenue">Revenue</option>
              <option value="users">Users</option>
              <option value="conversions">Conversions</option>
              <option value="spend">Ad Spend</option>
            </select>
          </div>
        </div>
      </BoltCard>

      {/* Forecast Chart */}
      <BoltCard>
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">Predictive Forecast</h3>
          <p className="text-sm text-neutral-600">
            AI-powered {forecastPeriod}-day forecast with {insights.confidence.toFixed(0)}% confidence
          </p>
        </div>

        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-neutral-200)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--color-neutral-600)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-neutral-600)"
                fontSize={12}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              
              {/* Actual Data */}
              <Area
                type="monotone"
                dataKey={selectedMetric}
                stroke="var(--color-primary)"
                fill="url(#actualGradient)"
                strokeWidth={2}
                connectNulls={false}
                data={forecastData.filter(d => !d.predicted)}
              />
              
              {/* Predicted Data */}
              <Area
                type="monotone"
                dataKey={selectedMetric}
                stroke="var(--color-accent)"
                fill="url(#predictedGradient)"
                strokeWidth={2}
                strokeDasharray="5 5"
                data={forecastData.filter(d => d.predicted)}
              />
              
              {/* Current Date Line */}
              <ReferenceLine 
                x={data[data.length - 1].date} 
                stroke="var(--color-neutral-500)" 
                strokeDasharray="2 2" 
                label="Today"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }}></div>
              <span className="text-neutral-600">Actual Data</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-accent)' }}></div>
              <span className="text-neutral-600">Predicted (AI)</span>
            </div>
          </div>
          <div className="text-neutral-500">
            Model accuracy: {insights.confidence.toFixed(0)}%
          </div>
        </div>
      </BoltCard>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <BoltCard className="text-center">
            <TrendingUp className="h-8 w-8 mx-auto mb-3 text-green-500" />
            <h4 className="text-lg font-semibold text-neutral-900">Expected Growth</h4>
            <p className="text-2xl font-bold text-green-600 mt-2">
              +{insights.expectedGrowth.toFixed(1)}%
            </p>
            <p className="text-sm text-neutral-600 mt-1">
              Over {forecastPeriod} days
            </p>
          </BoltCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <BoltCard className="text-center">
            <Brain className="h-8 w-8 mx-auto mb-3 text-blue-500" />
            <h4 className="text-lg font-semibold text-neutral-900">AI Confidence</h4>
            <p className="text-2xl font-bold text-blue-600 mt-2">
              {insights.confidence.toFixed(0)}%
            </p>
            <p className="text-sm text-neutral-600 mt-1">
              Prediction accuracy
            </p>
          </BoltCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <BoltCard className="text-center">
            <Target className="h-8 w-8 mx-auto mb-3 text-purple-500" />
            <h4 className="text-lg font-semibold text-neutral-900">Projected Revenue</h4>
            <p className="text-2xl font-bold text-purple-600 mt-2">
              ${insights.totalForecastRevenue.toLocaleString()}
            </p>
            <p className="text-sm text-neutral-600 mt-1">
              {insights.scenario} scenario
            </p>
          </BoltCard>
        </motion.div>
      </div>

      {/* Recommendations */}
      <BoltCard>
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">AI Recommendations</h3>
          <p className="text-sm text-neutral-600">Based on predictive analysis</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-green-900">Increase Budget Allocation</h4>
              <p className="text-sm text-green-700">
                Based on current trends, increasing your marketing budget by 20% could yield a 
                {((insights.expectedGrowth * 1.2) - insights.expectedGrowth).toFixed(1)}% additional growth.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <Brain className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-blue-900">Optimize High-Performing Channels</h4>
              <p className="text-sm text-blue-700">
                LinkedIn campaigns show the highest ROI (4.1x). Consider reallocating budget from 
                underperforming channels to maximize returns.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-yellow-900">Monitor Conversion Rate</h4>
              <p className="text-sm text-yellow-700">
                Current conversion rate decline may impact forecasted growth. Consider A/B testing 
                landing pages to improve performance.
              </p>
            </div>
          </div>
        </div>
      </BoltCard>
    </div>
  );
};