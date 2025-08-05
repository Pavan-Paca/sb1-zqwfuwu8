export interface Campaign {
  id: string;
  name: string;
  spend: number;
  conversions: number;
  channels: string[];
  roi: number;
  ctr: number;
  cpc: number;
  impressions: number;
  clicks: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'paused' | 'completed';
  anomalies?: Anomaly[];
}

export interface Anomaly {
  date: string;
  type: 'spike' | 'drop' | 'unusual';
  metric: string;
  value: number;
  expected: number;
  reason?: string;
  severity: 'low' | 'medium' | 'high';
}

export interface KPIMetric {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  change: number;
  changeType: 'positive' | 'negative' | 'neutral';
  format: 'currency' | 'percentage' | 'number';
  trend: number[];
  prediction?: {
    value: number;
    confidence: number;
    period: string;
  };
  anomaly?: Anomaly;
}

export interface ChartData {
  date: string;
  revenue: number;
  users: number;
  conversions: number;
  spend: number;
  sessions: number;
  bounceRate: number;
}

export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
    neutral: {
      50: string;
      100: string;
      200: string;
      300: string;
      400: string;
      500: string;
      600: string;
      700: string;
      800: string;
      900: string;
    };
  };
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
  metric?: string;
  threshold?: number;
  currentValue?: number;
}

export interface ChatMessage {
  id: string;
  content: string;
  type: 'user' | 'assistant';
  timestamp: string;
  attachments?: {
    type: 'chart' | 'table' | 'insight';
    data: any;
  }[];
}