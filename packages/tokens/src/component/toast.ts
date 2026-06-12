import type { SemanticTokens } from '../semantic';

export type ToastVariant = 'success' | 'warning' | 'error' | 'info';

export interface ToastVariantTokens {
  background: string;
  text: string;
  border: string;
  icon: string;
}

export interface ToastTokens {
  success: ToastVariantTokens;
  warning: ToastVariantTokens;
  error: ToastVariantTokens;
  info: ToastVariantTokens;
  padding: number;
  gap: number;
  radius: number;
  shadow: string;
  fontSize: number;
  maxWidth: number;
}

export function createToastTokens(semantic: SemanticTokens): ToastTokens {
  const { color, spacing, radius, elevation, typography } = semantic;

  const variant = (status: ToastVariant): ToastVariantTokens => ({
    background: color.status[status].background,
    text: color.status[status].text,
    border: color.status[status].border,
    icon: color.status[status].text,
  });

  return {
    success: variant('success'),
    warning: variant('warning'),
    error: variant('error'),
    info: variant('info'),
    padding: spacing.component.md,
    gap: spacing.component.sm,
    radius: radius.md,
    shadow: elevation.lg.shadow,
    fontSize: typography.body.sm.fontSize,
    maxWidth: 360,
  };
}
