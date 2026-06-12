import type { SemanticTokens } from '../semantic';

export interface NavbarTokens {
  background: string;
  border: string;
  height: number;
  paddingX: number;
  gap: number;
  brand: {
    fontSize: number;
    fontWeight: string;
    color: string;
  };
  link: {
    default: string;
    active: string;
    hover: string;
    fontSize: number;
    fontWeight: string;
    paddingX: number;
    paddingY: number;
  };
}

export function createNavbarTokens(semantic: SemanticTokens): NavbarTokens {
  const { color, spacing, typography } = semantic;

  return {
    background: color.surface.default,
    border: color.border.subtle,
    height: 64,
    paddingX: spacing.component.lg,
    gap: spacing.component.lg,
    brand: {
      fontSize: typography.heading.sm.fontSize,
      fontWeight: typography.heading.sm.fontWeight,
      color: color.text.primary,
    },
    link: {
      default: color.text.secondary,
      active: color.action.primary.default,
      hover: color.text.primary,
      fontSize: typography.body.sm.fontSize,
      fontWeight: typography.label.md.fontWeight,
      paddingX: spacing.component.sm,
      paddingY: spacing.component.xs,
    },
  };
}
