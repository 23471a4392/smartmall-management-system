import React from 'react';
import { ShieldCheck, AlertCircle } from 'lucide-react';
import { evaluatePasswordStrength } from '../../utils/validators';

const BAR_COLORS = [
  'bg-slate-600',
  'bg-rose-500',
  'bg-amber-500',
  'bg-yellow-400',
  'bg-emerald-500'
];

export default function PasswordStrengthMeter({ password = '' }) {
  if (!password) return null;
  const { score, label, suggestions } = evaluatePasswordStrength(password);
  const activeColor = BAR_COLORS[score] || BAR_COLORS[0];

  return (
    <div className="mt-2 space-y-1.5" role="status" aria-live="polite">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-slate-500 dark:text-slate-400 font-medium">Password Strength</span>
        <span
          className={`font-bold flex items-center gap-1 ${
            score >= 3 ? 'text-emerald-500' : score === 2 ? 'text-amber-500' : 'text-rose-500'
          }`}
        >
          {score >= 3 ? <ShieldCheck size={12} /> : <AlertCircle size={12} />}
          <span>{label}</span>
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={`h-1.5 rounded-full transition-colors ${
              score >= level ? activeColor : 'bg-slate-200 dark:bg-slate-700'
            }`}
          />
        ))}
      </div>

      {suggestions.length > 0 && (
        <p className="text-[10px] text-slate-500 dark:text-slate-400">
          Tip: {suggestions[0]}
        </p>
      )}
    </div>
  );
}
