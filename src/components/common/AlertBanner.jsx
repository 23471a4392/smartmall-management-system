import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

const VARIANT_CONFIG = {
  info: {
    container: 'bg-[#1C1C1C] border-[#C9A227]/40 text-[#F5F5F5]',
    icon: <Info size={16} className="text-[#D4AF37]" />
  },
  success: {
    container: 'bg-emerald-950/60 border-emerald-700/50 text-emerald-100',
    icon: <CheckCircle2 size={16} className="text-emerald-400" />
  },
  warning: {
    container: 'bg-amber-950/60 border-amber-700/50 text-amber-100',
    icon: <AlertTriangle size={16} className="text-amber-400" />
  },
  error: {
    container: 'bg-rose-950/60 border-rose-700/50 text-rose-100',
    icon: <AlertCircle size={16} className="text-rose-400" />
  }
};

export default function AlertBanner({
  variant = 'info',
  title,
  message,
  onDismiss,
  action = null
}) {
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.info;

  return (
    <div
      role={variant === 'error' || variant === 'warning' ? 'alert' : 'status'}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      className={`rounded-2xl border p-4 flex items-start justify-between gap-3 text-xs shadow-sm ${cfg.container}`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 shrink-0" aria-hidden="true">
          {cfg.icon}
        </div>
        <div className="space-y-0.5">
          {title && <h4 className="font-extrabold text-xs tracking-wide">{title}</h4>}
          {message && <p className="text-xs opacity-90 leading-relaxed">{message}</p>}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {action}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss alert"
            className="p-1 rounded-lg hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
