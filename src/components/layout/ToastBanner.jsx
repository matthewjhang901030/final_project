import React from 'react';
import { CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';

export default function ToastBanner() {
  const { t, toast, dismissToast } = useStudio();

  if (!toast) return null;

  const isCoral = toast.tone === 'coral';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[90] max-w-md animate-floatSlow"
    >
      <div
        className={`flex items-center gap-3 rounded-xl border bg-surface px-4 py-3 shadow-surfaceCard ${
          isCoral ? 'border-coral/60 text-ivory' : 'border-mint/60 text-ivory'
        }`}
      >
        {isCoral ? (
          <AlertTriangle className="h-4 w-4 shrink-0 text-coral" />
        ) : (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-mint" />
        )}
        <span className="font-mono text-xs leading-relaxed">{toast.message}</span>
        <button
          type="button"
          onClick={dismissToast}
          aria-label={t.toast.dismissAria}
          className="ml-1 rounded p-1 text-slateMuted transition hover:text-ivory"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
