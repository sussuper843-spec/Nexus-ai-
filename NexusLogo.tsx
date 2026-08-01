import React from 'react';

interface NexusLogoProps {
  className?: string;
  size?: number;
}

export const NexusLogo: React.FC<NexusLogoProps> = ({ className = 'w-8 h-8 text-white', size }) => {
  const style = size ? { width: `${size}px`, height: `${size}px` } : undefined;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Nexus AI Official Logo"
    >
      {/* Top-Left Hook */}
      <path
        d="M 20 68 V 42 A 22 22 0 0 1 64 42 V 52"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom-Right Hook */}
      <path
        d="M 86 32 V 58 A 22 22 0 0 1 42 58 V 48"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

