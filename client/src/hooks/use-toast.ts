import React, { useState, useCallback } from 'react';

export type Toast = {
  id: string;
  title?: string;
  description: string;
  variant?: 'default' | 'destructive' | 'success';
  duration?: number;
};

const toasts: Toast[] = [];
const listeners: Array<(toasts: Toast[]) => void> = [];

let memoryState: { toasts: Toast[] } = { toasts: [] };

function dispatch(action: { type: string; toast?: Toast; toastId?: string }) {
  switch (action.type) {
    case 'ADD_TOAST':
      if (action.toast) {
        memoryState.toasts = [action.toast, ...memoryState.toasts];
      }
      break;
    case 'UPDATE_TOAST':
      if (action.toast) {
        memoryState.toasts = memoryState.toasts.map((t) =>
          t.id === action.toast?.id ? { ...t, ...action.toast } : t
        );
      }
      break;
    case 'DISMISS_TOAST':
      memoryState.toasts = memoryState.toasts.filter((t) => t.id !== action.toastId);
      break;
  }
  listeners.forEach((listener) => {
    listener(memoryState.toasts);
  });
}

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_VALUE;
  return count.toString();
}

function toast({ ...props }: Omit<Toast, 'id'>) {
  const id = genId();

  const update = (props: Partial<Toast>) =>
    dispatch({
      type: 'UPDATE_TOAST',
      toast: { ...props, id },
    });
  
  const dismiss = () => dispatch({ type: 'DISMISS_TOAST', toastId: id });

  dispatch({
    type: 'ADD_TOAST',
    toast: {
      ...props,
      id,
      duration: props.duration ?? 4000,
    },
  });

  return {
    id,
    dismiss,
    update,
  };
}

function useToast() {
  const [state, setState] = useState<{ toasts: Toast[] }>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: 'DISMISS_TOAST', toastId }),
  };
}

export { useToast, toast };