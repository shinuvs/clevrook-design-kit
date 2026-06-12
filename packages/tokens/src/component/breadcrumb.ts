import type { SemanticTokens } from '../semantic';

export interface BreadcrumbTokens {
  text: {
    default: string;
    active: string;
    hover: string;
  };
  separator: {
    color: string;
    gap: number;
  };
  fontSize: number;
}

export function createBreadcrumbTokens(semantic: SemanticTokens): BreadcrumbTokens {
  const { color, spacing, typography } = semantic;

  return {
    text: {
      default: color.text.secondary,
      active: color.text.primary,
      hover: color.text.link,
    },
    separator: {
      color: color.text.tertiary,
      gap: spacing.component.sm,
    },
    fontSize: typography.body.sm.fontSize,
  };
}
