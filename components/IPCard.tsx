'use client';

import React, { useState, useEffect } from 'react';
import type { IPData } from '@/types/ip';
import SkeletonCard from './SkeletonCard';
import ErrorCard from './ErrorCard';
import InfoGrid from './InfoGrid';
import ActionButtons from './ActionButtons';
import { Search, Monitor, ArrowRight } from 'lucide-react';

type TabMode = 'my-ip' | 'search-ip';

export default function IPCard() {
  const [mode, setMode] = useState<TabMode>('my-ip');
  const [data, setData] = useState<IPData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  const [searchInput, setSearchInput] = useState('');
  const [searchedIp, setSearchedIp] = useState<string | null>(null);

  const fetchMyIP = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/ip');
      if (!res.ok) throw new Error('Failed to fetch');
      const json = await res.json();
      setData(json);
      setSearchedIp(null);
      setCursorVisible(true);
      setTimeout(() => setCursorVisible(false), 2000);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchSearchIP = async (ip: string) => {
    const trimmed = ip.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`/api/ip?ip=${encodeURIComponent(trimmed)}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setData(json);
      setSearchedIp(trimmed);
      setCursorVisible(true);
      setTimeout(() => setCursorVisible(false), 2000);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (mode === 'my-ip') {
      fetchMyIP();
    }
  }, [mode]);

  const handleTabChange = (newMode: TabMode) => {
    if (newMode === mode) return;
    setMode(newMode);
    setData(null);
    setLoading(true);
    setError(false);
    if (newMode === 'search-ip') {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchInput.trim()) {
      fetchSearchIP(searchInput);
    }
  };

  if (loading) return <SkeletonCard />;

  const showResult = (mode === 'my-ip' || searchedIp) && data && !error;

  return (
    <div className="w-full max-w-[560px] flex flex-col gap-md">
      {/* Tab Switcher */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => handleTabChange('my-ip')}
          className={`flex items-center gap-2 px-md py-sm rounded-pill text-sm font-medium transition-all duration-200 border ${
            mode === 'my-ip'
              ? 'bg-accent text-text-onAccent border-accent shadow-glow'
              : 'bg-background-card text-text-secondary border-border-default hover:border-border-hover hover:text-text-primary'
          }`}
        >
          <Monitor size={14} />
          My IP
        </button>
        <button
          onClick={() => handleTabChange('search-ip')}
          className={`flex items-center gap-2 px-md py-sm rounded-pill text-sm font-medium transition-all duration-200 border ${
            mode === 'search-ip'
              ? 'bg-accent text-text-onAccent border-accent shadow-glow'
              : 'bg-background-card text-text-secondary border-border-default hover:border-border-hover hover:text-text-primary'
          }`}
        >
          <Search size={14} />
          Search IP
        </button>
      </div>

      {/* Search Input */}
      {mode === 'search-ip' && (
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder="Enter IP address (e.g. 8.8.8.8)"
              className="w-full h-11 pl-10 pr-4 rounded-pill bg-background-card border border-border-default text-text-primary placeholder:text-text-muted text-sm font-mono focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200"
            />
          </div>
          <button
            type="submit"
            disabled={!searchInput.trim()}
            className="flex items-center justify-center gap-2 h-11 px-lg rounded-pill bg-accent text-text-onAccent font-semibold text-sm hover:scale-[1.02] hover:shadow-glow disabled:opacity-40 disabled:hover:scale-100 disabled:hover:shadow-none transition-all duration-200 min-w-[100px]"
          >
            <ArrowRight size={16} />
            Lookup
          </button>
        </form>
      )}

      {/* Error state */}
      {(error || (!showResult && mode === 'my-ip')) && !loading && (
        <ErrorCard onRetry={mode === 'my-ip' ? fetchMyIP : () => fetchSearchIP(searchInput)} />
      )}

      {/* Result Card */}
      {showResult && (
        <div className="bg-background-card border border-border-default hover:border-border-hover transition-colors duration-200 rounded-lg p-lg md:p-xxl flex flex-col gap-lg shadow-none hover:shadow-glow animate-fade-in-up">
          <div className="flex flex-col items-center text-center gap-xs">
            <div className="text-[0.75rem] font-medium uppercase tracking-[0.08em] text-text-secondary">
              {mode === 'my-ip' ? 'YOUR IP ADDRESS' : 'SEARCHED IP ADDRESS'}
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
            <ActionButtons
              ip={data.ip}
              onRefresh={mode === 'my-ip' ? fetchMyIP : () => fetchSearchIP(searchInput || data.ip)}
            />
          </div>
        </div>
      )}

      {/* Idle state */}
      {mode === 'search-ip' && !searchedIp && !loading && !error && !data && (
        <div className="bg-background-card border border-border-default rounded-lg p-xxl flex flex-col items-center justify-center text-center gap-md animate-fade-in-up">
          <div className="w-12 h-12 rounded-full bg-background-surface flex items-center justify-center">
            <Search size={20} className="text-text-muted" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-text-primary font-medium text-sm">Search any IP address</p>
            <p className="text-text-muted text-xs">Enter an IPv4 or IPv6 address above to look up its details.</p>
          </div>
        </div>
      )}
    </div>
  );
}
