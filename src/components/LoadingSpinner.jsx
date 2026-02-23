import React from "react";

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center p-12">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-20 h-20 border-4 border-white/20 rounded-full animate-spin border-t-white/80 shadow-lg"></div>
        {/* Inner ring */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 border-4 border-white/30 rounded-full animate-spin border-t-white/80 shadow-lg"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
