import React from 'react';

interface LogoMarkProps {
  showText?: boolean;
}

const LogoMark: React.FC<LogoMarkProps> = ({ showText = true }) => {
  return (
    <div className="flex items-center gap-3 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Faceted Diamond Shape */}
        <path
          d="M16 2L28 16L16 30L4 16L16 2Z"
          fill="#183a5a"
          fillOpacity="0.9"
        />
        <path
          d="M16 2L16 16L28 16L16 2Z"
          fill="#0f7b75"
          fillOpacity="0.8"
        />
        <path
          d="M16 30L16 16L4 16L16 30Z"
          fill="#0f7b75"
          fillOpacity="0.6"
        />
        <path
          d="M16 2L4 16L16 16L16 2Z"
          fill="#183a5a"
        />
        <path
          d="M16 30L28 16L16 16L16 30Z"
          fill="#183a5a"
          fillOpacity="0.7"
        />
      </svg>
      {showText && (
        <span className="font-serif text-xl font-bold tracking-tight text-primary uppercase">
          Onyx <span className="text-accent">Task OS</span>
        </span>
      )}
    </div>
  );
};

export default LogoMark;
