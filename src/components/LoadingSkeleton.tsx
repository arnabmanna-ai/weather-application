import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="w-full space-y-6 animate-pulse">
      {/* Current Weather Skeleton */}
      <div className="bg-[#0e0e12] border border-white/5 rounded-3xl h-64 w-full p-6 sm:p-8 space-y-4">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <div className="h-4 bg-white/10 rounded-lg w-28" />
            <div className="h-8 bg-white/10 rounded-xl w-48" />
          </div>
          <div className="h-12 bg-white/10 rounded-2xl w-32" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-4">
          <div className="md:col-span-5 h-20 bg-white/10 rounded-2xl" />
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-20 bg-white/10 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>

      {/* 7-Day Forecast Cards Skeleton */}
      <div className="bg-[#0e0e12] border border-white/5 rounded-3xl p-6 space-y-4">
        <div className="h-6 bg-white/10 rounded-lg w-40" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="h-36 bg-white/10 rounded-2xl" />
          ))}
        </div>
      </div>

      {/* Chart Skeleton */}
      <div className="bg-[#0e0e12] border border-white/5 rounded-3xl h-72 w-full p-6">
        <div className="h-6 bg-white/10 rounded-lg w-52 mb-6" />
        <div className="h-48 bg-white/10 rounded-2xl w-full" />
      </div>
    </div>
  );
};
