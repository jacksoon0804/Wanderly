import { create } from 'zustand';

export type ToastVariant = 'success' | 'info' | 'undo';

export interface ToastOptions {
  variant?: ToastVariant;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastState {
  message: string | null;
  variant: ToastVariant;
  actionLabel: string | null;
  onAction: (() => void) | null;
  show: (message: string, options?: ToastOptions) => void;
  hide: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
  message: null,
  variant: 'info',
  actionLabel: null,
  onAction: null,

  show: (message, options) =>
    set({
      message,
      variant: options?.variant ?? 'info',
      actionLabel: options?.actionLabel ?? null,
      onAction: options?.onAction ?? null,
    }),

  hide: () =>
    set({
      message: null,
      variant: 'info',
      actionLabel: null,
      onAction: null,
    }),
}));
