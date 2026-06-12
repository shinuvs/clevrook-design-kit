import type { SemanticTokens } from '../semantic';

export interface RatingTokens {
  star: {
    filled: string;
    empty: string;
    size: {
      sm: number;
      md: number;
      lg: number;
    };
    gap: number;
  };
  label: {
    color: string;
    fontSize: number;
    gap: number;
  };
}

export function createRatingTokens(semantic: SemanticTokens): RatingTokens {
  const { color, spacing, typography } = semantic;

  return {
    star: {
      filled: color.status.warning.text,
      empty: color.border.default,
      size: {
        sm: 14,
        md: 18,
        lg: 24,
      },
      gap: spacing.component.xs,
    },
    label: {
      color: color.text.secondary,
      fontSize: typography.body.sm.fontSize,
      gap: spacing.component.sm,
    },
  };
}
