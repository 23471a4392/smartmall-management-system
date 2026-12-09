import React from 'react';
import { Calendar } from 'lucide-react';

const PRESETS = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
  { value: '90d', label: 'Quarter' },
  { value: 'ytd', label: 'YTD' }
];

export default function DateRangeSelector({
  value = '30d',
  onChange,
  presets = PRESETS
}) {
  return (
    <div
      role="group"
      aria-label="Select date range"
      className="inline-flex items-center gap-1.5 bg-[#1C1C1C] border border-[#383838] rounded-xl p-1"
    >
      <span className="pl-2 pr-1 text-[#D4AF37]" aria-hidden="true">
        <Calendar size={13} />
      </span>
      {presets.map((preset) => {
        const active = value === preset.value;
        return (
          <button
            key={preset.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange && onChange(preset.value)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              active
                ? 'bg-[#D4AF37] text-[#121212] font-black'
                : 'text-[#888888] hover:text-[#F5F5F5]'
            }`}
          >
            {preset.label}
          </button>
        );
      })}
    </div>
  );
}
