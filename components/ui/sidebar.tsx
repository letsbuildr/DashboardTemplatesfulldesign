'use client';

import React from 'react';
import { 
  DashboardIcon, 
  SalesAnalyticsIcon, 
  InventoryIcon, 
  CustomerAnalyticsIcon, 
  MarketingIcon, 
  LogisticsIcon, 
  BulkModeIcon,
  LogoutIcon
} from './sidebar-icons';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { name: 'Dashboard', icon: DashboardIcon, id: 'dashboard' },
    { name: 'Sales Analytics', icon: SalesAnalyticsIcon, id: 'sales-analytics' },
    { name: 'Inventory Analytics', icon: InventoryIcon, id: 'inventory' },
    { name: 'Customer Analytics', icon: CustomerAnalyticsIcon, id: 'customer-analytics' },
    { name: 'Marketing', icon: MarketingIcon, id: 'marketing' },
    { name: 'Logistics', icon: LogisticsIcon, id: 'logistics' },
    { name: 'Bulk mode', icon: BulkModeIcon, id: 'bulk-mode' },
  ];

  return (
    <div className="w-64 bg-[#0B1E36] h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-white text-xl font-bold">Bomcel Digital</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <li key={item.name}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center px-4 py-3 text-sm rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#00B4D8] text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <IconComponent className="w-5 h-5 mr-3" />
                  {item.name}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center justify-between text-gray-300 text-sm mb-3">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-600 rounded-full mr-3"></div>
            <div>
              <div className="font-medium">John Doe</div>
              <div className="text-xs text-gray-400">Admin</div>
            </div>
          </div>
        </div>
        <button className="w-full flex items-center px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors">
          <LogoutIcon className="w-4 h-4 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};
