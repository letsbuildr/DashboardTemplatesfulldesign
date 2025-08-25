'use client';

import React, { useState, useEffect } from 'react';
import { DataService, DataUpload } from '../../lib/data-service';
import { KPIResults } from '../../lib/kpi-calculator';
import EnhancedFileUpload from './enhanced-file-upload';

interface DashboardOverviewProps {
  data?: {
    totalUploads: number;
    totalRevenue: string;
    totalCustomers: number;
    conversionRate: string;
    recentUploads: Array<{
      name: string;
      uploadTime: string;
      status: 'processed' | 'processing' | 'error';
    }>;
    insights: string;
  };
}

const generateInsights = (kpis: KPIResults): string => {
  if (!kpis) return "Upload your sales data to see AI-generated insights about your business performance, trends, and recommendations for growth.";
  
  const { overview, salesRep, inventory } = kpis;
  
  const insights = [];
  
  // Revenue insights
  if (overview.revenueGrowth > 0) {
    insights.push(`Your revenue has grown by ${overview.revenueGrowth.toFixed(1)}% compared to the previous period.`);
  } else if (overview.revenueGrowth < 0) {
    insights.push(`Revenue has declined by ${Math.abs(overview.revenueGrowth).toFixed(1)}% - consider reviewing your sales strategy.`);
  }
  
  // Customer insights
  if (salesRep.totalCustomers > 100) {
    insights.push(`Strong customer base of ${salesRep.totalCustomers} customers with an average of ${salesRep.avgOrdersPerCustomer.toFixed(1)} orders per customer.`);
  }
  
  // Inventory insights
  if (inventory.lowStockItems > 0) {
    insights.push(`${inventory.lowStockItems} items are running low on stock and may need restocking soon.`);
  }
  
  if (inventory.outOfStockItems > 0) {
    insights.push(`${inventory.outOfStockItems} items are currently out of stock - immediate restocking recommended.`);
  }
  
  // Inventory value insights
  const stockValue = inventory.totalStockValue;
  if (stockValue > 50000) {
    insights.push(`Your inventory is valued at $${stockValue.toLocaleString()}, representing significant working capital investment.`);
  }
  
  return insights.length > 0 ? insights.join(' ') : "Your business metrics look stable. Continue monitoring key performance indicators for optimization opportunities.";
};

