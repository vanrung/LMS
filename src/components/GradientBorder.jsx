import React from 'react';

export const GRADIENT_IDLE =
  'linear-gradient(135deg,rgba(59,91,219,.35) 0%,rgba(139,92,246,.35) 50%,rgba(6,182,212,.35) 100%)';

export const GRADIENT_HOVER =
  'linear-gradient(135deg,#3B5BDB 0%,#8B5CF6 50%,#06B6D4 100%)';

export default function GradientBorder({
  children,
  pill = false,
  circle = false,
  className = '',
}) {
  const radius = circle
    ? 'rounded-full'
    : pill
      ? 'rounded-full'
      : 'rounded-[14px]';

  const innerRadius = circle
    ? 'rounded-full'
    : pill
      ? 'rounded-full'
      : 'rounded-[12.5px]';

  const padding = circle ? 'p-[2px]' : 'p-[1.5px]';

  return (
    <div
      className={`${radius} ${padding} ${className} transition-all duration-200 overflow-hidden`}
      style={{
        background: GRADIENT_IDLE,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = GRADIENT_HOVER;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = GRADIENT_IDLE;
      }}>
      <div
        className={`${innerRadius} h-full w-full overflow-hidden`}
        style={{
          background: 'var(--surface, transparent)',
        }}>
        {children}
      </div>
    </div>
  );
}
