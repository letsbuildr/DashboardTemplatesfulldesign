'use client';

import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Sparkles, Upload, Filter, ChevronDown, RefreshCw } from 'lucide-react';
import { NotificationIcon, ExportIcon, ShareIcon } from './figma-icons';
import FeedbackSentiment from './feedback-sentiment';
import NPSLoyalty from './nps-loyalty';
import CustomerOverview from './customer-overview';

interface CustomerAnalyticsProps {
  className?: string;
}

const CustomerAnalytics: React.FC<CustomerAnalyticsProps> = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState('Overview');

  // KPI data matching exact Figma text content
  const kpiData = [
    {
      title: 'Total Customers',
      value: '5,000',
      change: '+8.2%',
      changeType: 'positive',
      subtitle: 'vs last month'
    },
    {
      title: 'Monthly Active',
      value: '3,750',
      change: '+5.1%',
      changeType: 'positive',
      subtitle: 'This month'
    },
    {
      title: 'Customer Growth Rate',
      value: '8.2',
      change: '+1.2%',
      changeType: 'positive',
      subtitle: 'This month vs previous'
    },
    {
      title: 'Avg Revenue per Customer',
      value: '$125',
      change: '+$12',
      changeType: 'positive',
      subtitle: 'Last 30 days'
    },
    {
      title: 'Customer Lifetime Value',
      value: '$1,250',
      change: '+12.8%',
      changeType: 'positive',
      subtitle: 'Average CLV'
    },
    {
      title: 'New Customers',
      value: '425',
      change: '+15.3%',
      changeType: 'positive',
      subtitle: 'This month'
    },
    {
      title: 'Returning Customers',
      value: '4,575',
      change: '+6.8%',
      changeType: 'positive',
      subtitle: 'vs last month'
    },
    {
      title: 'Churn Rate',
      value: '8.5',
      change: '-5.5%',
      changeType: 'positive',
      subtitle: 'vs last month'
    }
  ];

  const acquisitionData = [
    { name: 'Social Media', value: 1800, color: '#00B4D8' },
    { name: 'Paid Ads', value: 1650, color: '#0077B6' },
    { name: 'Email Marketing', value: 1200, color: '#023E8A' },
    { name: 'Paid Ads', value: 600, color: '#03045E' },
    { name: 'Affiliates', value: 300, color: '#90E0EF' }
  ];

  const growthTrendData = [
    { month: 'Jan', value: 1500 },
    { month: 'Feb', value: 2800 },
    { month: 'Mar', value: 3200 },
    { month: 'Apr', value: 4100 },
    { month: 'May', value: 4800 },
    { month: 'Jun', value: 5500 }
  ];

  const demographicsData = [
    { name: '18-25', value: 25, color: '#00B4D8' },
    { name: '26-35', value: 35, color: '#0077B6' },
    { name: '36-45', value: 20, color: '#FF3333' },
    { name: '46-55', value: 15, color: '#FFD60A' },
    { name: '55+', value: 5, color: '#90E0EF' }
  ];

  const salesTargetData = [
    { category: 'Active Customers', current: 3750, target: 4000, percentage: 94 },
    { category: 'Inactive Customers', current: 1000, target: 800, percentage: 125 },
    { category: 'At-Risk Customers', current: 250, target: 200, percentage: 125 }
  ];

  return (
    <div className={`min-h-screen bg-gray-50 ${className}`}>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-semibold text-gray-900 font-manrope">Welcome Edson</h1>
            <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-sm">👋</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <NotificationIcon className="w-5 h-5 text-gray-600" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></div>
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Sparkles className="w-4 h-4" />
              Auto Insight
            </button>
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Upload className="w-4 h-4" />
              Upload
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex items-center justify-between">
          <div className="flex space-x-8">
            {['Overview', 'Retention', 'Feedback & Sentiment', 'NPS & Loyalty'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900">
              <ExportIcon className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900">
              <ShareIcon className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900">
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'Overview' && (
          <CustomerOverview />
        )}

        {activeTab === 'Retention' && (
          <div className="space-y-6">
            {/* Retention Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-gray-900">Retention analysis and behaviours</h2>
                <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <Filter className="w-4 h-4" />
                  Filter
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Retention KPIs - First Row */}
            <div className="grid grid-cols-4 gap-6 mb-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">User Retention Rate</h3>
                  <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">+8.2%</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">95.2%</div>
                <div className="text-xs text-gray-500">vs last month</div>
              </div>
              
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Churn Rate</h3>
                  <div className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">+1.8%</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">4.8%</div>
                <div className="text-xs text-gray-500">vs last month</div>
              </div>
              
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Repeat Customers</h3>
                  <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">+12.1%</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">250</div>
                <div className="text-xs text-gray-500">vs last month</div>
              </div>
              
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Average CLV</h3>
                  <div className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">+5.3%</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">18.5 months</div>
                <div className="text-xs text-gray-500">Customer lifetime</div>
              </div>
            </div>

            {/* Retention KPIs - Second Row */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Segment Retention Rate</h3>
                  <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">+8.2%</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">76%</div>
                <div className="text-xs text-gray-500">Premium segment</div>
              </div>
              
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Churn Rate by Segment</h3>
                  <div className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">+1.8%</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">32%</div>
                <div className="text-xs text-gray-500">Basic segment</div>
              </div>
              
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Cohort Retention</h3>
                  <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">+2.1%</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">2150</div>
                <div className="text-xs text-gray-500">Active users</div>
              </div>
              
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Customer Lifetime</h3>
                  <div className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">+1.2%</div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">8.7/10</div>
                <div className="text-xs text-gray-500">Satisfaction score</div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {/* Cohort Over 3-month Period */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Cohort Over 3-month Period</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { month: 'Jan', value: 95 },
                      { month: 'Feb', value: 88 },
                      { month: 'Mar', value: 82 },
                      { month: 'Apr', value: 78 },
                      { month: 'May', value: 85 },
                      { month: 'Jun', value: 92 }
                    ]} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="month" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                        domain={[70, 100]}
                      />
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
                        dataKey="value" 
                        stroke="#00B4D8" 
                        strokeWidth={3}
                        dot={{ fill: '#00B4D8', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, fill: '#00B4D8' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              {/* Churn Rate by Segment */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Churn Rate by Segment</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: '0', value: 8 },
                      { name: '1', value: 15 },
                      { name: '1.5', value: 25 },
                      { name: '2', value: 35 },
                      { name: '2.5', value: 28 },
                      { name: '3', value: 18 }
                    ]} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                      <Bar dataKey="value" fill="#00B4D8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Bottom Charts Section */}
            <div className="grid grid-cols-2 gap-6">
              {/* Cohort Retention Analysis */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Cohort Retention Analysis</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { period: 'Month 1', newUser: 100, existingUser: 85, activeUser: 75 },
                      { period: 'Month 2', newUser: 85, existingUser: 78, activeUser: 68 },
                      { period: 'Month 3', newUser: 75, existingUser: 70, activeUser: 62 },
                      { period: 'Month 4', newUser: 68, existingUser: 65, activeUser: 58 },
                      { period: 'Month 5', newUser: 62, existingUser: 60, activeUser: 55 },
                      { period: 'Month 6', newUser: 58, existingUser: 58, activeUser: 52 }
                    ]} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="period" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                        domain={[40, 110]}
                      />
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
                        dataKey="newUser" 
                        stroke="#00B4D8" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={{ fill: '#00B4D8', strokeWidth: 2, r: 3 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="existingUser" 
                        stroke="#0077B6" 
                        strokeWidth={2}
                        dot={{ fill: '#0077B6', strokeWidth: 2, r: 3 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="activeUser" 
                        stroke="#023E8A" 
                        strokeWidth={2}
                        dot={{ fill: '#023E8A', strokeWidth: 2, r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-blue-500" style={{ borderStyle: 'dashed' }}></div>
                    <span className="text-sm text-gray-600">New User</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-blue-600"></div>
                    <span className="text-sm text-gray-600">Existing User</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-blue-800"></div>
                    <span className="text-sm text-gray-600">Active User</span>
                  </div>
                </div>
              </div>
              
              {/* Repeat Purchase Rate */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Repeat Purchase Rate</h3>
                <div className="space-y-4">
                  <div className="bg-cyan-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">Premium Customers</span>
                      <span className="text-sm font-bold text-gray-900">89.3%</span>
                    </div>
                    <div className="text-xs text-gray-500 mb-2">High value segment</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full bg-cyan-500" style={{ width: '89.3%' }}></div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">Standard Customers</span>
                      <span className="text-sm font-bold text-gray-900">71.8%</span>
                    </div>
                    <div className="text-xs text-gray-500 mb-2">Mid-tier segment</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full bg-blue-500" style={{ width: '71.8%' }}></div>
                    </div>
                  </div>
                  
                  <div className="bg-indigo-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">New Customers</span>
                      <span className="text-sm font-bold text-gray-900">67.7%</span>
                    </div>
                    <div className="text-xs text-gray-500 mb-2">Entry level segment</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full bg-indigo-500" style={{ width: '67.7%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Feedback & Sentiment' && (
          <FeedbackSentiment />
        )}

        {activeTab === 'NPS & Loyalty' && (
          <NPSLoyalty />
        )}
      </div>
    </div>
  );
};

export default CustomerAnalytics;
