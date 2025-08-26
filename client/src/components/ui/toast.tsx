import React, { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { X } from 'lucide-react';

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastComponent key={toast.id} toast={toast} onDismiss={() => dismiss(toast.id)} />
      ))}
    </div>
  );
}

function ToastComponent({ 
  toast, 
  onDismiss 
}: { 
  toast: ReturnType<typeof useToast>['toasts'][0]; 
  onDismiss: () => void;
}) {
  useEffect(() => {
    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(onDismiss, toast.duration);
      return () => clearTimeout(timer);
    }
  }, [toast.duration, onDismiss]);

  const variantStyles = {
    default: 'bg-gray-800 border-gray-700',
    destructive: 'bg-red-900 border-red-700',
    success: 'bg-green-900 border-green-700',
  };

  return (
    <div
      className={`
        min-w-[300px] max-w-md p-4 rounded-lg border shadow-lg
        ${variantStyles[toast.variant || 'default']}
        text-white animate-in slide-in-from-top-2
      `}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          {toast.title && (
            <div className="font-semibold mb-1">{toast.title}</div>
          )}
          <div className="text-sm opacity-90">{toast.description}</div>
        </div>
        <button
          onClick={onDismiss}
          className="opacity-70 hover:opacity-100 transition-opacity"
          data-testid="toast-close"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}