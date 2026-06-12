import { useTheme } from '@clevrook/theme';
import { Icon, type IconName } from '@clevrook/icons/web';
import type { CSSProperties, ReactNode } from 'react';

export type AlertVariant = 'success' | 'warning' | 'error' | 'info';

const alertIcons: Record<AlertVariant, IconName> = {
  success: 'Check',
  warning: 'AlertTriangle',
  error: 'AlertCircle',
  info: 'Info',
};

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  onClose?: () => void;
  style?: CSSProperties;
}

export function Alert({ variant = 'info', title, children, onClose, style }: AlertProps) {
  const { component, semantic } = useTheme();
  const tokens = component.alert[variant];

  return (
    <div
      role="alert"
      style={{
        display: 'flex',
        gap: component.alert.gap,
        padding: component.alert.padding,
        borderRadius: component.alert.radius,
        backgroundColor: tokens.background,
        border: `1px solid ${tokens.border}`,
        color: tokens.text,
        fontFamily: semantic.typography.body.md.fontFamily,
        fontSize: component.alert.fontSize,
        ...style,
      }}
    >
      <Icon name={alertIcons[variant]} size="sm" colorValue={tokens.icon} aria-hidden />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {title && (
          <strong style={{ fontWeight: component.alert.titleFontWeight }}>{title}</strong>
        )}
        <div>{children}</div>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss alert"
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            color: tokens.text,
            display: 'flex',
            alignItems: 'flex-start',
          }}
        >
          <Icon name="X" size="sm" colorValue={tokens.text} aria-hidden />
        </button>
      )}
    </div>
  );
}
