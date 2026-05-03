import React from 'react';

const Loading: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex flex-col items-center">
        <div className="loader theme w-16 h-16 border-4 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-theme mt-4">Loading, please wait...</p>
      </div>
    </div>
  );
};

export default Loading;
