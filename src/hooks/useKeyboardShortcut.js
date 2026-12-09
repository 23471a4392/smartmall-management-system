import { useEffect } from 'react';

/**
 * Registers a keyboard shortcut listener with optional Ctrl/Meta/Shift modifiers.
 */
export function useKeyboardShortcut(key, callback, options = {}) {
  const { ctrlOrMeta = false, shift = false, enabled = true } = options;

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;

    const handleKeyDown = (event) => {
      if (event.key.toLowerCase() !== String(key).toLowerCase()) return;
      if (ctrlOrMeta && !(event.ctrlKey || event.metaKey)) return;
      if (shift && !event.shiftKey) return;

      event.preventDefault();
      callback(event);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, callback, ctrlOrMeta, shift, enabled]);
}
