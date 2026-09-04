import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function MetricCard({
  title,
  value,
  change,
  isPositive = true,
  icon,
  comparison = 'vs last month',
  color = 'gold'
}) {
  const colorSchemes = {
    gold: 'bg-[#1C1C1C] text-[#D4AF37] border-[#C9A227]/30',
    primary: 'bg-[#1C1C1C] text-[#D4AF37] border-[#C9A227]/30',
    emerald: 'bg-[#1C1C1C] text-emerald-400 border-emerald-800/40',
    purple: 'bg-[#1C1C1C] text-[#DFC68C] border-[#C9A227]/30',
    amber: 'bg-[#1C1C1C] text-[#D4AF37] border-[#C9A227]/30',
    rose: 'bg-[#1C1C1C] text-rose-400 border-rose-800/40'
  };

  return (
    <div className="bg-[#242424] rounded-2xl border border-[#383838] hover:border-[#C9A227]/40 p-4 shadow-sm hover:shadow-xl space-y-2.5 transition">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider">
          {title}
        </span>
        <div className={`p-2 rounded-xl border ${colorSchemes[color] || colorSchemes.gold}`}>
          {icon}
        </div>
      </div>

      <div>
        <div className="text-xl font-black text-[#F5F5F5] tracking-tight">
          {value}
        </div>

        {change !== undefined && (
          <div className="flex items-center gap-1.5 mt-1 text-xs">
            <span
              className={`inline-flex items-center font-bold px-1.5 py-0.2 rounded text-[10px] ${
                isPositive
                  ? 'bg-emerald-950/60 border border-emerald-800/50 text-emerald-400'
                  : 'bg-rose-950/60 border border-rose-800/50 text-rose-400'
              }`}
            >
              {isPositive ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
              <span>{change}</span>
            </span>
            <span className="text-[#777777] text-[10px]">{comparison}</span>
          </div>
        )}
      </div>
    </div>
  );
}
