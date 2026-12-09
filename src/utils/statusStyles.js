/**
 * Deterministic semantic tone mapping for operational and commerce statuses.
 */

const TONE_MAP = {
  active: 'success',
  optimal: 'success',
  nominal: 'success',
  completed: 'success',
  approved: 'success',
  delivered: 'success',
  verified: 'success',
  operational: 'success',
  online: 'success',
  pending: 'warning',
  warning: 'warning',
  calibrating: 'warning',
  processing: 'warning',
  reserved: 'gold',
  vip: 'gold',
  critical: 'danger',
  urgent: 'danger',
  rejected: 'danger',
  cancelled: 'danger',
  offline: 'danger',
  failed: 'danger'
};

export function resolveStatusTone(statusText) {
  if (!statusText) return 'neutral';
  const normalized = String(statusText).toLowerCase();
  for (const [keyword, tone] of Object.entries(TONE_MAP)) {
    if (normalized.includes(keyword)) return tone;
  }
  return 'neutral';
}

export const TONE_CLASSES = {
  success: 'bg-emerald-950/70 text-emerald-400 border-emerald-800/40',
  warning: 'bg-amber-950/70 text-amber-400 border-amber-800/40',
  danger: 'bg-rose-950/70 text-rose-400 border-rose-800/40',
  gold: 'bg-[#1C1C1C] text-[#D4AF37] border-[#C9A227]/40',
  neutral: 'bg-[#242424] text-[#B8B8B8] border-[#383838]'
};
