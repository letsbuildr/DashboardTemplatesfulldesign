'use client';

import React from 'react';

export const Header = () => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Welcome Section */}
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-medium text-gray-800">Welcome Edson</h1>
          <span className="text-2xl">👋</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-500 hover:text-gray-700">
            🔔
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200">
            📤 Upload
          </button>
        </div>
      </div>
    </div>
  );
};
