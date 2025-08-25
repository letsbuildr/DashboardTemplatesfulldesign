'use client';

import React from 'react';

interface ProductRegionsProps {
  data?: {
    territoryPerformance: Array<{
      name: string;
      deals: number;
      revenue: string;
      change: string;
      changeType: 'positive' | 'negative';
    }>;
    productPerformance: Array<{
      name: string;
      sold: number;
      revenue: string;
      change: string;
      changeType: 'positive' | 'negative';
    }>;
  };
}

const defaultData = {
  territoryPerformance: [
    { name: 'North Region', deals: 67, revenue: '$125,000', change: '+12%', changeType: 'positive' as const },
    { name: 'South Region', deals: 52, revenue: '$125,000', change: '+12%', changeType: 'positive' as const },
    { name: 'East Region', deals: 61, revenue: '$125,000', change: '+12%', changeType: 'positive' as const },
    { name: 'West Region', deals: 45, revenue: '$125,000', change: '+12%', changeType: 'positive' as const },
  ],
  productPerformance: [
    { name: 'Italian Shoes', sold: 857, revenue: '$125,000', change: '+12%', changeType: 'positive' as const },
    { name: 'Hoods', sold: 653, revenue: '$125,000', change: '+12%', changeType: 'positive' as const },
    { name: 'Suits', sold: 500, revenue: '$125,000', change: '+12%', changeType: 'positive' as const },
    { name: 'Sneakers', sold: 127, revenue: '$125,000', change: '+12%', changeType: 'positive' as const },
  ],
};

const PerformanceRow = ({ 
  name, 
  subtitle, 
  revenue, 
  change, 
  changeType 
}: { 
  name: string; 
  subtitle: string; 
  revenue: string; 
  change: string; 
  changeType: 'positive' | 'negative' 
}) => (
  <div className="flex items-center justify-between py-4 px-6 bg-white border-b border-gray-100 last:border-b-0">
    <div className="flex flex-col">
      <span className="text-base font-semibold text-[#0B1E36] mb-1">{name}</span>
      <span className="text-sm text-gray-500">{subtitle}</span>
    </div>
    <div className="flex items-center gap-6">
      <span className="text-base font-semibold text-[#0B1E36]">{revenue}</span>
      <div className="flex items-center gap-2">
        <svg width="20" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 20V10" stroke="#00FF40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 20V4" stroke="#00FF40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 20V14" stroke="#00FF40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className={`text-sm font-semibold ${changeType === 'positive' ? 'text-[#00FF40]' : 'text-[#FF5F57]'}`}>
          {change}
        </span>
      </div>
    </div>
  </div>
);

const PerformanceSection = ({ 
  title, 
  subtitle, 
  data, 
  type 
}: { 
  title: string; 
  subtitle: string; 
  data: any[]; 
  type: 'territory' | 'product' 
}) => (
  <div className="bg-white rounded-[10px] border border-gray-200">
    <div className="p-6 border-b border-gray-100">
      <h3 className="text-lg font-semibold text-[#0B1E36] mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{subtitle}</p>
    </div>
    <div className="divide-y divide-gray-100">
      {data.map((item, index) => (
        <PerformanceRow
          key={index}
          name={item.name}
          subtitle={type === 'territory' ? `${item.deals} deals` : `${item.sold} sold`}
          revenue={item.revenue}
          change={item.change}
          changeType={item.changeType}
        />
      ))}
    </div>
  </div>
);

export const ProductRegions: React.FC<ProductRegionsProps> = ({ data = defaultData }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#0B1E36] mb-2">Territory Performance</h2>
        <p className="text-gray-600 text-sm">Sales performance across different regions</p>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mb-6">
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 6H21L19 18H5L3 6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 6L2 2H1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Filter
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0B1E36] rounded-lg hover:bg-[#0B1E36]/90">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 10L12 5L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 5V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Export
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 4V10H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M23 20V14H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M20.49 9C19.9828 7.56678 19.1209 6.28392 17.9845 5.27304C16.8482 4.26216 15.4745 3.55682 13.9917 3.21834C12.5089 2.87986 10.9652 2.91902 9.50481 3.33228C8.04437 3.74554 6.70475 4.51824 5.60999 5.58L1 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3.51001 15C4.01721 16.4332 4.87906 17.7161 6.01547 18.727C7.15189 19.7378 8.52547 20.4432 10.0083 20.7817C11.4911 21.1201 13.0348 21.081 14.4952 20.6677C15.9556 20.2545 17.2953 19.4818 18.39 18.42L23 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Refresh
        </button>
      </div>

      {/* Territory Performance Section */}
      <PerformanceSection
        title="Territory Performance"
        subtitle="Sales performance across different regions"
        data={data.territoryPerformance}
        type="territory"
      />

      {/* Product Performance Section */}
      <div className="mt-12">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#0B1E36] mb-2">Product Performance</h2>
          <p className="text-gray-600 text-sm">Sales performance across different Products</p>
        </div>
        
        <PerformanceSection
          title="Product Performance"
          subtitle="Sales performance across different Products"
          data={data.productPerformance}
          type="product"
        />
      </div>
    </div>
  );
};
