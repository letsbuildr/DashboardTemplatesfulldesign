import React from 'react';
import { ChartIcon } from './icons';

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: React.ReactNode;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeType = 'neutral',
  icon,
  className = ''
}) => {
  const changeColorClass = {
    positive: 'text-text-success',
    negative: 'text-primary-red',
    neutral: 'text-text-secondary'
  }[changeType];

  return (
    <div className={`metric-card ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-text-secondary tracking-wide">
            {title}
          </h3>
          <div className="text-text-secondary">
            {icon}
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold text-text-primary">
          {value}
        </div>
        {change && (
          <div className="flex items-center gap-1">
            <ChartIcon className="w-5 h-3 text-text-success" />
            <span className={`text-sm font-semibold ${changeColorClass}`}>
              {change}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
