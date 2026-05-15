import React from 'react';

interface EditorialSurfaceProps {
  children: React.ReactNode;
  className?: string;
  withBrassRule?: boolean;
}

export default function EditorialSurface({ children, className = "", withBrassRule = false }: EditorialSurfaceProps) {
  return (
    <div className={`relative bg-card shadow-[0_8px_30px_rgb(24,58,90,0.04)] border border-border overflow-hidden ${className}`}>
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}>
      </div>
      
      {/* Brass Editorial Rule */}
      {withBrassRule && (
        <div className="absolute top-0 left-0 w-full h-[3px] bg-amber"></div>
      )}
      
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
