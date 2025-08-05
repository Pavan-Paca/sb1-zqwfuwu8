import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown, Search, Filter, Download, Eye, Edit3 } from 'lucide-react';
import { BoltCard } from './ui/BoltCard';
import { Campaign } from '../types/dashboard';

interface DataTableProps {
  campaigns: Campaign[];
}

type SortField = keyof Campaign;
type SortDirection = 'asc' | 'desc';

export const DataTable: React.FC<DataTableProps> = ({ campaigns }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('spend');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

  const filteredAndSortedData = useMemo(() => {
    let filtered = campaigns.filter(campaign =>
      campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.channels.some(channel => 
        channel.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    filtered.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc' 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      
      return 0;
    });

    return filtered;
  }, [campaigns, searchTerm, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const toggleRowSelection = (id: string) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const formatCurrency = (value: number) => `$${value.toLocaleString()}`;
  const formatPercentage = (value: number) => `${value.toFixed(1)}%`;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <BoltCard>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">Campaign Performance</h3>
          <div className="flex items-center gap-2">
            <button className="p-2 text-neutral-500 hover:text-neutral-700 rounded-lg hover:bg-neutral-100">
              <Filter className="h-4 w-4" />
            </button>
            <button className="p-2 text-neutral-500 hover:text-neutral-700 rounded-lg hover:bg-neutral-100">
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search campaigns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-200">
              <th className="text-left py-3 px-4">
                <input
                  type="checkbox"
                  className="rounded border-neutral-300"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedRows(new Set(campaigns.map(c => c.id)));
                    } else {
                      setSelectedRows(new Set());
                    }
                  }}
                />
              </th>
              {[
                { key: 'name', label: 'Campaign Name' },
                { key: 'channels', label: 'Channels' },
                { key: 'spend', label: 'Spend' },
                { key: 'conversions', label: 'Conversions' },
                { key: 'roi', label: 'ROI' },
                { key: 'ctr', label: 'CTR' },
                { key: 'status', label: 'Status' },
              ].map(({ key, label }) => (
                <th
                  key={key}
                  className="text-left py-3 px-4 font-medium text-neutral-700 cursor-pointer hover:bg-neutral-50"
                  onClick={() => handleSort(key as SortField)}
                >
                  <div className="flex items-center gap-1">
                    {label}
                    <ArrowUpDown className="h-3 w-3 text-neutral-400" />
                  </div>
                </th>
              ))}
              <th className="text-left py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedData.map((campaign, index) => (
              <motion.tr
                key={campaign.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-neutral-100 hover:bg-neutral-50"
              >
                <td className="py-3 px-4">
                  <input
                    type="checkbox"
                    className="rounded border-neutral-300"
                    checked={selectedRows.has(campaign.id)}
                    onChange={() => toggleRowSelection(campaign.id)}
                  />
                </td>
                <td className="py-3 px-4">
                  <div>
                    <div className="font-medium text-neutral-900">{campaign.name}</div>
                    <div className="text-sm text-neutral-500">ID: {campaign.id}</div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex flex-wrap gap-1">
                    {campaign.channels.map((channel) => (
                      <span
                        key={channel}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {channel}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3 px-4 font-mono">{formatCurrency(campaign.spend)}</td>
                <td className="py-3 px-4 font-mono">{campaign.conversions.toLocaleString()}</td>
                <td className="py-3 px-4 font-mono">{campaign.roi.toFixed(1)}x</td>
                <td className="py-3 px-4 font-mono">{formatPercentage(campaign.ctr)}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 text-xs rounded-full capitalize ${getStatusColor(campaign.status)}`}>
                    {campaign.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1">
                    <button className="p-1 text-neutral-500 hover:text-blue-600 rounded">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-1 text-neutral-500 hover:text-blue-600 rounded">
                      <Edit3 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedRows.size > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-800">
              {selectedRows.size} campaign{selectedRows.size > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center gap-2">
              <button className="text-sm text-blue-600 hover:text-blue-800">
                Bulk Edit
              </button>
              <button className="text-sm text-blue-600 hover:text-blue-800">
                Export
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </BoltCard>
  );
};