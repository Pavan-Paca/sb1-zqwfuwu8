import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Settings, Download, Share2, Plus, Filter, Calendar, Users } from 'lucide-react';
import { KPICards } from './KPICards';
import { RevenueChart } from './charts/RevenueChart';
import { ConversionFunnel } from './charts/ConversionFunnel';
import { HeatmapChart } from './charts/HeatmapChart';
import { ScatterPlot } from './charts/ScatterPlot';
import { RadarChart } from './charts/RadarChart';
import { WaterfallChart } from './charts/WaterfallChart';
import { DataTable } from './DataTable';
import { AIChat } from './AIChat';
import { AlertsPanel } from './AlertsPanel';
import { ReportBuilder } from './ReportBuilder';
import { PredictiveForecasting } from './PredictiveForecasting';
import { CollaborationPanel } from './CollaborationPanel';
import { RealTimeIndicator } from './RealTimeIndicator';
import { BoltCard } from './ui/BoltCard';
import { useTheme } from '../contexts/ThemeContext';
import { generateKPIMetrics, generateChartData, generateCampaigns, generateAlerts, generateHeatmapData, generateScatterData } from '../utils/mockData';

export const Dashboard: React.FC = () => {
  const { theme } = useTheme();
  const [kpis, setKpis] = useState(generateKPIMetrics());
  const [chartData, setChartData] = useState(generateChartData());
  const [campaigns, setCampaigns] = useState(generateCampaigns());
  const [alerts, setAlerts] = useState(generateAlerts());
  const [heatmapData, setHeatmapData] = useState(generateHeatmapData());
  const [scatterData, setScatterData] = useState(generateScatterData());
  const [isRealTimeActive, setIsRealTimeActive] = useState(true);
  const [selectedDateRange, setSelectedDateRange] = useState('30d');
  const [activeView, setActiveView] = useState<'overview' | 'reports' | 'forecasting' | 'collaboration'>('overview');
  const [isAIChatMinimized, setIsAIChatMinimized] = useState(true);

  // Real-time data simulation
  useEffect(() => {
    if (!isRealTimeActive) return;

    const interval = setInterval(() => {
      // Update KPIs with small random variations
      setKpis(prev => prev.map(kpi => ({
        ...kpi,
        value: kpi.value * (1 + (Math.random() - 0.5) * 0.02), // ±1% variation
        trend: [...kpi.trend.slice(1), kpi.value * (1 + (Math.random() - 0.5) * 0.05)]
      })));

      // Add new data point to chart
      setChartData(prev => {
        const newData = [...prev.slice(1)];
        const lastPoint = prev[prev.length - 1];
        newData.push({
          ...lastPoint,
          date: new Date().toISOString().split('T')[0],
          revenue: lastPoint.revenue * (1 + (Math.random() - 0.5) * 0.1),
          users: Math.round(lastPoint.users * (1 + (Math.random() - 0.5) * 0.05)),
          conversions: Math.round(lastPoint.conversions * (1 + (Math.random() - 0.5) * 0.15)),
        });
        return newData;
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [isRealTimeActive]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-neutral-50" style={{ backgroundColor: 'var(--color-neutral-50)' }}>
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 px-6 py-4" style={{ backgroundColor: 'var(--color-neutral-50)', borderColor: 'var(--color-neutral-200)' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
              ADmyBRAND Insights
            </h1>
            <RealTimeIndicator 
              isActive={isRealTimeActive} 
              onToggle={() => setIsRealTimeActive(!isRealTimeActive)}
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-neutral-500" />
              <select 
                value={selectedDateRange}
                onChange={(e) => setSelectedDateRange(e.target.value)}
                className="border border-neutral-300 rounded-lg px-3 py-1 text-sm"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 text-neutral-500 hover:text-neutral-700 rounded-lg hover:bg-neutral-100">
                <Filter className="h-4 w-4" />
              </button>
              <button className="p-2 text-neutral-500 hover:text-neutral-700 rounded-lg hover:bg-neutral-100">
                <Download className="h-4 w-4" />
              </button>
              <button className="p-2 text-neutral-500 hover:text-neutral-700 rounded-lg hover:bg-neutral-100">
                <Share2 className="h-4 w-4" />
              </button>
              <button className="p-2 text-neutral-500 hover:text-neutral-700 rounded-lg hover:bg-neutral-100 relative">
                <Bell className="h-4 w-4" />
                {alerts.filter(a => !a.read).length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {alerts.filter(a => !a.read).length}
                  </span>
                )}
              </button>
              <button className="p-2 text-neutral-500 hover:text-neutral-700 rounded-lg hover:bg-neutral-100">
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 mt-4">
          {[
            { id: 'overview', label: 'Overview', icon: null },
            { id: 'reports', label: 'Report Builder', icon: null },
            { id: 'forecasting', label: 'Forecasting', icon: null },
            { id: 'collaboration', label: 'Collaboration', icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveView(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeView === tab.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
              }`}
            >
              {tab.icon && <tab.icon className="h-4 w-4" />}
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto space-y-8"
        >
          {activeView === 'overview' && (
            <>
              {/* KPI Cards */}
              <motion.div variants={itemVariants}>
                <KPICards metrics={kpis} />
              </motion.div>

              {/* Main Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div variants={itemVariants}>
                  <RevenueChart data={chartData} showPrediction />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <ConversionFunnel />
                </motion.div>
              </div>

              {/* Advanced Visualizations */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div variants={itemVariants}>
                  <HeatmapChart data={heatmapData} />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <ScatterPlot data={scatterData} />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <RadarChart />
                </motion.div>
              </div>

              {/* Waterfall Chart */}
              <motion.div variants={itemVariants}>
                <WaterfallChart />
              </motion.div>

              {/* Data Table */}
              <motion.div variants={itemVariants}>
                <DataTable campaigns={campaigns} />
              </motion.div>

              {/* Alerts Panel */}
              <motion.div variants={itemVariants}>
                <AlertsPanel alerts={alerts} />
              </motion.div>
            </>
          )}

          {activeView === 'reports' && (
            <motion.div variants={itemVariants}>
              <ReportBuilder />
            </motion.div>
          )}

          {activeView === 'forecasting' && (
            <motion.div variants={itemVariants}>
              <PredictiveForecasting data={chartData} kpis={kpis} />
            </motion.div>
          )}

          {activeView === 'collaboration' && (
            <motion.div variants={itemVariants}>
              <CollaborationPanel />
            </motion.div>
          )}
        </motion.div>
      </main>

      {/* AI Chat Assistant */}
      <AIChat 
        isMinimized={isAIChatMinimized}
        onToggleMinimize={() => setIsAIChatMinimized(!isAIChatMinimized)}
      />
    </div>
  );
};