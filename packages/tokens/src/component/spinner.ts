import type { SemanticTokens } from '../semantic';

export interface SpinnerTokens {
  color: {
    primary: string;
    secondary: string;
    inverse: string;
  };
  size: {
    sm: number;
    md: number;
    lg: number;
  };
  borderWidth: {
    sm: number;
    md: number;
    lg: number;
  };
}

export function createSpinnerTokens(semantic: SemanticTokens): SpinnerTokens {
  const { color, spacing } = semantic;

  return {
    color: {
      primary: color.action.primary.default,
      secondary: color.border.strong,
      inverse: color.text.inverse,
    },
    size: {
      sm: spacing.component.md,
      md: spacing.inset.sm,
      lg: spacing.inset.md,
    },
    borderWidth: {
      sm: 2,
      md: 3,
      lg: 4,
    },
  };
}
