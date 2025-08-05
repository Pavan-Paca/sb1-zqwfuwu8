import { Campaign, KPIMetric, ChartData, Alert, Anomaly } from '../types/dashboard';
import { addDays, subDays, format } from 'date-fns';

// Generate realistic mock data for marketing analytics
export const generateCampaigns = (): Campaign[] => {
  const campaigns: Campaign[] = [
    {
      id: 'fb_summer_2024',
      name: 'Summer Sale 2024',
      spend: 4500,
      conversions: 320,
      channels: ['Facebook', 'Instagram'],
      roi: 3.2,
      ctr: 2.4,
      cpc: 1.85,
      impressions: 245000,
      clicks: 5880,
      startDate: '2024-06-01',
      endDate: '2024-08-31',
      status: 'active',
      anomalies: [{
        date: '2024-06-15',
        type: 'drop',
        metric: 'conversions',
        value: 45,
        expected: 65,
        reason: 'Ad fatigue detected',
        severity: 'medium',
      }],
    },
    {
      id: 'google_brand_awareness',
      name: 'Brand Awareness Q3',
      spend: 7200,
      conversions: 180,
      channels: ['Google Ads', 'YouTube'],
      roi: 2.1,
      ctr: 1.8,
      cpc: 2.45,
      impressions: 380000,
      clicks: 6840,
      startDate: '2024-07-01',
      endDate: '2024-09-30',
      status: 'active',
    },
    {
      id: 'linkedin_b2b',
      name: 'B2B Lead Generation',
      spend: 3200,
      conversions: 95,
      channels: ['LinkedIn'],
      roi: 4.1,
      ctr: 3.2,
      cpc: 3.85,
      impressions: 125000,
      clicks: 4000,
      startDate: '2024-08-01',
      endDate: '2024-10-31',
      status: 'active',
    },
  ];

  return campaigns;
};

export const generateKPIMetrics = (): KPIMetric[] => {
  return [
    {
      id: 'revenue',
      label: 'Total Revenue',
      value: 847500,
      previousValue: 782300,
      change: 8.3,
      changeType: 'positive',
      format: 'currency',
      trend: [720000, 745000, 782300, 798000, 825000, 847500],
      prediction: {
        value: 895000,
        confidence: 0.87,
        period: 'next 30 days',
      },
    },
    {
      id: 'users',
      label: 'Active Users',
      value: 24580,
      previousValue: 23100,
      change: 6.4,
      changeType: 'positive',
      format: 'number',
      trend: [21000, 21800, 23100, 23600, 24200, 24580],
    },
    {
      id: 'conversion_rate',
      label: 'Conversion Rate',
      value: 3.8,
      previousValue: 4.2,
      change: -9.5,
      changeType: 'negative',
      format: 'percentage',
      trend: [4.5, 4.3, 4.2, 4.0, 3.9, 3.8],
      anomaly: {
        date: new Date().toISOString(),
        type: 'drop',
        metric: 'conversion_rate',
        value: 3.8,
        expected: 4.1,
        reason: 'Possible technical issue with checkout flow',
        severity: 'high',
      },
    },
    {
      id: 'cac',
      label: 'Customer Acquisition Cost',
      value: 45.20,
      previousValue: 48.50,
      change: -6.8,
      changeType: 'positive',
      format: 'currency',
      trend: [52, 50, 48.5, 47, 46, 45.2],
    },
    {
      id: 'roas',
      label: 'Return on Ad Spend',
      value: 4.2,
      previousValue: 3.8,
      change: 10.5,
      changeType: 'positive',
      format: 'number',
      trend: [3.2, 3.4, 3.8, 3.9, 4.1, 4.2],
    },
    {
      id: 'engagement',
      label: 'Engagement Rate',
      value: 2.9,
      previousValue: 2.7,
      change: 7.4,
      changeType: 'positive',
      format: 'percentage',
      trend: [2.3, 2.4, 2.7, 2.8, 2.85, 2.9],
    },
  ];
};

export const generateChartData = (): ChartData[] => {
  const data: ChartData[] = [];
  const startDate = subDays(new Date(), 30);

  for (let i = 0; i < 30; i++) {
    const date = addDays(startDate, i);
    const baseRevenue = 25000 + Math.random() * 10000;
    const seasonality = Math.sin((i / 30) * Math.PI * 2) * 3000;
    
    data.push({
      date: format(date, 'yyyy-MM-dd'),
      revenue: Math.round(baseRevenue + seasonality),
      users: Math.round(800 + Math.random() * 400),
      conversions: Math.round(30 + Math.random() * 20),
      spend: Math.round(8000 + Math.random() * 3000),
      sessions: Math.round(1200 + Math.random() * 600),
      bounceRate: Math.round((35 + Math.random() * 20) * 100) / 100,
    });
  }

  return data;
};

export const generateAlerts = (): Alert[] => {
  return [
    {
      id: '1',
      title: 'Conversion Rate Drop Detected',
      message: 'Conversion rate has decreased by 9.5% compared to last period. This may indicate issues with the checkout process.',
      type: 'warning',
      timestamp: new Date().toISOString(),
      read: false,
      metric: 'conversion_rate',
      threshold: 4.0,
      currentValue: 3.8,
    },
    {
      id: '2',
      title: 'High Performance Campaign',
      message: 'B2B Lead Generation campaign is exceeding ROAS targets by 25%. Consider increasing budget allocation.',
      type: 'success',
      timestamp: subDays(new Date(), 1).toISOString(),
      read: false,
      metric: 'roas',
      threshold: 3.5,
      currentValue: 4.1,
    },
    {
      id: '3',
      title: 'Budget Utilization Alert',
      message: 'Summer Sale 2024 campaign has spent 85% of allocated budget with 15 days remaining.',
      type: 'info',
      timestamp: subDays(new Date(), 2).toISOString(),
      read: true,
    },
  ];
};

export const generateHeatmapData = () => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  return days.map(day => ({
    day,
    data: hours.map(hour => ({
      hour,
      value: Math.round(Math.random() * 100),
    })),
  }));
};

export const generateScatterData = () => {
  return Array.from({ length: 50 }, (_, i) => ({
    id: `campaign_${i}`,
    cac: 20 + Math.random() * 80,
    ltv: 100 + Math.random() * 400,
    size: Math.random() * 100 + 20,
    channel: ['Facebook', 'Google', 'LinkedIn', 'Instagram'][Math.floor(Math.random() * 4)],
  }));
};