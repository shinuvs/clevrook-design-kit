import type { SemanticTokens } from '../semantic';

export interface DrawerTokens {
  overlay: string;
  background: string;
  border: string;
  shadow: string;
  padding: number;
  width: {
    sm: number;
    md: number;
    lg: number;
  };
  height: {
    sm: number;
    md: number;
  };
  header: {
    fontSize: number;
    fontWeight: string;
    paddingBottom: number;
    border: string;
  };
  close: {
    color: string;
    hoverBackground: string;
  };
}

export function createDrawerTokens(semantic: SemanticTokens): DrawerTokens {
  const { color, spacing, elevation, typography } = semantic;

  return {
    overlay: color.surface.overlay,
    background: color.surface.raised,
    border: color.border.subtle,
    shadow: elevation.xl.shadow,
    padding: spacing.component.lg,
    width: {
      sm: 320,
      md: 400,
      lg: 480,
    },
    height: {
      sm: 240,
      md: 400,
    },
    header: {
      fontSize: typography.heading.sm.fontSize,
      fontWeight: typography.heading.sm.fontWeight,
      paddingBottom: spacing.component.md,
      border: color.border.subtle,
    },
    close: {
      color: color.icon.secondary,
      hoverBackground: color.action.secondary.hover,
    },
  };
}
