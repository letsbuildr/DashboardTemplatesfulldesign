'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip } from 'recharts';
import { DataService } from '../../lib/data-service';
import { KPIResults } from '../../lib/kpi-calculator';

interface SalesPerformanceProps {
  data?: {
    totalCustomers: number;
    avgOrderPerCustomer: number;
    conversionRatePerRep: number;
    customerAcquisitionPerRep: number;
    topCustomersMonthly: Array<{ month: string; value: number }>;
    totalSalesPerRepMonthly: Array<{ month: string; value: number }>;
  };
}

const MetricCard = ({ 
  title, 
  value, 
  change, 
  changeType = 'positive' 
}: { 
  title: string; 
  value: string | number; 
  change: string; 
  changeType?: 'positive' | 'negative' 
}) => (
  <div className="bg-white rounded-[10px] border border-[#00B4D8]/20 p-6">
    <div className="mb-4">
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
    </div>
    <div className="flex items-center justify-between">
      <span className="text-2xl font-bold text-[#0B1E36]">{value}</span>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 20V10" stroke="#34A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 20V4" stroke="#34A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 20V14" stroke="#34A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className={`text-sm font-medium ${changeType === 'positive' ? 'text-[#34A853]' : 'text-[#FF5F57]'}`}>
          {change}
        </span>
      </div>
    </div>
  </div>
);

const ChartCard = ({ 
  title, 
  data 
}: { 
  title: string; 
  data: Array<{ month: string; value: number }>; 
}) => (
  <div className="bg-white rounded-[10px] border border-gray-200 p-6">
    <h3 className="text-lg font-semibold text-[#0B1E36] mb-6">{title}</h3>
    <div style={{ height: 400, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E8EAED" />
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6B7280' }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6B7280' }}
          />
          <Line 
            dataKey="value" 
            stroke="#00B4D8"
            strokeWidth={2}
          />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const defaultData = {
  totalCustomers: 153,
  avgOrderPerCustomer: 2.5,
  conversionRatePerRep: 34,
  customerAcquisitionPerRep: 12,
  topCustomersMonthly: [
    { month: 'Jan', value: 65 },
    { month: 'Feb', value: 78 },
    { month: 'Mar', value: 85 },
    { month: 'Apr', value: 92 },
    { month: 'May', value: 88 },
    { month: 'Jun', value: 100 },
  ],
  totalSalesPerRepMonthly: [
    { month: 'Jan', value: 45 },
    { month: 'Feb', value: 52 },
    { month: 'Mar', value: 68 },
    { month: 'Apr', value: 75 },
    { month: 'May', value: 82 },
    { month: 'Jun', value: 95 },
  ],
};

export const SalesPerformance: React.FC<SalesPerformanceProps> = ({ data: staticData }) => {
  const [kpiData, setKpiData] = useState<KPIResults | null>(null);
  const dataService = DataService.getInstance();

  useEffect(() => {
    // Subscribe to KPI updates
    const unsubscribe = dataService.subscribe((kpis: KPIResults) => {
      setKpiData(kpis);
    });

    // Load initial data
    const currentKPIs = dataService.getCurrentKPIs();
    if (currentKPIs) {
      setKpiData(currentKPIs);
    }

    return unsubscribe;
  }, []);

  // Transform KPI data for display
  const displayData = kpiData ? {
    totalCustomers: kpiData.salesRep.totalCustomers,
    avgOrderPerCustomer: Math.round(kpiData.salesRep.avgOrdersPerCustomer * 10) / 10,
    conversionRatePerRep: Math.round(kpiData.salesRep.conversionRatePerRep[0]?.rate || 0),
    customerAcquisitionPerRep: kpiData.salesRep.customerAcquisitionPerRep[0]?.newCustomers || 0,
    topCustomersMonthly: kpiData.salesRep.topCustomers.slice(0, 5).map((customer, index) => ({
      month: `Customer ${customer.customerId.slice(-3)}`,
      value: Math.round(customer.revenue / 1000),
    })),
    totalSalesPerRepMonthly: kpiData.salesRep.salesPerRep.slice(0, 4).map((rep, index) => ({
      month: `Rep ${rep.employeeId.slice(-1)}`,
      value: Math.round(rep.sales / 1000),
    })),
  } : (staticData || defaultData);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6">
        <p className="text-gray-600 text-sm">Comprehensive sales performance tracking and analysis</p>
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
        <button 
          onClick={() => dataService.generateSampleData()}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Customers"
          value={displayData.totalCustomers}
          change={`${kpiData ? '+' + Math.round(kpiData.overview.revenueGrowth) : '+12'}% growth`}
          changeType="positive"
        />
        <MetricCard
          title="Avg Order per Customer"
          value={displayData.avgOrderPerCustomer}
          change="+5% from last period"
          changeType="positive"
        />
        <MetricCard
          title="Conversion Rate per Rep"
          value={`${displayData.conversionRatePerRep}%`}
          change="+8% improvement"
          changeType="positive"
        />
        <MetricCard
          title="Customer Acquisition per Rep"
          value={displayData.customerAcquisitionPerRep}
          change="+3 new customers"
          changeType="positive"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Top 5 Customers Monthly"
          data={displayData.topCustomersMonthly}
        />
        <ChartCard
          title="Total Sales per Rep Monthly"
          data={displayData.totalSalesPerRepMonthly}
        />
      </div>
    </div>
  );
};