function DashboardOverview({ data: staticData }: DashboardOverviewProps) {
  const [kpiData, setKpiData] = useState<KPIResults | null>(null);
  const [recentUploads, setRecentUploads] = useState<DataUpload[]>([]);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<string>('');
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
    } else {
      // Generate sample data for demo
      dataService.generateSampleData();
    }

    setRecentUploads(dataService.getRecentUploads());

    return unsubscribe;
  }, []);

  const handleUploadComplete = (upload: DataUpload) => {
    setRecentUploads(dataService.getRecentUploads());
    setUploadMessage(`Successfully processed ${upload.recordCount} records from ${upload.filename}`);
    setShowUpload(false);
    setTimeout(() => setUploadMessage(''), 5000);
  };

  const handleUploadError = (error: string) => {
    setUploadMessage(`Upload error: ${error}`);
    setTimeout(() => setUploadMessage(''), 5000);
  };

  // Use real-time data if available, otherwise fall back to static data
  const displayData = kpiData ? {
    totalUploads: dataService.getDataSummary().totalUploads,
    totalRevenue: `$${Math.round(kpiData.overview.totalRevenue).toLocaleString()}`,
    totalCustomers: kpiData.salesRep.totalCustomers,
    conversionRate: `${kpiData.overview.revenueGrowth.toFixed(1)}%`,
    recentUploads: recentUploads.map(upload => ({
      name: upload.filename,
      uploadTime: `Uploaded ${new Date(upload.uploadTime).toLocaleString()}`,
      status: upload.status
    })),
    insights: generateInsights(kpiData)
  } : (staticData || defaultData);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-[20px] p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Edson! 👋</h1>
            <p className="text-blue-100 text-lg">Here's what's happening with your business today.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowUpload(!showUpload)}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg text-white font-medium transition-all"
            >
              Upload Data
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg text-white font-medium transition-all">
              Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* Upload Message */}
      {uploadMessage && (
        <div className={`p-4 rounded-lg ${uploadMessage.includes('error') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
          {uploadMessage}
        </div>
      )}

      {/* File Upload Section */}
      {showUpload && (
        <div className="bg-white rounded-[20px] border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-[#0B1E36] mb-4">Upload Sales Data</h3>
          <EnhancedFileUpload 
            onUploadComplete={handleUploadComplete}
            onError={handleUploadError}
          />
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Uploads"
          value={displayData.totalUploads}
          change="+12% from last month"
          changeType="positive"
          icon={<UploadIcon />}
        />
        <MetricCard
          title="Total Revenue"
          value={displayData.totalRevenue}
          change="+8% from last month"
          changeType="positive"
          icon={<RevenueIcon />}
        />
        <MetricCard
          title="Total Customers"
          value={displayData.totalCustomers}
          change="+15% from last month"
          changeType="positive"
          icon={<CustomersIcon />}
        />
        <MetricCard
          title="Revenue Growth"
          value={displayData.conversionRate}
          change="Conversion rate"
          changeType="positive"
          icon={<ConversionIcon />}
        />
      </div>

      {/* Recent Data Uploads */}
      <div className="bg-white rounded-[20px] border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-[#0B1E36]">Recent Data Uploads</h3>
          <button 
            onClick={() => dataService.generateSampleData()}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Refresh Data
          </button>
        </div>
        
        <div className="space-y-4">
          {displayData.recentUploads.length > 0 ? displayData.recentUploads.map((upload, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{upload.name}</p>
                  <p className="text-sm text-gray-500">{upload.uploadTime}</p>
                </div>
              </div>
              <StatusBadge status={upload.status} />
            </div>
          )) : (
            <div className="text-center py-8 text-gray-500">
              <p>No recent uploads. Upload your first data file to get started!</p>
            </div>
          )}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-[20px] border border-purple-100 p-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#0B1E36] mb-2">AI-Generated Insights</h3>
            <p className="text-gray-700 leading-relaxed">{displayData.insights}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Component definitions remain the same...
const MetricCard = ({ 
  title, 
  value, 
  change, 
  changeType, 
  icon 
}: { 
  title: string; 
  value: string | number; 
  change: string; 
  changeType: 'positive' | 'negative' | 'neutral';
  icon: React.ReactNode;
}) => (
  <div className="bg-white rounded-[20px] border border-gray-200 p-6">
    <div className="flex items-center justify-between mb-4">
      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
        {icon}
      </div>
    </div>
    <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
    <p className="text-2xl font-bold text-[#0B1E36] mb-2">{value}</p>
    <p className={`text-sm flex items-center ${
      changeType === 'positive' ? 'text-green-600' : 
      changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
    }`}>
      {changeType === 'positive' && <span className="mr-1">↗</span>}
      {changeType === 'negative' && <span className="mr-1">↘</span>}
      {change}
    </p>
  </div>
);

const StatusBadge = ({ status }: { status: 'processed' | 'processing' | 'error' }) => {
  const styles = {
    processed: 'bg-green-100 text-green-800',
    processing: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {status === 'processed' ? 'Processed' : status === 'processing' ? 'Processing' : 'Error'}
    </span>
  );
};

// Icon components remain the same...
const UploadIcon = () => (
  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

const RevenueIcon = () => (
  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CustomersIcon = () => (
  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const ConversionIcon = () => (
  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const defaultData = {
  totalUploads: 1,
  totalRevenue: '$112,000',
  totalCustomers: 389,
  conversionRate: '2.772%',
  recentUploads: [
    { name: 'Sales Data Q4 2024', uploadTime: 'Uploaded 2 hours ago', status: 'processed' as const },
  ],
  insights: "Upload your sales data to see AI-generated insights about your business performance, trends, and recommendations for growth."
};

export { DashboardOverview };
