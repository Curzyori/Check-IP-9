'use client';

import React, { useState, useEffect } from 'react';
import type { IPData } from '@/types/ip';
import SkeletonCard from './SkeletonCard';
import ErrorCard from './ErrorCard';
import InfoGrid from './InfoGrid';
import ActionButtons from './ActionButtons';

export default function IPCard() {
  const [data, setData] = useState<IPData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  const fetchIP = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/ip');
      if (!res.ok) throw new Error('Failed to fetch');
      const json = await res.json();
      setData(json);
      
      setCursorVisible(true);
      setTimeout(() => setCursorVisible(false), 2000);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIP();
  }, []);

  if (loading) return <SkeletonCard />;
  if (error || !data) return <ErrorCard onRetry={fetchIP} />;

  return (
    <div className="w-full max-w-[560px] bg-background-card border border-border-default hover:border-border-hover transition-colors duration-200 rounded-lg p-lg md:p-xxl flex flex-col gap-lg shadow-none hover:shadow-glow animate-fade-in-up">
      <div className="flex flex-col items-center text-center gap-xs">
        <div className="text-[0.75rem] font-medium uppercase tracking-[0.08em] text-text-secondary">
          YOUR IP ADDRESS
        </div>
        <div className="font-mono font-bold text-4xl md:text-[3.5rem] leading-none tracking-[-0.02em] text-text-primary flex items-center justify-center">
          {data.ip}
          <span className={`ml-2 text-accent transition-opacity duration-200 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}>
            ▋
          </span>
        </div>
        <div className="mt-2 border border-accent bg-accent-glow text-accent font-mono text-[0.8rem] px-2 py-0.5 rounded-pill uppercase">
          {data.version}
        </div>
      </div>
      
      <div className="w-full h-px bg-border-default my-sm" />
      
      <InfoGrid data={data} />
      
      <div className="mt-md">
        <ActionButtons ip={data.ip} onRefresh={fetchIP} />
      </div>
    </div>
  );
}
