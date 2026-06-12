import { useTheme } from '@clevrook/theme';
import { Icon, type IconName } from '@clevrook/icons/native';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { Pressable, Text, View, type ViewStyle } from 'react-native';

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
    <View
      accessibilityRole="alert"
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: component.toast.gap,
        padding: component.toast.padding,
        maxWidth: component.toast.maxWidth,
        backgroundColor: tokens.background,
        borderWidth: 1,
        borderColor: tokens.border,
        borderRadius: component.toast.radius,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      <Icon name={toastIcons[variant]} size="sm" colorValue={tokens.icon} />
      <Text
        style={{
          flex: 1,
          fontFamily: semantic.typography.body.sm.fontFamily,
          fontSize: component.toast.fontSize,
          color: tokens.text,
        }}
      >
        {toast.message}
      </Text>
      <Pressable onPress={() => onDismiss(toast.id)} hitSlop={8}>
        <Icon name="X" size="sm" colorValue={tokens.text} />
      </Pressable>
    </View>
  );
}

export interface ToastProviderProps {
  children: ReactNode;
  style?: ViewStyle;
}

export function ToastProvider({ children, style }: ToastProviderProps) {
  const { component, semantic } = useTheme();
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const showToast = useCallback((options: Omit<ToastData, 'id'>) => {
    setToasts((prev) => [...prev, { ...options, id: `${Date.now()}-${Math.random()}` }]);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <View
        pointerEvents="box-none"
        style={[
          {
            position: 'absolute',
            top: semantic.spacing.component.lg,
            left: 0,
            right: 0,
            alignItems: 'center',
            gap: component.toast.gap,
            zIndex: 1000,
          },
          style,
        ]}
      >
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </View>
    </ToastContext.Provider>
  );
}
