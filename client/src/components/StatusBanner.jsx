import { AlertCircle, RefreshCw } from 'lucide-react';

export function StatusBanner({ message, onRetry }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-1/2 z-40 flex w-[92%] max-w-lg -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-[#12100a]/90 px-4 py-3 text-xs text-amber-200 shadow-2xl backdrop-blur-xl md:bottom-20"
    >
      <div className="flex items-center gap-2.5">
        <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
        <span className="leading-snug">{message}</span>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/30 px-2.5 py-1 text-[11px] font-medium text-amber-100 transition hover:bg-amber-400/15"
        >
          <RefreshCw className="h-3 w-3" />
          Retry
        </button>
      )}
    </div>
  );
}
