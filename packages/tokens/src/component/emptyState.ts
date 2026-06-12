import type { SemanticTokens } from '../semantic';

export interface EmptyStateTokens {
  icon: {
    color: string;
    size: number;
    background: string;
    padding: number;
    radius: number;
  };
  title: {
    color: string;
    fontSize: number;
    fontWeight: string;
  };
  description: {
    color: string;
    fontSize: number;
    maxWidth: number;
  };
  gap: {
    icon: number;
    title: number;
    action: number;
  };
}

export function createEmptyStateTokens(semantic: SemanticTokens): EmptyStateTokens {
  const { color, spacing, radius, typography } = semantic;

  return {
    icon: {
      color: color.text.tertiary,
      size: 32,
      background: color.background.tertiary,
      padding: spacing.component.lg,
      radius: radius.full,
    },
    title: {
      color: color.text.primary,
      fontSize: typography.heading.sm.fontSize,
      fontWeight: typography.heading.sm.fontWeight,
    },
    description: {
      color: color.text.secondary,
      fontSize: typography.body.md.fontSize,
      maxWidth: 320,
    },
    gap: {
      icon: spacing.component.lg,
      title: spacing.component.sm,
      action: spacing.component.lg,
    },
  };
}
