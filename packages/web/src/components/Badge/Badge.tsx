import { useTheme } from '@clevrook/theme';
import type { CSSProperties, ReactNode } from 'react';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  style?: CSSProperties;
}

export function Badge({ children, variant = 'default', style }: BadgeProps) {
  const { component, semantic } = useTheme();
  const tokens = component.badge[variant];

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: component.badge.gap,
        paddingLeft: component.badge.paddingX,
        paddingRight: component.badge.paddingX,
        paddingTop: component.badge.paddingY,
        paddingBottom: component.badge.paddingY,
        borderRadius: component.badge.radius,
        fontFamily: semantic.typography.label.sm.fontFamily,
        fontSize: component.badge.fontSize,
        fontWeight: component.badge.fontWeight,
        backgroundColor: tokens.background,
        color: tokens.text,
        border: `1px solid ${tokens.border}`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </span>
  );
}
