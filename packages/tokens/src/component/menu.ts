import type { SemanticTokens } from '../semantic';

export interface MenuTokens {
  background: string;
  border: string;
  shadow: string;
  radius: number;
  padding: number;
  item: {
    text: string;
    hoverBackground: string;
    disabledText: string;
    paddingX: number;
    paddingY: number;
    fontSize: number;
    dangerText: string;
    dangerHoverBackground: string;
  };
  minWidth: number;
}

export function createMenuTokens(semantic: SemanticTokens): MenuTokens {
  const { color, spacing, radius, elevation, typography } = semantic;

  return {
    background: color.surface.raised,
    border: color.border.subtle,
    shadow: elevation.lg.shadow,
    radius: radius.md,
    padding: spacing.component.xs,
    item: {
      text: color.text.primary,
      hoverBackground: color.action.secondary.hover,
      disabledText: color.text.disabled,
      paddingX: spacing.component.md,
      paddingY: spacing.component.sm,
      fontSize: typography.body.sm.fontSize,
      dangerText: color.status.error.text,
      dangerHoverBackground: color.status.error.background,
    },
    minWidth: 180,
  };
}
