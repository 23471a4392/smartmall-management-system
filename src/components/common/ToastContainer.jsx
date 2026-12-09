import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function ToastContainer() {
  const { toasts, removeToast } = useNotification();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label="Status notifications"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';
        const isWarning = toast.type === 'warning';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl shadow-2xl border backdrop-blur-md transition transform animate-slide-up ${
              isSuccess
                ? 'bg-emerald-950/90 border-emerald-700/60 text-emerald-100'
                : isError
                ? 'bg-rose-950/90 border-rose-700/60 text-rose-100'
                : isWarning
                ? 'bg-amber-950/90 border-amber-700/60 text-amber-100'
                : 'bg-slate-900/90 border-slate-700 text-slate-100'
            }`}
          >
            <div className="shrink-0 mt-0.5">
              {isSuccess && <CheckCircle2 size={18} className="text-emerald-400" />}
              {isError && <AlertCircle size={18} className="text-rose-400" />}
              {isWarning && <AlertTriangle size={18} className="text-amber-400" />}
              {!isSuccess && !isError && !isWarning && <Info size={18} className="text-primary-400" />}
            </div>

            <div className="flex-1 min-w-0">
              {toast.title && (
                <h5 className="font-bold text-xs uppercase tracking-wide opacity-90 mb-0.5">
                  {toast.title}
                </h5>
              )}
              <p className="text-xs font-medium leading-relaxed">{toast.message}</p>
            </div>

            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => removeToast(toast.id)}
              className="shrink-0 p-1 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
