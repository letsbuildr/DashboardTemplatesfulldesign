'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

interface LineChartData {
  month?: string;
  name?: string;
  value?: number;
  sales?: number;
  target?: number;
}

interface CustomLineChartProps {
  data: LineChartData[];
  title: string;
  className?: string;
}

export const CustomLineChart: React.FC<CustomLineChartProps> = ({ 
  data, 
  title, 
  className = '' 
}) => {
  const xAxisKey = data[0]?.month ? 'month' : 'name';
  const hasMultipleLines = data[0]?.sales !== undefined && data[0]?.target !== undefined;

  return (
    <div className={`chart-container ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        </div>
      )}
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8EAED" />
            <XAxis 
              dataKey={xAxisKey}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#5F6368' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#5F6368' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E8EAED',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            {hasMultipleLines ? (
              <>
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#00B4D8" 
                  strokeWidth={3}
                  dot={{ fill: '#00B4D8', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#00B4D8', strokeWidth: 2 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="#FF5F57" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: '#FF5F57', strokeWidth: 2, r: 3 }}
                  activeDot={{ r: 5, stroke: '#FF5F57', strokeWidth: 2 }}
                />
              </>
            ) : (
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#00B4D8" 
                strokeWidth={3}
                dot={{ fill: '#00B4D8', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#00B4D8', strokeWidth: 2 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
