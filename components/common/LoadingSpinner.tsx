import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center rounded-2xl z-10">
      <div className="flex flex-col items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-t-4 border-blue-500"></div>
        <p className="mt-4 text-blue-800 text-lg font-semibold">Creating Magic...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
