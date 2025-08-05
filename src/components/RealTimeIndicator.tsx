import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, WifiOff, Pause, Play } from 'lucide-react';

interface RealTimeIndicatorProps {
  isActive: boolean;
  onToggle: () => void;
}

export const RealTimeIndicator: React.FC<RealTimeIndicatorProps> = ({ isActive, onToggle }) => {
  return (
    <div className="flex items-center gap-2">
      <motion.div
        animate={isActive ? { scale: [1, 1.1, 1] } : {}}
        transition={{ repeat: Infinity, duration: 2 }}
        className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
          isActive 
            ? 'bg-green-100 text-green-800' 
            : 'bg-gray-100 text-gray-600'
        }`}
      >
        {isActive ? (
          <>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <Wifi className="h-3 w-3" />
            <span>Live</span>
          </>
        ) : (
          <>
            <WifiOff className="h-3 w-3" />
            <span>Paused</span>
          </>
        )}
      </motion.div>
      
      <button
        onClick={onToggle}
        className="p-1 text-neutral-500 hover:text-neutral-700 rounded"
        title={isActive ? 'Pause live updates' : 'Resume live updates'}
      >
        {isActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
    </div>
  );
};