import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertTriangle, Target, Users, DollarSign } from 'lucide-react';
import { BoltCard } from './ui/BoltCard';
import { KPIMetric } from '../types/dashboard';

interface KPICardsProps {
  metrics: KPIMetric[];
  isLoading?: boolean;
}

const getIcon = (id: string) => {
  const icons = {
    revenue: DollarSign,
    users: Users,
    conversion_rate: Target,
    cac: DollarSign,
    roas: TrendingUp,
    engagement: Users,
  };
  return icons[id as keyof typeof icons] || DollarSign;
};

const formatValue = (value: number, format: string) => {
  switch (format) {
    case 'currency':
      return `$${value.toLocaleString()}`;
    case 'percentage':
      return `${value.toFixed(1)}%`;
    default:
      return value.toLocaleString();
  }
};

export const KPICards: React.FC<KPICardsProps> = ({ metrics, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <BoltCard key={i} className="animate-pulse">
            <div className="h-24 bg-neutral-200 rounded"></div>
          </BoltCard>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {metrics.map((metric, index) => {
        const Icon = getIcon(metric.id);
        const isPositive = metric.changeType === 'positive';
        const TrendIcon = isPositive ? TrendingUp : TrendingDown;

        return (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <BoltCard hover className="relative overflow-hidden">
              {metric.anomaly && (
                <div className="absolute top-2 right-2">
                  <AlertTriangle 
                    className={`h-5 w-5 ${
                      metric.anomaly.severity === 'high' 
                        ? 'text-red-500' 
                        : metric.anomaly.severity === 'medium' 
                        ? 'text-yellow-500' 
                        : 'text-blue-500'
                    }`} 
                  />
                </div>
              )}
              
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-5 w-5" style={{ color: 'var(--color-primary)' }} />
                    <p className="text-sm font-medium text-neutral-600" style={{ color: 'var(--color-neutral-600)' }}>
                      {metric.label}
                    </p>
                  </div>
                  
                  <div className="mb-3">
                    <p className="text-3xl font-bold" style={{ color: 'var(--color-neutral-900)' }}>
                      {formatValue(metric.value, metric.format)}
                    </p>
                    
                    {metric.prediction && (
                      <p className="text-xs text-neutral-500 mt-1">
                        Predicted: {formatValue(metric.prediction.value, metric.format)} 
                        ({metric.prediction.period})
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div 
                      className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        isPositive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      <TrendIcon className="h-3 w-3" />
                      {Math.abs(metric.change).toFixed(1)}%
                    </div>
                    <span className="text-xs text-neutral-500">vs last period</span>
                  </div>
                </div>
                
                <div className="ml-4">
                  {/* Mini sparkline chart */}
                  <svg width="60" height="24" className="text-neutral-400">
                    <polyline
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      points={metric.trend
                        .map((value, i) => `${(i / (metric.trend.length - 1)) * 60},${24 - (value / Math.max(...metric.trend)) * 20}`)
                        .join(' ')}
                    />
                  </svg>
                </div>
              </div>
              
              {metric.anomaly && (
                <div className="mt-3 p-2 bg-yellow-50 rounded-md border-l-4 border-yellow-400">
                  <p className="text-xs text-yellow-800">
                    <strong>Anomaly Detected:</strong> {metric.anomaly.reason}
                  </p>
                </div>
              )}
            </BoltCard>
          </motion.div>
        );
      })}
    </div>
  );
};