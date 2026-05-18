import React from 'react';

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="24" r="2.5" fill="#f0f0f0" />
        <path d="M14 20 A 6 6 0 0 1 26 20" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" opacity="1.0" />
        <path d="M10 16 A 10 10 0 0 1 30 16" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <path d="M6 12 A 14 14 0 0 1 34 12" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      </svg>
      <div className="flex items-center text-lg">
        <span className="font-sans font-normal text-text-secondary">check</span>
        <span className="font-sans font-bold text-text-primary">ip</span>
      </div>
    </div>
  );
}
