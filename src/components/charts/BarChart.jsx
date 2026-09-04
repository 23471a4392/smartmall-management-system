import React, { useState } from 'react';

export default function BarChart({
  data = [],
  xKey = 'label',
  yKey = 'value',
  height = 220,
  barColor = '#0c8fe9',
  valuePrefix = '',
  title
}) {
  const [hoveredBar, setHoveredBar] = useState(null);

  if (!data || data.length === 0) return null;

  const maxValue = Math.max(...data.map(d => d[yKey])) * 1.15 || 100;

  return (
    <div className="space-y-3">
      {title && <h4 className="font-bold text-sm text-slate-900 dark:text-white">{title}</h4>}

      <div className="relative w-full" style={{ height: `${height}px` }}>
        {/* Y Axis Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
          <div className="border-b border-slate-400 w-full" />
          <div className="border-b border-slate-400 w-full" />
          <div className="border-b border-slate-400 w-full" />
          <div className="border-b border-slate-400 w-full" />
        </div>

        {/* Bars Container */}
        <div className="relative h-full flex items-end justify-between gap-2 pt-6 px-2">
          {data.map((item, idx) => {
            const val = item[yKey];
            const heightPercent = Math.max(6, (val / maxValue) * 100);
            const isHovered = hoveredBar?.idx === idx;

            return (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer"
                onMouseEnter={() => setHoveredBar({ item, idx })}
                onMouseLeave={() => setHoveredBar(null)}
              >
                {/* Floating Tooltip */}
                {isHovered && (
                  <div className="absolute -top-10 z-20 bg-slate-900 text-white text-[11px] font-bold px-2 py-1 rounded-lg shadow-xl whitespace-nowrap pointer-events-none animate-slide-up">
                    {valuePrefix}{Number(val).toLocaleString()}
                  </div>
                )}

                {/* Animated Bar */}
                <div
                  className="w-full max-w-[40px] rounded-t-xl transition-all duration-500 ease-out group-hover:brightness-110"
                  style={{
                    height: `${heightPercent}%`,
                    backgroundColor: item.color || barColor
                  }}
                />

                {/* X Axis Label */}
                <span className="text-[10px] text-slate-400 truncate max-w-[45px] mt-2 font-medium">
                  {item[xKey]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
