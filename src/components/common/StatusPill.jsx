import React from 'react';
import { resolveStatusTone, TONE_CLASSES } from '../../utils/statusStyles';

export default function StatusPill({ status, tone, pulse = false, className = '' }) {
  const resolvedTone = tone || resolveStatusTone(status);
  const style = TONE_CLASSES[resolvedTone] || TONE_CLASSES.neutral;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${style} ${className}`}
    >
      {pulse && (
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
        </span>
      )}
      <span>{status}</span>
    </span>
  );
}
