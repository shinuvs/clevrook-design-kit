import type { SemanticTokens } from '../semantic';

export interface SearchInputTokens {
  background: string;
  text: string;
  placeholder: string;
  border: {
    default: string;
    focus: string;
  };
  icon: {
    color: string;
    size: number;
    gap: number;
  };
  clear: {
    color: string;
    hoverColor: string;
    size: number;
  };
  size: {
    sm: { height: number; paddingX: number; fontSize: number };
    md: { height: number; paddingX: number; fontSize: number };
    lg: { height: number; paddingX: number; fontSize: number };
  };
  radius: number;
}

export function createSearchInputTokens(semantic: SemanticTokens): SearchInputTokens {
  const { color, spacing, radius, typography } = semantic;

  return {
    background: color.surface.default,
    text: color.text.primary,
    placeholder: color.text.tertiary,
    border: {
      default: color.border.default,
      focus: color.border.focus,
    },
    icon: {
      color: color.text.tertiary,
      size: 18,
      gap: spacing.component.sm,
    },
    clear: {
      color: color.text.tertiary,
      hoverColor: color.text.secondary,
      size: 16,
    },
    size: {
      sm: {
        height: 36,
        paddingX: spacing.component.md,
        fontSize: typography.body.sm.fontSize,
      },
      md: {
        height: 44,
        paddingX: spacing.component.lg,
        fontSize: typography.body.md.fontSize,
      },
      lg: {
        height: 52,
        paddingX: spacing.component.xl,
        fontSize: typography.body.lg.fontSize,
      },
    },
    radius: radius.full,
  };
}
