import { Image as ImageIcon, Upload } from 'lucide-react';

export function PlaceholderFrame({
  label = 'Preview Unavailable',
  sublabel = 'No image attached',
  aspect = 'aspect-video',
  rounded = 'rounded-xl',
  compact = false,
}) {
  return (
    <div
      className={`relative flex ${aspect} w-full flex-col items-center justify-center overflow-hidden ${rounded} border border-dashed border-white/15 bg-gradient-to-br from-graphite-900 via-[#0a0c14] to-[#0d1020] p-4 text-center`}
    >
      {/* Subtle architectural corner markers */}
      <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-violet-400/40" />
      <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-champagne-300/45" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-purple-400/40" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-champagne-300/45" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(124,58,237,0.12),transparent_65%)]" />

      <div className="relative z-10 flex flex-col items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-violet-300/80">
          {compact ? <ImageIcon className="h-4 w-4" /> : <Upload className="h-4 w-4" />}
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-200">{label}</p>
        {!compact && <p className="max-w-[230px] text-xs text-zinc-500">{sublabel}</p>}
      </div>
    </div>
  );
}
