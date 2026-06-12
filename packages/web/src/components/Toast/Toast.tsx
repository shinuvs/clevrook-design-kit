import { useTheme } from '@clevrook/theme';
import { Icon, type IconName } from '@clevrook/icons/web';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';

export type ToastVariant = 'success' | 'warning' | 'error' | 'info';

const toastIcons: Record<ToastVariant, IconName> = {
  success: 'Check',
  warning: 'AlertTriangle',
  error: 'AlertCircle',
  info: 'Info',
};

export interface ToastData {
  id: string;
  message: string;
  variant?: ToastVariant;
  duration?: number;
}

interface ToastContextValue {
  showToast: (options: Omit<ToastData, 'id'>) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastData;
  onDismiss: (id: string) => void;
}) {
  const { component, semantic } = useTheme();
  const variant = toast.variant ?? 'info';
  const tokens = component.toast[variant];

  useEffect(() => {
    const duration = toast.duration ?? 4000;
    const timer = setTimeout(() => onDismiss(toast.id), duration);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  return (
    <div
      role="status"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: component.toast.gap,
        padding: component.toast.padding,
        maxWidth: component.toast.maxWidth,
        backgroundColor: tokens.background,
        border: `1px solid ${tokens.border}`,
        borderRadius: component.toast.radius,
        boxShadow: component.toast.shadow,
        color: tokens.text,
        fontFamily: semantic.typography.body.sm.fontFamily,
        fontSize: component.toast.fontSize,
      }}
    >
      <Icon name={toastIcons[variant]} size="sm" colorValue={tokens.icon} aria-hidden />
      <span style={{ flex: 1 }}>{toast.message}</span>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss"
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          display: 'flex',
        }}
      >
        <Icon name="X" size="xs" colorValue={tokens.text} aria-hidden />
      </button>
    </div>
  );
}

export interface ToastProviderProps {
  children: ReactNode;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

const positionStyles: Record<NonNullable<ToastProviderProps['position']>, CSSProperties> = {
  'top-right': { top: 24, right: 24 },
  'top-left': { top: 24, left: 24 },
  'bottom-right': { bottom: 24, right: 24 },
  'bottom-left': { bottom: 24, left: 24 },
};

export function ToastProvider({ children, position = 'top-right' }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((options: Omit<ToastData, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((prev) => [...prev, { ...options, id }]);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            style={{
              position: 'fixed',
              zIndex: 1100,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              ...positionStyles[position],
            }}
          >
            {toasts.map((toast) => (
              <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
            ))}
          </div>,
          document.body,
        )}
    </ToastContext.Provider>
  );
}
