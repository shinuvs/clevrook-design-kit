import type { SemanticTokens } from '../semantic';

export interface CardTokens {
  background: string;
  border: string;
  shadow: string;
  radius: number;
  padding: {
    sm: number;
    md: number;
    lg: number;
  };
  header: {
    border: string;
    paddingBottom: number;
    fontWeight: string;
    fontSize: number;
  };
  footer: {
    border: string;
    paddingTop: number;
  };
}

export function createCardTokens(semantic: SemanticTokens): CardTokens {
  const { color, spacing, radius, elevation, typography } = semantic;

  return {
    background: color.surface.raised,
    border: color.border.subtle,
    shadow: elevation.md.shadow,
    radius: radius.lg,
    padding: {
      sm: spacing.component.md,
      md: spacing.component.lg,
      lg: spacing.inset.md,
    },
    header: {
      border: color.border.subtle,
      paddingBottom: spacing.component.md,
      fontWeight: typography.heading.sm.fontWeight,
      fontSize: typography.heading.sm.fontSize,
    },
    footer: {
      border: color.border.subtle,
      paddingTop: spacing.component.md,
    },
  };
}
