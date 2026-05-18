import React from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';

interface ErrorCardProps {
  onRetry: () => void;
}

export default function ErrorCard({ onRetry }: ErrorCardProps) {
  return (
    <div className="w-full max-w-[560px] bg-background-card border border-border-default rounded-lg p-lg md:p-xxl flex flex-col items-center text-center gap-md animate-fade-in-up">
      <WifiOff size={32} className="text-status-error mb-2" />
      <h2 className="text-xl font-semibold text-text-primary">Connection Failed</h2>
      <p className="text-text-secondary">Could not detect your IP address.</p>
      <button 
        onClick={onRetry}
        className="mt-4 flex items-center justify-center gap-2 px-lg py-sm h-11 border border-border-default text-text-secondary rounded-pill hover:bg-background-surface hover:text-text-primary transition-all font-medium"
      >
        <RefreshCw size={18} />
        Try Again
      </button>
    </div>
  );
}
