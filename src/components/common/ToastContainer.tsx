import React from 'react';
import { X, CheckCircle, Info, AlertTriangle, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-nool-sand p-4 flex gap-3 items-start animate-slide-up transform transition-all"
        >
          {toast.image ? (
            <img
              src={toast.image}
              alt=""
              className="w-12 h-14 object-cover rounded-md shrink-0 bg-nool-sand/30 shadow-sm"
            />
          ) : (
            <div className="p-2 rounded-full bg-nool-burgundy/10 text-nool-burgundy shrink-0">
              {toast.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-600" />}
              {toast.type === 'info' && <Info className="w-4 h-4 text-nool-burgundy" />}
              {toast.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-600" />}
            </div>
          )}

          <div className="flex-1 min-w-0 space-y-1">
            <h4 className="font-serif text-sm font-semibold text-nool-charcoal leading-tight">
              {toast.title}
            </h4>
            <p className="text-xs text-nool-muted line-clamp-2 leading-relaxed">
              {toast.description}
            </p>
            {toast.actionText && toast.onAction && (
              <button
                onClick={() => {
                  toast.onAction?.();
                  removeToast(toast.id);
                }}
                className="text-xs font-semibold text-nool-burgundy hover:underline flex items-center gap-1 pt-1"
              >
                <span>{toast.actionText}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          <button
            onClick={() => removeToast(toast.id)}
            className="text-nool-muted hover:text-nool-charcoal p-1 -mr-1 -mt-1 rounded-full hover:bg-nool-sand/50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
