import type { SemanticTokens } from '../semantic';

export interface ModalTokens {
  overlay: string;
  background: string;
  border: string;
  shadow: string;
  radius: number;
  padding: number;
  maxWidth: number;
  header: {
    fontSize: number;
    fontWeight: string;
    paddingBottom: number;
    border: string;
  };
  footer: {
    paddingTop: number;
    gap: number;
    border: string;
  };
  close: {
    color: string;
    hoverBackground: string;
  };
}

export function createModalTokens(semantic: SemanticTokens): ModalTokens {
  const { color, spacing, radius, elevation, typography } = semantic;

  return {
    overlay: color.surface.overlay,
    background: color.surface.raised,
    border: color.border.subtle,
    shadow: elevation.xl.shadow,
    radius: radius.lg,
    padding: spacing.component.lg,
    maxWidth: 480,
    header: {
      fontSize: typography.heading.sm.fontSize,
      fontWeight: typography.heading.sm.fontWeight,
      paddingBottom: spacing.component.md,
      border: color.border.subtle,
    },
    footer: {
      paddingTop: spacing.component.md,
      gap: spacing.component.sm,
      border: color.border.subtle,
    },
    close: {
      color: color.icon.secondary,
      hoverBackground: color.action.secondary.hover,
    },
  };
}
