import React from 'react';

interface LogoHeaderProps {
  version?: string;
  className?: string;
}

const LogoHeader: React.FC<LogoHeaderProps> = ({ version = 'v1.0.0', className = '' }) => {
  return (
    <div className={`flex flex-col items-center justify-center py-8 ${className}`}>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center">
          <span className="text-white font-bold text-xl">B</span>
        </div>
        <h1 className="text-3xl font-bold text-gradient">BookYolo</h1>
      </div>
      <p className="text-sm text-gray-500 font-medium">Airbnb Reality Check</p>
      <span className="text-xs text-gray-400 mt-1">{version}</span>
    </div>
  );
};

export default LogoHeader; 