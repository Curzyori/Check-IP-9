import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-border-default p-lg text-center flex flex-col items-center justify-center gap-xs">
      <div className="text-text-muted text-sm">
        Built by <a href="http://curzy.my.id/" target="_blank" rel="noopener noreferrer" className="hover:text-text-secondary transition-colors">Curzy</a> · <a href="http://curzy.my.id/" target="_blank" rel="noopener noreferrer" className="hover:text-text-secondary transition-colors">curzy.my.id</a>
      </div>
      <div className="text-text-muted text-[11px]">
        <a href="http://curzy.my.id/" target="_blank" rel="noopener noreferrer" className="hover:text-text-secondary transition-colors">Open Source · MIT License</a>
      </div>
    </footer>
  );
}
