import React, { useState } from 'react';
import { Copy, Check, RefreshCw } from 'lucide-react';

interface ActionButtonsProps {
  ip: string;
  onRefresh: () => void;
}

export default function ActionButtons({ ip, onRefresh }: ActionButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ip);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    onRefresh();
    setTimeout(() => setRefreshing(false), 600);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button
        onClick={handleCopy}
        className={`flex items-center justify-center gap-2 h-11 px-lg rounded-pill font-semibold transition-all duration-200 ${
          copied 
            ? 'bg-accent text-text-onAccent scale-[0.98]' 
            : 'bg-accent text-text-onAccent hover:scale-[1.02] hover:shadow-glow'
        } min-w-[140px]`}
      >
        {copied ? <Check size={18} /> : <Copy size={18} />}
        {copied ? 'Copied!' : 'Copy IP'}
      </button>

      <button
        onClick={handleRefresh}
        className="flex items-center justify-center gap-2 h-11 px-lg rounded-pill font-medium border border-border-default text-text-secondary hover:bg-background-surface hover:text-text-primary hover:border-border-hover transition-all duration-200 min-w-[140px]"
      >
        <RefreshCw size={18} className={refreshing ? 'animate-spin-slow text-accent' : ''} />
        Refresh
      </button>
    </div>
  );
}
