import React, { useState } from 'react';

export default function LineChart({
  data = [],
  xKey = 'label',
  yKey = 'value',
  height = 220,
  strokeColor = '#0c8fe9',
  fillGradient = true,
  valuePrefix = '',
  title
}) {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  if (!data || data.length < 2) return null;

  const width = 500;
  const padding = 25;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxValue = Math.max(...data.map(d => d[yKey])) * 1.15 || 100;
  const minValue = Math.min(...data.map(d => d[yKey])) * 0.85 || 0;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * chartWidth;
    const y = padding + chartHeight - ((d[yKey] - minValue) / (maxValue - minValue || 1)) * chartHeight;
    return { x, y, data: d, index: i };
  });

  const pathD = points.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`, '');
  const areaD = `${pathD} L ${points[points.length - 1].x},${height - padding} L ${points[0].x},${height - padding} Z`;

  return (
    <div className="space-y-3">
      {title && <h4 className="font-bold text-sm text-slate-900 dark:text-white">{title}</h4>}

      <div className="relative w-full overflow-hidden" style={{ height: `${height}px` }}>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="line-chart-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.35" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#64748b" strokeOpacity="0.15" strokeDasharray="3,3" />
          <line x1={padding} y1={padding + chartHeight / 2} x2={width - padding} y2={padding + chartHeight / 2} stroke="#64748b" strokeOpacity="0.15" strokeDasharray="3,3" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#64748b" strokeOpacity="0.15" strokeDasharray="3,3" />

          {/* Fill Area */}
          {fillGradient && <path d={areaD} fill="url(#line-chart-grad)" />}

          {/* Line Path */}
          <path
            d={pathD}
            fill="none"
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points */}
          {points.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={hoveredPoint?.index === i ? 6 : 4}
              fill="#ffffff"
              stroke={strokeColor}
              strokeWidth="2.5"
              className="cursor-pointer transition-all duration-200 hover:scale-125"
              onMouseEnter={() => setHoveredPoint(p)}
              onMouseLeave={() => setHoveredPoint(null)}
            />
          ))}
        </svg>

        {/* Tooltip Overlay */}
        {hoveredPoint && (
          <div
            className="absolute z-20 bg-slate-900 text-white text-[11px] font-bold px-2.5 py-1 rounded-xl shadow-xl pointer-events-none transform -translate-x-1/2 -translate-y-8"
            style={{
              left: `${(hoveredPoint.x / width) * 100}%`,
              top: `${(hoveredPoint.y / height) * 100}%`
            }}
          >
            <div>{hoveredPoint.data[xKey]}</div>
            <div className="text-primary-400 font-black">
              {valuePrefix}{Number(hoveredPoint.data[yKey]).toLocaleString()}
            </div>
          </div>
        )}
      </div>

      {/* X Labels */}
      <div className="flex justify-between px-2 text-[10px] text-slate-400 font-medium">
        <span>{data[0]?.[xKey]}</span>
        <span>{data[Math.floor(data.length / 2)]?.[xKey]}</span>
        <span>{data[data.length - 1]?.[xKey]}</span>
      </div>
    </div>
  );
}
