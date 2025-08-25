import React from 'react';

export const DollarIcon = ({ className = "w-3 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 12 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 0V2M6 18V20M9.5 4.5C9.5 3.11929 8.38071 2 7 2H5C3.61929 2 2.5 3.11929 2.5 4.5C2.5 5.88071 3.61929 7 5 7H7C8.38071 7 9.5 8.11929 9.5 9.5C9.5 10.8807 8.38071 12 7 12H5C3.61929 12 2.5 13.1193 2.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ChartIcon = ({ className = "w-5 h-3" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 20 13" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 12L6 7L10 9L19 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const AchievementIcon = ({ className = "w-3 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 13 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.5 14C9.26142 14 11.5 11.7614 11.5 9C11.5 6.23858 9.26142 4 6.5 4C3.73858 4 1.5 6.23858 1.5 9C1.5 11.7614 3.73858 14 6.5 14Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M4.5 14L3.5 21L6.5 19L9.5 21L8.5 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const BusinessDealIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const UploadIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 10L12 5L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 5V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
