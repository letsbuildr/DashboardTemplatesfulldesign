'use client';

import React from 'react';

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'sales-rep', label: 'Sales & Rep' },
    { id: 'product-regions', label: 'Product & Regions' },
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-6">
      <div className="flex items-center justify-between">
        {/* Tabs */}
        <div className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`py-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[#00B4D8] text-[#00B4D8]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800">
            📤 Export
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800">
            🔄 Refresh
          </button>
        </div>
      </div>
    </div>
  );
};
