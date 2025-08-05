import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Share2, Users, AtSign, Clock, Pin, Link, FileText } from 'lucide-react';
import { BoltCard } from './ui/BoltCard';

interface Annotation {
  id: string;
  x: number;
  y: number;
  content: string;
  author: string;
  timestamp: string;
  mentions: string[];
  resolved: boolean;
}

interface SharedSnapshot {
  id: string;
  name: string;
  url: string;
  author: string;
  timestamp: string;
  description: string;
}

interface AuditLogEntry {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details: string;
}

const mockAnnotations: Annotation[] = [
  {
    id: '1',
    x: 300,
    y: 150,
    content: 'This spike in conversions coincides with our email campaign launch. @sarah should we increase the budget?',
    author: 'John Doe',
    timestamp: '2024-01-15T10:30:00Z',
    mentions: ['sarah'],
    resolved: false,
  },
  {
    id: '2',
    x: 500,
    y: 200,
    content: 'CTR dropped significantly here. Need to investigate ad creative performance. @marketing-team',
    author: 'Sarah Johnson',
    timestamp: '2024-01-15T14:45:00Z',
    mentions: ['marketing-team'],
    resolved: true,
  },
];

const mockSnapshots: SharedSnapshot[] = [
  {
    id: '1',
    name: 'Q4 Performance Review',
    url: '/dashboard?view=q4-review&filters=campaigns:active',
    author: 'John Doe',
    timestamp: '2024-01-15T09:00:00Z',
    description: 'Quarterly performance analysis with key metrics and insights',
  },
  {
    id: '2',
    name: 'Campaign Optimization Report',
    url: '/dashboard?view=campaign-opt&date=2024-01-01:2024-01-31',
    author: 'Sarah Johnson',
    timestamp: '2024-01-14T16:30:00Z',
    description: 'Analysis of top-performing campaigns and optimization opportunities',
  },
];

const mockAuditLog: AuditLogEntry[] = [
  {
    id: '1',
    action: 'Dashboard View Changed',
    user: 'John Doe',
    timestamp: '2024-01-15T15:30:00Z',
    details: 'Switched from Overview to Campaign Performance view',
  },
  {
    id: '2',
    action: 'Filter Applied',
    user: 'Sarah Johnson',
    timestamp: '2024-01-15T15:25:00Z',
    details: 'Applied date filter: Last 30 days',
  },
  {
    id: '3',
    action: 'Annotation Added',
    user: 'Mike Chen',
    timestamp: '2024-01-15T15:20:00Z',
    details: 'Added comment on revenue chart anomaly',
  },
];

export const CollaborationPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'annotations' | 'snapshots' | 'audit'>('annotations');
  const [newAnnotation, setNewAnnotation] = useState('');
  const [showAnnotationForm, setShowAnnotationForm] = useState(false);

  const addAnnotation = () => {
    if (!newAnnotation.trim()) return;
    
    // In a real app, this would make an API call
    console.log('Adding annotation:', newAnnotation);
    setNewAnnotation('');
    setShowAnnotationForm(false);
  };

  const shareSnapshot = () => {
    const url = `${window.location.origin}/dashboard?snapshot=${Date.now()}`;
    navigator.clipboard.writeText(url);
    alert('Snapshot URL copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <BoltCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-neutral-900">Team Collaboration</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={shareSnapshot}
              className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
            >
              <Share2 className="h-4 w-4" />
              Share Snapshot
            </button>
            <button
              onClick={() => setShowAnnotationForm(true)}
              className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
            >
              <MessageSquare className="h-4 w-4" />
              Add Comment
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-neutral-100 p-1 rounded-lg">
          {[
            { id: 'annotations', label: 'Annotations', icon: MessageSquare },
            { id: 'snapshots', label: 'Shared Views', icon: Link },
            { id: 'audit', label: 'Activity Log', icon: Clock },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </BoltCard>

      {/* Content based on active tab */}
      <AnimatePresence mode="wait">
        {activeTab === 'annotations' && (
          <motion.div
            key="annotations"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <BoltCard>
              <div className="space-y-4">
                {mockAnnotations.map((annotation) => (
                  <div
                    key={annotation.id}
                    className={`p-4 border-l-4 rounded-r-lg ${
                      annotation.resolved
                        ? 'border-l-green-400 bg-green-50'
                        : 'border-l-blue-400 bg-blue-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium text-neutral-900">{annotation.author}</span>
                          <span className="text-sm text-neutral-500">
                            {new Date(annotation.timestamp).toLocaleString()}
                          </span>
                          {annotation.resolved && (
                            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                              Resolved
                            </span>
                          )}
                        </div>
                        <p className="text-neutral-700">{annotation.content}</p>
                        {annotation.mentions.length > 0 && (
                          <div className="mt-2 flex items-center gap-1">
                            <AtSign className="h-3 w-3 text-neutral-400" />
                            <span className="text-xs text-neutral-500">
                              Mentioned: {annotation.mentions.join(', ')}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1 ml-4">
                        <button
                          className="p-1 text-neutral-400 hover:text-blue-600 rounded"
                          title="Pin annotation"
                        >
                          <Pin className="h-4 w-4" />
                        </button>
                        {!annotation.resolved && (
                          <button
                            className="text-xs text-green-600 hover:text-green-800 font-medium"
                            onClick={() => {
                              // Mark as resolved
                              console.log('Resolving annotation:', annotation.id);
                            }}
                          >
                            Resolve
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* New Annotation Form */}
              <AnimatePresence>
                {showAnnotationForm && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 p-4 border border-neutral-200 rounded-lg bg-neutral-50"
                  >
                    <textarea
                      value={newAnnotation}
                      onChange={(e) => setNewAnnotation(e.target.value)}
                      placeholder="Add a comment... Use @username to mention team members"
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                    />
                    <div className="flex items-center justify-between mt-3">
                      <div className="text-xs text-neutral-500">
                        Tip: Use @username to mention team members
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setShowAnnotationForm(false)}
                          className="px-3 py-1 text-neutral-600 hover:text-neutral-800 text-sm"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={addAnnotation}
                          className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                        >
                          Add Comment
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </BoltCard>
          </motion.div>
        )}

        {activeTab === 'snapshots' && (
          <motion.div
            key="snapshots"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <BoltCard>
              <div className="space-y-4">
                {mockSnapshots.map((snapshot) => (
                  <div
                    key={snapshot.id}
                    className="p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-neutral-900">{snapshot.name}</h4>
                        <p className="text-sm text-neutral-600 mt-1">{snapshot.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-neutral-500">
                          <span>By {snapshot.author}</span>
                          <span>{new Date(snapshot.timestamp).toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(snapshot.url);
                            alert('URL copied to clipboard!');
                          }}
                          className="p-2 text-neutral-400 hover:text-blue-600 rounded"
                          title="Copy URL"
                        >
                          <Link className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => window.open(snapshot.url, '_blank')}
                          className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                        >
                          Open
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </BoltCard>
          </motion.div>
        )}

        {activeTab === 'audit' && (
          <motion.div
            key="audit"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <BoltCard>
              <div className="space-y-3">
                {mockAuditLog.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-start gap-3 p-3 border-l-2 border-l-neutral-200 hover:bg-neutral-50"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-neutral-900">{entry.action}</span>
                        <span className="text-sm text-neutral-500">by {entry.user}</span>
                      </div>
                      <p className="text-sm text-neutral-600 mt-1">{entry.details}</p>
                      <span className="text-xs text-neutral-400">
                        {new Date(entry.timestamp).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </BoltCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};