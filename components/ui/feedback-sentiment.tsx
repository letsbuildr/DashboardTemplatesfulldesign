'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Filter, ChevronDown } from 'lucide-react';

interface FeedbackSentimentProps {
  className?: string;
}

const FeedbackSentiment: React.FC<FeedbackSentimentProps> = ({ className = '' }) => {
  return (
    <div className={`space-y-6 ${className}`}>
      {/* Feedback & Sentiment Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">Customer sentiment and feedback insights</h2>
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            Filter
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPIs - First Row (Exact Figma Values) */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Total Feedback</h3>
            <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">+12.3%</div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">178</div>
          <div className="text-xs text-gray-500">This month</div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Average Rating</h3>
            <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">+0.3</div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">7.8/10</div>
          <div className="text-xs text-gray-500">Customer rating</div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Positive Sentiment</h3>
            <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">+5.2%</div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">95%</div>
          <div className="text-xs text-gray-500">vs last month</div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Response Time</h3>
            <div className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">-2h</div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">9.2h</div>
          <div className="text-xs text-gray-500">Average response</div>
        </div>
      </div>

      {/* KPIs - Second Row (Exact Figma Values) */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Negative Sentiment</h3>
            <div className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">+1.2%</div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">78%</div>
          <div className="text-xs text-gray-500">Negative feedback</div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">NPS Score</h3>
            <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">+3.1</div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">4.2/5</div>
          <div className="text-xs text-gray-500">Net promoter score</div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Resolved Issues</h3>
            <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">+8.5%</div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">45</div>
          <div className="text-xs text-gray-500">This month</div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Resolution Time</h3>
            <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">-3 days</div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">21 days</div>
          <div className="text-xs text-gray-500">Average resolution</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Sentiment Analysis Over Time */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Sentiment Analysis Over Time</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[
                { month: 'Jan', positive: 85, neutral: 90, negative: 75 },
                { month: 'Feb', positive: 88, neutral: 85, negative: 78 },
                { month: 'Mar', positive: 92, neutral: 88, negative: 72 },
                { month: 'Apr', positive: 90, neutral: 92, negative: 70 },
                { month: 'May', positive: 95, neutral: 90, negative: 68 },
                { month: 'Jun', positive: 98, neutral: 95, negative: 65 }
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
                  domain={[60, 100]}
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
                  dataKey="positive" 
                  stroke="#00B4D8" 
                  strokeWidth={2}
                  dot={{ fill: '#00B4D8', strokeWidth: 2, r: 3 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="neutral" 
                  stroke="#90E0EF" 
                  strokeWidth={2}
                  dot={{ fill: '#90E0EF', strokeWidth: 2, r: 3 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="negative" 
                  stroke="#FF6B6B" 
                  strokeWidth={2}
                  dot={{ fill: '#FF6B6B', strokeWidth: 2, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-blue-500"></div>
              <span className="text-sm text-gray-600">Positive</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-blue-200"></div>
              <span className="text-sm text-gray-600">Neutral</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-red-400"></div>
              <span className="text-sm text-gray-600">Negative</span>
            </div>
          </div>
        </div>
        
        {/* Feedback Type Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Feedback Type Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Positive', value: 45, color: '#00B4D8' },
                    { name: 'Complaints', value: 30, color: '#FF3333' },
                    { name: 'Neutral', value: 25, color: '#FFD60A' }
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {[
                    { name: 'Positive', value: 45, color: '#00B4D8' },
                    { name: 'Complaints', value: 30, color: '#FF3333' },
                    { name: 'Neutral', value: 25, color: '#FFD60A' }
                  ].map((entry, index) => (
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
          <div className="flex flex-wrap gap-4 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-sm text-gray-600">Positive</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-sm text-gray-600">Complaints</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <span className="text-sm text-gray-600">Neutral</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Charts Section */}
      <div className="grid grid-cols-2 gap-6">
        {/* Sentiment Trend Analysis */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Sentiment Trend Analysis</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[
                { period: 'Jan', positive: 65, negative: 75 },
                { period: 'Feb', positive: 68, negative: 72 },
                { period: 'Mar', positive: 70, negative: 70 },
                { period: 'Apr', positive: 72, negative: 68 },
                { period: 'May', positive: 75, negative: 65 },
                { period: 'Jun', positive: 78, negative: 62 }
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
                  domain={[55, 85]}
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
                  dataKey="positive" 
                  stroke="#00B4D8" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: '#00B4D8', strokeWidth: 2, r: 3 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="negative" 
                  stroke="#FF3333" 
                  strokeWidth={2}
                  dot={{ fill: '#FF3333', strokeWidth: 2, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-blue-500" style={{ borderStyle: 'dashed' }}></div>
              <span className="text-sm text-gray-600">Positive</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-red-500"></div>
              <span className="text-sm text-gray-600">Negative</span>
            </div>
          </div>
        </div>
        
        {/* Feedback by Channel & Keywords */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="grid grid-rows-2 gap-6 h-full">
            {/* Feedback by Channel */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Feedback by Channel</h3>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Email', value: 85 },
                    { name: 'Chat', value: 70 },
                    { name: 'Phone', value: 55 },
                    { name: 'Social', value: 40 }
                  ]} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: '#6b7280' }}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: '#6b7280' }}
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

            {/* Keywords & Sentiments */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Keywords & Sentiments</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">User interface</span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Positive</span>
                  </div>
                  <span className="text-sm text-gray-500">48 mentions</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">Load speed</span>
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">Negative</span>
                  </div>
                  <span className="text-sm text-gray-500">32 mentions</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">Customer Support</span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Positive</span>
                  </div>
                  <span className="text-sm text-gray-500">28 mentions</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">Mobile app</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Neutral</span>
                  </div>
                  <span className="text-sm text-gray-500">25 mentions</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">Pricing</span>
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">Negative</span>
                  </div>
                  <span className="text-sm text-gray-500">23 mentions</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">New features</span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Positive</span>
                  </div>
                  <span className="text-sm text-gray-500">19 mentions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackSentiment;
