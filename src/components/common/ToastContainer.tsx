import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useShopStore } from '../../store/useShopStore';

export function ToastContainer() {
  const toasts = useShopStore((s) => s.toasts);
  const dismissToast = useShopStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'warning'
              ? AlertTriangle
              : Info;
        const accent =
          toast.type === 'success'
            ? 'border-emerald-500 text-emerald-700 bg-white'
            : toast.type === 'warning'
              ? 'border-amber-500 text-amber-700 bg-white'
              : 'border-sky-500 text-sky-700 bg-white';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border-l-4 border border-slate-200 ${accent} transition-all duration-200`}
          >
            <Icon className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium text-slate-800 flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Close notification"
              className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
