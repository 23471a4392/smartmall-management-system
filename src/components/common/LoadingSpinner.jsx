import React from 'react';

export default function LoadingSpinner({
  label = 'Loading SmartMall module...',
  fullScreen = false
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 text-center ${
        fullScreen ? 'min-h-[60vh]' : 'py-12'
      }`}
    >
      <div
        aria-hidden="true"
        className="w-10 h-10 rounded-full border-2 border-[#2B2B2B] border-t-[#D4AF37] animate-spin"
      />
      <p className="text-xs font-semibold text-[#B8B8B8] tracking-wide">{label}</p>
    </div>
  );
}
