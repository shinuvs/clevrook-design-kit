import type { SemanticTokens } from '../semantic';

export interface IconTokens {
  color: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    disabled: string;
  };
  size: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
}

export function createIconTokens(semantic: SemanticTokens): IconTokens {
  const { color, spacing } = semantic;

  return {
    color: {
      primary: color.icon.primary,
      secondary: color.icon.secondary,
      tertiary: color.icon.tertiary,
      inverse: color.icon.inverse,
      disabled: color.icon.disabled,
    },
    size: {
      xs: spacing.component.sm,
      sm: spacing.component.md,
      md: spacing.component.lg,
      lg: spacing.inset.sm,
      xl: spacing.inset.md,
    },
  };
}
