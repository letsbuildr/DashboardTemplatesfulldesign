import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import { CustomerAnalyticsCalculator, CustomerData, FeedbackData, NPSData } from '../../lib/customer-analytics-calculator';
import { MockDataService } from '../../lib/mock-data-service';

interface CustomerOverviewProps {
  customerData?: CustomerData[];
  feedbackData?: FeedbackData[];
  npsData?: NPSData[];
}

const CustomerOverview: React.FC<CustomerOverviewProps> = ({ 
  customerData, 
  feedbackData, 
  npsData 
}) => {
  const [data, setData] = useState<{
    customers: CustomerData[];
    feedback: FeedbackData[];
    nps: NPSData[];
  }>({ customers: [], feedback: [], nps: [] });

  const [kpis, setKpis] = useState({
    totalCustomers: 0,
    monthlyActive: 0,
    growthRate: 0,
    clv: 0,
    arpc: 0
  });

  const [chartData, setChartData] = useState({
    demographics: { ageGroups: {}, locations: {} },
    acquisitionSources: {},
    statusTrend: [],
    timeSeriesData: []
  });

  useEffect(() => {
    // Use provided data or generate mock data
    const mockData = MockDataService.generateCompleteDataset();
    const currentData = {
      customers: customerData || mockData.customers,
      feedback: feedbackData || mockData.feedback,
      nps: npsData || mockData.npsData
    };
    
    setData(currentData);

    // Calculate KPIs
    const currentMonth = new Date();
    const previousMonth = new Date();
    previousMonth.setMonth(previousMonth.getMonth() - 1);

    const calculatedKpis = {
      totalCustomers: CustomerAnalyticsCalculator.calculateTotalCustomers(currentData.customers),
      monthlyActive: CustomerAnalyticsCalculator.calculateMonthlyActiveCustomers(currentData.customers, currentMonth),
      growthRate: CustomerAnalyticsCalculator.calculateCustomerGrowthRate(currentData.customers, currentMonth, previousMonth),
      clv: CustomerAnalyticsCalculator.calculateCLV(currentData.customers),
      arpc: CustomerAnalyticsCalculator.calculateARPC(currentData.customers)
    };

    setKpis(calculatedKpis);

    // Generate chart data
    const demographics = CustomerAnalyticsCalculator.getCustomerDemographics(currentData.customers);
    const acquisitionSources = CustomerAnalyticsCalculator.getAcquisitionSourceBreakdown(currentData.customers);
    
    // Generate last 6 months for trend
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const month = new Date();
      month.setMonth(month.getMonth() - i);
      months.push(month);
    }
    const statusTrend = CustomerAnalyticsCalculator.getCustomerStatusTrend(currentData.customers, months);
    const timeSeriesData = MockDataService.generateTimeSeriesData(6);

    setChartData({
      demographics,
      acquisitionSources,
      statusTrend,
      timeSeriesData
    });
  }, [customerData, feedbackData, npsData]);

  // Format chart data for visualization
  const ageGroupsData = Object.entries(chartData.demographics.ageGroups).map(([age, count]) => ({
    age,
    count
  }));

  const locationsData = Object.entries(chartData.demographics.locations).map(([location, count]) => ({
    location,
    count
  }));

  const acquisitionData = Object.entries(chartData.acquisitionSources).map(([source, count]) => ({
    source,
    count
  }));

  const colors = ['#00B4D8', '#5DADEC', '#FFD60A', '#FF3333', '#0D8500', '#9CA3AF'];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">Total Customers</h3>
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-blue-600">{kpis.totalCustomers.toLocaleString()}</span>
                <span className="ml-2 text-sm font-medium text-green-600">+12.3%</span>
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">Monthly Active</h3>
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-blue-600">{kpis.monthlyActive.toLocaleString()}</span>
                <span className="ml-2 text-sm font-medium text-green-600">+8.1%</span>
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">Growth Rate</h3>
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-blue-600">{kpis.growthRate.toFixed(1)}%</span>
                <span className="ml-2 text-sm font-medium text-green-600">+2.1%</span>
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">CLV</h3>
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-blue-600">${kpis.clv.toFixed(0)}</span>
                <span className="ml-2 text-sm font-medium text-green-600">+15.2%</span>
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">ARPC</h3>
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-blue-600">${kpis.arpc.toFixed(0)}</span>
                <span className="ml-2 text-sm font-medium text-green-600">+7.8%</span>
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Monthly Active Customers Trend */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Active Customers</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData.timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="activeCustomers" 
                  stroke="#00B4D8" 
                  fill="#00B4D8" 
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Demographics - Age Groups */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Demographics (Age)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ageGroupsData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="count"
                >
                  {ageGroupsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center flex-wrap gap-4 mt-4">
            {ageGroupsData.map((item, index) => (
              <div key={index} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: colors[index % colors.length] }}></div>
                <span className="text-sm text-gray-600">{item.age}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Acquisition Source Breakdown */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Acquisition Sources</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={acquisitionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="source" stroke="#6b7280" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar dataKey="count" fill="#00B4D8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Status Trend (New vs Returning) */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Status Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData.statusTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="new" 
                  stackId="1"
                  stroke="#0D8500" 
                  fill="#0D8500" 
                  fillOpacity={0.8}
                />
                <Area 
                  type="monotone" 
                  dataKey="returning" 
                  stackId="1"
                  stroke="#00B4D8" 
                  fill="#00B4D8" 
                  fillOpacity={0.8}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-4">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2 bg-[#0D8500]"></div>
              <span className="text-sm text-gray-600">New Customers</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2 bg-[#00B4D8]"></div>
              <span className="text-sm text-gray-600">Returning Customers</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerOverview;
