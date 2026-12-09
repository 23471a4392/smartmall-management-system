import React, { useId } from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import Modal from './Modal';

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed? This action cannot be undone.',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDestructive = false
}) {
  const descriptionId = useId();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="space-y-4" aria-describedby={descriptionId}>
        <div className="flex items-start gap-3.5">
          <div
            aria-hidden="true"
            className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${
              isDestructive
                ? 'bg-rose-950/60 border-rose-800/40 text-rose-400'
                : 'bg-amber-950/60 border-amber-800/40 text-[#D4AF37]'
            }`}
          >
            {isDestructive ? <Trash2 size={20} /> : <AlertTriangle size={20} />}
          </div>
          <p id={descriptionId} className="text-xs text-[#B8B8B8] leading-relaxed mt-1">
            {message}
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#333333]">
          <button
            type="button"
            autoFocus={isDestructive}
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl border border-[#383838] bg-[#242424] text-[#F5F5F5] hover:bg-[#2B2B2B] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2 text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1E1E] ${
              isDestructive
                ? 'bg-rose-600 hover:bg-rose-500 text-white focus-visible:ring-rose-500'
                : 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] focus-visible:ring-[#D4AF37]'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
}
