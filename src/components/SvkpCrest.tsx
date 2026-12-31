import React from 'react';

interface SvkpCrestProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const SvkpCrest: React.FC<SvkpCrestProps> = ({ className = 'w-10 h-10', variant = 'dark' }) => {
  const primary = variant === 'light' ? '#FFFFFF' : '#0F2544';
  const accent = variant === 'light' ? '#E6CFA0' : '#9E6E1B';
  const inner = variant === 'light' ? '#0F2544' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 3L6 10V23.5C6 34.4 13.7 42.7 24 45.5C34.3 42.7 42 34.4 42 23.5V10L24 3Z"
        fill={primary}
      />
      <path
        d="M24 6.2L9.2 12V23.2C9.2 32.1 15.5 39.2 24 41.8C32.5 39.2 38.8 32.1 38.8 23.2V12L24 6.2Z"
        stroke={accent}
        strokeWidth="1.5"
      />
      {/* Open engineering book */}
      <path
        d="M15.5 29.5C18.5 28 21.5 28.4 24 30.2C26.5 28.4 29.5 28 32.5 29.5V21C29.5 19.6 26.5 20 24 21.8C21.5 20 18.5 19.6 15.5 21V29.5Z"
        fill={inner}
      />
      <path d="M24 21.8V30.2" stroke={primary} strokeWidth="1.2" />
      {/* Precision compass apex */}
      <path d="M24 11.5L19.5 19M24 11.5L28.5 19" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="11.5" r="2" fill={accent} />
      {/* Structural baseline */}
      <path d="M16 34H32" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
};
