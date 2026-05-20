import React from 'react';

export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  showPercent = true,
  size = 'md',
  color = 'indigo',
  className = '',
  animated = true,
}) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  const colors = {
    indigo: 'from-indigo-500 to-purple-500',
    gold: 'from-yellow-500 to-amber-400',
    sage: 'from-emerald-500 to-teal-400',
    lavender: 'from-purple-400 to-pink-400',
  };

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm text-slate-400">{label}</span>}
          {showPercent && (
            <span className="text-sm font-semibold text-slate-300">
              {Math.round(percent)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full bg-white/5 rounded-full overflow-hidden ${heights[size] || heights.md}`}>
        <div
          className={`${heights[size] || heights.md} rounded-full bg-gradient-to-r ${colors[color] || colors.indigo} transition-all duration-700 ease-out ${animated ? 'relative overflow-hidden' : ''}`}
          style={{ width: `${percent}%` }}
        >
          {animated && percent > 5 && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          )}
        </div>
      </div>
    </div>
  );
}
