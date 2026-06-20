import React from 'react';
import Logo from './Logo';
import { Github } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 h-[56px] bg-[#0a0a0a]/80 backdrop-blur border-b border-border-default flex items-center justify-between px-lg md:px-xl">
      <Logo />
      <a 
        href="https://github.com/Curzyori/check-ip" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-sm py-xs md:px-md md:py-sm rounded-pill border border-transparent hover:bg-background-surface hover:border-border-hover transition-all text-text-secondary hover:text-text-primary text-sm font-medium"
      >
        <Github size={18} />
        <span className="hidden md:inline">GitHub</span>
      </a>
    </header>
  );
}
