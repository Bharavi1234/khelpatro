import React from 'react';

interface NepalFlagProps {
  className?: string;
  title?: string;
}

/**
 * Clean, authentic double-pennant flag of Nepal in official proportions,
 * crimson (#DC143C) and deep blue (#003893), meant for subtle tasteful accents.
 */
export const NepalFlag: React.FC<NepalFlagProps> = ({
  className = 'h-4 w-auto',
  title = 'Flag of Nepal',
}) => (
  <svg
    viewBox="0 0 64 78"
    className={className}
    role="img"
    aria-label={title}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Blue outer border */}
    <path
      d="M2 2 L58 37 H25 L61 76 H2 Z"
      fill="#DC143C"
      stroke="#003893"
      strokeWidth="4"
      strokeLinejoin="miter"
    />
    {/* Upper crescent moon */}
    <g fill="#FFFFFF" transform="translate(17 24)">
      <path d="M-8.5 -1 A8.5 8.5 0 0 0 8.5 -1 A7.3 6.2 0 0 1 -8.5 -1 Z" />
      <circle cx="0" cy="-1.2" r="3.4" />
      <path d="M0 -6.6 L0.9 -4.1 L3.3 -5.3 L2.2 -2.9 L4.8 -2.3 L2.5 -1.1 L4.1 0.8 L1.6 0.4 L1.2 2.9 L0 0.8 L-1.2 2.9 L-1.6 0.4 L-4.1 0.8 L-2.5 -1.1 L-4.8 -2.3 L-2.2 -2.9 L-3.3 -5.3 L-0.9 -4.1 Z" />
    </g>
    {/* Lower twelve-pointed sun */}
    <g fill="#FFFFFF" transform="translate(19 57)">
      <circle cx="0" cy="0" r="5.5" />
      <path d="M0 -10.5 L1.9 -5.2 L5.3 -9.1 L4.3 -3.5 L9.1 -5.3 L5.2 -1.9 L10.5 0 L5.2 1.9 L9.1 5.3 L4.3 3.5 L5.3 9.1 L1.9 5.2 L0 10.5 L-1.9 5.2 L-5.3 9.1 L-4.3 3.5 L-9.1 5.3 L-5.2 1.9 L-10.5 0 L-5.2 -1.9 L-9.1 -5.3 L-4.3 -3.5 L-5.3 -9.1 L-1.9 -5.2 Z" />
    </g>
  </svg>
);
