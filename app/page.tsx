'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/ui/sidebar';
import { Header } from '@/components/ui/header';
import { NavigationTabs } from '@/components/ui/navigation-tabs';
import { MetricCard } from '@/components/ui/metric-card';
import { FileUpload } from '@/components/ui/file-upload';
import { CustomBarChart } from '@/components/charts/bar-chart';
import { CustomLineChart } from '@/components/charts/line-chart';
import { CustomPieChart } from '@/components/charts/pie-chart';
import { CustomAreaChart } from '@/components/charts/area-chart';
import { SalesPerformance } from '@/components/ui/sales-performance';
import { ProductRegions } from '@/components/ui/product-regions';
import { DashboardOverview } from '@/components/ui/dashboard-overview';
import { InventoryAnalytics } from '@/components/ui/inventory-analytics';
import CustomerAnalytics from '@/components/ui/customer-analytics';
import { DollarIcon, AchievementIcon, BusinessDealIcon } from '@/components/ui/icons';
import { processFile } from '@/lib/data-processor';
import { chatGPTService, AnalysisResult } from '@/lib/chatgpt-service';

interface DashboardData {
  totalRevenue: number;
  revenueGrowth: number;
  totalUnitsSold: number;
  totalOrders: number;
  lineData: Array<{ month: string; sales: number; target: number }>;
  pieData: Array<{ name: string; value: number; color: string }>;
  areaData: Array<{ month: string; revenue: number }>;
  insights?: string[];
  summary?: string;
}

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    totalRevenue: 332000,
    revenueGrowth: 332000,
    totalUnitsSold: 3003,
    totalOrders: 1250,
    lineData: [
      { month: 'Jan', sales: 45000, target: 50000 },
      { month: 'Feb', sales: 52000, target: 50000 },
      { month: 'Mar', sales: 48000, target: 50000 },
      { month: 'Apr', sales: 61000, target: 55000 },
      { month: 'May', sales: 55000, target: 55000 },
      { month: 'Jun', sales: 67000, target: 60000 },
    ],
    pieData: [
      { name: 'Online', value: 35, color: '#00B4D8' },
      { name: 'Retail', value: 25, color: '#0077B6' },
      { name: 'Wholesale', value: 20, color: '#FEBC2F' },
      { name: 'Direct', value: 20, color: '#FF5F57' },
    ],
    areaData: [
      { month: 'Jan', revenue: 45000 },
      { month: 'Feb', revenue: 52000 },
      { month: 'Mar', revenue: 48000 },
      { month: 'Apr', revenue: 61000 },
      { month: 'May', revenue: 55000 },
      { month: 'Jun', revenue: 67000 },
    ],
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileUpload = async (file: File) => {
    setIsProcessing(true);
    try {
      const processedData = await processFile(file);
      
      const analysisResult: AnalysisResult = await chatGPTService.analyzeData(processedData);
      
      setDashboardData(prev => ({
        ...prev,
        insights: analysisResult.insights,
        summary: analysisResult.summary,
        lineData: analysisResult.chartData?.lineData || prev.lineData,
        pieData: analysisResult.chartData?.pieData || prev.pieData,
        areaData: analysisResult.chartData?.areaData || prev.areaData,
      }));
    } catch (error) {
      console.error('Error processing file:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const renderSalesAnalyticsContent = () => (
    <>
      <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="mt-8">
        {activeTab === 'overview' && (
          <>
            {/* Metric Cards */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              <MetricCard
                title="Total Revenue"
                value={`$${dashboardData.totalRevenue.toLocaleString()}`}
                change="+12% vs target"
                changeType="positive"
                icon={<DollarIcon />}
              />
              
              <MetricCard
                title="Revenue Growth"
                value={`$${dashboardData.revenueGrowth.toLocaleString()}`}
                change="Above target"
                changeType="positive"
                icon={<AchievementIcon />}
              />
              
              <MetricCard
                title="Total Units Sold"
                value={dashboardData.totalUnitsSold.toLocaleString()}
                change="+6% this period"
                changeType="positive"
                icon={<BusinessDealIcon />}
              />

              <MetricCard
                title="Total Orders"
                value={dashboardData.totalOrders.toLocaleString()}
                change="+5% improvement"
                changeType="positive"
                icon={<BusinessDealIcon />}
              />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Monthly Sales vs Target</h3>
                <p className="text-sm text-gray-600 mb-6">Monthly Sales performance against targets</p>
                <CustomLineChart
                  data={dashboardData.lineData}
                  title=""
                />
              </div>

              <CustomPieChart
                data={dashboardData.pieData}
                title="Top Performing Channels"
              />
            </div>

            <div className="mb-8">
              <CustomAreaChart
                data={dashboardData.areaData}
                title="Monthly Sales Revenue"
              />
            </div>

            {isProcessing && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
                  <span className="text-blue-600 font-medium">Processing your data with AI analysis...</span>
                </div>
              </div>
            )}

            {dashboardData.insights && (
              <div className="mb-6 p-6 bg-white rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">AI-Generated Insights</h3>
                <div className="space-y-2">
                  {dashboardData.insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-600">{insight}</p>
                    </div>
                  ))}
                </div>
                {dashboardData.summary && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-gray-800 font-medium">{dashboardData.summary}</p>
                  </div>
                )}
              </div>
            )}

            <div className="hidden">
              <FileUpload onFileUpload={handleFileUpload} />
            </div>
          </>
        )}
        {activeTab === 'sales-rep' && <SalesPerformance />}
        {activeTab === 'product-regions' && <ProductRegions />}
      </div>
    </>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'sales-analytics':
        return renderSalesAnalyticsContent();
      case 'inventory':
        return <InventoryAnalytics />;
      case 'customer-analytics':
        return <CustomerAnalytics />;
      default:
        return (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
            </h3>
            <p className="text-gray-500">This section is coming soon...</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="container mx-auto px-6 py-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
