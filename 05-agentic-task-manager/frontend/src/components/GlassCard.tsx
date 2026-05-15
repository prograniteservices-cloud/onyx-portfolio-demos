import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div className={`bg-card border border-border rounded-md shadow-sm relative overflow-hidden ${className}`}>
      {/* Brass accent line at the top */}
      <div className="absolute top-0 left-0 w-full h-1 bg-amber/80"></div>
      {children}
    </div>
  );
}
