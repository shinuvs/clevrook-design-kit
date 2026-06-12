import type { SemanticTokens } from '../semantic';

export interface InputTokens {
  background: {
    default: string;
    disabled: string;
  };
  text: {
    default: string;
    placeholder: string;
    disabled: string;
  };
  border: {
    default: string;
    hover: string;
    focus: string;
    error: string;
    disabled: string;
  };
  size: {
    sm: { height: number; paddingX: number; fontSize: number };
    md: { height: number; paddingX: number; fontSize: number };
    lg: { height: number; paddingX: number; fontSize: number };
  };
  radius: number;
}

export function createInputTokens(semantic: SemanticTokens): InputTokens {
  const { color, spacing, radius, typography } = semantic;

  return {
    background: {
      default: color.surface.default,
      disabled: color.background.tertiary,
    },
    text: {
      default: color.text.primary,
      placeholder: color.text.tertiary,
      disabled: color.text.disabled,
    },
    border: {
      default: color.border.default,
      hover: color.border.strong,
      focus: color.border.focus,
      error: color.status.error.border,
      disabled: color.border.subtle,
    },
    size: {
      sm: {
        height: 32,
        paddingX: spacing.component.sm,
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
    radius: radius.lg,
  };
}
