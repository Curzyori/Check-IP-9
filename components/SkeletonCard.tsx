import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="w-full max-w-[560px] bg-background-card border border-border-default rounded-lg p-lg md:p-xxl flex flex-col gap-lg animate-fade-in-up">
      <div className="flex flex-col items-center gap-4">
        <div className="h-4 w-32 bg-[#1f1f1f] rounded animate-pulse" />
        <div className="h-[56px] w-64 bg-[#1f1f1f] rounded-md animate-pulse" />
        <div className="h-6 w-16 bg-[#1f1f1f] rounded-pill animate-pulse" />
      </div>
      
      <div className="w-full h-px bg-border-default my-sm" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-md gap-x-lg">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="h-3 w-20 bg-[#1f1f1f] rounded animate-pulse" />
            <div className="h-5 w-32 bg-[#1f1f1f] rounded animate-pulse" />
          </div>
        ))}
      </div>
      
      <div className="mt-md flex flex-col sm:flex-row gap-4 justify-center">
        <div className="h-11 w-32 bg-[#1f1f1f] rounded-pill animate-pulse" />
        <div className="h-11 w-32 bg-[#1f1f1f] rounded-pill animate-pulse" />
      </div>
    </div>
  );
}
