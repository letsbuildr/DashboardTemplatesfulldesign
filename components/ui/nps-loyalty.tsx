import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const NPSLoyalty: React.FC = () => {
  // KPI data from Figma
  const kpiData = [
    { title: 'NPS Score', value: '8.2', change: '+0.3', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { title: 'Customer Loyalty', value: '50.5%', change: '+2.1%', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { title: 'CSAT', value: '12%', change: '+1.2%', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { title: 'Customer Lifetime', value: '17%', change: '+0.8%', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { title: 'Retention Rate', value: '8.4/10', change: '+0.2', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { title: 'Churn Rate', value: '5,000', change: '+150', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { title: 'Loyalty Program', value: '75%', change: '+5%', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { title: 'Customer Satisfaction', value: '9.1/10', change: '+0.4', bgColor: 'bg-blue-50', textColor: 'text-blue-600' }
  ];

  // NPS Distribution data
  const npsDistributionData = [
    { name: 'Promoters', value: 60, color: '#00B4D8' },
    { name: 'Passives', value: 25, color: '#9CA3AF' },
    { name: 'Detractors', value: 15, color: '#FF3333' }
  ];

  // NPS Trend Over Time data
  const npsTrendData = [
    { month: 'Jan', nps: 45 },
    { month: 'Feb', nps: 48 },
    { month: 'Mar', nps: 52 },
    { month: 'Apr', nps: 55 },
    { month: 'May', nps: 58 },
    { month: 'Jun', nps: 62 }
  ];

  // NPS by Customer Segment data
  const npsSegmentData = [
    { segment: 'Premium', score: 85 },
    { segment: 'Standard', score: 72 },
    { segment: 'Basic', score: 58 },
    { segment: 'Trial', score: 45 }
  ];

  // Customer Loyalty Tiers data
  const loyaltyTiersData = [
    { name: 'Platinum', value: 25, color: '#00B4D8' },
    { name: 'Gold', value: 35, color: '#5DADEC' },
    { name: 'Silver', value: 25, color: '#FFD60A' },
    { name: 'Bronze', value: 15, color: '#FF3333' }
  ];

  // Retention Effectiveness data
  const retentionData = [
    { month: 'Jan', retention: 85, satisfaction: 78 },
    { month: 'Feb', retention: 87, satisfaction: 80 },
    { month: 'Mar', retention: 89, satisfaction: 82 },
    { month: 'Apr', retention: 91, satisfaction: 84 },
    { month: 'May', retention: 93, satisfaction: 86 },
    { month: 'Jun', retention: 95, satisfaction: 88 }
  ];

  // Purchase Frequency by NPS Group data
  const purchaseFrequencyData = [
    { group: 'Promoters', frequency: 4.2 },
    { group: 'Passives', frequency: 2.8 },
    { group: 'Detractors', frequency: 1.5 }
  ];

  // Customer Loyalty Metrics
  const loyaltyMetrics = [
    { title: 'New Customers', value: '85', change: '+5.2%', bgColor: 'bg-green-100', textColor: 'text-green-700' },
    { title: 'Conversion Rate', value: '73%', change: '+2.3%', bgColor: 'bg-cyan-100', textColor: 'text-cyan-700' },
    { title: 'Revenue per Customer', value: '$2,340', change: '+$120', bgColor: 'bg-blue-100', textColor: 'text-blue-700' }
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <div key={index} className={`${kpi.bgColor} rounded-lg p-6 border border-gray-200`}>
            <div className="flex flex-col">
              <h3 className="text-sm font-medium text-gray-600 mb-2">{kpi.title}</h3>
              <div className="flex items-baseline justify-between">
                <span className={`text-2xl font-bold ${kpi.textColor}`}>{kpi.value}</span>
                <span className="text-sm font-medium text-green-600">{kpi.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* NPS Distribution */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">NPS Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={npsDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {npsDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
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
          <div className="flex justify-center space-x-4 mt-4">
            {npsDistributionData.map((item, index) => (
              <div key={index} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-600">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* NPS Trend Over Time */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">NPS Trend Over Time</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={npsTrendData}>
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
                <Line 
                  type="monotone" 
                  dataKey="nps" 
                  stroke="#00B4D8" 
                  strokeWidth={3}
                  dot={{ fill: '#00B4D8', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* NPS by Customer Segment */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">NPS by Customer Segment</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={npsSegmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="segment" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar dataKey="score" fill="#00B4D8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Loyalty Tiers */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Loyalty Tiers</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={loyaltyTiersData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {loyaltyTiersData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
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
          <div className="flex justify-center space-x-4 mt-4">
            {loyaltyTiersData.map((item, index) => (
              <div key={index} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-600">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Retention Effectiveness */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Retention Effectiveness</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={retentionData}>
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
                <Line 
                  type="monotone" 
                  dataKey="retention" 
                  stroke="#00B4D8" 
                  strokeWidth={3}
                  dot={{ fill: '#00B4D8', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="satisfaction" 
                  stroke="#0D8500" 
                  strokeWidth={3}
                  dot={{ fill: '#0D8500', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-4">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2 bg-[#00B4D8]"></div>
              <span className="text-sm text-gray-600">Retention</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2 bg-[#0D8500]"></div>
              <span className="text-sm text-gray-600">Satisfaction</span>
            </div>
          </div>
        </div>

        {/* Purchase Frequency by NPS Group */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Purchase Frequency by NPS Group</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={purchaseFrequencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="group" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar dataKey="frequency" fill="#00B4D8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Customer Loyalty Metrics */}
      <div className="grid grid-cols-3 gap-6">
        {loyaltyMetrics.map((metric, index) => (
          <div key={index} className={`${metric.bgColor} rounded-lg p-6 border border-gray-200`}>
            <div className="flex flex-col">
              <h3 className="text-sm font-medium text-gray-600 mb-2">{metric.title}</h3>
              <div className="flex items-baseline justify-between">
                <span className={`text-2xl font-bold ${metric.textColor}`}>{metric.value}</span>
                <span className="text-sm font-medium text-green-600">{metric.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NPSLoyalty;
