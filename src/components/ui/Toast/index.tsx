'use client';

import { useEffect } from 'react';
import type { ToastProps, ToastContainerProps } from './types';

const TOAST_DURATION = 3000;

function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const bgClass =
    toast.type === 'success'
      ? 'bg-success/20 border-success/40 text-success'
      : 'bg-error/20 border-error/40 text-error';

  return (
    <div
      className={`animate-slide-up rounded-[var(--radius-lg)] border px-[var(--spacing-md)] py-[var(--spacing-sm)] text-[length:var(--text-sm)] font-medium shadow-lg backdrop-blur-md ${bgClass}`}
    >
      <span>{toast.type === 'success' ? '\u2713' : '\u2717'}</span>{' '}
      {toast.message}
    </div>
  );
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-[var(--spacing-lg)] left-1/2 z-50 flex w-full max-w-[var(--max-width-app)] -translate-x-1/2 flex-col items-center gap-[var(--spacing-sm)] px-[var(--spacing-md)]">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
