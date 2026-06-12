import type { SemanticTokens } from '../semantic';

export interface PaginationTokens {
  button: {
    default: {
      background: string;
      text: string;
      border: string;
    };
    active: {
      background: string;
      text: string;
      border: string;
    };
    hover: {
      background: string;
    };
    disabled: {
      text: string;
      background: string;
    };
  };
  size: number;
  gap: number;
  radius: number;
  fontSize: number;
}

export function createPaginationTokens(semantic: SemanticTokens): PaginationTokens {
  const { color, spacing, radius, typography } = semantic;

  return {
    button: {
      default: {
        background: color.surface.default,
        text: color.text.primary,
        border: color.border.default,
      },
      active: {
        background: color.action.primary.default,
        text: color.text.inverse,
        border: color.action.primary.default,
      },
      hover: {
        background: color.action.secondary.hover,
      },
      disabled: {
        text: color.text.disabled,
        background: color.background.tertiary,
      },
    },
    size: 36,
    gap: spacing.component.xs,
    radius: radius.md,
    fontSize: typography.body.sm.fontSize,
  };
}
