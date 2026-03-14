export interface ToastData {
  id: string;
  message: string;
  type: 'success' | 'error';
}

export interface ToastProps {
  toast: ToastData;
  onDismiss: (id: string) => void;
}

export interface ToastContainerProps {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}
