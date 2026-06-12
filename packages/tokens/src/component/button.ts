import type { SemanticTokens } from '../semantic';

export interface ButtonVariantTokens {
  background: {
    default: string;
    hover: string;
    pressed: string;
    disabled: string;
  };
  text: {
    default: string;
    disabled: string;
  };
  border: {
    default: string;
    focus: string;
  };
  icon: {
    default: string;
    disabled: string;
  };
}

export interface ButtonTokens {
  primary: ButtonVariantTokens;
  secondary: ButtonVariantTokens;
  outline: ButtonVariantTokens;
  ghost: ButtonVariantTokens;
  danger: ButtonVariantTokens;
  size: {
    sm: { height: number; paddingX: number; paddingY: number; fontSize: number; gap: number };
    md: { height: number; paddingX: number; paddingY: number; fontSize: number; gap: number };
    lg: { height: number; paddingX: number; paddingY: number; fontSize: number; gap: number };
  };
  radius: number;
}

export function createButtonTokens(semantic: SemanticTokens): ButtonTokens {
  const { color, spacing, radius, typography } = semantic;

  const primary: ButtonVariantTokens = {
    background: {
      default: color.action.primary.default,
      hover: color.action.primary.hover,
      pressed: color.action.primary.pressed,
      disabled: color.action.primary.disabled,
    },
    text: {
      default: color.text.inverse,
      disabled: color.text.disabled,
    },
    border: {
      default: 'transparent',
      focus: color.focus.ring,
    },
    icon: {
      default: color.text.inverse,
      disabled: color.text.disabled,
    },
  };

  const secondary: ButtonVariantTokens = {
    background: {
      default: color.action.secondary.default,
      hover: color.action.secondary.hover,
      pressed: color.action.secondary.pressed,
      disabled: color.action.secondary.disabled,
    },
    text: {
      default: color.text.primary,
      disabled: color.text.disabled,
    },
    border: {
      default: color.border.default,
      focus: color.focus.ring,
    },
    icon: {
      default: color.icon.primary,
      disabled: color.icon.disabled,
    },
  };

  const outline: ButtonVariantTokens = {
    background: {
      default: 'transparent',
      hover: color.action.secondary.hover,
      pressed: color.action.secondary.pressed,
      disabled: 'transparent',
    },
    text: {
      default: color.text.primary,
      disabled: color.text.disabled,
    },
    border: {
      default: color.action.primary.default,
      focus: color.focus.ring,
    },
    icon: {
      default: color.icon.primary,
      disabled: color.icon.disabled,
    },
  };

  const ghost: ButtonVariantTokens = {
    background: {
      default: 'transparent',
      hover: color.action.secondary.hover,
      pressed: color.action.secondary.pressed,
      disabled: 'transparent',
    },
    text: {
      default: color.text.primary,
      disabled: color.text.disabled,
    },
    border: {
      default: 'transparent',
      focus: color.focus.ring,
    },
    icon: {
      default: color.icon.primary,
      disabled: color.icon.disabled,
    },
  };

  const danger: ButtonVariantTokens = {
    background: {
      default: color.action.danger.default,
      hover: color.action.danger.hover,
      pressed: color.action.danger.pressed,
      disabled: color.action.danger.disabled,
    },
    text: {
      default: color.text.inverse,
      disabled: color.text.disabled,
    },
    border: {
      default: 'transparent',
      focus: color.focus.ring,
    },
    icon: {
      default: color.text.inverse,
      disabled: color.text.disabled,
    },
  };

  return {
    primary,
    secondary,
    outline,
    ghost,
    danger,
    size: {
      sm: {
        height: 32,
        paddingX: spacing.component.sm,
        paddingY: spacing.component.xs,
        fontSize: typography.body.sm.fontSize,
        gap: spacing.component.xs,
      },
      md: {
        height: 44,
        paddingX: spacing.component.lg,
        paddingY: spacing.component.sm,
        fontSize: typography.body.md.fontSize,
        gap: spacing.component.sm,
      },
      lg: {
        height: 52,
        paddingX: spacing.component.xl,
        paddingY: spacing.component.md,
        fontSize: typography.body.lg.fontSize,
        gap: spacing.component.sm,
      },
    },
    radius: radius.full,
  };
}
