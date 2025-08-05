import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, Info, X, Clock, Filter } from 'lucide-react';
import { BoltCard } from './ui/BoltCard';
import { Alert } from '../types/dashboard';

interface AlertsPanelProps {
  alerts: Alert[];
}

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'warning': return AlertTriangle;
    case 'error': return AlertTriangle;
    case 'success': return CheckCircle;
    default: return Info;
  }
};

const getAlertColor = (type: string) => {
  switch (type) {
    case 'warning': return 'border-l-yellow-400 bg-yellow-50';
    case 'error': return 'border-l-red-400 bg-red-50';
    case 'success': return 'border-l-green-400 bg-green-50';
    default: return 'border-l-blue-400 bg-blue-50';
  }
};

const getIconColor = (type: string) => {
  switch (type) {
    case 'warning': return 'text-yellow-600';
    case 'error': return 'text-red-600';
    case 'success': return 'text-green-600';
    default: return 'text-blue-600';
  }
};

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts: initialAlerts }) => {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState<'all' | 'unread' | 'warning' | 'error'>('all');

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !alert.read;
    return alert.type === filter;
  });

  const markAsRead = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, read: true } : alert
    ));
  };

  const dismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  return (
    <BoltCard>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">Smart Alerts</h3>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-neutral-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="text-sm border border-neutral-300 rounded px-2 py-1"
            >
              <option value="all">All Alerts</option>
              <option value="unread">Unread</option>
              <option value="warning">Warnings</option>
              <option value="error">Errors</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-neutral-600">
          <span>Total: {alerts.length}</span>
          <span>Unread: {alerts.filter(a => !a.read).length}</span>
          <span>Critical: {alerts.filter(a => a.type === 'error').length}</span>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {filteredAlerts.map((alert) => {
            const Icon = getAlertIcon(alert.type);
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`border-l-4 p-4 rounded-r-lg relative ${getAlertColor(alert.type)} ${
                  !alert.read ? 'shadow-md' : 'opacity-75'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Icon className={`h-5 w-5 mt-0.5 ${getIconColor(alert.type)}`} />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h4 className="text-sm font-medium text-neutral-900">
                        {alert.title}
                        {!alert.read && <span className="ml-2 w-2 h-2 bg-blue-500 rounded-full inline-block"></span>}
                      </h4>
                      
                      <button
                        onClick={() => dismissAlert(alert.id)}
                        className="text-neutral-400 hover:text-neutral-600 ml-2"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <p className="text-sm text-neutral-700 mt-1">{alert.message}</p>
                    
                    {alert.metric && alert.threshold && alert.currentValue && (
                      <div className="mt-2 text-xs text-neutral-600">
                        <span className="font-medium">{alert.metric}:</span> {alert.currentValue}
                        (threshold: {alert.threshold})
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 text-xs text-neutral-500">
                        <Clock className="h-3 w-3" />
                        {new Date(alert.timestamp).toLocaleString()}
                      </div>
                      
                      {!alert.read && (
                        <button
                          onClick={() => markAsRead(alert.id)}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredAlerts.length === 0 && (
        <div className="text-center py-8 text-neutral-500">
          <CheckCircle className="h-12 w-12 mx-auto mb-3 text-green-500" />
          <p className="text-sm">
            {filter === 'all' 
              ? 'No alerts at this time' 
              : `No ${filter} alerts`}
          </p>
        </div>
      )}
    </BoltCard>
  );
};