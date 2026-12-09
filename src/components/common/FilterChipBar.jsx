import React from 'react';

export default function FilterChipBar({
  options = [],
  selectedValue,
  onChange,
  label = 'Filter options'
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center gap-2 flex-wrap"
    >
      {options.map((opt) => {
        const value = typeof opt === 'string' ? opt : opt.value;
        const text = typeof opt === 'string' ? opt : opt.label;
        const count = typeof opt === 'object' ? opt.count : undefined;
        const active = selectedValue === value;

        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange && onChange(value)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              active
                ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] border-[#D4AF37] font-black shadow-sm'
                : 'bg-[#1C1C1C] text-[#B8B8B8] border-[#383838] hover:border-[#C9A227]/50 hover:text-[#F5F5F5]'
            }`}
          >
            <span>{text}</span>
            {count !== undefined && (
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                  active ? 'bg-black/20 text-[#121212]' : 'bg-[#242424] text-[#D4AF37]'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
