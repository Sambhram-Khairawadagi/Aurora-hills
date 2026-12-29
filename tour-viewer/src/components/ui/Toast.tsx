import { X } from 'lucide-react';
import { useAuroraStore } from '../../store/useAuroraStore';

export function Toast() {
  const toasts = useAuroraStore((s) => s.toasts);
  const dismissToast = useAuroraStore((s) => s.dismissToast);
  if (!toasts.length) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 pointer-events-none items-center max-w-[92vw]">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto luxury-dark text-[#F7F4ED] rounded-full px-4 py-2 text-xs font-semibold flex items-center gap-2 border ${
            t.tone === 'error'
              ? 'border-rose-400/70'
              : t.tone === 'warn'
              ? 'border-[#BE9B61]'
              : 'border-[#BE9B61]/45'
          }`}
        >
          <span>{t.text}</span>
          <button
            onClick={() => dismissToast(t.id)}
            className="text-[#F7F4ED]/60 hover:text-[#F7F4ED] cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
