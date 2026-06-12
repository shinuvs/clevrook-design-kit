import type { SemanticTokens } from '../semantic';

export type AlertVariant = 'success' | 'warning' | 'error' | 'info';

export interface AlertVariantTokens {
  background: string;
  text: string;
  border: string;
  icon: string;
}

export interface AlertTokens {
  success: AlertVariantTokens;
  warning: AlertVariantTokens;
  error: AlertVariantTokens;
  info: AlertVariantTokens;
  padding: number;
  gap: number;
  radius: number;
  fontSize: number;
  titleFontWeight: string;
}

export function createAlertTokens(semantic: SemanticTokens): AlertTokens {
  const { color, spacing, radius, typography } = semantic;

  const variant = (status: AlertVariant): AlertVariantTokens => ({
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
    fontSize: typography.body.sm.fontSize,
    titleFontWeight: typography.label.md.fontWeight,
  };
}
