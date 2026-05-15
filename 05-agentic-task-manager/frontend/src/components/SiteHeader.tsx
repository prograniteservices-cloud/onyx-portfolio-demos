import React from 'react';
import LogoMark from './LogoMark';

const SiteHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <LogoMark />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded border border-accent/30 text-[10px] font-mono text-accent uppercase tracking-widest bg-accent/5">
            Systems OS
          </span>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
