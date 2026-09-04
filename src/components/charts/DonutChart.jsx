import React, { useState } from 'react';

export default function DonutChart({
  data = [],
  nameKey = 'name',
  valueKey = 'value',
  size = 180,
  strokeWidth = 24,
  title
}) {
  const [hoveredSlice, setHoveredSlice] = useState(null);

  if (!data || data.length === 0) return null;

  const total = data.reduce((sum, item) => sum + item[valueKey], 0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const defaultColors = [
    '#0c8fe9', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#3b82f6', '#14b8a6', '#f43f5e'
  ];

  let accumulatedPercent = 0;

  return (
    <div className="space-y-4">
      {title && <h4 className="font-bold text-sm text-slate-900 dark:text-white">{title}</h4>}

      <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
        {/* SVG Donut */}
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
            {data.map((item, idx) => {
              const val = item[valueKey];
              const percent = val / total;
              const strokeDasharray = `${percent * circumference} ${circumference}`;
              const strokeDashoffset = -accumulatedPercent * circumference;
              accumulatedPercent += percent;

              const color = item.color || defaultColors[idx % defaultColors.length];
              const isHovered = hoveredSlice?.index === idx;

              return (
                <circle
                  key={idx}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="transparent"
                  stroke={color}
                  strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="cursor-pointer transition-all duration-300"
                  onMouseEnter={() => setHoveredSlice({ item, index: idx, percent, color })}
                  onMouseLeave={() => setHoveredSlice(null)}
                />
              );
            })}
          </svg>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
            <span className="text-[10px] uppercase font-bold text-slate-400 truncate max-w-[80px]">
              {hoveredSlice ? hoveredSlice.item[nameKey] : 'Total'}
            </span>
            <span className="text-sm font-black text-slate-900 dark:text-white">
              {hoveredSlice
                ? `${Math.round(hoveredSlice.percent * 100)}%`
                : Number(total).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-1.5 flex-1 min-w-0">
          {data.map((item, idx) => {
            const color = item.color || defaultColors[idx % defaultColors.length];
            const percent = Math.round((item[valueKey] / total) * 100);

            return (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 p-1 rounded-lg transition"
                onMouseEnter={() => setHoveredSlice({ item, index: idx, percent: percent / 100, color })}
                onMouseLeave={() => setHoveredSlice(null)}
              >
                <div className="flex items-center gap-2 min-w-0 truncate">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                  <span className="text-slate-700 dark:text-slate-300 truncate">{item[nameKey]}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white shrink-0">{percent}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
