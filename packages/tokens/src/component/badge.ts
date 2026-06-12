import type { SemanticTokens } from '../semantic';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';

export interface BadgeVariantTokens {
  background: string;
  text: string;
  border: string;
}

export interface BadgeTokens {
  default: BadgeVariantTokens;
  primary: BadgeVariantTokens;
  success: BadgeVariantTokens;
  warning: BadgeVariantTokens;
  error: BadgeVariantTokens;
  info: BadgeVariantTokens;
  paddingX: number;
  paddingY: number;
  gap: number;
  radius: number;
  fontSize: number;
  fontWeight: string;
}

export function createBadgeTokens(semantic: SemanticTokens): BadgeTokens {
  const { color, spacing, radius, typography } = semantic;

  return {
    default: {
      background: color.background.tertiary,
      text: color.text.secondary,
      border: color.border.subtle,
    },
    primary: {
      background: color.background.secondary,
      text: color.action.primary.default,
      border: color.action.primary.default,
    },
    success: {
      background: color.status.success.background,
      text: color.status.success.text,
      border: color.status.success.border,
    },
    warning: {
      background: color.status.warning.background,
      text: color.status.warning.text,
      border: color.status.warning.border,
    },
    error: {
      background: color.status.error.background,
      text: color.status.error.text,
      border: color.status.error.border,
    },
    info: {
      background: color.status.info.background,
      text: color.status.info.text,
      border: color.status.info.border,
    },
    paddingX: spacing.component.sm,
    paddingY: spacing.component.xs,
    gap: spacing.component.xs,
    radius: radius.full,
    fontSize: typography.label.sm.fontSize,
    fontWeight: typography.label.sm.fontWeight,
  };
}
