import React, { useId } from 'react';

// Znak N v3: farby prechodu berie z premenných značky (--t3-mark-a / --t3-mark-b).
export const Mark: React.FC<{ className?: string; draw?: boolean; strokeWidth?: number }> = ({
  className = 'h-7 w-7',
  draw = false,
  strokeWidth = 9,
}) => {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'var(--t3-mark-a)' }} />
          <stop offset="1" style={{ stopColor: 'var(--t3-mark-b)' }} />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path pathLength={draw ? 1 : undefined} d="M17 89.5V30.5L74.5 88" />
        <path pathLength={draw ? 1 : undefined} d="M17 10.5L82.5 76V10.5" />
      </g>
    </svg>
  );
};
