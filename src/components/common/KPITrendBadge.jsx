import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function KPITrendBadge({ deltaPct = 0, label = '', invertColors = false }) {
  const num = Number(deltaPct);
  const isZero = !Number.isFinite(num) || num === 0;
  const isUp = num > 0;
  const isGood = invertColors ? !isUp : isUp;

  const badgeStyle = isZero
    ? 'bg-[#242424] text-[#B8B8B8] border-[#383838]'
    : isGood
    ? 'bg-emerald-950/70 text-emerald-400 border-emerald-800/40'
    : 'bg-rose-950/70 text-rose-400 border-rose-800/40';

  const Icon = isZero ? Minus : isUp ? TrendingUp : TrendingDown;
  const formatted = `${isUp ? '+' : ''}${Number.isFinite(num) ? num.toFixed(1) : '0.0'}%`;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold border ${badgeStyle}`}
      aria-label={`Trend ${formatted} ${label}`.trim()}
    >
      <Icon size={11} aria-hidden="true" />
      <span>{formatted}</span>
      {label && <span className="opacity-75 font-medium">{label}</span>}
    </span>
  );
}
